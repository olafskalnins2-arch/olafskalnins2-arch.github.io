-- The core loop: intermission -> rounds on the bridge -> winner -> repeat.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local Workspace = game:GetService("Workspace")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)
local Arena = require(script.Parent.Arena)
local Bots = require(script.Parent.Bots)
local DataService = require(script.Parent.DataService)

local Round = {}
Round.phase = "WAITING"
Round.twist = "NONE"
Round.entries = {} -- contestants alive in the current round
Round.Arena = Arena
Round.tryShove = nil :: any -- set by ShoveService
Round.onStatsChanged = nil :: any -- set by Cosmetics

local State = Instance.new("Folder")
State.Name = "GameState"
State.Parent = ReplicatedStorage

local Announce, Effect
local DEFAULT_GRAVITY = Workspace.Gravity

local function now(): number
	return Workspace:GetServerTimeNow()
end

local function setPhase(phase: string, duration: number?)
	Round.phase = phase
	State:SetAttribute("Phase", phase)
	State:SetAttribute("EndsAt", if duration then now() + duration else 0)
end

local function announce(title: string, sub: string?, color: Color3?, duration: number?)
	Announce:FireAllClients(title, sub or "", color or Color3.new(1, 1, 1), duration or 2.5)
end

function Round.getChar(e): Model?
	if e.player then
		return e.player.Character
	end
	return e.bot
end

function Round.getParts(e): (BasePart?, Humanoid?, Model?)
	local c = Round.getChar(e)
	if not c or not c.Parent then
		return nil, nil, nil
	end
	local h = c:FindFirstChildOfClass("Humanoid")
	local r = c:FindFirstChild("HumanoidRootPart") :: BasePart?
	if h and r and h.Health > 0 then
		return r, h, c
	end
	return nil, nil, nil
end

function Round.entryOf(player: Player)
	for _, e in Round.entries do
		if e.player == player then
			return e
		end
	end
	return nil
end

local function present(e): boolean
	return e.isBot or (e.player ~= nil and e.player.Parent == Players)
end

function Round.countSides(): (number, number, { [any]: string })
	local left, right, where = 0, 0, {}
	for _, e in Round.entries do
		local root = Round.getParts(e)
		if root then
			local side = Arena.sideOf(root.Position)
			if side then
				where[e] = side
				if side == "Left" then
					left += 1
				else
					right += 1
				end
			end
		end
	end
	return left, right, where
end

local function aliveCount(): number
	local n = 0
	for _, e in Round.entries do
		if present(e) and Round.getParts(e) then
			n += 1
		end
	end
	return n
end

local function ensureChar(e): boolean
	if Round.getParts(e) then
		return true
	end
	if e.isBot then
		if e.bot then
			e.bot:Destroy()
		end
		e.bot = Bots.spawnModel(e)
		return Round.getParts(e) ~= nil
	end
	local p = e.player
	if not p or p.Parent ~= Players then
		return false
	end
	pcall(function()
		p:LoadCharacter()
	end)
	return Round.getParts(e) ~= nil
end

local function setWalk(speed: number)
	for _, e in Round.entries do
		local _, hum = Round.getParts(e)
		if hum then
			hum.WalkSpeed = speed
		end
	end
end

local function applyTwist(id: string)
	if id == "LOWGRAV" then
		Workspace.Gravity = 75
	end
	setWalk(if id == "SPEED" then 30 else 16)
end

local function resetTwist()
	Workspace.Gravity = DEFAULT_GRAVITY
	setWalk(16)
	Round.twist = "NONE"
	State:SetAttribute("Twist", "NONE")
end

local function setInMatch(entries, value: boolean)
	for _, e in entries do
		if e.player and e.player.Parent then
			e.player:SetAttribute("InMatch", value)
		end
	end
end

-- Kills anything that falls into the void (players in the lobby too).
local function killLoop()
	local acc = 0
	RunService.Heartbeat:Connect(function(dt)
		acc += dt
		if acc < 0.2 then
			return
		end
		acc = 0
		for _, p in Players:GetPlayers() do
			local c = p.Character
			local r = c and c:FindFirstChild("HumanoidRootPart") :: BasePart?
			local h = c and c:FindFirstChildOfClass("Humanoid")
			if r and h and h.Health > 0 and r.Position.Y < Config.Arena.KILL_Y then
				h.Health = 0
				Effect:FireClient(p, "fell")
			end
		end
		local bots = Workspace:FindFirstChild("Bots")
		if bots then
			for _, b in bots:GetChildren() do
				local r = b:FindFirstChild("HumanoidRootPart") :: BasePart?
				local h = b:FindFirstChildOfClass("Humanoid")
				if r and h and h.Health > 0 and r.Position.Y < Config.Arena.KILL_Y then
					h.Health = 0
				end
			end
		end
	end)
end

