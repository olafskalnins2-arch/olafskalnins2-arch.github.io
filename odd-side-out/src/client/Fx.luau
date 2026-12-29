-- Sounds, camera shake, confetti. All local, zero server cost.
local Debris = game:GetService("Debris")
local RunService = game:GetService("RunService")
local SoundService = game:GetService("SoundService")
local Workspace = game:GetService("Workspace")

local Fx = {}

-- Built-in engine sounds so it works out of the box. Swap for better ones from the Creator Store.
local SOUNDS = {
	tick = { id = "rbxasset://sounds/clickfast.wav", vol = 0.6 },
	go = { id = "rbxasset://sounds/electronicpingshort.wav", vol = 0.8 },
	collapse = { id = "rbxasset://sounds/collide.wav", vol = 1 },
	shove = { id = "rbxasset://sounds/swoosh.wav", vol = 0.7 },
	hit = { id = "rbxasset://sounds/collide.wav", vol = 0.9 },
	fall = { id = "rbxasset://sounds/action_falling.mp3", vol = 0.7 },
	eliminated = { id = "rbxasset://sounds/uuhhh.mp3", vol = 0.8 },
	win = { id = "rbxasset://sounds/victory.wav", vol = 0.9 },
	coins = { id = "rbxasset://sounds/electronicpingshort.wav", vol = 0.5 },
	click = { id = "rbxasset://sounds/button.wav", vol = 0.6 },
}

function Fx.play(name: string, pitch: number?, position: Vector3?)
	local def = SOUNDS[name]
	if not def then
		return
	end
	local s = Instance.new("Sound")
	s.SoundId = def.id
	s.Volume = def.vol
	s.PlaybackSpeed = pitch or 1
	if position then
		local a = Instance.new("Attachment")
		a.WorldPosition = position
		a.Parent = Workspace.Terrain
		s.RollOffMaxDistance = 150
		s.Parent = a
		s:Play()
		Debris:AddItem(a, 4)
	else
		s.Parent = SoundService
		s:Play()
		Debris:AddItem(s, 4)
	end
end

-- Camera shake
local trauma = 0
function Fx.shake(amount: number)
	trauma = math.min(1.5, trauma + amount)
end

RunService:BindToRenderStep("OddShake", Enum.RenderPriority.Camera.Value + 1, function(dt)
	if trauma <= 0 then
		return
	end
	trauma = math.max(0, trauma - dt * 1.6)
	local cam = Workspace.CurrentCamera
	local t = os.clock() * 25
	local s = trauma * trauma * 0.03
	cam.CFrame = cam.CFrame
		* CFrame.Angles(math.noise(t, 0) * s, math.noise(0, t) * s, math.noise(t, t) * s * 0.5)
end)

function Fx.confetti(position: Vector3, count: number?)
	local folder = Instance.new("Folder")
	folder.Name = "Confetti"
	folder.Parent = Workspace
	for _ = 1, count or 70 do
		local p = Instance.new("Part")
		p.Size = Vector3.new(0.4, 0.05, 0.6)
		p.Material = Enum.Material.Neon
		p.Color = Color3.fromHSV(math.random(), 0.8, 1)
		p.CanCollide = false
		p.CanQuery = false
		p.CanTouch = false
		p.CFrame = CFrame.new(position + Vector3.new(0, 3, 0))
			* CFrame.Angles(math.random() * 6, math.random() * 6, math.random() * 6)
		p.AssemblyLinearVelocity = Vector3.new(math.random(-25, 25), math.random(30, 60), math.random(-25, 25))
		p.AssemblyAngularVelocity = Vector3.new(math.random(-10, 10), math.random(-10, 10), math.random(-10, 10))
		p.Parent = folder
	end
	Debris:AddItem(folder, 5)
end

return Fx
