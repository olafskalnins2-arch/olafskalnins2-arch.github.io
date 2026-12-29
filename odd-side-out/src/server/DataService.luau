-- Player data: retry, session lock, autosave, BindToClose, daily reward, 2x pass.
local DataStoreService = game:GetService("DataStoreService")
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)

local STORE_NAME = "OddSideOut_v1"
local LOCK_EXPIRE = 180
local AUTOSAVE = 60

local DEFAULT = {
	coins = 0,
	wins = 0,
	games = 0,
	rounds = 0,
	streak = 0,
	bestStreak = 0,
	owned = { None = true },
	equipped = "None",
	lastDaily = 0,
	dailyDay = 0,
}

local DataService = {}
local profiles: { [Player]: any } = {}
local meta: { [Player]: { noSave: boolean, has2x: boolean } } = {}
local loadedSignal = Instance.new("BindableEvent")
DataService.Loaded = loadedSignal.Event -- (player, data)

local store = nil
local winsStore = nil
pcall(function()
	store = DataStoreService:GetDataStore(STORE_NAME)
	winsStore = DataStoreService:GetOrderedDataStore(STORE_NAME .. "_Wins")
end)
DataService.winsStore = function()
	return winsStore
end

local DataRemote

local function deepCopy(t: any): any
	if type(t) ~= "table" then
		return t
	end
	local out = {}
	for k, v in t do
		out[k] = deepCopy(v)
	end
	return out
end

local function reconcile(data: any)
	for k, v in DEFAULT do
		if data[k] == nil then
			data[k] = deepCopy(v)
		end
	end
	data.owned.None = true
end

local function keyOf(player: Player): string
	return "u_" .. player.UserId
end

local function publicView(player: Player)
	local d = profiles[player]
	if not d then
		return nil
	end
	local m = meta[player]
	return {
		coins = d.coins,
		wins = d.wins,
		games = d.games,
		rounds = d.rounds,
		streak = d.streak,
		bestStreak = d.bestStreak,
		owned = table.clone(d.owned),
		equipped = d.equipped,
		dailyDay = d.dailyDay,
		has2x = m and m.has2x or false,
		noSave = m and m.noSave or false,
	}
end
DataService.publicView = publicView

local function updateLeaderstats(player: Player)
	local d = profiles[player]
	local ls = player:FindFirstChild("leaderstats")
	if not d or not ls then
		return
	end
	(ls :: any).Wins.Value = d.wins;
	(ls :: any).Coins.Value = d.coins
end

function DataService.push(player: Player)
	updateLeaderstats(player)
	local view = publicView(player)
	if view then
		DataRemote:FireClient(player, view)
	end
end

function DataService.get(player: Player)
	return profiles[player]
end

function DataService.multiplier(player: Player): number
	local m = meta[player]
	return if m and m.has2x then 2 else 1
end

function DataService.addCoins(player: Player, amount: number, raw: boolean?): number
	local d = profiles[player]
	if not d then
		return 0
	end
	local total = if raw then amount else amount * DataService.multiplier(player)
	d.coins += total
	DataService.push(player)
	return total
end

function DataService.inc(player: Player, field: string, n: number)
	local d = profiles[player]
	if d then
		d[field] = (d[field] or 0) + n
	end
end

local function save(player: Player, release: boolean)
	local d = profiles[player]
	local m = meta[player]
	if not d or not store or (m and m.noSave) then
		return
	end
	local copy = deepCopy(d)
	for attempt = 1, 4 do
		local ok, err = pcall(function()
			store:UpdateAsync(keyOf(player), function(old)
				if old and old.lock and old.lock.job ~= game.JobId and os.time() - old.lock.t < LOCK_EXPIRE then
					return nil -- another server owns this profile now, never overwrite it
				end
				copy.lock = if release then nil else { job = game.JobId, t = os.time() }
				return copy
			end)
		end)
		if ok then
			break
		end
		warn("[Data] save failed", player.Name, attempt, err)
		task.wait(attempt * 2)
	end
	if winsStore and d.wins > 0 then
		pcall(function()
			winsStore:SetAsync(tostring(player.UserId), d.wins)
		end)
	end
