-- Bots fill every match so a server is never dead. Clearly labelled [BOT].
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Workspace = game:GetService("Workspace")

local Config = require(ReplicatedStorage.Shared.Config)

local Bots = {}

local NAMES = {
	"Pixel", "Noodle", "Bricky", "Zappy", "Mochi", "Turbo", "Waffle", "Biscuit",
	"Gizmo", "Pickle", "Rocket", "Sprout", "Nugget", "Taco", "Bean", "Comet",
}
-- Default Roblox R15 animations
local RUN_ANIM = "rbxassetid://913376220"
local IDLE_ANIM = "rbxassetid://507766388"

local counter = 0
local folder: Folder? = nil

function Bots.newEntry()
	counter += 1
	return {
		isBot = true,
		id = "b" .. counter,
		name = "[BOT] " .. NAMES[math.random(#NAMES)],
		iq = math.random(), -- 0 = dumb, 1 = reads the counts perfectly
	}
end

local function animate(model: Model, hum: Humanoid)
	local animator = hum:FindFirstChildOfClass("Animator") or Instance.new("Animator")
	animator.Parent = hum
	local function load(id: string)
		local a = Instance.new("Animation")
		a.AnimationId = id
		local ok, track = pcall(function()
			return animator:LoadAnimation(a)
		end)
		return if ok then track else nil
	end
	local run, idle = load(RUN_ANIM), load(IDLE_ANIM)
	if idle then
		idle.Looped = true
		idle:Play()
	end
	hum.Running:Connect(function(speed)
		if not run then
			return
		end
		if speed > 1 and not run.IsPlaying then
			run.Looped = true
			run:Play(0.15)
		elseif speed <= 1 and run.IsPlaying then
			run:Stop(0.2)
		end
	end)
end

function Bots.spawnModel(entry): Model?
	if not folder then
		local f = Instance.new("Folder")
		f.Name = "Bots"
		f.Parent = Workspace
		folder = f
	end
	local desc = Instance.new("HumanoidDescription")
	local shirt = Color3.fromHSV(math.random(), 0.65, 0.95)
	local pants = Color3.fromHSV(math.random(), 0.4, 0.5)
	local skin = Color3.fromRGB(255, 205, 160):Lerp(Color3.fromRGB(120, 80, 55), math.random())
	desc.HeadColor = skin
	desc.LeftArmColor = skin
	desc.RightArmColor = skin
	desc.TorsoColor = shirt
	desc.LeftLegColor = pants
	desc.RightLegColor = pants

	local ok, model = pcall(function()
		return (Players :: any):CreateHumanoidModelFromDescriptionAsync(desc, Enum.HumanoidRigType.R15)
	end)
	if not ok or not model then
		ok, model = pcall(function()
			return (Players :: any):CreateHumanoidModelFromDescription(desc, Enum.HumanoidRigType.R15)
		end)
	end
	if not ok or not model then
		warn("[Bots] could not create bot", model)
		return nil
	end
	model.Name = entry.name
	local hum = model:FindFirstChildOfClass("Humanoid") :: Humanoid
	hum.DisplayName = entry.name
	hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.Viewer
	hum.BreakJointsOnDeath = false
	model.Parent = folder
	local root = model:FindFirstChild("HumanoidRootPart") :: BasePart
	pcall(function()
		root:SetNetworkOwner(nil)
	end)
	animate(model, hum)
	hum.Died:Connect(function()
		task.delay(3, function()
			model:Destroy()
		end)
	end)
	return model
end

-- Bot brain for one round. ctx = Round module.
function Bots.think(entry, ctx, endsAt: number)
	local side = if math.random() < 0.5 then "Left" else "Right"
	local offset = Vector3.new(math.random(-9, 9), 0, math.random(-9, 9))
	local decideAt = endsAt - (1.3 + math.random() * 4.5)
	local decided = false
	local lastShove = 0
	while ctx.phase == "RUNNING" do
		local root, hum = ctx.getParts(entry)
		if not root then
			return
		end
		pcall(function()
			root:SetNetworkOwner(nil)
		end)
		local t = Workspace:GetServerTimeNow()
		if not decided and t >= decideAt then
			decided = true
			if math.random() < 0.3 + entry.iq * 0.6 then
				local left, right = ctx.countSides()
				local mine = ctx.Arena.sideOf(root.Position)
				if mine == "Left" then
					left -= 1
				elseif mine == "Right" then
					right -= 1
				end
				if left < right then
					side = "Left"
				elseif right < left then
					side = "Right"
				end
			end
		elseif not decided and math.random() < 0.035 then
			side = if side == "Left" then "Right" else "Left" -- fake-out
		end
		hum:MoveTo(ctx.Arena.sidePoint(side) + offset)
		if t - lastShove > Config.SHOVE_COOLDOWN and math.random() < 0.12 and ctx.tryShove then
			if ctx.tryShove(entry) then
				lastShove = t
			end
		end
		task.wait(0.25)
	end
end

return Bots
