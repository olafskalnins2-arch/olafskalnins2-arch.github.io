-- All tuning lives here. Change numbers, not code.
local Config = {}

Config.GAME_NAME = "ODD SIDE OUT"

-- Match flow
Config.FILL_TO = 12 -- bots fill every match up to this many contestants (never an empty server)
Config.FIRST_INTERMISSION = 8
Config.INTERMISSION = 12
Config.COUNTDOWN = 4 -- includes the NEXT ROUND reel
Config.BRIDGE_TIME_START = 14 -- round 1 bridge timer
Config.BRIDGE_TIME_STEP = 2 -- each round is this much shorter
Config.BRIDGE_TIME_MIN = 8
Config.WARNING_TIME = 5 -- bridge flashes red in the last N seconds
Config.HIDDEN_TIME = 5 -- BLIND event hides counts in the last N seconds
Config.MAX_REPLAYS = 2 -- rounds where nobody survives get replayed this many times
Config.RESPAWN_TIME = 3
Config.WIN_CELEBRATION = 6

-- Shove
Config.SHOVE_COOLDOWN = 3
Config.SHOVE_COOLDOWN_FRENZY = 0.8
Config.SHOVE_RANGE = 9
Config.SHOVE_FORCE = 65
Config.SHOVE_LIFT = 28
Config.LUNGE_FORCE = 38

-- Economy
Config.REWARD_PLAY = 5
Config.REWARD_SURVIVE = 10 -- x round number
Config.REWARD_WIN = 100
Config.REWARD_WIN_PER_PLAYER = 10 -- bonus per real player beaten
Config.DAILY_BASE = 25 -- x streak day (1..7)
Config.GAMEPASS_2X_COINS = 0 -- PUT YOUR GAME PASS ID HERE (0 = off)

Config.Arena = {
	Y = 60,
	PLATFORM_SIZE = Vector3.new(26, 4, 26),
	RADIUS = 44, -- hub centre to platform centre
	HUB = 16, -- hub is HUB x HUB studs, built from 4x4 tiles
	ARM_WIDTH = 9,
	ARM_PLANKS = 6,
	LOBBY_CENTER = Vector3.new(0, 85, 95),
	KILL_Y = 20,
}

-- Platform slots. Colours stay the same on every map so they are always readable.
Config.Platforms = {
	{ name = "BLUE", color = Color3.fromRGB(45, 140, 255) },
	{ name = "ORANGE", color = Color3.fromRGB(255, 140, 30) },
	{ name = "GREEN", color = Color3.fromRGB(60, 220, 90) },
	{ name = "PINK", color = Color3.fromRGB(255, 80, 200) },
}

-- How many platforms for how many contestants alive
function Config.layoutFor(alive: number): number
	if alive >= 16 then
		return 4
	elseif alive >= 8 then
		return 3
	end
	return 2
end

-- Maps: a new one every round, all 6 before any repeat (shuffle bag).
Config.Maps = {
	{
		id = "SUNSET", name = "Sunset Sky", clock = 17.2, density = 0.32,
		atmo = Color3.fromRGB(255, 190, 160), decay = Color3.fromRGB(110, 70, 120),
		void = Color3.fromRGB(90, 10, 40), rock = Color3.fromRGB(90, 80, 100),
		base = Enum.Material.SmoothPlastic, bridge = Enum.Material.WoodPlanks, bridgeColor = Color3.fromRGB(140, 95, 58),
	},
	{
		id = "LAVA", name = "Lava Lake", clock = 20.5, density = 0.45,
		atmo = Color3.fromRGB(255, 120, 60), decay = Color3.fromRGB(120, 30, 10),
		void = Color3.fromRGB(255, 90, 20), rock = Color3.fromRGB(55, 40, 40),
		base = Enum.Material.Basalt, bridge = Enum.Material.DiamondPlate, bridgeColor = Color3.fromRGB(80, 70, 70),
	},
	{
		id = "ICE", name = "Frozen Peak", clock = 13, density = 0.42,
		atmo = Color3.fromRGB(225, 240, 255), decay = Color3.fromRGB(150, 180, 220),
		void = Color3.fromRGB(150, 220, 255), rock = Color3.fromRGB(205, 225, 245),
		base = Enum.Material.Ice, bridge = Enum.Material.Ice, bridgeColor = Color3.fromRGB(190, 230, 255),
	},
	{
		id = "CANDY", name = "Candy Land", clock = 14, density = 0.3,
		atmo = Color3.fromRGB(255, 205, 235), decay = Color3.fromRGB(255, 150, 200),
		void = Color3.fromRGB(255, 120, 200), rock = Color3.fromRGB(255, 175, 215),
		base = Enum.Material.SmoothPlastic, bridge = Enum.Material.SmoothPlastic, bridgeColor = Color3.fromRGB(255, 240, 180),
	},
	{
		id = "SPACE", name = "Space Station", clock = 0, density = 0.25, gravity = 110,
		atmo = Color3.fromRGB(120, 120, 255), decay = Color3.fromRGB(20, 20, 60),
		void = Color3.fromRGB(25, 10, 70), rock = Color3.fromRGB(70, 70, 90),
		base = Enum.Material.DiamondPlate, bridge = Enum.Material.Metal, bridgeColor = Color3.fromRGB(150, 155, 170),
	},
	{
		id = "JUNGLE", name = "Jungle Ruins", clock = 9, density = 0.42,
		atmo = Color3.fromRGB(205, 255, 190), decay = Color3.fromRGB(60, 110, 60),
		void = Color3.fromRGB(30, 90, 40), rock = Color3.fromRGB(85, 105, 70),
		base = Enum.Material.Cobblestone, bridge = Enum.Material.WoodPlanks, bridgeColor = Color3.fromRGB(110, 80, 45),
	},
}

