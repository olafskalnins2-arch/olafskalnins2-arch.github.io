# 11 — Luau Prototype Kit (`--!strict`, greybox only)

**When to read this:** Phase 5, when the user approved a **greybox prototype** of an idea. The goal is to *find out whether the core loop is fun* with the cheapest possible build: grey parts, placeholder UI, real rules, real multiplayer, basic telemetry. Nothing here is production code. Saving, monetization, polish and anti-exploit depth come later, with `roblox-core-loop`, `roblox-first-minute`, `roblox-monetization` and the `roblox-dev` skills.

Rules:
- `--!strict` in every file. `task.*` only.
- The server owns rules, scoring and elimination.
- **Reuse before you write.** If the developer's repo already has a round system, lobby, teleport flow or UI framework, adapt that. Tag reuse in the plan with `[code path:line]`.
- One config module holds every number: round length, player counts, speeds, scoring. Playtests change numbers, not code.
- Prototype only **the core loop and one twist**. No shops, no progression trees, no cosmetics, no saving, unless the loop can't be judged without them.
- Every prototype ships with **playtest telemetry** and a **kill criterion** written before the playtest.

Contents:
1. `ProtoConfig`
2. Minigame interface (types)
3. `RoundManager`: lobby → intermission → round → results
4. Template minigame: elimination ("last one standing")
5. Template minigame: score race (collect/act most in time)
6. `PlaytestTelemetry`
7. Minimal client HUD contract
8. Playtest protocol and static checks

---

## 1. `ProtoConfig`

```lua
--!strict
-- ReplicatedStorage/Proto/ProtoConfig.luau
local ProtoConfig = {
	MinPlayers = 2,
	IntermissionSec = 15,
	ResultsSec = 6,
	MaxRoundSec = 120,
	RotateMinigames = true,       -- cycle through registered minigames
	Minigames = {
		-- per-minigame tuning; read by each minigame module
		Elimination = { hazardIntervalSec = 4, hazardStepSec = 0.25, minIntervalSec = 1.2 },
		ScoreRace = { roundSec = 60, pickupRespawnSec = 3 },
	},
	PlaytestTag = "proto_v1",     -- included in telemetry so builds are comparable
}

return table.freeze(ProtoConfig)
```

---

## 2. Minigame interface

```lua
--!strict
-- ReplicatedStorage/Proto/MinigameTypes.luau

export type RoundContext = {
	players: { Player },                       -- participants at round start
	alive: { [Player]: boolean },               -- maintained by RoundManager
	scores: { [Player]: number },
	eliminate: (player: Player, reason: string) -> (),
	addScore: (player: Player, amount: number) -> (),
	finish: (reason: string) -> (),            -- end early (e.g. one left)
	broadcast: (message: string) -> (),       -- HUD banner to all participants
}

export type Minigame = {
	name: string,
	minPlayers: number,
	durationSec: number,                      -- hard cap; RoundManager enforces
	setup: (ctx: RoundContext) -> (),          -- build/arrange map, teleport players
	start: (ctx: RoundContext) -> (),          -- begin rules (may spawn task loops)
	cleanup: () -> (),                         -- MUST stop all loops and destroy created instances
	-- Winners when time runs out or finish() is called. Default: alive players, else top score.
	winners: ((ctx: RoundContext) -> { Player })?,
}

return nil
```

The contract that keeps prototypes from leaking: everything a minigame creates goes under one folder it destroys in `cleanup`, and every loop checks a `running` flag.

---

## 3. `RoundManager`

