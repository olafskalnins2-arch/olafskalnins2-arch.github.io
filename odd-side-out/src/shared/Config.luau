-- All tuning lives here. Change numbers, not code.
local Config = {}

Config.GAME_NAME = "ODD SIDE OUT"

-- Match flow
Config.FILL_TO = 6 -- bots fill every match up to this many contestants (never an empty server)
Config.FIRST_INTERMISSION = 8
Config.INTERMISSION = 12
Config.COUNTDOWN = 3
Config.BRIDGE_TIME_START = 16 -- round 1 bridge timer
Config.BRIDGE_TIME_STEP = 2 -- each round is this much shorter
Config.BRIDGE_TIME_MIN = 8
Config.WARNING_TIME = 5 -- bridge flashes red in the last N seconds
Config.HIDDEN_TIME = 5 -- BLIND twist hides counts in the last N seconds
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
	PLATFORM_OFFSET = 42,
	BRIDGE_WIDTH = 9,
	PLANKS = 14,
	LEFT_COLOR = Color3.fromRGB(45, 140, 255),
	RIGHT_COLOR = Color3.fromRGB(255, 140, 30),
	LOBBY_CENTER = Vector3.new(0, 85, 85),
	KILL_Y = 20,
}

Config.SideNames = { Left = "BLUE", Right = "ORANGE" }

Config.Twists = {
	NONE = { name = "", desc = "" },
	BLIND = { name = "BLIND COUNT", desc = "Counts vanish in the last 5 seconds" },
	LOWGRAV = { name = "LOW GRAVITY", desc = "Floaty jumps, shoves fly further" },
	SPEED = { name = "SPEED RUSH", desc = "Everyone runs way faster" },
	FRENZY = { name = "SHOVE FRENZY", desc = "Shove has almost no cooldown" },
}
Config.TwistOrder = { "BLIND", "LOWGRAV", "SPEED", "FRENZY" }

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
