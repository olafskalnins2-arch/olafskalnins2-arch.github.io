-- Trail shop. Server decides everything, this only displays and asks.
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)
local UI = require(script.Parent.UI)
local Fx = require(script.Parent.Fx)
local Hud = require(script.Parent.Hud)

local player = Players.LocalPlayer
local BuyRemote = Net.get("Buy")
local EquipRemote = Net.get("Equip")

local ShopUI = {}

local openBtn = UI.button({
	AnchorPoint = Vector2.new(0, 0.5),
	Position = UDim2.new(0, 16, 0.35, 0),
	Size = UDim2.fromOffset(120, 54),
	BackgroundColor3 = Color3.fromRGB(255, 190, 40),
	Text = "SHOP",
}, Hud.gui)

local frame = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.5),
	Size = UDim2.fromOffset(520, 440),
	BackgroundColor3 = UI.DARK,
	Visible = false,
	Children = { UI.corner(18), UI.stroke(UI.GOLD, 3) },
}, Hud.gui)
UI.label({ Position = UDim2.fromScale(0.05, 0.02), Size = UDim2.fromScale(0.6, 0.1), Text = "TRAILS", TextColor3 = UI.GOLD, TextXAlignment = Enum.TextXAlignment.Left }, frame)
local close = UI.button({
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -12, 0, 12),
	Size = UDim2.fromOffset(44, 44),
	BackgroundColor3 = Color3.fromRGB(230, 60, 60),
	Text = "X",
}, frame)

local list = UI.new("ScrollingFrame", {
	Position = UDim2.fromScale(0.04, 0.15),
	Size = UDim2.fromScale(0.92, 0.68),
	BackgroundTransparency = 1,
	BorderSizePixel = 0,
	ScrollBarThickness = 6,
	AutomaticCanvasSize = Enum.AutomaticSize.Y,
	CanvasSize = UDim2.new(),
	Children = { UI.new("UIListLayout", { Padding = UDim.new(0, 8) }) },
}, frame)

local passBtn
if Config.GAMEPASS_2X_COINS ~= 0 then
	passBtn = UI.button({
		Position = UDim2.fromScale(0.04, 0.86),
		Size = UDim2.fromScale(0.92, 0.11),
		BackgroundColor3 = Color3.fromRGB(60, 200, 90),
		Text = "2X COINS FOREVER",
	}, frame)
	passBtn.Activated:Connect(function()
		MarketplaceService:PromptGamePassPurchase(player, Config.GAMEPASS_2X_COINS)
	end)
end

local rows = {}

local function refresh()
	local p = Hud.profile
	if not p then
		return
	end
	for _, trail in Config.Trails do
		local row = rows[trail.id]
		local owned = p.owned[trail.id] == true
		local equipped = p.equipped == trail.id
		if equipped then
			row.btn.Text = "EQUIPPED"
			row.btn.BackgroundColor3 = Color3.fromRGB(90, 90, 110)
		elseif owned then
			row.btn.Text = "EQUIP"
			row.btn.BackgroundColor3 = Color3.fromRGB(60, 160, 255)
		else
			row.btn.Text = "🪙 " .. trail.price
			row.btn.BackgroundColor3 = if p.coins >= trail.price
				then Color3.fromRGB(60, 200, 90)
				else Color3.fromRGB(120, 60, 60)
		end
	end
	if passBtn then
		passBtn.Visible = not p.has2x
	end
end
ShopUI.refresh = refresh

for i, trail in Config.Trails do
	local row = UI.new("Frame", {
		LayoutOrder = i,
		Size = UDim2.new(1, -10, 0, 58),
		BackgroundColor3 = Color3.fromRGB(40, 34, 56),
		Children = { UI.corner(12) },
	}, list)
	local swatch = UI.new("Frame", {
		Position = UDim2.fromOffset(10, 9),
		Size = UDim2.fromOffset(40, 40),
		BackgroundColor3 = Color3.new(1, 1, 1),
		Children = { UI.corner(20) },
	}, row)
	if trail.color then
		UI.new("UIGradient", { Color = trail.color }, swatch)
	else
		swatch.BackgroundColor3 = Color3.fromRGB(70, 70, 80)
	end
	UI.label({
		Position = UDim2.fromOffset(62, 10),
		Size = UDim2.new(0.5, 0, 0, 38),
		Text = trail.name,
		TextXAlignment = Enum.TextXAlignment.Left,
	}, row)
	local btn = UI.button({
		AnchorPoint = Vector2.new(1, 0.5),
		Position = UDim2.new(1, -10, 0.5, 0),
		Size = UDim2.fromOffset(140, 42),
		BackgroundColor3 = Color3.fromRGB(60, 200, 90),
		Text = "",
	}, row)
	rows[trail.id] = { btn = btn }
	btn.Activated:Connect(function()
		Fx.play("click")
		local p = Hud.profile
		if not p or p.equipped == trail.id then
			return
		end
		local remote = if p.owned[trail.id] then EquipRemote else BuyRemote
		local ok, msg, view = remote:InvokeServer(trail.id)
		if view then
			Hud.setProfile(view)
		end
		Hud.toast(msg or "", if ok then Color3.fromRGB(120, 255, 120) else Color3.fromRGB(255, 100, 100))
		refresh()
	end)
end

local function toggle(open: boolean)
	frame.Visible = open
	if open then
		refresh()
		UI.pop(frame, 0.85)
	end
end
openBtn.Activated:Connect(function()
	Fx.play("click")
	toggle(not frame.Visible)
end)
close.Activated:Connect(function()
	Fx.play("click")
	toggle(false)
end)

function ShopUI.close()
	toggle(false)
end

return ShopUI