```lua
--!strict
-- ServerScriptService/Proto/RoundManager.luau
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local ProtoConfig = require(ReplicatedStorage.Proto.ProtoConfig)
local MinigameTypes = require(ReplicatedStorage.Proto.MinigameTypes)
local PlaytestTelemetry = require(script.Parent.PlaytestTelemetry)

type Minigame = MinigameTypes.Minigame
type RoundContext = MinigameTypes.RoundContext

local RoundManager = {}

local minigames: { Minigame } = {}
local nextIndex = 1
local hudRemote: RemoteEvent? = nil
local running = false

export type Phase = "Waiting" | "Intermission" | "Round" | "Results"

local function setPhase(phase: Phase, secondsLeft: number, info: string?)
	ReplicatedStorage:SetAttribute("ProtoPhase", phase)
	ReplicatedStorage:SetAttribute("ProtoPhaseEnds", workspace:GetServerTimeNow() + secondsLeft)
	ReplicatedStorage:SetAttribute("ProtoInfo", info or "")
end

local function banner(players: { Player }, message: string)
	local remote = hudRemote
	if remote == nil then
		return
	end
	for _, p in players do
		if p.Parent ~= nil then
			remote:FireClient(p, "Banner", message)
		end
	end
end

function RoundManager.register(mg: Minigame)
	table.insert(minigames, mg)
end

local function pickMinigame(playerCount: number): Minigame?
	if #minigames == 0 then
		return nil
	end
	for _ = 1, #minigames do
		local mg = minigames[nextIndex]
		if ProtoConfig.RotateMinigames then
			nextIndex = (nextIndex % #minigames) + 1
		end
		if playerCount >= mg.minPlayers then
			return mg
		end
	end
	return nil
end

local function defaultWinners(ctx: RoundContext): { Player }
	local alive: { Player } = {}
	for _, p in ctx.players do
		if ctx.alive[p] then
			table.insert(alive, p)
		end
	end
	if #alive > 0 and #alive < #ctx.players then
		return alive
	end
	local best = -math.huge
	local top: { Player } = {}
	for _, p in ctx.players do
		local s = ctx.scores[p] or 0
		if s > best then
			best = s
			top = { p }
		elseif s == best then
			table.insert(top, p)
		end
	end
	return top
end

local function runRound(mg: Minigame, participants: { Player })
	local finished = false
	local finishReason = "time"
	local alive: { [Player]: boolean } = {}
	local scores: { [Player]: number } = {}
	for _, p in participants do
		alive[p] = true
		scores[p] = 0
	end

	local ctx: RoundContext
	ctx = {
		players = participants,
		alive = alive,
		scores = scores,
		eliminate = function(player: Player, reason: string)
			if not alive[player] then
				return
			end
			alive[player] = false
			PlaytestTelemetry.eliminated(player, mg.name, reason)
			if player.Parent ~= nil and reason ~= "left" then
				task.spawn(function()
					player:LoadCharacter() -- back to the lobby spawn
				end)
			end
			local left = 0
			for _, p in participants do
				if alive[p] then
					left += 1
				end
			end
			if left <= 1 and #participants > 1 then
				finishReason = "last_standing"
				finished = true
			end
		end,
		addScore = function(player: Player, amount: number)
			if alive[player] ~= nil then
				scores[player] = (scores[player] or 0) + amount
			end
		end,
		finish = function(reason: string)
			finishReason = reason
			finished = true
		end,
		broadcast = function(message: string)
			banner(participants, message)
		end,
	}

	-- Players who leave mid-round count as eliminated (and are logged as quits).
	local leaveConn = Players.PlayerRemoving:Connect(function(player: Player)
		if alive[player] ~= nil then
			PlaytestTelemetry.quitMidRound(player, mg.name)
			ctx.eliminate(player, "left")
		end
	end)

	local ok, err = pcall(mg.setup, ctx)
	if ok then
		PlaytestTelemetry.roundStarted(mg.name, #participants)
		setPhase("Round", mg.durationSec, mg.name)
		ok, err = pcall(mg.start, ctx)
	end
	if not ok then
		warn("[RoundManager] minigame error", mg.name, err)
		finishReason = "error"
		finished = true
	end

	local deadline = os.clock() + math.min(mg.durationSec, ProtoConfig.MaxRoundSec)
	while not finished and os.clock() < deadline do
		task.wait(0.2)
	end

	local okClean, cleanErr = pcall(mg.cleanup)
	if not okClean then
		warn("[RoundManager] cleanup error", mg.name, cleanErr)
	end
	leaveConn:Disconnect()

	local winners = if mg.winners ~= nil then mg.winners(ctx) else defaultWinners(ctx)
	PlaytestTelemetry.roundEnded(mg.name, finishReason, #winners)
	local names: { string } = {}
	for _, w in winners do
		table.insert(names, w.DisplayName)
	end
	setPhase("Results", ProtoConfig.ResultsSec, table.concat(names, ", "))
	banner(participants, if #names > 0 then "Winner: " .. table.concat(names, ", ") else "No winner")
	task.wait(ProtoConfig.ResultsSec)
end

function RoundManager.start(remote: RemoteEvent)
	assert(not running, "RoundManager already started")
	running = true
	hudRemote = remote
	task.spawn(function()
		while running do
			local players = Players:GetPlayers()
			if #players < ProtoConfig.MinPlayers then
				setPhase("Waiting", 0, ("Need %d players"):format(ProtoConfig.MinPlayers))
				task.wait(1)
				continue
			end
			setPhase("Intermission", ProtoConfig.IntermissionSec)
			task.wait(ProtoConfig.IntermissionSec)
			local participants = Players:GetPlayers()
			local mg = pickMinigame(#participants)
			if mg == nil then
				task.wait(1)
				continue
			end
			runRound(mg, participants)
		end
	end)
end

function RoundManager.stop()
	running = false
end

return RoundManager
```

