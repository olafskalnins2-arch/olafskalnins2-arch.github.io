-- HUD: phase + timer, live side counts, announcements, coins, toasts, tutorial.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local Workspace = game:GetService("Workspace")

local Config = require(ReplicatedStorage.Shared.Config)
local UI = require(script.Parent.UI)
local Fx = require(script.Parent.Fx)

local player = Players.LocalPlayer
local State = ReplicatedStorage:WaitForChild("GameState")

local Hud = {}
Hud.profile = nil :: any

local gui = UI.new("ScreenGui", {
	Name = "OddHUD",
	ResetOnSpawn = false,
	IgnoreGuiInset = true,
	ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
}, player:WaitForChild("PlayerGui"))
Hud.gui = gui

-- Top: status + timer
local top = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 44),
	Size = UDim2.fromOffset(420, 96),
	BackgroundTransparency = 1,
}, gui)
local status = UI.label({ Size = UDim2.new(1, 0, 0.36, 0), Text = "", Font = UI.FONT_BODY }, top)
local timer = UI.label({ Position = UDim2.fromScale(0, 0.34), Size = UDim2.new(1, 0, 0.66, 0), Text = "" }, top)
UI.new("UIScale", {}, timer)

-- Live counts, one box per platform (2-4)
local counts = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 146),
	Size = UDim2.fromOffset(520, 60),
	BackgroundTransparency = 1,
	Visible = false,
	Children = {
		UI.new("UIListLayout", {
			FillDirection = Enum.FillDirection.Horizontal,
			HorizontalAlignment = Enum.HorizontalAlignment.Center,
			Padding = UDim.new(0, 8),
		}),
	},
}, gui)
local countBoxes = {}
for i, slot in Config.Platforms do
	local box = UI.new("Frame", {
		LayoutOrder = i,
		Size = UDim2.fromOffset(122, 60),
		BackgroundColor3 = slot.color,
		Children = { UI.corner(14), UI.stroke(Color3.new(0, 0, 0), 3) },
	}, counts)
	UI.label({ Size = UDim2.fromScale(0.58, 0.7), Position = UDim2.fromScale(0.04, 0.15), Text = slot.name }, box)
	local n = UI.label({ Size = UDim2.fromScale(0.36, 0.9), Position = UDim2.fromScale(0.62, 0.05), Text = "0" }, box)
	UI.new("UIScale", {}, n)
	countBoxes[i] = { box = box, n = n }
end

-- Current mode + event under the counts
local twist = UI.label({
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 212),
	Size = UDim2.fromOffset(560, 30),
	Text = "",
	TextColor3 = Color3.fromRGB(255, 130, 255),
}, gui)

-- Big center announcement
local ann = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.4),
	Size = UDim2.fromOffset(760, 170),
	BackgroundTransparency = 1,
	Visible = false,
}, gui)
UI.new("UIScale", {}, ann)
local annTitle = UI.label({ Size = UDim2.fromScale(1, 0.65), Text = "" }, ann)
local annSub = UI.label({ Position = UDim2.fromScale(0.05, 0.66), Size = UDim2.fromScale(0.9, 0.3), Text = "", Font = UI.FONT_BODY }, ann)
local annToken = 0

function Hud.announce(title: string, sub: string?, color: Color3?, duration: number?)
	annToken += 1
	local token = annToken
	annTitle.Text = title
	annTitle.TextColor3 = color or Color3.new(1, 1, 1)
	annSub.Text = sub or ""
	ann.Visible = true
	UI.pop(ann, 1.6)
	task.delay(duration or 2.5, function()
		if token == annToken then
			ann.Visible = false
		end
	end)
end

-- Toasts (small, bottom-ish)
local toastHolder = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 1),
	Position = UDim2.new(0.5, 0, 1, -150),
	Size = UDim2.fromOffset(460, 200),
	BackgroundTransparency = 1,
	Children = {
		UI.new("UIListLayout", {
			VerticalAlignment = Enum.VerticalAlignment.Bottom,
			HorizontalAlignment = Enum.HorizontalAlignment.Center,
			Padding = UDim.new(0, 6),
		}),
	},
}, gui)
function Hud.toast(text: string, color: Color3?)
	local t = UI.label({
		Size = UDim2.fromOffset(460, 34),
		Text = text,
		TextColor3 = color or Color3.new(1, 1, 1),
		Font = UI.FONT_BODY,
	}, toastHolder)
	UI.pop(t, 1.3)
	task.delay(2.6, function()
		UI.tween(t, 0.4, { TextTransparency = 1 })
		task.wait(0.4)
		t:Destroy()
	end)
