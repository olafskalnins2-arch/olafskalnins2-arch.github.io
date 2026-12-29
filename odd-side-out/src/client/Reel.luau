-- "NEXT ROUND" slot machine: MAP / RULE / EVENT spin and land one by one.
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local UI = require(script.Parent.UI)
local Fx = require(script.Parent.Fx)
local Hud = require(script.Parent.Hud)

local Reel = {}

local panel = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.42),
	Size = UDim2.fromOffset(660, 190),
	BackgroundColor3 = UI.DARK,
	BackgroundTransparency = 0.1,
	Visible = false,
	Children = { UI.corner(18), UI.stroke(UI.GOLD, 3) },
}, Hud.gui)
local title = UI.label({ Position = UDim2.fromScale(0.05, 0.03), Size = UDim2.fromScale(0.9, 0.24), Text = "ROUND 1", TextColor3 = UI.GOLD }, panel)

local mapNames = {}
for _, m in Config.Maps do
	table.insert(mapNames, m.name)
end
local modeNames = {}
for _, m in Config.Modes do
	table.insert(modeNames, m.name)
end
local eventNames = {}
for _, id in Config.EventOrder do
	table.insert(eventNames, Config.Events[id].name)
end

local columns = {}
for i, head in { "MAP", "RULE", "EVENT" } do
	local col = UI.new("Frame", {
		Position = UDim2.fromScale(0.03 + (i - 1) * 0.325, 0.3),
		Size = UDim2.fromScale(0.3, 0.64),
		BackgroundColor3 = Color3.fromRGB(40, 34, 56),
		Children = { UI.corner(12) },
	}, panel)
	UI.label({ Size = UDim2.fromScale(1, 0.3), Text = head, Font = UI.FONT_BODY, TextColor3 = Color3.fromRGB(180, 180, 200) }, col)
	local value = UI.label({ Position = UDim2.fromScale(0.05, 0.32), Size = UDim2.fromScale(0.9, 0.38), Text = "?" }, col)
	local desc = UI.label({ Position = UDim2.fromScale(0.05, 0.72), Size = UDim2.fromScale(0.9, 0.24), Text = "", Font = UI.FONT_BODY }, col)
	UI.new("UIScale", {}, value)
	columns[i] = { value = value, desc = desc }
end

local token = 0
function Reel.show(data)
	token += 1
	local my = token
	panel.Visible = true
	UI.pop(panel, 0.8)
	title.Text = "ROUND " .. data.round .. "  -  " .. data.layout .. " PLATFORMS" .. (if data.golden then "  -  3X COINS" else "")
	local mode = Config.Modes[data.mode]
	local event = Config.Events[data.event]
	local finals = {
		{ data.map, "" },
		{ mode.name, mode.desc },
		{ event.name, event.desc },
	}
	local pools = { mapNames, modeNames, eventNames }
	for i, c in columns do
		c.desc.Text = ""
		c.value.TextColor3 = Color3.new(1, 1, 1)
		task.spawn(function()
			local stopAt = os.clock() + 0.9 + i * 0.45
			local step = 0.05
			while os.clock() < stopAt and my == token do
				local pool = pools[i]
				c.value.Text = pool[math.random(#pool)]
				Fx.play("tick", 1.4 + i * 0.1)
				task.wait(step)
				step = math.min(0.14, step * 1.12)
			end
			if my ~= token then
				return
			end
			c.value.Text = finals[i][1]
			c.desc.Text = finals[i][2]
			c.value.TextColor3 = if i == 2 and data.mode == "MIRROR"
				then Color3.fromRGB(255, 120, 255)
				elseif i == 3 and data.event ~= "NONE" then UI.GOLD
				else Color3.new(1, 1, 1)
			UI.pop(c.value, 1.5)
			Fx.play("go", 0.8 + i * 0.15)
		end)
	end
	task.delay(Config.COUNTDOWN - 0.2, function()
		if my == token then
			panel.Visible = false
		end
	end)
end

return Reel