end

local function giveDaily(player: Player, d: any)
	local today = os.time() // 86400
	if d.lastDaily >= today then
		return
	end
	if d.lastDaily == today - 1 then
		d.dailyDay = math.min(d.dailyDay + 1, 7)
	else
		d.dailyDay = 1
	end
	d.lastDaily = today
	local amount = Config.DAILY_BASE * d.dailyDay
	d.coins += amount
	task.delay(4, function()
		if player.Parent then
			Net.get("Effect"):FireClient(player, "daily", { day = d.dailyDay, amount = amount })
		end
	end)
end

local function load(player: Player)
	local data = nil
	local noSave = false
	if store then
		for attempt = 1, 5 do
			local ok, result = pcall(function()
				return store:UpdateAsync(keyOf(player), function(old)
					old = old or deepCopy(DEFAULT)
					local lock = old.lock
					if lock and lock.job ~= game.JobId and os.time() - lock.t < LOCK_EXPIRE and attempt < 5 then
						return nil -- still locked by another server, wait and retry
					end
					old.lock = { job = game.JobId, t = os.time() }
					return old
				end)
			end)
			if ok and result and result.lock and result.lock.job == game.JobId then
				data = result
				break
			end
			if not ok then
				warn("[Data] load failed", player.Name, attempt, result)
			end
			task.wait(attempt * 1.5)
			if player.Parent ~= Players then
				return
			end
		end
	end
	if not data then
		data = deepCopy(DEFAULT)
		noSave = true -- never overwrite real data with a blank profile
		warn("[Data] using temporary profile for", player.Name)
	end
	data.lock = nil
	reconcile(data)

	if player.Parent ~= Players then
		if not noSave then
			profiles[player] = data
			meta[player] = { noSave = false, has2x = false }
			save(player, true)
			profiles[player] = nil
			meta[player] = nil
		end
		return
	end

	local has2x = false
	if Config.GAMEPASS_2X_COINS ~= 0 then
		pcall(function()
			has2x = MarketplaceService:UserOwnsGamePassAsync(player.UserId, Config.GAMEPASS_2X_COINS)
		end)
	end

	profiles[player] = data
	meta[player] = { noSave = noSave, has2x = has2x }
	giveDaily(player, data)

	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	local wins = Instance.new("IntValue")
	wins.Name = "Wins"
	wins.Parent = ls
	local coins = Instance.new("IntValue")
	coins.Name = "Coins"
	coins.Parent = ls
	ls.Parent = player

	DataService.push(player)
	loadedSignal:Fire(player, data)
end

function DataService.init()
	DataRemote = Net.get("Data")
	Net.get("GetData").OnServerInvoke = function(player)
		return publicView(player)
	end

	Players.PlayerAdded:Connect(load)
	for _, p in Players:GetPlayers() do
		task.spawn(load, p)
	end
	Players.PlayerRemoving:Connect(function(player)
		save(player, true)
		profiles[player] = nil
		meta[player] = nil
	end)

	MarketplaceService.PromptGamePassPurchaseFinished:Connect(function(player, passId, bought)
		if bought and passId == Config.GAMEPASS_2X_COINS and meta[player] then
			meta[player].has2x = true
			DataService.push(player)
		end
	end)

	task.spawn(function()
		while true do
			task.wait(AUTOSAVE)
			for player in profiles do
				task.spawn(save, player, false)
			end
		end
	end)

	game:BindToClose(function()
		local pending = 0
		for player in profiles do
			pending += 1
			task.spawn(function()
				save(player, true)
				pending -= 1
			end)
		end
		local start = os.clock()
		while pending > 0 and os.clock() - start < 25 do
			task.wait(0.1)
		end
	end)
end

return DataService
