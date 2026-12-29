-- Troll shop: developer products anyone can buy, alive or dead. Buyer gets shouted out.
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)
local UI = require(script.Parent.UI)
local Fx = require(script.Parent.Fx)
local Hud = require(script.Parent.Hud)

local player = Players.LocalPlayer
local TrollTest = Net.get("TrollTest")
local TrollUI = {}

local function available(t): boolean
	return t.productId ~= 0 or RunService:IsStudio()
end

function TrollUI.buy(id: string)
	for _, t in Config.TrollProducts do
		if t.id == id then
			if t.productId ~= 0 then
				MarketplaceService:PromptProductPurchase(player, t.productId)
			elseif RunService:IsStudio() then
				TrollTest:FireServer(id)
				Hud.toast("[Studio test] " .. t.name, Color3.fromRGB(255, 200, 80))
			end
		end
	end
end

local openBtn = UI.button({
	AnchorPoint = Vector2.new(0, 0.5),
	Position = UDim2.new(0, 16, 0.35, 64),
	Size = UDim2.fromOffset(120, 54),
	BackgroundColor3 = Color3.fromRGB(230, 60, 60),
	Text = "TROLL",
}, Hud.gui)

local frame = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.5),
	Size = UDim2.fromOffset(520, 470),
	BackgroundColor3 = UI.DARK,
	Visible = false,
	Children = { UI.corner(18), UI.stroke(Color3.fromRGB(230, 60, 60), 3) },
}, Hud.gui)
UI.label({ Position = UDim2.fromScale(0.05, 0.02), Size = UDim2.fromScale(0.6, 0.1), Text = "TROLL SHOP", TextColor3 = Color3.fromRGB(255, 90, 90), TextXAlignment = Enum.TextXAlignment.Left }, frame)
local close = UI.button({
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -12, 0, 12),
	Size = UDim2.fromOffset(44, 44),
	BackgroundColor3 = Color3.fromRGB(90, 90, 110),
	Text = "X",
}, frame)
local list = UI.new("ScrollingFrame", {
	Position = UDim2.fromScale(0.04, 0.14),
	Size = UDim2.fromScale(0.92, 0.83),
	BackgroundTransparency = 1,
	BorderSizePixel = 0,
	ScrollBarThickness = 6,
	AutomaticCanvasSize = Enum.AutomaticSize.Y,
	CanvasSize = UDim2.new(),
	Children = { UI.new("UIListLayout", { Padding = UDim.new(0, 8) }) },
}, frame)

local any = false
for i, t in Config.TrollProducts do
	if available(t) then
		any = true
		local row = UI.new("Frame", {
			LayoutOrder = i,
			Size = UDim2.new(1, -10, 0, 62),
			BackgroundColor3 = Color3.fromRGB(40, 34, 56),
			Children = { UI.corner(12) },
		}, list)
		UI.label({ Position = UDim2.fromOffset(12, 4), Size = UDim2.new(0.6, 0, 0, 30), Text = t.name, TextXAlignment = Enum.TextXAlignment.Left }, row)
		UI.label({ Position = UDim2.fromOffset(12, 34), Size = UDim2.new(0.62, 0, 0, 22), Text = t.desc, Font = UI.FONT_BODY, TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = Color3.fromRGB(200, 200, 215) }, row)
		local b = UI.button({
			AnchorPoint = Vector2.new(1, 0.5),
			Position = UDim2.new(1, -10, 0.5, 0),
			Size = UDim2.fromOffset(120, 44),
			BackgroundColor3 = Color3.fromRGB(60, 200, 90),
			Text = "R$ " .. t.robux,
		}, row)
		b.Activated:Connect(function()
			Fx.play("click")
			TrollUI.buy(t.id)
		end)
	end
end
openBtn.Visible = any

openBtn.Activated:Connect(function()
	Fx.play("click")
	frame.Visible = not frame.Visible
	if frame.Visible then
		UI.pop(frame, 0.85)
	end
end)
close.Activated:Connect(function()
	frame.Visible = false
end)

-- Revive offer right after you get eliminated
local revive = UI.button({
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0.55, 0),
	Size = UDim2.fromOffset(260, 60),
	BackgroundColor3 = Color3.fromRGB(60, 200, 90),
	Text = "REVIVE",
	Visible = false,
}, Hud.gui)
for _, t in Config.TrollProducts do
	if t.id == "REVIVE" then
		revive.Text = "REVIVE  R$ " .. t.robux
	end
end
revive.Activated:Connect(function()
	revive.Visible = false
	TrollUI.buy("REVIVE")
end)

function TrollUI.offerRevive()
	for _, t in Config.TrollProducts do
		if t.id == "REVIVE" and available(t) then
			revive.Visible = true
			UI.pop(revive, 1.3)
			task.delay(6, function()
				revive.Visible = false
			end)
		end
	end
end

function TrollUI.hideRevive()
	revive.Visible = false
end

return TrollUI