end

-- Coins / wins (top right)
local wallet = UI.new("Frame", {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -16, 0, 60),
	Size = UDim2.fromOffset(190, 92),
	BackgroundColor3 = UI.DARK,
	BackgroundTransparency = 0.25,
	Children = { UI.corner(14), UI.stroke(Color3.new(0, 0, 0), 2) },
}, gui)
local coinsLabel = UI.label({
	Position = UDim2.fromScale(0.06, 0.06),
	Size = UDim2.fromScale(0.88, 0.5),
	Text = "🪙 0",
	TextColor3 = UI.GOLD,
	TextXAlignment = Enum.TextXAlignment.Left,
}, wallet)
UI.new("UIScale", {}, coinsLabel)
local winsLabel = UI.label({
	Position = UDim2.fromScale(0.06, 0.58),
	Size = UDim2.fromScale(0.88, 0.36),
	Text = "👑 0 wins",
	TextXAlignment = Enum.TextXAlignment.Left,
	Font = UI.FONT_BODY,
}, wallet)

-- Shove meter (bottom center, PC + console hint; mobile gets its own button)
local shoveBar = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 1),
	Position = UDim2.new(0.5, 0, 1, -24),
	Size = UDim2.fromOffset(220, 40),
	BackgroundColor3 = UI.DARK,
	BackgroundTransparency = 0.2,
	Visible = false,
	Children = { UI.corner(10), UI.stroke(Color3.new(0, 0, 0), 2) },
}, gui)
local shoveFill = UI.new("Frame", {
	Size = UDim2.fromScale(1, 1),
	BackgroundColor3 = Color3.fromRGB(255, 80, 80),
	Children = { UI.corner(10) },
}, shoveBar)
UI.label({ Size = UDim2.fromScale(1, 0.8), Position = UDim2.fromScale(0, 0.1), Text = "[F] SHOVE", ZIndex = 2 }, shoveBar)

function Hud.setShove(fraction: number, visible: boolean)
	shoveBar.Visible = visible
	shoveFill.Size = UDim2.fromScale(math.clamp(fraction, 0, 1), 1)
	shoveFill.BackgroundColor3 = if fraction >= 1 then Color3.fromRGB(255, 80, 80) else Color3.fromRGB(110, 110, 130)
end

-- Tutorial card for brand-new players (first match only)
local tip = UI.new("Frame", {
	AnchorPoint = Vector2.new(0, 0.5),
	Position = UDim2.new(0, 16, 0.55, 0),
	Size = UDim2.fromOffset(300, 190),
	BackgroundColor3 = UI.DARK,
	BackgroundTransparency = 0.15,
	Visible = false,
	Children = { UI.corner(14), UI.stroke(UI.GOLD, 2) },
}, gui)
UI.label({ Position = UDim2.fromScale(0.05, 0.03), Size = UDim2.fromScale(0.9, 0.2), Text = "HOW TO WIN", TextColor3 = UI.GOLD }, tip)
UI.label({
	Position = UDim2.fromScale(0.06, 0.26),
	Size = UDim2.fromScale(0.88, 0.7),
	Font = UI.FONT_BODY,
	TextXAlignment = Enum.TextXAlignment.Left,
	TextYAlignment = Enum.TextYAlignment.Top,
	Text = "1. Run to a platform\n2. The MOST crowded falls\n3. Watch the screens, switch late\n4. Shove people off\n5. Last one standing wins",
}, tip)

