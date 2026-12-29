-- Server-validated shove. Client only says "I pressed shove", server picks the target.
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)

local Shove = {}
local lastUse: { [string]: number } = {}

function Shove.init(Round)
	local Effect = Net.get("Effect")
	local Knockback = Net.get("Knockback")

	local function tryShove(entry): boolean
		if Round.phase ~= "RUNNING" then
			return false
		end
		local now = os.clock()
		local cd = if Round.event == "FRENZY" then Config.SHOVE_COOLDOWN_FRENZY else Config.SHOVE_COOLDOWN
		if lastUse[entry.id] and now - lastUse[entry.id] < cd - 0.25 then
			return false
		end
		local root = Round.getParts(entry)
		if not root then
			return false
		end
		lastUse[entry.id] = now

		local look = root.CFrame.LookVector
		local best, bestDist = nil, math.huge
		for _, other in Round.entries do
			if other ~= entry then
				local r2 = Round.getParts(other)
				if r2 then
					local d = r2.Position - root.Position
					local flat = Vector3.new(d.X, 0, d.Z)
					local dist = d.Magnitude
					local facing = if flat.Magnitude > 0.05 then look:Dot(flat.Unit) else 1
					if dist <= Config.SHOVE_RANGE and facing > -0.2 and dist < bestDist then
						best, bestDist = other, dist
					end
				end
			end
		end

		Effect:FireAllClients("shove", root.Position)
		if not best then
			return true
		end
		local r2, h2 = Round.getParts(best)
		if not r2 then
			return true
		end
		local dir = r2.Position - root.Position
		dir = Vector3.new(dir.X, 0, dir.Z)
		dir = if dir.Magnitude > 0.1 then dir.Unit else Vector3.new(look.X, 0, look.Z).Unit
		local force = Config.SHOVE_FORCE
			* (if Round.event == "LOWGRAV" then 1.3 else 1)
			* (if Round.event == "FRENZY" then 1.4 else 1)
		local vel = dir * force + Vector3.new(0, Config.SHOVE_LIFT, 0)
		if best.player then
			Knockback:FireClient(best.player, vel)
		else
			h2.PlatformStand = true
			r2.AssemblyLinearVelocity = vel
			task.delay(0.6, function()
				if h2.Parent then
					h2.PlatformStand = false
				end
			end)
		end
		Effect:FireAllClients("hit", r2.Position)
		if entry.player then
			Effect:FireClient(entry.player, "hitConfirm")
		end
		return true
	end

	Round.tryShove = tryShove

	Net.get("Shove").OnServerEvent:Connect(function(player)
		local entry = Round.entryOf(player)
		if entry then
			tryShove(entry)
		end
	end)
end

return Shove
