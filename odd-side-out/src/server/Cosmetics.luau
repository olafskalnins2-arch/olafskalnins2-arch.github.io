-- Trails shop + overhead rank tag (name, rank, win streak).
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)
local DataService = require(script.Parent.DataService)

local Cosmetics = {}
local lastRequest: { [Player]: number } = {}

local function applyTrail(player: Player)
	local char = player.Character
	local d = DataService.get(player)
	local root = char and char:FindFirstChild("HumanoidRootPart")
	if not root or not d then
		return
	end
	local old = root:FindFirstChild("CosmeticTrail")
	if old then
		old:Destroy()
	end
	for _, n in { "TrailA0", "TrailA1" } do
		local a = root:FindFirstChild(n)
		if a then
			a:Destroy()
		end
	end
	local trail = Config.getTrail(d.equipped)
	if not trail or not trail.color then
		return
	end
	local a0 = Instance.new("Attachment")
	a0.Name = "TrailA0"
	a0.Position = Vector3.new(0, 0.9, 0)
	a0.Parent = root
	local a1 = Instance.new("Attachment")
	a1.Name = "TrailA1"
	a1.Position = Vector3.new(0, -0.9, 0)
	a1.Parent = root
	local t = Instance.new("Trail")
	t.Name = "CosmeticTrail"
	t.Attachment0 = a0
	t.Attachment1 = a1
	t.Color = trail.color
	t.Lifetime = 0.45
	t.LightEmission = 0.6
	t.Transparency = NumberSequence.new(0.1, 1)
	t.WidthScale = NumberSequence.new(1, 0.2)
	t.Parent = root
end

local function applyTag(player: Player)
	local char = player.Character
	local d = DataService.get(player)
	local head = char and char:FindFirstChild("Head")
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	if not head or not hum or not d then
		return
	end
	hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
	local old = head:FindFirstChild("RankTag")
	if old then
		old:Destroy()
	end
	local rank = Config.getRank(d.wins)
	local bb = Instance.new("BillboardGui")
	bb.Name = "RankTag"
	bb.Size = UDim2.fromOffset(200, 54)
	bb.StudsOffset = Vector3.new(0, 2.6, 0)
	bb.MaxDistance = 80
	bb.LightInfluence = 0
	local name = Instance.new("TextLabel")
	name.Size = UDim2.fromScale(1, 0.55)
	name.BackgroundTransparency = 1
	name.Font = Enum.Font.FredokaOne
	name.TextScaled = true
	name.TextColor3 = Color3.new(1, 1, 1)
	name.TextStrokeTransparency = 0.3
	name.Text = player.DisplayName
	name.Parent = bb
	local sub = Instance.new("TextLabel")
	sub.Position = UDim2.fromScale(0, 0.55)
	sub.Size = UDim2.fromScale(1, 0.45)
	sub.BackgroundTransparency = 1
	sub.Font = Enum.Font.GothamBlack
	sub.TextScaled = true
	sub.TextColor3 = rank.color
	sub.TextStrokeTransparency = 0.3
	sub.Text = rank.name .. (if d.streak >= 2 then "  🔥" .. d.streak else "")
	sub.Parent = bb
	bb.Parent = head
end

function Cosmetics.refresh(player: Player)
	applyTrail(player)
	applyTag(player)
end

local function rateLimited(player: Player): boolean
	local t = os.clock()
	if lastRequest[player] and t - lastRequest[player] < 0.3 then
		return true
	end
	lastRequest[player] = t
	return false
end

function Cosmetics.init(Round)
	Round.onStatsChanged = Cosmetics.refresh

	local function hook(player: Player)
		player.CharacterAdded:Connect(function(char)
			char:WaitForChild("HumanoidRootPart", 10)
			char:WaitForChild("Head", 10)
			Cosmetics.refresh(player)
		end)
		if player.Character then
			Cosmetics.refresh(player)
		end
	end
	Players.PlayerAdded:Connect(hook)
	for _, p in Players:GetPlayers() do
		hook(p)
	end
	DataService.Loaded:Connect(function(player)
		Cosmetics.refresh(player)
	end)
	Players.PlayerRemoving:Connect(function(player)
		lastRequest[player] = nil
	end)

	Net.get("Buy").OnServerInvoke = function(player, id)
		if rateLimited(player) or type(id) ~= "string" then
			return false, "Slow down", nil
		end
		local d = DataService.get(player)
		local trail = Config.getTrail(id)
		if not d or not trail then
			return false, "Unknown item", nil
		end
		if d.owned[id] then
			return false, "Already owned", DataService.publicView(player)
		end
		if d.coins < trail.price then
			return false, "Need " .. (trail.price - d.coins) .. " more coins", DataService.publicView(player)
		end
		d.coins -= trail.price
		d.owned[id] = true
		d.equipped = id
		DataService.push(player)
		applyTrail(player)
		return true, "Bought " .. trail.name .. "!", DataService.publicView(player)
	end

	Net.get("Equip").OnServerInvoke = function(player, id)
		if rateLimited(player) or type(id) ~= "string" then
			return false, "Slow down", nil
		end
		local d = DataService.get(player)
		if not d or not d.owned[id] or not Config.getTrail(id) then
			return false, "Not owned", nil
		end
		d.equipped = id
		DataService.push(player)
		applyTrail(player)
		return true, "Equipped", DataService.publicView(player)
	end
end

return Cosmetics