Notes:
- Phase state is replicated with **attributes** on `ReplicatedStorage`, so any client UI can show the phase and a countdown from `ProtoPhaseEnds` (server time) with no extra remotes.
- **Late joiners** wait for the next round. A prototype doesn't need mid-round joining unless the idea depends on it, for example drop-in co-op.
- If the repo already has a round loop, **don't add this one.** Port only the missing pieces: the minigame interface and the telemetry.

---

## 4. Template minigame: elimination

A generic "last one standing" skeleton: a hazard hits a random alive player at a shrinking interval. Swap the hazard for the idea's actual rule: a bomb pass, a floor that falls, a guess you get wrong, a shot that finds you.

```lua
--!strict
-- ServerScriptService/Proto/Minigames/Elimination.luau
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ProtoConfig = require(ReplicatedStorage.Proto.ProtoConfig)
local MinigameTypes = require(ReplicatedStorage.Proto.MinigameTypes)

type RoundContext = MinigameTypes.RoundContext
type Minigame = MinigameTypes.Minigame

local cfg = ProtoConfig.Minigames.Elimination
local running = false
local folder: Folder? = nil

local function randomAlive(ctx: RoundContext): Player?
	local pool: { Player } = {}
	for _, p in ctx.players do
		if ctx.alive[p] and p.Parent ~= nil then
			table.insert(pool, p)
		end
	end
	if #pool == 0 then
		return nil
	end
	return pool[math.random(1, #pool)]
end

local Elimination: Minigame = {
	name = "Elimination",
	minPlayers = 2,
	durationSec = 90,

	setup = function(ctx: RoundContext)
		local f = Instance.new("Folder")
		f.Name = "Proto_Elimination"
		f.Parent = workspace
		folder = f
		-- Greybox arena: one anchored platform; replace with the idea's real space.
		local floor = Instance.new("Part")
		floor.Anchored = true
		floor.Size = Vector3.new(60, 1, 60)
		floor.Position = Vector3.new(0, 200, 0)
		floor.Parent = f
		for i, p in ctx.players do
			local char = p.Character
			if char ~= nil then
				local angle = (i / #ctx.players) * math.pi * 2
				char:PivotTo(CFrame.new(math.cos(angle) * 20, 205, math.sin(angle) * 20))
			end
		end
	end,

	start = function(ctx: RoundContext)
		running = true
		ctx.broadcast("Last one standing wins!")
		task.spawn(function()
			local interval = cfg.hazardIntervalSec
			while running do
				task.wait(interval)
				if not running then
					break
				end
				local target = randomAlive(ctx)
				if target ~= nil then
					ctx.broadcast(target.DisplayName .. " is out!")
					ctx.eliminate(target, "hazard")
				end
				interval = math.max(cfg.minIntervalSec, interval - cfg.hazardStepSec)
			end
		end)
	end,

	cleanup = function()
		running = false
		if folder ~= nil then
			folder:Destroy()
			folder = nil
		end
	end,
}

return Elimination
```

A purely random elimination isn't a game. It's only the skeleton. The prototype's real question is: **what player decision or skill changes who gets eliminated?** If the answer is "nothing", the idea fails the playtest no matter how good the theme is (`04-trends-challenges-and-minigames.md`).

---

## 5. Template minigame: score race

