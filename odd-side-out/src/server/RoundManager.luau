-- The core loop. Same game every round (pick a platform, survive), but every round
-- rolls a new MAP + MODE + EVENT, revealed on a slot-machine reel.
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
Round.mode = "CLASSIC"
Round.event = "NONE"
Round.layout = 2
Round.countsHidden = false
Round.entries = {} -- contestants alive in the current round
Round.Arena = Arena
Round.tryShove = nil :: any -- set by ShoveService
Round.onStatsChanged = nil :: any -- set by Cosmetics

local State = Instance.new("Folder")
State.Name = "GameState"
State.Parent = ReplicatedStorage

local Announce, Effect
local DEFAULT_GRAVITY = Workspace.Gravity
local currentMap = Config.Maps[1]
local fakeUntil = 0 -- LIAR troll: screens lie until this time
local goldenNext = false -- GOLDEN troll: next round pays 3x
local trollQueue = {} -- trolls waiting for a running round
local matchEntries = {} -- everyone who started this match
local pendingRevive = {} -- [Player] = true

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

-- Shuffle bags: every item once before any repeats, so the full cycle shows in ~15 min.
local function newBag(items)
	local bag = { items = items, left = {} }
	function bag.next(skip: { [string]: boolean }?)
		if #bag.left == 0 then
			bag.left = table.clone(bag.items)
		end
		for _ = 1, #bag.left do
			local idx = math.random(#bag.left)
			local pick = bag.left[idx]
			local key = if type(pick) == "table" then pick.id else pick
			if not (skip and skip[key]) or #bag.left == 1 then
				table.remove(bag.left, idx)
				return pick
			end
		end
		return table.remove(bag.left, 1)
	end
	return bag
end
local mapBag = newBag(Config.Maps)
local eventBag = newBag(Config.EventOrder)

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

-- Live count per platform, plus where everyone is.
function Round.countPlatforms(): ({ number }, { [any]: number })
	local counts, where = {}, {}
	for i = 1, Round.layout do
		counts[i] = 0
	end
	for _, e in Round.entries do
		local root = Round.getParts(e)
		if root then
			local i = Arena.platformOf(root.Position)
			if i then
				where[e] = i
				counts[i] += 1
			end
		end
	end
	return counts, where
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

local function baseGravity(): number
	return currentMap.gravity or DEFAULT_GRAVITY
end

local function applyEvent(id: string)
	Workspace.Gravity = if id == "LOWGRAV" then 70 else baseGravity()
	setWalk(if id == "SPEED" then 30 else 16)
	if id == "BLACKOUT" then
		Arena.setBlackout(true, currentMap)
	end
end

local function resetEvent()
	Workspace.Gravity = DEFAULT_GRAVITY
	setWalk(16)
	Arena.setBlackout(false, currentMap)
	Round.event = "NONE"
	Round.countsHidden = false
	State:SetAttribute("Event", "NONE")
	State:SetAttribute("Golden", false)
end

local function setInMatch(entries, value: boolean)
	for _, e in entries do
		if e.player and e.player.Parent then
			e.player:SetAttribute("InMatch", value)
		end
	end
end

-- Push everyone the same way. Clients move themselves, bots are pushed here.
local function windGust(force: number)
	local a = math.random() * math.pi * 2
	local dir = Vector3.new(math.cos(a), 0, math.sin(a))
	Effect:FireAllClients("wind", { dir = dir, force = force })
	for _, e in Round.entries do
		if e.isBot then
			local root = Round.getParts(e)
			if root then
				root.AssemblyLinearVelocity += dir * force + Vector3.new(0, 8, 0)
			end
		end
	end
end

local function swapTwo(): (string?, string?)
	local alive = {}
	for _, e in Round.entries do
		if Round.getParts(e) then
			table.insert(alive, e)
		end
	end
	if #alive < 2 then
		return nil, nil
	end
	local a = table.remove(alive, math.random(#alive))
	local b = table.remove(alive, math.random(#alive))
	local ra, _, ca = Round.getParts(a)
	local rb, _, cb = Round.getParts(b)
	if not (ra and rb and ca and cb) then
		return nil, nil
	end
	local cfA, cfB = ra.CFrame, rb.CFrame
	ca:PivotTo(cfB)
	cb:PivotTo(cfA)
	Effect:FireAllClients("swap", { a = cfA.Position, b = cfB.Position })
	return a.name, b.name
end

-- Runs a troll now. Only called while a round is RUNNING.
local function runTroll(id: string, buyerName: string)
	if id == "EARTHQUAKE" then
		Arena.crumble(5)
		Effect:FireAllClients("quake")
		announce(buyerName .. " BOUGHT EARTHQUAKE!", "Watch your step", Color3.fromRGB(255, 160, 40), 2)
	elseif id == "WIND" then
		windGust(70)
		announce(buyerName .. " BOUGHT WIND BLAST!", "Hold on!", Color3.fromRGB(160, 220, 255), 2)
	elseif id == "SWAP" then
		local a, b = swapTwo()
		if a then
			announce(buyerName .. " BOUGHT SWAP!", a .. " <-> " .. b, Color3.fromRGB(200, 120, 255), 2)
		end
	elseif id == "LIAR" then
		fakeUntil = now() + 4
		announce(buyerName .. " BOUGHT FAKE COUNTS!", "Don't trust the screens", Color3.fromRGB(255, 80, 80), 2)
	end
end

-- Called by TrollService after a purchase. Returns false only if it cannot ever apply.
function Round.troll(id: string, buyer: Player): boolean
	local name = buyer.DisplayName
	if id == "GOLDEN" then
		goldenNext = true
		announce(name .. " BOUGHT A GOLDEN ROUND!", "Next round pays 3x coins to EVERYONE", Color3.fromRGB(255, 215, 60), 3)
		return true
	elseif id == "REVIVE" then
		local wasIn = false
		for _, e in matchEntries do
			if e.player == buyer then
				wasIn = true
			end
		end
		if wasIn and not Round.entryOf(buyer) and Round.phase ~= "INTERMISSION" and Round.phase ~= "WAITING" and Round.phase ~= "GAMEOVER" then
			pendingRevive[buyer] = true
			Effect:FireClient(buyer, "reviveQueued")
		else
			-- Could not revive: pay coins instead so the purchase is never wasted
			DataService.addCoins(buyer, Config.REVIVE_FALLBACK_COINS, true)
		end
		return true
	end
	if Round.phase == "RUNNING" then
		runTroll(id, name)
	else
		table.insert(trollQueue, { id = id, name = name })
		Effect:FireClient(buyer, "trollQueued", id)
	end
	return true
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

local HARD_FIRST = { BLIND = true, LIAR = true, BLACKOUT = true }

-- One round. Returns survivors (empty = nobody made it), plus the margin.
local function runRound(roundNum: number, entries)
	-- Roll the round
	currentMap = mapBag.next()
	local alive = #entries
	local layout = Config.layoutFor(alive)
	local mode = "CLASSIC"
	if roundNum > 1 and alive >= 5 and Round.mode ~= "MIRROR" and math.random() < Config.MIRROR_CHANCE then
		mode = "MIRROR"
	end
	local event = eventBag.next(if roundNum == 1 then HARD_FIRST else nil)
	local golden = event == "GOLDEN" or goldenNext
	goldenNext = false

	Round.layout = layout
	Round.mode = mode
	Round.event = event
	State:SetAttribute("Round", roundNum)
	State:SetAttribute("Layout", layout)
	State:SetAttribute("Mode", mode)
	State:SetAttribute("Event", event)
	State:SetAttribute("Map", currentMap.name)
	State:SetAttribute("Golden", golden)
	for i = 1, 4 do
		State:SetAttribute("Count" .. i, 0)
	end

	Arena.applyMap(currentMap)
	Arena.build(layout, currentMap)
	local placed = {}
	for _, e in entries do
		if ensureChar(e) then
			local root, hum, char = Round.getParts(e)
			if root and hum and char then
				hum.PlatformStand = false
				char:PivotTo(Arena.hubSpawn(#placed + 1, #entries))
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
	Effect:FireAllClients("reel", {
		round = roundNum,
		map = currentMap.name,
		mode = mode,
		event = event,
		layout = layout,
		golden = golden,
	})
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
	applyEvent(event)
	setPhase("RUNNING", duration)
	Effect:FireAllClients("go")
	local endsAt = now() + duration
	for _, e in placed do
		if e.isBot then
			task.spawn(Bots.think, e, Round, endsAt)
		end
	end

	-- Queued trolls fire 2 s into the round
	task.delay(2, function()
		while #trollQueue > 0 and Round.phase == "RUNNING" do
			local t = table.remove(trollQueue, 1)
			runTroll(t.id, t.name)
			task.wait(1.2)
		end
	end)

	local nextGust = now() + 2.5
	local nextCrumble = now() + 3
	local earlyWinner = nil
	while now() < endsAt do
		local counts = Round.countPlatforms()
		local remaining = endsAt - now()
		local hidden = event == "BLIND" and remaining <= Config.HIDDEN_TIME
		local lying = (event == "LIAR" and remaining <= 4) or now() < fakeUntil
		Round.countsHidden = hidden
		for i = 1, layout do
			local shown = counts[i]
			if lying then
				shown = math.random(0, math.max(3, alive // 2))
			end
			Arena.setCount(i, if hidden then "?" else tostring(shown))
			State:SetAttribute("Count" .. i, if hidden then -1 else shown)
		end
		if event == "WIND" and now() >= nextGust then
			nextGust = now() + 3 + math.random() * 1.5
			windGust(45)
		end
		if event == "CRUMBLE" and now() >= nextCrumble then
			nextCrumble = now() + 1.6
			Arena.crumble(2)
		end
		local left = aliveCount()
		State:SetAttribute("Alive", left)
		if remaining <= Config.WARNING_TIME then
			Arena.flash(math.floor(remaining * 4) % 2 == 0)
		end
		if left <= 1 then
			for _, e in placed do
				if present(e) and Round.getParts(e) then
					earlyWinner = e
				end
			end
			break
		end
		task.wait(0.1)
	end
	Round.countsHidden = false

	if earlyWinner or aliveCount() == 0 then
		setPhase("RESULT")
		task.wait(1)
		return if earlyWinner then { earlyWinner } else {}, 0, golden
	end

	-- Collapse, then the snapshot decides
	setPhase("COLLAPSE")
	Effect:FireAllClients("collapse")
	Arena.collapseBridge()
	task.wait(1.4)
	if event == "BLACKOUT" then
		Arena.setBlackout(false, currentMap)
	end

	local counts, where = Round.countPlatforms()
	local occupied = {}
	for i = 1, layout do
		Arena.setCount(i, tostring(counts[i]))
		State:SetAttribute("Count" .. i, counts[i])
		if counts[i] > 0 then
			table.insert(occupied, i)
		end
	end
	if #occupied == 0 then
		setPhase("RESULT")
		return {}, 0, golden
	end

	-- Which platforms fall
	local target = counts[occupied[1]]
	for _, i in occupied do
		target = if mode == "MIRROR" then math.min(target, counts[i]) else math.max(target, counts[i])
	end
	local falling = {}
	for _, i in occupied do
		if counts[i] == target then
			table.insert(falling, i)
		end
	end
	if #falling == #occupied and #occupied > 1 then
		announce("TIE!", "Picking one at random...", Color3.fromRGB(255, 230, 90), 1.6)
		task.wait(1.6)
		falling = { falling[math.random(#falling)] }
	end
	local fallSet = {}
	for _, i in falling do
		fallSet[i] = true
	end

	setPhase("RESULT")
	local names = {}
	for _, i in falling do
		table.insert(names, Config.Platforms[i].name)
	end
	local sub = mode == "MIRROR" and "Mirror round: the LEAST crowded fell" or "The MOST crowded fell"
	if #occupied == 1 then
		sub = "Everyone picked the same platform. Nobody survives."
	end
	announce(table.concat(names, " + ") .. " FALLS!", sub, Config.Platforms[falling[1]].color, 2.6)
	Effect:FireAllClients("drop", falling)
	-- Empty platforms drop too: everything but the safe ones goes
	local dropList = {}
	for i = 1, layout do
		if fallSet[i] or counts[i] == 0 then
			table.insert(dropList, i)
		end
	end
	Arena.dropPlatforms(dropList)
	task.wait(2.2)

	local survivors = {}
	for _, e in placed do
		local i = where[e]
		if i and not fallSet[i] and present(e) and Round.getParts(e) then
			table.insert(survivors, e)
		end
	end
	local safeCount = #survivors
	local margin = math.abs(target - safeCount)
	return survivors, margin, golden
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
	matchEntries = entries
	pendingRevive = {}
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
		-- Revives bought since the last round jump back in
		for player in pendingRevive do
			if player.Parent == Players then
				for _, e in matchEntries do
					if e.player == player then
						table.insert(still, e)
						announce(player.DisplayName .. " REVIVED!", "Bought a second chance", Color3.fromRGB(120, 255, 160), 2)
					end
				end
			end
		end
		pendingRevive = {}
		current = still
		-- Stop when one is left, or when only bots are left
		if #current <= 1 or (roundNum > 0 and realPlayers(current) == 0) then
			break
		end
		roundNum += 1
		local survivors, margin, golden = runRound(roundNum, current)
		resetEvent()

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
					Effect:FireClient(e.player, "eliminated", { place = place, total = total, margin = margin, canRevive = #survivors >= 2 })
				end
			end
			for _, e in survivors do
				if e.player then
					DataService.inc(e.player, "rounds", 1)
					local mult = if golden then 3 else 1
					local got = DataService.addCoins(e.player, Config.REWARD_SURVIVE * roundNum * mult)
					Effect:FireClient(e.player, "survived", { coins = got, left = #survivors })
				end
			end
			current = survivors
		end
	end

	-- Unused revives become coins
	for player in pendingRevive do
		if player.Parent then
			DataService.addCoins(player, Config.REVIVE_FALLBACK_COINS, true)
		end
	end
	pendingRevive = {}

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
	resetEvent()
	trollQueue = {}
	matchEntries = {}
	for _, p in Players:GetPlayers() do
		p:SetAttribute("InMatch", false)
	end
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
