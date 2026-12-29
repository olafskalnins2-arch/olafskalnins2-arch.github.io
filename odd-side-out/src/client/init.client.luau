-- Client entry: data sync, shove controls, server effects, retention prompts.
local AvatarEditorService = game:GetService("AvatarEditorService")
local ContextActionService = game:GetService("ContextActionService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local SocialService = game:GetService("SocialService")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)
local Hud = require(script.Hud)
local Fx = require(script.Fx)
local ShopUI = require(script.ShopUI)
local Reel = require(script.Reel)
local TrollUI = require(script.TrollUI)

local player = Players.LocalPlayer
local State = ReplicatedStorage:WaitForChild("GameState")

-- Data -----------------------------------------------------------------
local function onData(view)
	if type(view) ~= "table" then
		return
	end
	Hud.setProfile(view)
	ShopUI.refresh()
end
Net.get("Data").OnClientEvent:Connect(onData)
task.spawn(function()
	for _ = 1, 20 do
		local view = Net.get("GetData"):InvokeServer()
		if view then
			onData(view)
			return
		end
		task.wait(1)
	end
end)

-- Shove ----------------------------------------------------------------
local ShoveRemote = Net.get("Shove")
local lastShove = -100

local function cooldown(): number
	return if State:GetAttribute("Event") == "FRENZY" then Config.SHOVE_COOLDOWN_FRENZY else Config.SHOVE_COOLDOWN
end

local function canShove(): boolean
	return State:GetAttribute("Phase") == "RUNNING" and player:GetAttribute("InMatch") == true
end

local function doShove(_, inputState)
	if inputState ~= Enum.UserInputState.Begin then
		return Enum.ContextActionResult.Pass
	end
	if not canShove() or os.clock() - lastShove < cooldown() then
		return Enum.ContextActionResult.Sink
	end
	lastShove = os.clock()
	ShoveRemote:FireServer()
	-- Lunge forward so a shove feels like a hit, and doubles as a dash.
	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart") :: BasePart?
	if root then
		local look = root.CFrame.LookVector
		root.AssemblyLinearVelocity += Vector3.new(look.X, 0, look.Z).Unit * Config.LUNGE_FORCE
	end
	return Enum.ContextActionResult.Sink
end

ContextActionService:BindAction("OddShove", doShove, true, Enum.KeyCode.F, Enum.KeyCode.ButtonX, Enum.KeyCode.ButtonR1)
ContextActionService:SetTitle("OddShove", "SHOVE")
ContextActionService:SetPosition("OddShove", UDim2.new(1, -170, 1, -150))

RunService.RenderStepped:Connect(function()
	local active = canShove()
	Hud.setShove((os.clock() - lastShove) / cooldown(), active)
	local btn = ContextActionService:GetButton("OddShove")
	if btn then
		btn.Visible = active
	end
end)

-- Knockback (server picked us as the target)
Net.get("Knockback").OnClientEvent:Connect(function(vel)
	if typeof(vel) ~= "Vector3" or vel.Magnitude > 200 then
		return
	end
	local char = player.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	local root = char and char:FindFirstChild("HumanoidRootPart") :: BasePart?
	if not hum or not root then
		return
	end
	hum.PlatformStand = true
	root.AssemblyLinearVelocity = vel
	Fx.shake(0.6)
	task.delay(0.55, function()
		if hum.Parent then
			hum.PlatformStand = false
			hum:ChangeState(Enum.HumanoidStateType.GettingUp)
		end
	end)
end)

-- Announcements ---------------------------------------------------------
Net.get("Announce").OnClientEvent:Connect(function(title, sub, color, duration)
	Hud.announce(title, sub, color, duration)
end)

-- Retention prompts (each at most once per session)
local prompted = { invite = false, favorite = false }
local function maybePrompt()
	local p = Hud.profile
	if not p then
		return
	end
	if not prompted.favorite and (p.wins >= 1 or p.games >= 3) then
		prompted.favorite = true
		task.delay(3, function()
			pcall(function()
				AvatarEditorService:PromptSetFavorite(game.PlaceId, Enum.AvatarItemType.Asset, true)
			end)
		end)
	elseif not prompted.invite and p.games >= 2 then
		prompted.invite = true
		task.delay(3, function()
			pcall(function()
				if SocialService:CanSendGameInviteAsync(player) then
					SocialService:PromptGameInvite(player)
				end
			end)
		end)
	end
end

-- Effects from the server -------------------------------------------------
local handlers = {}

function handlers.go()
	Fx.play("go", 1.2)
	ShopUI.close()
	if player:GetAttribute("InMatch") then
		Hud.announce("GO!", "Pick a side. Fewer = survive.", Color3.fromRGB(120, 255, 120), 1.2)
	end
end

function handlers.collapse()
	Fx.play("collapse", 0.6)
	Fx.shake(0.9)
end

function handlers.drop()
	Fx.play("collapse", 0.4)
	task.delay(1, function()
		Fx.play("fall", 0.9)
		Fx.shake(0.5)
	end)
end

function handlers.reel(data)
	ShopUI.close()
	Reel.show(data)
end

local function myRoot(): BasePart?
	local char = player.Character
	return char and char:FindFirstChild("HumanoidRootPart") :: BasePart?
end

function handlers.wind(data)
	Fx.play("shove", 0.5)
	Fx.shake(0.3)
	local root = myRoot()
	if root and player:GetAttribute("InMatch") and typeof(data.dir) == "Vector3" then
		root.AssemblyLinearVelocity += data.dir * math.clamp(data.force, 0, 90) + Vector3.new(0, 8, 0)
	end
end

function handlers.quake()
	Fx.play("collapse", 0.5)
	Fx.shake(1.1)
end

function handlers.swap(data)
	Fx.play("go", 1.6, data.a)
	Fx.play("go", 1.6, data.b)
end

function handlers.reviveQueued()
	TrollUI.hideRevive()
	Hud.announce("REVIVE READY", "You jump back in at the next round", Color3.fromRGB(120, 255, 160), 3)
end

function handlers.trollQueued(id)
	Hud.toast(id .. " fires in the next round", Color3.fromRGB(255, 200, 80))
end

function handlers.shove(pos)
	Fx.play("shove", 1 + math.random() * 0.2, pos)
end

function handlers.hit(pos)
	Fx.play("hit", 1.4, pos)
end

function handlers.hitConfirm()
	Fx.shake(0.25)
	Hud.toast("SHOVED!", Color3.fromRGB(255, 120, 80))
end

function handlers.fell()
	Fx.play("fall")
	Fx.shake(0.4)
end

function handlers.eliminated(data)
	Fx.play("eliminated")
	local sub = "You placed #" .. data.place .. " of " .. data.total .. ". Next match soon!"
	if data.margin == 1 then
		sub = "ONE player sealed your fate. #" .. data.place .. " of " .. data.total
	end
	Hud.announce("ELIMINATED", sub, Color3.fromRGB(255, 80, 80), 3.5)
	if data.canRevive then
		TrollUI.offerRevive()
	end
	maybePrompt()
end

function handlers.survived(data)
	Hud.announce("YOU SURVIVED!", data.left .. " left standing  +" .. data.coins .. " coins", Color3.fromRGB(120, 255, 120), 2.2)
end

function handlers.youWin(data)
	Fx.play("win")
	local sub = "+" .. data.coins .. " coins"
	if data.streak >= 2 then
		sub ..= "   🔥 " .. data.streak .. " WIN STREAK"
	end
	task.delay(0.2, function()
		Hud.announce("VICTORY!", sub, Color3.fromRGB(255, 215, 60), 4)
	end)
	maybePrompt()
end

function handlers.win(data)
	if data.pos then
		Fx.confetti(data.pos, 90)
	end
	Fx.play("win", 1, data.pos)
end

function handlers.daily(data)
	Hud.announce("DAILY REWARD", "Day " .. data.day .. " streak  +" .. data.amount .. " coins. Come back tomorrow for more!", Color3.fromRGB(255, 215, 60), 4)
	Fx.play("coins", 1)
end

Net.get("Effect").OnClientEvent:Connect(function(kind, data)
	local h = handlers[kind]
	if h then
		h(data)
	end
end)

-- Retention prompt check between matches
local lastPhase
State:GetAttributeChangedSignal("Phase"):Connect(function()
	local phase = State:GetAttribute("Phase")
	if phase == lastPhase then
		return
	end
	lastPhase = phase
	if phase == "INTERMISSION" then
		maybePrompt()
	end
end)

-- Late joiner: match already running
task.delay(2, function()
	local phase = State:GetAttribute("Phase")
	if phase ~= "INTERMISSION" and phase ~= "WAITING" and not player:GetAttribute("InMatch") then
		Hud.announce("MATCH IN PROGRESS", "Watch from the lobby. You're in the next one!", Color3.fromRGB(120, 200, 255), 4)
	end
end)

