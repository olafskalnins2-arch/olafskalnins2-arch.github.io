--!strict
-- Gift roll logic. Server-only caller; takes a Random so tests can seed it.
local Config = require(script.Parent.Config)
local Formulas = require(script.Parent.Formulas)

export type Result = { rarity: string, name: string, baseIncome: number, mutation: string?, mult: number, tier: string }

local Roll = {}

local function weighted(weights: { [string]: number }, rng: Random): string
	local total = 0
	for _, w in weights do total += w end
	local r = rng:NextNumber() * total
	for k, w in weights do
		r -= w
		if r <= 0 then return k end
	end
	return next(weights) :: string
end

function Roll.open(tierIndex: number, rng: Random): Result
	local tier = Config.GiftTiers[tierIndex]
	local rarity = weighted(tier.weights, rng)
	local pool = (Config.Collectibles :: any)[rarity]
	local pick = pool[rng:NextInteger(1, #pool)]
	local mutation: string? = nil
	local mult = 1
	-- check rarest mutation first so it can't be shadowed
	for i = #Config.Mutations, 1, -1 do
		local m = Config.Mutations[i]
		if rng:NextNumber() < m.chance then
			mutation, mult = m.name, m.mult
			break
		end
	end
	return { rarity = rarity, name = pick[1], baseIncome = pick[2], mutation = mutation, mult = mult, tier = tier.name }
end

return Roll
