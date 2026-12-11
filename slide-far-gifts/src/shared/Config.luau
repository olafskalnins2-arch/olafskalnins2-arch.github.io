--!strict
-- All tuning lives here. Pure data, no logic.
local Config = {}

Config.Sleigh = {
	-- stat = base value, per-level gain, base cost, cost growth
	Speed     = { base = 40,  gain = 3.0,  cost = 50,  growth = 1.40, max = 100 }, -- start speed (studs/s)
	Glide     = { base = 1.0, gain = -0.015, cost = 40, growth = 1.38, max = 60 }, -- drag multiplier (lower = goes further)
	Toughness = { base = 1,   gain = 1,    cost = 100, growth = 1.60, max = 25 },  -- max obstacle tier you can smash
	Handling  = { base = 0.35, gain = -0.008, cost = 30, growth = 1.30, max = 30 }, -- lane switch time (s)
}

Config.Run = {
	BaseDrag = 2.2,        -- speed lost per second (before Glide)
	StopSpeed = 6,         -- run ends below this
	LaneCount = 3,
	LaneChangePenalty = 0.02, -- fraction of speed lost per lane change (dodging is NOT free)
	ObstacleSpacing = 28,  -- studs
	ObstacleChance = 0.65,
	BoostPadChance = 0.06,
	BoostPadGain = 12,
	MaxRunSeconds = 600,
}

-- tier = toughness needed to smash. smashLoss = fraction of speed lost. Too weak = crash (run ends).
Config.Obstacles = {
	{ name = "Snowman",  tier = 1,  smashLoss = 0.12, weight = 40 },
	{ name = "Pine Tree", tier = 3, smashLoss = 0.20, weight = 30 },
	{ name = "Boulder",  tier = 6,  smashLoss = 0.30, weight = 20 },
	{ name = "Ice Wall", tier = 10, smashLoss = 0.40, weight = 10 },
}

-- Gift tier is picked by distance. Highest threshold <= distance wins.
Config.GiftTiers = {
	{ name = "Plain Gift",   minDist = 0,     weights = { Common = 80, Uncommon = 18, Rare = 2 } },
	{ name = "Bronze Gift",  minDist = 300,   weights = { Common = 55, Uncommon = 35, Rare = 9, Epic = 1 } },
	{ name = "Silver Gift",  minDist = 900,   weights = { Common = 30, Uncommon = 40, Rare = 24, Epic = 5.5, Legendary = 0.5 } },
	{ name = "Gold Gift",    minDist = 2500,  weights = { Uncommon = 30, Rare = 45, Epic = 20, Legendary = 4.5, Mythic = 0.5 } },
	{ name = "Diamond Gift", minDist = 6000,  weights = { Rare = 40, Epic = 40, Legendary = 17, Mythic = 3 } },
	{ name = "Cosmic Gift",  minDist = 15000, weights = { Epic = 45, Legendary = 40, Mythic = 14, Secret = 1 } },
}

-- Gifts per run: 1 base, +1 per `bonusEvery` studs, capped. Keeps long runs feeling bigger.
Config.GiftsPerRun = { bonusEvery = 1500, cap = 5 }

Config.Collectibles = {
	Common    = { { "Snow Globe", 1 }, { "Candy Cane", 1.5 }, { "Mitten", 2 } },
	Uncommon  = { { "Gingerbread Man", 6 }, { "Reindeer Plush", 9 } },
	Rare      = { { "Frosty Bear", 35 }, { "Elf Hat", 50 } },
	Epic      = { { "Nutcracker", 220 }, { "Golden Bell", 300 } },
	Legendary = { { "Crystal Tree", 1500 }, { "Santa's Lantern", 2200 } },
	Mythic    = { { "Aurora Dragon", 12000 } },
	Secret    = { { "The Last Gift", 90000 } },
}

-- chance is per-open and is NOT affected by rarity. multiplier applies to income.
Config.Mutations = {
	{ name = "Frosted", mult = 1.5, chance = 0.12 },
	{ name = "Golden",  mult = 3,   chance = 0.04 },
	{ name = "Candy",   mult = 5,   chance = 0.015 },
	{ name = "Rainbow", mult = 10,  chance = 0.004 },
	{ name = "Cosmic",  mult = 25,  chance = 0.0005 },
}

Config.Base = { StartSlots = 6, MaxSlots = 40, SlotCostBase = 500, SlotCostGrowth = 1.7 }
Config.Sell = { incomeSecondsValue = 60 } -- sell value = income/sec * this

return Config
