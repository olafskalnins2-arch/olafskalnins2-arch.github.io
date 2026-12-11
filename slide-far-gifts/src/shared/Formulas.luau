--!strict
-- Pure functions. Unit-testable, shared by server (authority) and client (UI previews).
local Config = require(script.Parent.Config)
local F = {}

function F.upgradeCost(stat: string, level: number): number
	local s = (Config.Sleigh :: any)[stat]
	return math.floor(s.cost * s.growth ^ level)
end

function F.statValue(stat: string, level: number): number
	local s = (Config.Sleigh :: any)[stat]
	return s.base + s.gain * level
end

function F.giftTierFor(distance: number): number
	local idx = 1
	for i, t in Config.GiftTiers do
		if distance >= t.minDist then idx = i end
	end
	return idx
end

function F.giftCountFor(distance: number): number
	local g = Config.GiftsPerRun
	return math.min(g.cap, 1 + math.floor(distance / g.bonusEvery))
end

function F.slotCost(currentSlots: number): number
	local b = Config.Base
	return math.floor(b.SlotCostBase * b.SlotCostGrowth ^ (currentSlots - b.StartSlots))
end

function F.incomePerSec(baseIncome: number, mutationMult: number): number
	return baseIncome * mutationMult
end

return F