```lua
--!strict
-- ServerScriptService/Proto/Minigames/ScoreRace.luau
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ProtoConfig = require(ReplicatedStorage.Proto.ProtoConfig)
local MinigameTypes = require(ReplicatedStorage.Proto.MinigameTypes)

type RoundContext = MinigameTypes.RoundContext
type Minigame = MinigameTypes.Minigame

local cfg = ProtoConfig.Minigames.ScoreRace
local running = false
local folder: Folder? = nil
local conns: { RBXScriptConnection } = {}

local function spawnPickup(ctx: RoundContext, parent: Folder)
	local part = Instance.new("Part")
	part.Anchored = true
	part.CanCollide = false
	part.Size = Vector3.new(3, 3, 3)
	part.Position = Vector3.new(math.random(-25, 25), 203, math.random(-25, 25))
	part.Parent = parent
	local taken = false
	local conn = part.Touched:Connect(function(hit: BasePart)
		if taken or not running then
			return
		end
		local model = hit:FindFirstAncestorOfClass("Model")
		local player = if model ~= nil then Players:GetPlayerFromCharacter(model) else nil
		if player == nil or not ctx.alive[player] then
			return
		end
		taken = true
		ctx.addScore(player, 1)
		part:Destroy()
		task.delay(cfg.pickupRespawnSec, function()
			if running and folder ~= nil then
				spawnPickup(ctx, folder)
			end
		end)
	end)
	table.insert(conns, conn)
end

local ScoreRace: Minigame = {
	name = "ScoreRace",
	minPlayers = 1,
	durationSec = cfg.roundSec,

	setup = function(ctx: RoundContext)
		local f = Instance.new("Folder")
		f.Name = "Proto_ScoreRace"
		f.Parent = workspace
		folder = f
		local floor = Instance.new("Part")
		floor.Anchored = true
		floor.Size = Vector3.new(60, 1, 60)
		floor.Position = Vector3.new(0, 200, 0)
		floor.Parent = f
		for _, p in ctx.players do
			local char = p.Character
			if char ~= nil then
				char:PivotTo(CFrame.new(math.random(-20, 20), 205, math.random(-20, 20)))
			end
		end
	end,

	start = function(ctx: RoundContext)
		running = true
		ctx.broadcast("Grab the most in " .. cfg.roundSec .. "s!")
		local f = folder
		if f == nil then
			return
		end
		for _ = 1, math.max(3, #ctx.players * 2) do
			spawnPickup(ctx, f)
		end
	end,

	cleanup = function()
		running = false
		for _, c in conns do
			c:Disconnect()
		end
		table.clear(conns)
		if folder ~= nil then
			folder:Destroy()
			folder = nil
		end
	end,
}

return ScoreRace
```

`task.delay` callbacks check `running` and `folder`, so nothing respawns after cleanup.

---

## 6. `PlaytestTelemetry`

The prototype exists to answer questions. Log the answers. These are the numbers that decide build or kill (`07-idea-validation-pipeline.md`):
- **rounds played per session:** do they stay for another round?
- **mid-round quits:** where do they give up?
- **round outcome mix:** are rounds ending by skill or by the timer?
- **time to first round:** how long does a new player wait?

