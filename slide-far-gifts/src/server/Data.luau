--!strict
-- Profile store. IN-MEMORY STUB: replace with ProfileStore/DataStore (session lock, retries, BindToClose)
-- before launch. See roblox-dev:roblox-datastores.
local Players = game:GetService("Players")
local Config = require(game.ReplicatedStorage.Shared.Config)

export type Item = { id: number, name: string, rarity: string, mutation: string?, income: number, slot: number? }
export type Gift = { id: number, tier: string, tierIndex: number }
export type Profile = {
	cash: number, bestDistance: number, nextId: number,
	levels: { [string]: number }, gifts: { Gift }, items: { Item }, slots: number,
}

local Data = {}
local profiles: { [Player]: Profile } = {}

local function fresh(): Profile
	return { cash = 0, bestDistance = 0, nextId = 1, levels = { Speed = 0, Glide = 0, Toughness = 0, Handling = 0 },
		gifts = {}, items = {}, slots = Config.Base.StartSlots }
end

function Data.get(p: Player): Profile? return profiles[p] end
function Data.newId(pr: Profile): number pr.nextId += 1 return pr.nextId - 1 end

Players.PlayerAdded:Connect(function(p) profiles[p] = fresh() end)
Players.PlayerRemoving:Connect(function(p) profiles[p] = nil end)
for _, p in Players:GetPlayers() do profiles[p] = fresh() end

return Data