-- Modes: the rule for this round.
Config.Modes = {
	CLASSIC = { name = "CROWD FALLS", desc = "The MOST crowded platform falls" },
	MIRROR = { name = "MIRROR ROUND", desc = "Flipped! The LEAST crowded platform falls" },
}
Config.MIRROR_CHANCE = 0.2 -- from round 2, only with 5+ alive

-- Events: a modifier on top. All 9 before any repeat.
Config.Events = {
	NONE = { name = "NO EVENT", desc = "Pure mind games" },
	BLIND = { name = "BLIND COUNT", desc = "Counts vanish in the last 5 seconds" },
	LOWGRAV = { name = "LOW GRAVITY", desc = "Floaty jumps, shoves fly further" },
	SPEED = { name = "SPEED RUSH", desc = "Everyone runs way faster" },
	FRENZY = { name = "SLAP FEST", desc = "Mega slaps, almost no cooldown" },
	BLACKOUT = { name = "BLACKOUT", desc = "Lights out. You can barely see" },
	WIND = { name = "WIND STORM", desc = "Gusts push everyone around" },
	GOLDEN = { name = "GOLDEN ROUND", desc = "Survivors get 3x coins" },
	CRUMBLE = { name = "CRUMBLING", desc = "Planks drop while you run" },
	LIAR = { name = "LYING SCREENS", desc = "Counts are FAKE in the last 4 seconds" },
}
Config.EventOrder = { "BLIND", "LOWGRAV", "SPEED", "FRENZY", "WIND", "GOLDEN", "CRUMBLE", "LIAR", "BLACKOUT" }

-- Troll developer products. Create each one on the Creator Hub (Monetization > Developer Products),
-- set the Robux price there, and paste its id here. id 0 = free test button in Studio, hidden live.
Config.TrollProducts = {
	{ id = "EARTHQUAKE", name = "Earthquake", desc = "Shake the arena, drop random planks", robux = 25, productId = 0 },
	{ id = "WIND", name = "Wind Blast", desc = "Blow everyone sideways", robux = 15, productId = 0 },
	{ id = "SWAP", name = "Swap", desc = "Two random players swap places", robux = 19, productId = 0 },
	{ id = "LIAR", name = "Fake Counts", desc = "Screens lie for 4 seconds", robux = 25, productId = 0 },
	{ id = "GOLDEN", name = "Golden Round", desc = "Next round pays 3x coins to everyone", robux = 49, productId = 0 },
	{ id = "REVIVE", name = "Revive", desc = "Jump back into the current match", robux = 29, productId = 0, personal = true },
}
Config.REVIVE_FALLBACK_COINS = 150 -- paid if the match ended before the revive could happen

local function seq(...)
	local colors = { ... }
	if #colors == 1 then
		return ColorSequence.new(colors[1])
	end
	local kps = {}
	for i, c in colors do
		table.insert(kps, ColorSequenceKeypoint.new((i - 1) / (#colors - 1), c))
	end
	return ColorSequence.new(kps)
end

Config.Trails = {
	{ id = "None", name = "No Trail", price = 0, color = nil },
	{ id = "Cloud", name = "Cloud", price = 100, color = seq(Color3.fromRGB(255, 255, 255), Color3.fromRGB(180, 200, 255)) },
	{ id = "Ember", name = "Ember", price = 250, color = seq(Color3.fromRGB(255, 220, 80), Color3.fromRGB(255, 50, 20)) },
	{ id = "Ocean", name = "Ocean", price = 400, color = seq(Color3.fromRGB(60, 240, 255), Color3.fromRGB(20, 60, 255)) },
	{ id = "Toxic", name = "Toxic", price = 600, color = seq(Color3.fromRGB(180, 255, 40), Color3.fromRGB(20, 120, 20)) },
	{ id = "Gold", name = "Gold", price = 1200, color = seq(Color3.fromRGB(255, 240, 150), Color3.fromRGB(255, 170, 0)) },
	{
		id = "Rainbow",
		name = "Rainbow",
		price = 3000,
		color = seq(
			Color3.fromRGB(255, 50, 50),
			Color3.fromRGB(255, 200, 0),
			Color3.fromRGB(50, 255, 80),
			Color3.fromRGB(40, 160, 255),
			Color3.fromRGB(200, 60, 255)
		),
	},
}

function Config.getTrail(id)
	for _, t in Config.Trails do
		if t.id == id then
			return t
		end
	end
	return nil
end

-- Rank by total wins, shown over your head
Config.Ranks = {
	{ wins = 0, name = "Rookie", color = Color3.fromRGB(200, 200, 200) },
	{ wins = 3, name = "Sneaky", color = Color3.fromRGB(120, 255, 120) },
	{ wins = 10, name = "Mind Reader", color = Color3.fromRGB(80, 200, 255) },
	{ wins = 30, name = "Odd One", color = Color3.fromRGB(200, 120, 255) },
	{ wins = 100, name = "Bridge Legend", color = Color3.fromRGB(255, 190, 40) },
	{ wins = 300, name = "Untouchable", color = Color3.fromRGB(255, 70, 70) },
}

function Config.getRank(wins)
	local rank = Config.Ranks[1]
	for _, r in Config.Ranks do
		if wins >= r.wins then
			rank = r
		end
	end
	return rank
end

return Config
