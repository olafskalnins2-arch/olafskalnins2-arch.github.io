--!strict
local RS = game:GetService("ReplicatedStorage")
local RunSvc = game:GetService("RunService")
local Players = game:GetService("Players")
local Names = require(RS.Shared.Remotes)
local Config = require(RS.Shared.Config)
local F = require(RS.Shared.Formulas)
local Roll = require(RS.Shared.Roll)
local Data = require(script.Parent.Data)
local Run = require(script.Parent.RunService)

local remotes: { [string]: RemoteEvent } = {}
for _, n in Names do
	local r = Instance.new("RemoteEvent"); r.Name = n; r.Parent = RS; remotes[n] = r
end

-- simple per-player rate limit
local last: { [Player]: { [string]: number } } = {}
local function limited(p: Player, key: string, gap: number): boolean
	local t = os.clock(); last[p] = last[p] or {}
	if t - (last[p][key] or 0) < gap then return true end
	last[p][key] = t; return false
end
Players.PlayerRemoving:Connect(function(p) last[p] = nil end)

local function snapshot(p: Player) local pr = Data.get(p); if pr then remotes.State:FireClient(p, pr) end end

local function send(kind: string, payload: any)
	if kind == "RunUpdate" then remotes.RunUpdate:FireClient(payload[1], payload[2])
	end
end

remotes.StartRun.OnServerEvent:Connect(function(p)
	if limited(p, "start", 1) then return end
	Run.start(p, function(k, d) if k == "RunStarted" then remotes.StartRun:FireClient(p, d) end end)
end)
remotes.Steer.OnServerEvent:Connect(function(p, dir) Run.steer(p, dir) end)

Run.onEnded = function(p, dist)
	local pr = Data.get(p); if not pr then return end
	pr.bestDistance = math.max(pr.bestDistance, dist)
	local ti = F.giftTierFor(dist)
	local made = {}
	for _ = 1, F.giftCountFor(dist) do
		table.insert(pr.gifts, { id = Data.newId(pr), tier = Config.GiftTiers[ti].name, tierIndex = ti })
		table.insert(made, Config.GiftTiers[ti].name)
	end
	remotes.RunEnded:FireClient(p, { distance = dist, gifts = made })
	snapshot(p)
end

-- Open: server rolls, deletes gift, adds item. Client only animates (3 shakes -> reveal).
remotes.OpenGift.OnServerEvent:Connect(function(p, giftId)
	if typeof(giftId) ~= "number" or limited(p, "open", 0.5) then return end
	local pr = Data.get(p); if not pr then return end
	for i, g in pr.gifts do
		if g.id == giftId then
			table.remove(pr.gifts, i)
			local res = Roll.open(g.tierIndex, Random.new())
			local item = { id = Data.newId(pr), name = res.name, rarity = res.rarity, mutation = res.mutation,
				income = F.incomePerSec(res.baseIncome, res.mult), slot = nil }
			table.insert(pr.items, item)
			remotes.GiftResult:FireClient(p, { item = item, tier = res.tier })
			snapshot(p); return
		end
	end
end)

remotes.Upgrade.OnServerEvent:Connect(function(p, stat)
	if typeof(stat) ~= "string" or limited(p, "up", 0.2) then return end
	local pr = Data.get(p); local def = (Config.Sleigh :: any)[stat]
	if not pr or not def then return end
	local lv = pr.levels[stat]
	if lv >= def.max then return end
	local cost = F.upgradeCost(stat, lv)
	if pr.cash < cost then return end
	pr.cash -= cost; pr.levels[stat] = lv + 1; snapshot(p)
end)

remotes.Place.OnServerEvent:Connect(function(p, itemId, slot)
	if typeof(itemId) ~= "number" or typeof(slot) ~= "number" or slot % 1 ~= 0 then return end
	local pr = Data.get(p); if not pr or slot < 1 or slot > pr.slots then return end
	for _, it in pr.items do if it.slot == slot then return end end -- occupied
	for _, it in pr.items do if it.id == itemId then it.slot = slot; snapshot(p); return end end
end)

remotes.Sell.OnServerEvent:Connect(function(p, itemId)
	if typeof(itemId) ~= "number" then return end
	local pr = Data.get(p); if not pr then return end
	for i, it in pr.items do
		if it.id == itemId then
			pr.cash += math.floor(it.income * Config.Sell.incomeSecondsValue)
			table.remove(pr.items, i); snapshot(p); return
		end
	end
end)

-- Passive income: 1 tick/s, only PLACED items pay. Sim loop at Heartbeat.
local acc = 0
RunSvc.Heartbeat:Connect(function(dt)
	Run.step(dt, send)
	acc += dt
	if acc >= 1 then
		acc -= 1
		for _, p in Players:GetPlayers() do
			local pr = Data.get(p)
			if pr then
				local inc = 0
				for _, it in pr.items do if it.slot then inc += it.income end end
				if inc > 0 then pr.cash += inc; snapshot(p) end
			end
		end
	end
end)