function Hud.setProfile(p)
	local old = Hud.profile
	Hud.profile = p
	coinsLabel.Text = "🪙 " .. p.coins
	winsLabel.Text = "👑 " .. p.wins .. " wins" .. (if p.streak >= 2 then "  🔥" .. p.streak else "")
	if old and p.coins > old.coins then
		UI.pop(coinsLabel, 1.4)
		Fx.play("coins", 1.3)
		Hud.toast("+" .. (p.coins - old.coins) .. " coins", UI.GOLD)
	end
	tip.Visible = p.games == 0
	if p.noSave and not (old and old.noSave) then
		Hud.toast("Data failed to load. Progress this session will NOT save.", Color3.fromRGB(255, 90, 90))
	end
end

-- Phase / timer rendering
local PHASE_TEXT = {
	WAITING = "WAITING FOR PLAYERS",
	INTERMISSION = "NEXT MATCH IN",
	COUNTDOWN = "GET READY",
	RUNNING = "BRIDGE COLLAPSES IN",
	COLLAPSE = "COLLAPSE!",
	RESULT = "",
	GAMEOVER = "MATCH OVER",
}

local lastSecond = -1
local lastPhase = ""

local function updateCounts()
	local layout = State:GetAttribute("Layout") or 2
	for i, cb in countBoxes do
		cb.box.Visible = i <= layout
		local v = State:GetAttribute("Count" .. i) or 0
		local t = if v < 0 then "?" else tostring(v)
		if cb.n.Text ~= t then
			cb.n.Text = t
			UI.pop(cb.n, 1.4)
		end
	end
end
for i = 1, 4 do
	State:GetAttributeChangedSignal("Count" .. i):Connect(updateCounts)
end
State:GetAttributeChangedSignal("Layout"):Connect(updateCounts)

local function updateTwist()
	local mode = Config.Modes[State:GetAttribute("Mode") or "CLASSIC"]
	local id = State:GetAttribute("Event") or "NONE"
	local ev = Config.Events[id]
	local parts = {}
	if mode and State:GetAttribute("Mode") == "MIRROR" then
		table.insert(parts, mode.name)
	end
	if ev and id ~= "NONE" then
		table.insert(parts, ev.name)
	end
	if State:GetAttribute("Golden") and id ~= "GOLDEN" then
		table.insert(parts, "3X COINS")
	end
	twist.Text = table.concat(parts, "  +  ")
end
State:GetAttributeChangedSignal("Event"):Connect(updateTwist)
State:GetAttributeChangedSignal("Mode"):Connect(updateTwist)
State:GetAttributeChangedSignal("Golden"):Connect(updateTwist)

RunService.RenderStepped:Connect(function()
	local phase = State:GetAttribute("Phase") or "WAITING"
	local endsAt = State:GetAttribute("EndsAt") or 0
	local remaining = math.max(0, endsAt - Workspace:GetServerTimeNow())
	local sec = math.ceil(remaining)
	local inMatch = player:GetAttribute("InMatch") == true

	if phase ~= lastPhase then
		lastPhase = phase
		counts.Visible = phase == "RUNNING" or phase == "COLLAPSE" or phase == "RESULT"
		if phase == "INTERMISSION" or phase == "WAITING" or phase == "GAMEOVER" then
			twist.Text = ""
		else
			updateTwist()
		end
	end

	local text = PHASE_TEXT[phase] or ""
	if (phase == "RUNNING" or phase == "COUNTDOWN") and not inMatch then
		text = "SPECTATING - " .. text
	end
	status.Text = text
	timer.Text = if endsAt > 0 then tostring(sec) else ""
	timer.TextColor3 = if phase == "RUNNING" and sec <= Config.WARNING_TIME
		then Color3.fromRGB(255, 70, 60)
		else Color3.new(1, 1, 1)

	if sec ~= lastSecond then
		lastSecond = sec
		if endsAt > 0 then
			UI.pop(timer, 1.2)
		end
		if phase == "RUNNING" and sec <= Config.WARNING_TIME and sec > 0 then
			Fx.play("tick", 1 + (Config.WARNING_TIME - sec) * 0.12)
			if inMatch then
				Fx.shake(0.15)
			end
		elseif phase == "COUNTDOWN" and sec > 0 and inMatch then
			Fx.play("tick", 0.8)
		elseif phase == "INTERMISSION" and sec <= 3 and sec > 0 then
			Fx.play("tick", 0.9)
		end
	end
end)

updateCounts()
updateTwist()

return Hud