```lua
--!strict
-- ServerScriptService/Proto/PlaytestTelemetry.luau
local AnalyticsService = game:GetService("AnalyticsService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ProtoConfig = require(ReplicatedStorage.Proto.ProtoConfig)

local PlaytestTelemetry = {}

local F1 = Enum.AnalyticsCustomFieldKeys.CustomField01.Name
local F2 = Enum.AnalyticsCustomFieldKeys.CustomField02.Name
local F3 = Enum.AnalyticsCustomFieldKeys.CustomField03.Name

local roundsPlayed: { [Player]: number } = {}
local joinedAt: { [Player]: number } = {}
local firstRoundLogged: { [Player]: boolean } = {}

local function fieldsToString(fields: { [string]: string }): string
	local parts: { string } = {}
	for k, v in fields do
		table.insert(parts, k .. "=" .. v)
	end
	return table.concat(parts, " ")
end

-- Also print locally: during Studio/private playtests analytics don't record (published games only).
local function log(player: Player?, event: string, value: number, fields: { [string]: string })
	print(("[Playtest] %s %s %s"):format(event, tostring(value), fieldsToString(fields)))
	if player == nil then
		return
	end
	pcall(function()
		AnalyticsService:LogCustomEvent(player, event, value, fields)
	end)
end

function PlaytestTelemetry.roundStarted(minigame: string, playerCount: number)
	for _, p in Players:GetPlayers() do
		if not firstRoundLogged[p] and joinedAt[p] ~= nil then
			firstRoundLogged[p] = true
			log(p, "Proto_TimeToFirstRound", math.floor(os.clock() - joinedAt[p]), {
				[F1] = minigame, [F2] = ProtoConfig.PlaytestTag, [F3] = tostring(playerCount),
			})
		end
	end
end

function PlaytestTelemetry.roundEnded(minigame: string, reason: string, winnerCount: number)
	for _, p in Players:GetPlayers() do
		roundsPlayed[p] = (roundsPlayed[p] or 0) + 1
		log(p, "Proto_RoundEnded", winnerCount, {
			[F1] = minigame, [F2] = reason, [F3] = ProtoConfig.PlaytestTag,
		})
	end
end

function PlaytestTelemetry.eliminated(player: Player, minigame: string, reason: string)
	log(player, "Proto_Eliminated", 1, { [F1] = minigame, [F2] = reason, [F3] = ProtoConfig.PlaytestTag })
end

function PlaytestTelemetry.quitMidRound(player: Player, minigame: string)
	log(player, "Proto_QuitMidRound", 1, { [F1] = minigame, [F2] = ProtoConfig.PlaytestTag, [F3] = "" })
end

function PlaytestTelemetry.start()
	Players.PlayerAdded:Connect(function(p: Player)
		joinedAt[p] = os.clock()
		roundsPlayed[p] = 0
	end)
	Players.PlayerRemoving:Connect(function(p: Player)
		log(p, "Proto_RoundsPerSession", roundsPlayed[p] or 0, {
			[F1] = ProtoConfig.PlaytestTag, [F2] = "", [F3] = "",
		})
		roundsPlayed[p] = nil
		joinedAt[p] = nil
		firstRoundLogged[p] = nil
	end)
end

return PlaytestTelemetry
```

Note: `AnalyticsService` events record only in **published** games. For Studio and private playtests, the `print` lines are the data. Copy them from the server output into the playtest notes (`13-idea-templates.md`).

---

## 7. Minimal client HUD contract

The client reads three attributes from `ReplicatedStorage`:
- `ProtoPhase` (`Waiting` | `Intermission` | `Round` | `Results`);
- `ProtoPhaseEnds` (server time);
- `ProtoInfo` (minigame name or winners).

It shows them in one `TextLabel`, counting down with `workspace:GetServerTimeNow()`. `HudRemote` (`RemoteEvent`, server → client only) sends `("Banner", message)` for big centred text. The client never sends anything that affects scoring. Greybox UI is fine. If the idea needs a special control (aim, hold-to-charge, guess input), build only that control, mobile-first. Test it on a phone.

## 8. Wiring, playtest protocol, static checks

```lua
--!strict
-- ServerScriptService/Proto/init.server.luau
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RoundManager = require(script.RoundManager)
local PlaytestTelemetry = require(script.PlaytestTelemetry)

local hud = Instance.new("RemoteEvent")
hud.Name = "HudRemote"
hud.Parent = ReplicatedStorage

PlaytestTelemetry.start()
RoundManager.register(require(script.Minigames.Elimination))
RoundManager.register(require(script.Minigames.ScoreRace))
RoundManager.start(hud)
```

Playtest protocol (details in `06` and `07`):
1. **Write the kill criterion before the playtest.** For example: "If the median player plays fewer than 3 rounds, or most rounds end on the timer, we kill or rework."
2. **Test with target-age players on phones,** at least one session without explaining anything. Watch where they hesitate.
3. **Record:**
   - rounds per session;
   - quits mid-round;
   - round end reasons;
   - time to first round;
   - every "again!" or "this is boring", quoted.
4. **Change one number** in `ProtoConfig` per test session. Re-test.
5. **Decide:** build, iterate (once or twice, with a deadline), or kill. Log the decision (`13`).

Static checks:

```
grep -rL "^--!strict" <prototype files>
grep -rnE "\bwait\(|\bspawn\(|\bdelay\(" <prototype files>
grep -rn "OnServerEvent" <prototype files>       # prototype should have none that affect scoring
```

State in the hand-off: the code isn't run in Studio by Claude. It's a greybox for finding the fun, not a launch build.
