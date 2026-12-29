-- Remotes are created by the server once, clients wait for them.
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Net = {}

local EVENTS = { "Announce", "Effect", "Knockback", "Shove", "Data", "TrollTest" }
local FUNCTIONS = { "Buy", "Equip", "GetData" }

local folder: Folder? = nil

function Net.setup()
	local f = Instance.new("Folder")
	f.Name = "Remotes"
	for _, name in EVENTS do
		local r = Instance.new("RemoteEvent")
		r.Name = name
		r.Parent = f
	end
	for _, name in FUNCTIONS do
		local r = Instance.new("RemoteFunction")
		r.Name = name
		r.Parent = f
	end
	f.Parent = ReplicatedStorage
	folder = f
end

function Net.get(name: string): any
	if not folder then
		folder = ReplicatedStorage:WaitForChild("Remotes") :: Folder
	end
	return (folder :: Folder):WaitForChild(name)
end

return Net