-- One round. Returns survivors (empty = nobody made it), plus the margin.
local function runRound(roundNum: number, entries)
	local twistId = "NONE"
	if roundNum > 1 then
		twistId = Config.TwistOrder[math.random(#Config.TwistOrder)]
	end
	Round.twist = twistId
	State:SetAttribute("Twist", twistId)
	State:SetAttribute("Round", roundNum)
	State:SetAttribute("LeftCount", 0)
	State:SetAttribute("RightCount", 0)

	Arena.build()
	local placed = {}
	for i, e in entries do
		if ensureChar(e) then
			local root, hum, char = Round.getParts(e)
			if root and hum and char then
				hum.PlatformStand = false
				char:PivotTo(Arena.bridgeSpawn(#placed + 1, #entries))
				root.AssemblyLinearVelocity = Vector3.zero
				root.Anchored = true
				table.insert(placed, e)
			end
		end
	end
	Round.entries = placed
	setInMatch(placed, true)
	State:SetAttribute("Alive", #placed)

	local duration =
		math.max(Config.BRIDGE_TIME_MIN, Config.BRIDGE_TIME_START - (roundNum - 1) * Config.BRIDGE_TIME_STEP)
	setPhase("COUNTDOWN", Config.COUNTDOWN)
	local tw = Config.Twists[twistId]
	if twistId ~= "NONE" then
		announce("ROUND " .. roundNum, "TWIST: " .. tw.name .. " - " .. tw.desc, Color3.fromRGB(255, 120, 255), Config.COUNTDOWN)
	else
		announce("ROUND " .. roundNum, "The side with FEWER players survives", Color3.fromRGB(255, 230, 90), Config.COUNTDOWN)
	end
	task.wait(Config.COUNTDOWN)

	for _, e in placed do
		local root = Round.getParts(e)
		if root then
			root.Anchored = false
			if e.isBot then
				pcall(function()
					root:SetNetworkOwner(nil)
				end)
			end
		end
	end
	applyTwist(twistId)
	setPhase("RUNNING", duration)
	Effect:FireAllClients("go")
	local endsAt = now() + duration
	for _, e in placed do
		if e.isBot then
			task.spawn(Bots.think, e, Round, endsAt)
		end
	end

	-- Live counting: this is the whole mind game.
	local earlyWinner = nil
	while now() < endsAt do
		local left, right = Round.countSides()
		local remaining = endsAt - now()
		local hidden = twistId == "BLIND" and remaining <= Config.HIDDEN_TIME
		Arena.setCounter("Left", if hidden then "?" else tostring(left))
		Arena.setCounter("Right", if hidden then "?" else tostring(right))
		State:SetAttribute("LeftCount", if hidden then -1 else left)
		State:SetAttribute("RightCount", if hidden then -1 else right)
		local alive = aliveCount()
		State:SetAttribute("Alive", alive)
		if remaining <= Config.WARNING_TIME then
			Arena.flash(math.floor(remaining * 4) % 2 == 0)
		end
		if alive <= 1 then
			for _, e in placed do
				if present(e) and Round.getParts(e) then
					earlyWinner = e
				end
			end
			break
		end
		task.wait(0.1)
	end

	if earlyWinner or aliveCount() == 0 then
		setPhase("RESULT")
		task.wait(1)
		return if earlyWinner then { earlyWinner } else {}, 0
	end

	-- Collapse
	setPhase("COLLAPSE")
	Effect:FireAllClients("collapse")
	Arena.collapseBridge()
	task.wait(1.4)

	local left, right, where = Round.countSides()
	Arena.setCounter("Left", tostring(left))
	Arena.setCounter("Right", tostring(right))
	State:SetAttribute("LeftCount", left)
	State:SetAttribute("RightCount", right)

	local fall
	if left == right then
		announce("TIE!", left .. " vs " .. right .. "  -  flipping a coin...", Color3.fromRGB(255, 230, 90), 1.8)
		task.wait(1.8)
		fall = if math.random() < 0.5 then "Left" else "Right"
	else
		fall = if left > right then "Left" else "Right"
	end
	local safe = if fall == "Left" then "Right" else "Left"
	local fallColor = if fall == "Left" then Config.Arena.LEFT_COLOR else Config.Arena.RIGHT_COLOR

	setPhase("RESULT")
	local sub = Config.SideNames.Left .. " " .. left .. "  vs  " .. right .. " " .. Config.SideNames.Right
	if left == 0 or right == 0 then
		sub = "Everyone picked the same side. Nobody survives."
	end
	announce(Config.SideNames[fall] .. " FALLS!", sub, fallColor, 2.6)
	Effect:FireAllClients("drop", fall)
	Arena.dropSide(fall)
	task.wait(2.2)

	local survivors = {}
	for _, e in placed do
		if where[e] == safe and present(e) and Round.getParts(e) then
			table.insert(survivors, e)
		end
	end
	local margin = math.abs(left - right)
	return survivors, margin
end

local function gatherEntries()
	local list = {}
	for _, p in Players:GetPlayers() do
		if DataService.get(p) then
			table.insert(list, { player = p, id = "p" .. p.UserId, name = p.DisplayName })
		end
	end
	for _ = 1, math.max(0, Config.FILL_TO - #list) do
		table.insert(list, Bots.newEntry())
	end
	return list
end

local function realPlayers(entries): number
	local n = 0
	for _, e in entries do
		if e.player then
			n += 1
		end
	end
	return n
end

local function runGame()
	local entries = gatherEntries()
	if realPlayers(entries) == 0 then
		return
	end
	local total = #entries
	State:SetAttribute("Total", total)
	local realCount = realPlayers(entries)
	for _, e in entries do
		if e.player then
			DataService.inc(e.player, "games", 1)
		end
	end

	local current = entries
	local roundNum, replays = 0, 0
	while true do
		local still = {}
		for _, e in current do
			if present(e) then
				table.insert(still, e)
			end
		end
		current = still
		-- Stop when one is left, or when only bots are left (nobody wants to watch bots finish)
		if #current <= 1 or (roundNum > 0 and realPlayers(current) == 0) then
			break
		end
		roundNum += 1
		local survivors, margin = runRound(roundNum, current)
		resetTwist()

		if #survivors == 0 then
			replays += 1
			if replays > Config.MAX_REPLAYS then
				current = {}
				break
			end
			announce("NOBODY SURVIVED", "Replaying the round...", Color3.fromRGB(255, 90, 90), 3)
			task.wait(Config.RESPAWN_TIME + 1)
			roundNum -= 1
		else
			local surviving = {}
			for _, e in survivors do
				surviving[e] = true
			end
			local place = #survivors + 1
			for _, e in current do
				if not surviving[e] and e.player and e.player.Parent then
					e.player:SetAttribute("InMatch", false)
					Effect:FireClient(e.player, "eliminated", { place = place, total = total, margin = margin })
				end
			end
			for _, e in survivors do
				if e.player then
					DataService.inc(e.player, "rounds", 1)
					local got = DataService.addCoins(e.player, Config.REWARD_SURVIVE * roundNum)
					Effect:FireClient(e.player, "survived", { coins = got, left = #survivors })
				end
			end
			current = survivors
		end
	end

	-- Results
	setPhase("GAMEOVER", Config.WIN_CELEBRATION)
	local winner = if #current == 1 then current[1] else nil
	for _, e in entries do
		local p = e.player
		if p and p.Parent and DataService.get(p) then
			local d = DataService.get(p)
			DataService.addCoins(p, Config.REWARD_PLAY)
			if e == winner then
				d.wins += 1
				d.streak += 1
				d.bestStreak = math.max(d.bestStreak, d.streak)
				local got = DataService.addCoins(p, Config.REWARD_WIN + Config.REWARD_WIN_PER_PLAYER * (realCount - 1))
				Effect:FireClient(p, "youWin", { coins = got, streak = d.streak })
			else
				d.streak = 0
			end
			DataService.push(p)
			if Round.onStatsChanged then
				Round.onStatsChanged(p)
			end
		end
	end
	if winner then
		announce(winner.name .. " WINS!", "Last one standing of " .. total, Color3.fromRGB(255, 215, 60), 4)
		local root = Round.getParts(winner)
		Effect:FireAllClients("win", { name = winner.name, pos = if root then root.Position else nil })
	elseif #current > 1 then
		announce("THE BOTS TOOK IT", "Every human got eliminated. Next match soon!", Color3.fromRGB(255, 90, 90), 4)
	else
		announce("NO WINNER", "The bridge took everyone", Color3.fromRGB(255, 90, 90), 4)
	end
	task.wait(Config.WIN_CELEBRATION)
end

local function cleanup()
	resetTwist()
	setInMatch(Round.entries, false)
	for _, p in Players:GetPlayers() do
		p:SetAttribute("InMatch", false)
	end
	-- Everyone still standing in the arena goes back to the lobby
	for _, e in Round.entries do
		if e.player and e.player.Parent then
			pcall(function()
				e.player:LoadCharacter()
			end)
		end
	end
	Round.entries = {}
	Arena.clear()
	local bots = Workspace:FindFirstChild("Bots")
	if bots then
		bots:ClearAllChildren()
	end
end

function Round.run()
	Announce = Net.get("Announce")
	Effect = Net.get("Effect")
	Players.RespawnTime = Config.RESPAWN_TIME
	killLoop()

	local first = true
	while true do
		while #Players:GetPlayers() == 0 do
			setPhase("WAITING")
			task.wait(1)
		end
		local t = if first then Config.FIRST_INTERMISSION else Config.INTERMISSION
		first = false
		State:SetAttribute("Round", 0)
		setPhase("INTERMISSION", t)
		task.wait(t)
		local ok, err = pcall(runGame)
		if not ok then
			warn("[Round] game crashed:", err)
		end
		cleanup()
	end
end

return Round
