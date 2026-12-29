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

-- Personalities. Bots only see the same counts humans see, and react with human delay.
local TYPES = {
	{ id = "HERDER", weight = 30 }, -- follows the crowd, panics late (easy prey)
	{ id = "CONTRARIAN", weight = 25 }, -- keeps moving to the safest platform
	{ id = "LATE", weight = 20 }, -- waits in the middle, sprints at the last second
	{ id = "READER", weight = 15 }, -- predicts where the contrarians go and avoids that too
	{ id = "BLUFFER", weight = 10 }, -- fakes out, then commits
}

local function rollType(): string
	local total = 0
	for _, t in TYPES do
		total += t.weight
	end
	local r = math.random() * total
	for _, t in TYPES do
		r -= t.weight
		if r <= 0 then
			return t.id
		end
	end
	return "HERDER"
end

function Bots.newEntry()
	counter += 1
	return {
		isBot = true,
		id = "b" .. counter,
		name = "[BOT] " .. NAMES[math.random(#NAMES)],
		kind = rollType(),
		skill = 0.4 + math.random() * 0.6, -- chance to pick right when it decides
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

-- Safety score: lower = safer. In CLASSIC the most crowded falls, in MIRROR the least.
local function safest(counts: { number }, n: number, mode: string, exclude: number?): number
	local best, bestScore = 1, math.huge
	for i = 1, n do
		if i ~= exclude then
			local c = counts[i] or 0
			local score = if mode == "MIRROR" then -c else c
			score += math.random() * 0.6 -- break ties like a human would
			if score < bestScore then
				best, bestScore = i, score
			end
		end
	end
	return best
end

local function busiest(counts: { number }, n: number): number
	local best, bestC = 1, -1
	for i = 1, n do
		if (counts[i] or 0) > bestC then
			best, bestC = i, counts[i] or 0
		end
	end
	return best
end

-- Bot brain for one round. ctx = Round module.
function Bots.think(entry, ctx, endsAt: number)
	local n = ctx.layout
	local mode = ctx.mode
	local target = math.random(n)
	local offset = Vector3.new(math.random(-8, 8), 0, math.random(-8, 8))
	local reaction = 0.5 + math.random() * 0.7
	local lastLook = 0
	local lastShove = 0
	local fakeOuts = if entry.kind == "BLUFFER" then 2 else 0
	local committed = false
	local lateAt = endsAt - (2 + math.random() * 1.5)
	local hold = entry.kind == "LATE"

	while ctx.phase == "RUNNING" do
		local root, hum = ctx.getParts(entry)
		if not root or not hum then
			return
		end
		pcall(function()
			root:SetNetworkOwner(nil)
		end)
		local t = Workspace:GetServerTimeNow()
		local remaining = endsAt - t
		local hidden = ctx.countsHidden
		if t - lastLook >= reaction and not committed then
			lastLook = t
			local counts = ctx.countPlatforms()
			local mine = ctx.Arena.platformOf(root.Position)
			if mine then
				counts[mine] -= 1
			end
			local smart = math.random() < entry.skill
			if entry.kind == "HERDER" then
				if remaining > 4 then
					target = busiest(counts, n)
				elseif smart and not hidden and math.random() < 0.4 then
					target = safest(counts, n, mode)
					committed = true
				end
			elseif entry.kind == "CONTRARIAN" then
				if not hidden then
					target = if smart then safest(counts, n, mode) else math.random(n)
				end
			elseif entry.kind == "LATE" then
				if t >= lateAt then
					hold = false
					committed = true
					if not hidden then
						target = if smart then safest(counts, n, mode) else math.random(n)
					end
				end
			elseif entry.kind == "READER" then
				if remaining < 4 and not hidden then
					-- everyone sees the safest one, so it will flood: take the second safest
					local first = safest(counts, n, mode)
					target = if smart and n > 2 then safest(counts, n, mode, first) else first
					committed = true
				end
			elseif entry.kind == "BLUFFER" then
				if fakeOuts > 0 and math.random() < 0.3 then
					fakeOuts -= 1
					target = (target % n) + 1
				elseif remaining < 2.5 then
					if smart and not hidden then
						target = safest(counts, n, mode)
					end
					committed = true
				end
			end
		end
		if hold then
			hum:MoveTo(offset * 0.3 + Vector3.new(0, ctx.Arena.TOP + 3, 0))
		else
			hum:MoveTo(ctx.Arena.platformPoint(target) + offset)
		end
		local cd = if ctx.event == "FRENZY" then Config.SHOVE_COOLDOWN_FRENZY else Config.SHOVE_COOLDOWN
		if t - lastShove > cd and math.random() < 0.12 and ctx.tryShove then
			if ctx.tryShove(entry) then
				lastShove = t
			end
		end
		task.wait(0.25)
	end
end

return Bots
