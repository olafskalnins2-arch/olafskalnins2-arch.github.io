# ODD SIDE OUT: full handoff for a Roblox Studio session

You are taking over a finished prototype of a Roblox game. Every script is at the bottom of this file. Build it in Studio exactly as described, then do the "Next tasks" list. Don't redesign the game; the owner has already decided the design.

## The game in one line

Everyone spawns in the middle. A timer runs and you run to one of 2–4 platforms. The bridges collapse, and **the MOST crowded platform falls**. Survivors play the next round. Every round rolls a new **map + rule + event**, revealed on a slot-machine reel. Last one standing wins.

## Owner's decisions (keep these)

- **Same core loop every round, the variety comes from rotation.** 6 map skins, 2 rules (CLASSIC = most crowded falls; MIRROR = least crowded falls, 20% chance from round 2 with 5+ alive), 9 events: BLIND (counts "?" for the last 5 s), LOWGRAV, SPEED, FRENZY ("SLAP FEST", mega slaps), WIND, GOLDEN (3x coins), CRUMBLE (planks drop), LIAR (fake counts for the last 4 s), BLACKOUT. Shuffle bags, so everything appears before any repeats.
- **Platform count follows how many are alive:** 4 platforms at 16+, 3 at 8–15, 2 below that. Every platform has a big count screen plus a floating counter. The HUD shows a count box per platform.
- **Ties:** if every occupied platform is tied, one random platform falls. Everyone on one platform means it falls, and the round is replayed (at most 2 replays).
- **Shove is free for everyone** (F / ButtonX / mobile button). Never paywall it.
- **Bots fill every match to 12,** labelled [BOT]. 5 personalities: HERDER, CONTRARIAN, LATE (sprints at the end), READER (avoids the obvious safe pick), BLUFFER (fake-outs). Bots only see what humans see and react with a delay. **No friend avatars on bots** (rejected: creepy and a policy risk).
- **One arena, max 40 players.** No second arena. Big screens fix readability.
- **Money:** troll developer products bought by anyone, alive or dead, with the buyer's name announced: Earthquake 25, Wind 15, Swap 19, Fake Counts 25, Golden Round 49, Revive 29 (Robux). Revive pops up right after elimination; if the match ends first, the buyer gets 150 coins instead. Trail cosmetics for coins. An optional 2x coins game pass.
- **The game must not depend on chat or voice,** because Roblox requires an age check for all chat since Jan 2026.
- The owner wants quick money. Sessions of 15+ minutes matter most, because Roblox ranks games by playtime and return rate.

## Agreed numbers NOT yet in the code (do this first)

| Thing | In code now | Change to |
|---|---|---|
| Round timers | 14 → 12 → 10 → 8 | Round 1: 10 s, round 2: 8 s, round 3+: 7 s, final 2–3 alive: 6 s |
| Arm length (hub edge to platform) | 23 studs (RADIUS 44, platform 26) | 18 studs |
| Platform, 2–3 platform layout | 26×26 | 20×20 |
| Platform, 4 platform layout | 26×26 | 24×24 |
| Hub | 16×16 | 16×16 up to 20 contestants, 22×22 for 21–40 |
| Arm width | 9 | 8 |
| Shove range / force | 9 / 65 | 8 / 70 |

The rule behind the timer: timer = first run (about 2 s) + one switch (about 3.5 s) + 1–2 s to read the screens. Don't go below 6 s, or switching becomes impossible and it turns into a coin flip.

## Setup in Studio

**With Rojo (preferred):** this file's scripts match the Rojo project below. Create the folder `odd-side-out/` with `default.project.json` and `src/...` exactly as listed, run `rojo serve`, and in Studio do **File → New → Baseplate** (never sync into another existing game), delete the Baseplate part, then **Plugins → Rojo → Connect**.

**Without Rojo:** create these by hand in a new Baseplate place:
- `ReplicatedStorage/Shared` (Folder) holding ModuleScripts `Config`, `Net`
- `ServerScriptService/Server` (**Script**, source = `init.server.luau`) holding ModuleScripts `Arena`, `Bots`, `Cosmetics`, `DataService`, `Leaderboard`, `RoundManager`, `ShoveService`, `TrollService`
- `StarterPlayer/StarterPlayerScripts/Client` (**LocalScript**, source = `init.client.luau`) holding ModuleScripts `Fx`, `Hud`, `Reel`, `ShopUI`, `TrollUI`, `UI`

The scripts require each other by those exact names and parents (`script.Arena`, `script.Parent.Hud`, `ReplicatedStorage.Shared.Config`), so the hierarchy must match.

**Also:**
- Delete the default Baseplate. The scripts build the whole map: lobby, void, and a fresh arena every round.
- Game Settings → Security → **Enable Studio Access to API Services**, or nothing saves (the game warns about it).
- Max players 40.
- Studio solo works: bots fill the match. In Studio the troll buttons are free test buttons (products with id 0).

## Before publishing

1. Creator Hub → Monetization → Developer Products: create the 6 troll products and set the prices there. Paste each id into `Config.TrollProducts[*].productId`. With id 0 a product is hidden in the live game.
2. Optional: create the 2x Coins game pass and put its id in `Config.GAMEPASS_2X_COINS`.
3. Replace the placeholder sounds in `src/client/Fx.luau`. They are built-in `rbxasset://` engine sounds. Use proper ones from the Creator Store.
4. Check that the bot animation ids in `Bots.luau` load (default R15 run 913376220, idle 507766388; written from memory).

## Status and known issues

- The code compiles and passes luau-lsp type analysis with the Roblox definitions. **It has never run in Studio.** Expect first-run bugs, and fix them using the Output window.
- **Maps are reskins only** (colours, materials, lighting, void colour). Ice doesn't actually make characters slide much.
- The shoved player's own client applies the knockback, so exploiters can ignore it. That's acceptable for now.
- Purchase receipts are de-duplicated in memory only, per server. Fine for consumable effects.

## Next tasks, in order

1. Build it, Play solo, and fix every error in Output. Run a full match through to the win screen.
2. Apply the agreed numbers above. Hub and platform sizes must scale per layout and player count in `Arena.luau` and `Config.luau`.
3. Playtest each event and the MIRROR rule. Force them by temporarily editing `Config.EventOrder` or `MIRROR_CHANCE`.
4. Test each troll product with the Studio buttons, including Revive after getting eliminated.
5. Two real layout variants for "what's next" excitement: moving platforms, and a spinning hub.
6. Real sounds and music, plus the slow-motion collapse replay.
7. Before going live: the product ids, then a test with 10 real kids, then a small Roblox ads budget.

## Files (complete source below)

| File | Does |
|---|---|
| `default.project.json` | Rojo layout |
| `src/shared/Config.luau` | Every tuning number, maps, modes, events, troll products, trails, ranks |
| `src/shared/Net.luau` | Creates and gets the remotes |
| `src/server/init.server.luau` | Server boot order |
| `src/server/RoundManager.luau` | Core loop: rotation, rounds, counting, falls, rewards, trolls, revive |
| `src/server/Arena.luau` | Builds the lobby and void, and a hub + arms + platforms per round, with map skins |
| `src/server/Bots.luau` | Bot spawning, animation, 5 personalities |
| `src/server/ShoveService.luau` | Server-validated shove |
| `src/server/TrollService.luau` | ProcessReceipt for the troll products, plus Studio test buttons |
| `src/server/DataService.luau` | Saves with retry, session lock, autosave, daily reward, 2x pass |
| `src/server/Cosmetics.luau` | Trail shop and overhead rank tag |
| `src/server/Leaderboard.luau` | Global top wins board |
| `src/client/init.client.luau` | Client boot: data, shove input, server effects, prompts |
| `src/client/Hud.luau` | Timer, platform counts, announcements, coins, tutorial |
| `src/client/Reel.luau` | NEXT ROUND slot machine |
| `src/client/ShopUI.luau` | Trail shop |
| `src/client/TrollUI.luau` | Troll shop and the Revive button |
| `src/client/Fx.luau` | Sounds, camera shake, confetti |
| `src/client/UI.luau` | UI helpers |

---

# SOURCE CODE

## `default.project.json`

```json
{
  "name": "OddSideOut",
  "tree": {
    "$className": "DataModel",
    "ReplicatedStorage": {
      "Shared": { "$path": "src/shared" }
    },
    "ServerScriptService": {
      "Server": { "$path": "src/server" }
    },
    "StarterPlayer": {
      "StarterPlayerScripts": {
        "Client": { "$path": "src/client" }
      }
    }
  }
}
```

## `src/shared/Config.luau`

```lua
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
```

## `src/shared/Net.luau`

```lua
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
```

## `src/server/init.server.luau`

```lua
-- Server entry point. Order matters: remotes first, then services, then the loop.
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Net = require(ReplicatedStorage.Shared.Net)
Net.setup()

local Arena = require(script.Arena)
local DataService = require(script.DataService)
local Cosmetics = require(script.Cosmetics)
local Leaderboard = require(script.Leaderboard)
local RoundManager = require(script.RoundManager)
local ShoveService = require(script.ShoveService)
local TrollService = require(script.TrollService)

local boardLabel = Arena.buildWorld()
DataService.init()
Cosmetics.init(RoundManager)
ShoveService.init(RoundManager)
TrollService.init(RoundManager)
Leaderboard.init(boardLabel)

task.spawn(RoundManager.run)
```

## `src/server/Arena.luau`

```lua
-- Builds the whole map in code: lobby, void, and a fresh arena every round.
local Lighting = game:GetService("Lighting")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Workspace = game:GetService("Workspace")

local Config = require(ReplicatedStorage.Shared.Config)
local A = Config.Arena

local Arena = {}

local SIZE = A.PLATFORM_SIZE
local TOP = A.Y + SIZE.Y / 2

Arena.TOP = TOP
Arena.current = nil :: any

local function make(className: string, props: { [string]: any }, parent: Instance?): any
	local inst = Instance.new(className)
	for k, v in props do
		(inst :: any)[k] = v
	end
	inst.Parent = parent
	return inst
end

local function block(props: { [string]: any }, parent: Instance?): Part
	if props.Anchored == nil then
		props.Anchored = true
	end
	props.TopSurface = Enum.SurfaceType.Smooth
	props.BottomSurface = Enum.SurfaceType.Smooth
	return make("Part", props, parent)
end

local function textBoard(part: BasePart, face: Enum.NormalId, title: string, body: string): TextLabel
	local gui = make("SurfaceGui", {
		Face = face,
		SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud,
		PixelsPerStud = 40,
		LightInfluence = 0,
	}, part)
	make("TextLabel", {
		Size = UDim2.fromScale(1, 0.16),
		BackgroundTransparency = 1,
		Font = Enum.Font.FredokaOne,
		TextScaled = true,
		TextColor3 = Color3.fromRGB(255, 220, 80),
		Text = title,
	}, gui)
	return make("TextLabel", {
		Name = "Body",
		Position = UDim2.fromScale(0.05, 0.18),
		Size = UDim2.fromScale(0.9, 0.78),
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamBold,
		TextScaled = true,
		TextWrapped = true,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextYAlignment = Enum.TextYAlignment.Top,
		TextColor3 = Color3.new(1, 1, 1),
		Text = body,
	}, gui)
end

-- Static world, built once. Returns the leaderboard text label.
function Arena.buildWorld(): TextLabel
	Lighting.ClockTime = 17.2
	Lighting.Brightness = 2.2
	Lighting.Ambient = Color3.fromRGB(70, 60, 90)
	Lighting.OutdoorAmbient = Color3.fromRGB(120, 100, 140)
	Arena.atmosphere = make("Atmosphere", {
		Density = 0.32,
		Offset = 0.2,
		Color = Color3.fromRGB(255, 190, 160),
		Decay = Color3.fromRGB(110, 70, 120),
		Glare = 0.4,
		Haze = 1.4,
	}, Lighting)
	make("BloomEffect", { Intensity = 0.6, Size = 30, Threshold = 1.4 }, Lighting)
	make("ColorCorrectionEffect", { Saturation = 0.18, Contrast = 0.08 }, Lighting)

	local world = make("Folder", { Name = "World" }, Workspace)

	-- Glowing void far below: you see where you will die.
	Arena.void = block({
		Name = "Void",
		Size = Vector3.new(1200, 1, 1200),
		Position = Vector3.new(0, A.Y - 120, 0),
		Material = Enum.Material.Neon,
		Color = Color3.fromRGB(90, 10, 40),
		CanCollide = false,
		CanQuery = false,
		CanTouch = false,
	}, world)

	-- Decorative floating rocks
	local rng = Random.new(7)
	Arena.rocks = {}
	for _ = 1, 18 do
		local s = rng:NextNumber(4, 14)
		local rock = block({
			Name = "Rock",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(s, s, s),
			Position = Vector3.new(rng:NextNumber(-160, 160), rng:NextNumber(A.Y - 60, A.Y + 40), rng:NextNumber(-160, -40)),
			Material = Enum.Material.Rock,
			Color = Color3.fromRGB(85, 75, 95),
			CanCollide = false,
		}, world)
		table.insert(Arena.rocks, rock)
	end

	-- Lobby island overlooking the arena (spectators watch every round live)
	local L = A.LOBBY_CENTER
	local lobbySize = Vector3.new(56, 4, 34)
	block({
		Name = "Lobby",
		Size = lobbySize,
		Position = L,
		Material = Enum.Material.Slate,
		Color = Color3.fromRGB(60, 55, 75),
	}, world)
	block({
		Name = "LobbyRock",
		Shape = Enum.PartType.Ball,
		Size = Vector3.new(40, 40, 40),
		Position = L - Vector3.new(0, 20, 0),
		Material = Enum.Material.Rock,
		Color = Color3.fromRGB(75, 65, 85),
	}, world)
	make("SpawnLocation", {
		Name = "LobbySpawn",
		Size = Vector3.new(10, 1, 10),
		Position = L + Vector3.new(0, 2.5, 6),
		Anchored = true,
		Neutral = true,
		Duration = 0,
		Material = Enum.Material.Neon,
		Color = Color3.fromRGB(255, 220, 80),
		Transparency = 0.4,
		CanCollide = true,
		TopSurface = Enum.SurfaceType.Smooth,
	}, world)
	-- Glass wall on the arena side + rails, so nobody falls out of the lobby
	local hx, hz = lobbySize.X / 2, lobbySize.Z / 2
	block({
		Name = "Glass",
		Size = Vector3.new(lobbySize.X, 6, 0.5),
		Position = L + Vector3.new(0, 5, -hz),
		Material = Enum.Material.Glass,
		Transparency = 0.75,
		Color = Color3.fromRGB(200, 230, 255),
	}, world)
	for _, d in { Vector3.new(0, 0, hz), Vector3.new(hx, 0, 0), Vector3.new(-hx, 0, 0) } do
		local size = if d.X ~= 0 then Vector3.new(0.6, 4, lobbySize.Z) else Vector3.new(lobbySize.X, 4, 0.6)
		block({
			Name = "Rail",
			Size = size,
			Position = L + d + Vector3.new(0, 4, 0),
			Material = Enum.Material.Neon,
			Color = Color3.fromRGB(255, 220, 80),
			Transparency = 0.3,
		}, world)
	end

	local rules = block({
		Name = "RulesBoard",
		Size = Vector3.new(1, 14, 20),
		Position = L + Vector3.new(-hx + 2, 9, 4),
		Color = Color3.fromRGB(25, 20, 35),
		Material = Enum.Material.SmoothPlastic,
	}, world)
	textBoard(
		rules,
		Enum.NormalId.Right,
		"HOW TO PLAY",
		"1. You spawn in the middle\n2. Run to a platform\n3. The bridges collapse\n4. The MOST crowded platform FALLS\n5. Every round: new map, mode and event\n6. Last one standing wins\n\n[F] / button = SHOVE"
	)

	local board = block({
		Name = "Leaderboard",
		Size = Vector3.new(1, 14, 20),
		Position = L + Vector3.new(hx - 2, 9, 4),
		Color = Color3.fromRGB(25, 20, 35),
		Material = Enum.Material.SmoothPlastic,
	}, world)
	return textBoard(board, Enum.NormalId.Left, "TOP WINS", "Loading...")
end


local function weldTo(base: BasePart, model: Instance)
	for _, p in model:GetDescendants() do
		if p:IsA("BasePart") and p ~= base then
			make("WeldConstraint", { Part0 = base, Part1 = p }, base)
		end
	end
end

-- Direction from the hub to platform i, for a layout of n platforms.
local function dirOf(i: number, n: number): Vector3
	local angle
	if n == 2 then
		angle = if i == 1 then math.pi else 0
	elseif n == 3 then
		angle = -math.pi / 2 + (i - 1) * (2 * math.pi / 3)
	else
		angle = math.pi / 4 + (i - 1) * (math.pi / 2)
	end
	return Vector3.new(math.cos(angle), 0, math.sin(angle))
end

-- Look/lighting of a map. Lobby uses the same sky, so the whole server changes with it.
function Arena.applyMap(map)
	Lighting.ClockTime = map.clock
	if Arena.atmosphere then
		Arena.atmosphere.Density = map.density
		Arena.atmosphere.Color = map.atmo
		Arena.atmosphere.Decay = map.decay
	end
	if Arena.void then
		Arena.void.Color = map.void
	end
	for _, r in Arena.rocks or {} do
		r.Color = map.rock
	end
end

function Arena.setBlackout(on: boolean, map)
	if Arena.atmosphere then
		Arena.atmosphere.Density = if on then 0.85 else map.density
		Arena.atmosphere.Color = if on then Color3.fromRGB(10, 10, 20) else map.atmo
	end
	Lighting.ClockTime = if on then 0 else map.clock
end

function Arena.clear()
	if Arena.current then
		Arena.current.model:Destroy()
		Arena.current = nil
	end
end

-- Fresh arena for a round: hub in the middle, n arms, n platforms.
function Arena.build(n: number, map)
	Arena.clear()
	local model = make("Model", { Name = "Arena" })
	local data = { model = model, n = n, platforms = {}, frames = {}, planks = {}, counters = {}, screens = {} }
	local half = SIZE.X / 2

	for i = 1, n do
		local slot = Config.Platforms[i]
		local color = slot.color
		local dir = dirOf(i, n)
		local center = dir * A.RADIUS + Vector3.new(0, A.Y, 0)
		local frame = CFrame.lookAt(center, Vector3.new(0, A.Y, 0)) -- -Z faces the hub
		data.frames[i] = frame
		local pm = make("Model", { Name = slot.name }, model)
		local base = block({
			Name = "Base",
			Size = SIZE,
			CFrame = frame,
			Material = map.base,
			Color = color:Lerp(Color3.fromRGB(30, 30, 40), 0.5),
		}, pm)
		block({
			Name = "Pad",
			Size = Vector3.new(SIZE.X - 6, 0.1, SIZE.Z - 6),
			CFrame = frame * CFrame.new(0, SIZE.Y / 2 + 0.05, 0),
			Material = Enum.Material.Neon,
			Color = color,
			Transparency = 0.55,
			CanCollide = false,
			CanQuery = false,
		}, pm)
		for _, e in
			{
				{ Vector3.new(0, 0, half), Vector3.new(SIZE.X, 0.4, 0.6) },
				{ Vector3.new(0, 0, -half), Vector3.new(SIZE.X, 0.4, 0.6) },
				{ Vector3.new(half, 0, 0), Vector3.new(0.6, 0.4, SIZE.Z) },
				{ Vector3.new(-half, 0, 0), Vector3.new(0.6, 0.4, SIZE.Z) },
			}
		do
			block({
				Name = "Trim",
				Size = e[2],
				CFrame = frame * CFrame.new(e[1] + Vector3.new(0, SIZE.Y / 2 + 0.2, 0)),
				Material = Enum.Material.Neon,
				Color = color,
				CanCollide = false,
				CanQuery = false,
			}, pm)
		end
		block({
			Name = "Rock",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(22, 22, 22),
			CFrame = frame * CFrame.new(0, -10, 0),
			Material = Enum.Material.Rock,
			Color = map.rock,
			CanCollide = false,
		}, pm)
		for _, c in { Vector3.new(half - 1, 0, half - 1), Vector3.new(-half + 1, 0, half - 1) } do
			local post = block({
				Name = "Post",
				Size = Vector3.new(0.8, 7, 0.8),
				CFrame = frame * CFrame.new(c + Vector3.new(0, SIZE.Y / 2 + 3.5, 0)),
				Material = Enum.Material.Neon,
				Color = color,
				CanCollide = false,
				CanQuery = false,
			}, pm)
			make("PointLight", { Range = 16, Brightness = 1.6, Color = color }, post)
		end

		-- Big count screen at the back edge, facing the hub. Everyone reads it from anywhere.
		local screen = block({
			Name = "Screen",
			Size = Vector3.new(16, 9, 0.6),
			CFrame = frame * CFrame.new(0, SIZE.Y / 2 + 9, half + 0.5),
			Material = Enum.Material.SmoothPlastic,
			Color = Color3.fromRGB(15, 12, 22),
			CanCollide = false,
		}, pm)
		local sg = make("SurfaceGui", {
			Face = Enum.NormalId.Front,
			SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud,
			PixelsPerStud = 30,
			LightInfluence = 0,
			AlwaysOnTop = false,
		}, screen)
		make("TextLabel", {
			Size = UDim2.fromScale(1, 0.25),
			BackgroundColor3 = color,
			Font = Enum.Font.FredokaOne,
			TextScaled = true,
			TextColor3 = Color3.new(1, 1, 1),
			Text = slot.name,
		}, sg)
		data.screens[i] = make("TextLabel", {
			Position = UDim2.fromScale(0, 0.25),
			Size = UDim2.fromScale(1, 0.75),
			BackgroundTransparency = 1,
			Font = Enum.Font.FredokaOne,
			TextScaled = true,
			TextColor3 = Color3.new(1, 1, 1),
			Text = "0",
		}, sg)

		-- Floating counter too, visible from far away
		local holder = block({
			Name = "Counter",
			Size = Vector3.new(1, 1, 1),
			CFrame = frame * CFrame.new(0, SIZE.Y / 2 + 22, 0),
			Transparency = 1,
			CanCollide = false,
			CanQuery = false,
			CanTouch = false,
		}, pm)
		local bb = make("BillboardGui", {
			Size = UDim2.fromOffset(160, 100),
			AlwaysOnTop = true,
			MaxDistance = 1000,
			LightInfluence = 0,
		}, holder)
		data.counters[i] = make("TextLabel", {
			Size = UDim2.fromScale(1, 1),
			BackgroundTransparency = 1,
			Font = Enum.Font.FredokaOne,
			TextScaled = true,
			TextColor3 = Color3.new(1, 1, 1),
			TextStrokeColor3 = color,
			TextStrokeTransparency = 0,
			Text = "0",
		}, bb)

		weldTo(base, pm)
		data.platforms[i] = pm

		-- Arm from the hub edge to the platform edge
		local startD = A.HUB / 2
		local endD = A.RADIUS - half
		local len = (endD - startD) / A.ARM_PLANKS
		for k = 1, A.ARM_PLANKS do
			local d = startD + (k - 0.5) * len
			local pos = dir * d + Vector3.new(0, TOP - 0.75, 0)
			local c = if k % 2 == 0 then map.bridgeColor else map.bridgeColor:Lerp(Color3.new(0, 0, 0), 0.12)
			local p = block({
				Name = "Plank",
				Size = Vector3.new(A.ARM_WIDTH, 1.5, len - 0.2),
				CFrame = CFrame.lookAt(pos, pos + dir),
				Material = map.bridge,
				Color = c,
			}, model)
			p:SetAttribute("BaseColor", c)
			table.insert(data.planks, p)
		end
	end

	-- Hub: 4x4-stud tiles, everyone spawns here
	local tiles = A.HUB // 4
	for x = 1, tiles do
		for z = 1, tiles do
			local pos = Vector3.new((x - 0.5) * 4 - A.HUB / 2, TOP - 0.75, (z - 0.5) * 4 - A.HUB / 2)
			local c = if (x + z) % 2 == 0 then map.bridgeColor else map.bridgeColor:Lerp(Color3.new(1, 1, 1), 0.15)
			local p = block({
				Name = "Tile",
				Size = Vector3.new(3.9, 1.5, 3.9),
				CFrame = CFrame.new(pos),
				Material = map.bridge,
				Color = c,
			}, model)
			p:SetAttribute("BaseColor", c)
			table.insert(data.planks, p)
		end
	end

	model.Parent = Workspace
	Arena.current = data
	return data
end

-- Which platform a position is on (index), or nil.
function Arena.platformOf(pos: Vector3): number?
	local cur = Arena.current
	if not cur then
		return nil
	end
	for i, frame in cur.frames do
		local lp = frame:PointToObjectSpace(pos)
		if math.abs(lp.X) <= SIZE.X / 2 + 1.5 and math.abs(lp.Z) <= SIZE.Z / 2 + 1.5 and lp.Y > SIZE.Y / 2 - 3 and lp.Y < SIZE.Y / 2 + 30 then
			return i
		end
	end
	return nil
end

function Arena.platformPoint(i: number): Vector3
	local cur = Arena.current
	if not cur or not cur.frames[i] then
		return Vector3.new(0, TOP + 3, 0)
	end
	return (cur.frames[i] * CFrame.new(0, SIZE.Y / 2 + 3, 0)).Position
end

-- Spawn spots packed on the hub.
function Arena.hubSpawn(i: number, total: number): CFrame
	local per = math.max(1, math.ceil(math.sqrt(total)))
	local row = (i - 1) // per
	local col = (i - 1) % per
	local step = math.min(3, (A.HUB - 3) / per)
	local x = (col - (per - 1) / 2) * step
	local z = (row - (per - 1) / 2) * step
	return CFrame.new(x, TOP + 3, z) * CFrame.Angles(0, math.random() * math.pi * 2, 0)
end

function Arena.setCount(i: number, text: string)
	local cur = Arena.current
	if not cur then
		return
	end
	local a, b = cur.counters[i], cur.screens[i]
	if a and a.Text ~= text then
		a.Text = text
	end
	if b and b.Text ~= text then
		b.Text = text
	end
end

function Arena.flash(on: boolean)
	local cur = Arena.current
	if not cur then
		return
	end
	for _, p in cur.planks do
		if p.Anchored then
			p.Color = if on then Color3.fromRGB(255, 60, 50) else p:GetAttribute("BaseColor")
		end
	end
end

local function dropPart(p: BasePart)
	p.Color = Color3.fromRGB(255, 50, 40)
	p.Anchored = false
	p.AssemblyAngularVelocity = Vector3.new(math.random() - 0.5, math.random() - 0.5, math.random() - 0.5) * 6
end

-- Drop `count` random planks that are still up (CRUMBLE event, Earthquake troll).
function Arena.crumble(count: number)
	local cur = Arena.current
	if not cur then
		return
	end
	local up = {}
	for _, p in cur.planks do
		if p.Anchored then
			table.insert(up, p)
		end
	end
	for _ = 1, math.min(count, #up) do
		local idx = math.random(#up)
		local p = table.remove(up, idx)
		p.Color = Color3.fromRGB(255, 160, 40)
		task.delay(0.6, function()
			if p.Parent then
				dropPart(p)
			end
		end)
	end
end

-- Hub first, then outward along every arm: late runners get caught.
function Arena.collapseBridge()
	local cur = Arena.current
	if not cur then
		return
	end
	local planks = {}
	for _, p in cur.planks do
		if p.Anchored then
			table.insert(planks, p)
		end
	end
	table.sort(planks, function(a, b)
		return Vector3.new(a.Position.X, 0, a.Position.Z).Magnitude < Vector3.new(b.Position.X, 0, b.Position.Z).Magnitude
	end)
	for i, p in planks do
		dropPart(p)
		if i % 4 == 0 then
			task.wait(0.05)
		end
	end
end

-- Shake then drop every platform in the list at once.
function Arena.dropPlatforms(list: { number })
	local cur = Arena.current
	if not cur then
		return
	end
	local models, origins = {}, {}
	for _, i in list do
		local m = cur.platforms[i]
		if m then
			table.insert(models, m)
			table.insert(origins, m:GetPivot())
		end
	end
	for step = 1, 22 do
		local a = 0.15 + step * 0.02
		for k, m in models do
			m:PivotTo(origins[k] * CFrame.new((math.random() - 0.5) * a, (math.random() - 0.5) * a * 0.5, (math.random() - 0.5) * a))
		end
		task.wait(0.045)
	end
	for k, m in models do
		m:PivotTo(origins[k])
		for _, p in m:GetDescendants() do
			if p:IsA("BasePart") then
				p.Anchored = false
			end
		end
		local base = m:FindFirstChild("Base") :: BasePart
		base.AssemblyAngularVelocity = Vector3.new(math.random() - 0.5, 0, math.random() - 0.5) * 1.5
	end
end

return Arena
```

## `src/server/Bots.luau`

```lua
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
```

## `src/server/Cosmetics.luau`

```lua
-- Trails shop + overhead rank tag (name, rank, win streak).
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)
local DataService = require(script.Parent.DataService)

local Cosmetics = {}
local lastRequest: { [Player]: number } = {}

local function applyTrail(player: Player)
	local char = player.Character
	local d = DataService.get(player)
	local root = char and char:FindFirstChild("HumanoidRootPart")
	if not root or not d then
		return
	end
	local old = root:FindFirstChild("CosmeticTrail")
	if old then
		old:Destroy()
	end
	for _, n in { "TrailA0", "TrailA1" } do
		local a = root:FindFirstChild(n)
		if a then
			a:Destroy()
		end
	end
	local trail = Config.getTrail(d.equipped)
	if not trail or not trail.color then
		return
	end
	local a0 = Instance.new("Attachment")
	a0.Name = "TrailA0"
	a0.Position = Vector3.new(0, 0.9, 0)
	a0.Parent = root
	local a1 = Instance.new("Attachment")
	a1.Name = "TrailA1"
	a1.Position = Vector3.new(0, -0.9, 0)
	a1.Parent = root
	local t = Instance.new("Trail")
	t.Name = "CosmeticTrail"
	t.Attachment0 = a0
	t.Attachment1 = a1
	t.Color = trail.color
	t.Lifetime = 0.45
	t.LightEmission = 0.6
	t.Transparency = NumberSequence.new(0.1, 1)
	t.WidthScale = NumberSequence.new(1, 0.2)
	t.Parent = root
end

local function applyTag(player: Player)
	local char = player.Character
	local d = DataService.get(player)
	local head = char and char:FindFirstChild("Head")
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	if not head or not hum or not d then
		return
	end
	hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
	local old = head:FindFirstChild("RankTag")
	if old then
		old:Destroy()
	end
	local rank = Config.getRank(d.wins)
	local bb = Instance.new("BillboardGui")
	bb.Name = "RankTag"
	bb.Size = UDim2.fromOffset(200, 54)
	bb.StudsOffset = Vector3.new(0, 2.6, 0)
	bb.MaxDistance = 80
	bb.LightInfluence = 0
	local name = Instance.new("TextLabel")
	name.Size = UDim2.fromScale(1, 0.55)
	name.BackgroundTransparency = 1
	name.Font = Enum.Font.FredokaOne
	name.TextScaled = true
	name.TextColor3 = Color3.new(1, 1, 1)
	name.TextStrokeTransparency = 0.3
	name.Text = player.DisplayName
	name.Parent = bb
	local sub = Instance.new("TextLabel")
	sub.Position = UDim2.fromScale(0, 0.55)
	sub.Size = UDim2.fromScale(1, 0.45)
	sub.BackgroundTransparency = 1
	sub.Font = Enum.Font.GothamBlack
	sub.TextScaled = true
	sub.TextColor3 = rank.color
	sub.TextStrokeTransparency = 0.3
	sub.Text = rank.name .. (if d.streak >= 2 then "  🔥" .. d.streak else "")
	sub.Parent = bb
	bb.Parent = head
end

function Cosmetics.refresh(player: Player)
	applyTrail(player)
	applyTag(player)
end

local function rateLimited(player: Player): boolean
	local t = os.clock()
	if lastRequest[player] and t - lastRequest[player] < 0.3 then
		return true
	end
	lastRequest[player] = t
	return false
end

function Cosmetics.init(Round)
	Round.onStatsChanged = Cosmetics.refresh

	local function hook(player: Player)
		player.CharacterAdded:Connect(function(char)
			char:WaitForChild("HumanoidRootPart", 10)
			char:WaitForChild("Head", 10)
			Cosmetics.refresh(player)
		end)
		if player.Character then
			Cosmetics.refresh(player)
		end
	end
	Players.PlayerAdded:Connect(hook)
	for _, p in Players:GetPlayers() do
		hook(p)
	end
	DataService.Loaded:Connect(function(player)
		Cosmetics.refresh(player)
	end)
	Players.PlayerRemoving:Connect(function(player)
		lastRequest[player] = nil
	end)

	Net.get("Buy").OnServerInvoke = function(player, id)
		if rateLimited(player) or type(id) ~= "string" then
			return false, "Slow down", nil
		end
		local d = DataService.get(player)
		local trail = Config.getTrail(id)
		if not d or not trail then
			return false, "Unknown item", nil
		end
		if d.owned[id] then
			return false, "Already owned", DataService.publicView(player)
		end
		if d.coins < trail.price then
			return false, "Need " .. (trail.price - d.coins) .. " more coins", DataService.publicView(player)
		end
		d.coins -= trail.price
		d.owned[id] = true
		d.equipped = id
		DataService.push(player)
		applyTrail(player)
		return true, "Bought " .. trail.name .. "!", DataService.publicView(player)
	end

	Net.get("Equip").OnServerInvoke = function(player, id)
		if rateLimited(player) or type(id) ~= "string" then
			return false, "Slow down", nil
		end
		local d = DataService.get(player)
		if not d or not d.owned[id] or not Config.getTrail(id) then
			return false, "Not owned", nil
		end
		d.equipped = id
		DataService.push(player)
		applyTrail(player)
		return true, "Equipped", DataService.publicView(player)
	end
end

return Cosmetics
```

## `src/server/DataService.luau`

```lua
-- Player data: retry, session lock, autosave, BindToClose, daily reward, 2x pass.
local DataStoreService = game:GetService("DataStoreService")
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)

local STORE_NAME = "OddSideOut_v1"
local LOCK_EXPIRE = 180
local AUTOSAVE = 60

local DEFAULT = {
	coins = 0,
	wins = 0,
	games = 0,
	rounds = 0,
	streak = 0,
	bestStreak = 0,
	owned = { None = true },
	equipped = "None",
	lastDaily = 0,
	dailyDay = 0,
}

local DataService = {}
local profiles: { [Player]: any } = {}
local meta: { [Player]: { noSave: boolean, has2x: boolean } } = {}
local loadedSignal = Instance.new("BindableEvent")
DataService.Loaded = loadedSignal.Event -- (player, data)

local store = nil
local winsStore = nil
pcall(function()
	store = DataStoreService:GetDataStore(STORE_NAME)
	winsStore = DataStoreService:GetOrderedDataStore(STORE_NAME .. "_Wins")
end)
DataService.winsStore = function()
	return winsStore
end

local DataRemote

local function deepCopy(t: any): any
	if type(t) ~= "table" then
		return t
	end
	local out = {}
	for k, v in t do
		out[k] = deepCopy(v)
	end
	return out
end

local function reconcile(data: any)
	for k, v in DEFAULT do
		if data[k] == nil then
			data[k] = deepCopy(v)
		end
	end
	data.owned.None = true
end

local function keyOf(player: Player): string
	return "u_" .. player.UserId
end

local function publicView(player: Player)
	local d = profiles[player]
	if not d then
		return nil
	end
	local m = meta[player]
	return {
		coins = d.coins,
		wins = d.wins,
		games = d.games,
		rounds = d.rounds,
		streak = d.streak,
		bestStreak = d.bestStreak,
		owned = table.clone(d.owned),
		equipped = d.equipped,
		dailyDay = d.dailyDay,
		has2x = m and m.has2x or false,
		noSave = m and m.noSave or false,
	}
end
DataService.publicView = publicView

local function updateLeaderstats(player: Player)
	local d = profiles[player]
	local ls = player:FindFirstChild("leaderstats")
	if not d or not ls then
		return
	end
	(ls :: any).Wins.Value = d.wins;
	(ls :: any).Coins.Value = d.coins
end

function DataService.push(player: Player)
	updateLeaderstats(player)
	local view = publicView(player)
	if view then
		DataRemote:FireClient(player, view)
	end
end

function DataService.get(player: Player)
	return profiles[player]
end

function DataService.multiplier(player: Player): number
	local m = meta[player]
	return if m and m.has2x then 2 else 1
end

function DataService.addCoins(player: Player, amount: number, raw: boolean?): number
	local d = profiles[player]
	if not d then
		return 0
	end
	local total = if raw then amount else amount * DataService.multiplier(player)
	d.coins += total
	DataService.push(player)
	return total
end

function DataService.inc(player: Player, field: string, n: number)
	local d = profiles[player]
	if d then
		d[field] = (d[field] or 0) + n
	end
end

local function save(player: Player, release: boolean)
	local d = profiles[player]
	local m = meta[player]
	if not d or not store or (m and m.noSave) then
		return
	end
	local copy = deepCopy(d)
	for attempt = 1, 4 do
		local ok, err = pcall(function()
			store:UpdateAsync(keyOf(player), function(old)
				if old and old.lock and old.lock.job ~= game.JobId and os.time() - old.lock.t < LOCK_EXPIRE then
					return nil -- another server owns this profile now, never overwrite it
				end
				copy.lock = if release then nil else { job = game.JobId, t = os.time() }
				return copy
			end)
		end)
		if ok then
			break
		end
		warn("[Data] save failed", player.Name, attempt, err)
		task.wait(attempt * 2)
	end
	if winsStore and d.wins > 0 then
		pcall(function()
			winsStore:SetAsync(tostring(player.UserId), d.wins)
		end)
	end
end

local function giveDaily(player: Player, d: any)
	local today = os.time() // 86400
	if d.lastDaily >= today then
		return
	end
	if d.lastDaily == today - 1 then
		d.dailyDay = math.min(d.dailyDay + 1, 7)
	else
		d.dailyDay = 1
	end
	d.lastDaily = today
	local amount = Config.DAILY_BASE * d.dailyDay
	d.coins += amount
	task.delay(4, function()
		if player.Parent then
			Net.get("Effect"):FireClient(player, "daily", { day = d.dailyDay, amount = amount })
		end
	end)
end

local function load(player: Player)
	local data = nil
	local noSave = false
	if store then
		for attempt = 1, 5 do
			local ok, result = pcall(function()
				return store:UpdateAsync(keyOf(player), function(old)
					old = old or deepCopy(DEFAULT)
					local lock = old.lock
					if lock and lock.job ~= game.JobId and os.time() - lock.t < LOCK_EXPIRE and attempt < 5 then
						return nil -- still locked by another server, wait and retry
					end
					old.lock = { job = game.JobId, t = os.time() }
					return old
				end)
			end)
			if ok and result and result.lock and result.lock.job == game.JobId then
				data = result
				break
			end
			if not ok then
				warn("[Data] load failed", player.Name, attempt, result)
			end
			task.wait(attempt * 1.5)
			if player.Parent ~= Players then
				return
			end
		end
	end
	if not data then
		data = deepCopy(DEFAULT)
		noSave = true -- never overwrite real data with a blank profile
		warn("[Data] using temporary profile for", player.Name)
	end
	data.lock = nil
	reconcile(data)

	if player.Parent ~= Players then
		if not noSave then
			profiles[player] = data
			meta[player] = { noSave = false, has2x = false }
			save(player, true)
			profiles[player] = nil
			meta[player] = nil
		end
		return
	end

	local has2x = false
	if Config.GAMEPASS_2X_COINS ~= 0 then
		pcall(function()
			has2x = MarketplaceService:UserOwnsGamePassAsync(player.UserId, Config.GAMEPASS_2X_COINS)
		end)
	end

	profiles[player] = data
	meta[player] = { noSave = noSave, has2x = has2x }
	giveDaily(player, data)

	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	local wins = Instance.new("IntValue")
	wins.Name = "Wins"
	wins.Parent = ls
	local coins = Instance.new("IntValue")
	coins.Name = "Coins"
	coins.Parent = ls
	ls.Parent = player

	DataService.push(player)
	loadedSignal:Fire(player, data)
end

function DataService.init()
	DataRemote = Net.get("Data")
	Net.get("GetData").OnServerInvoke = function(player)
		return publicView(player)
	end

	Players.PlayerAdded:Connect(load)
	for _, p in Players:GetPlayers() do
		task.spawn(load, p)
	end
	Players.PlayerRemoving:Connect(function(player)
		save(player, true)
		profiles[player] = nil
		meta[player] = nil
	end)

	MarketplaceService.PromptGamePassPurchaseFinished:Connect(function(player, passId, bought)
		if bought and passId == Config.GAMEPASS_2X_COINS and meta[player] then
			meta[player].has2x = true
			DataService.push(player)
		end
	end)

	task.spawn(function()
		while true do
			task.wait(AUTOSAVE)
			for player in profiles do
				task.spawn(save, player, false)
			end
		end
	end)

	game:BindToClose(function()
		local pending = 0
		for player in profiles do
			pending += 1
			task.spawn(function()
				save(player, true)
				pending -= 1
			end)
		end
		local start = os.clock()
		while pending > 0 and os.clock() - start < 25 do
			task.wait(0.1)
		end
	end)
end

return DataService
```

## `src/server/Leaderboard.luau`

```lua
-- Global top-10 wins board in the lobby.
local Players = game:GetService("Players")

local DataService = require(script.Parent.DataService)

local Leaderboard = {}
local names: { [number]: string } = {}

local function nameOf(userId: number): string
	if names[userId] then
		return names[userId]
	end
	local ok, n = pcall(function()
		return Players:GetNameFromUserIdAsync(userId)
	end)
	names[userId] = if ok and n then n else "?"
	return names[userId]
end

function Leaderboard.init(label: TextLabel)
	task.spawn(function()
		while true do
			local store = DataService.winsStore()
			if store then
				local ok, pages = pcall(function()
					return store:GetSortedAsync(false, 10)
				end)
				if ok and pages then
					local lines = {}
					for i, entry in pages:GetCurrentPage() do
						table.insert(lines, i .. ".  " .. nameOf(tonumber(entry.key) or 0) .. "  -  " .. entry.value)
					end
					label.Text = if #lines > 0 then table.concat(lines, "\n") else "No winners yet.\nBe the first!"
				else
					label.Text = "Leaderboard offline"
				end
			else
				label.Text = "Leaderboard offline\n(enable Studio API access)"
			end
			task.wait(120)
		end
	end)
end

return Leaderboard
```

## `src/server/RoundManager.luau`

```lua
-- The core loop. Same game every round (pick a platform, survive), but every round
-- rolls a new MAP + MODE + EVENT, revealed on a slot-machine reel.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local Workspace = game:GetService("Workspace")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)
local Arena = require(script.Parent.Arena)
local Bots = require(script.Parent.Bots)
local DataService = require(script.Parent.DataService)

local Round = {}
Round.phase = "WAITING"
Round.mode = "CLASSIC"
Round.event = "NONE"
Round.layout = 2
Round.countsHidden = false
Round.entries = {} -- contestants alive in the current round
Round.Arena = Arena
Round.tryShove = nil :: any -- set by ShoveService
Round.onStatsChanged = nil :: any -- set by Cosmetics

local State = Instance.new("Folder")
State.Name = "GameState"
State.Parent = ReplicatedStorage

local Announce, Effect
local DEFAULT_GRAVITY = Workspace.Gravity
local currentMap = Config.Maps[1]
local fakeUntil = 0 -- LIAR troll: screens lie until this time
local goldenNext = false -- GOLDEN troll: next round pays 3x
local trollQueue = {} -- trolls waiting for a running round
local matchEntries = {} -- everyone who started this match
local pendingRevive = {} -- [Player] = true

local function now(): number
	return Workspace:GetServerTimeNow()
end

local function setPhase(phase: string, duration: number?)
	Round.phase = phase
	State:SetAttribute("Phase", phase)
	State:SetAttribute("EndsAt", if duration then now() + duration else 0)
end

local function announce(title: string, sub: string?, color: Color3?, duration: number?)
	Announce:FireAllClients(title, sub or "", color or Color3.new(1, 1, 1), duration or 2.5)
end

-- Shuffle bags: every item once before any repeats, so the full cycle shows in ~15 min.
local function newBag(items)
	local bag = { items = items, left = {} }
	function bag.next(skip: { [string]: boolean }?)
		if #bag.left == 0 then
			bag.left = table.clone(bag.items)
		end
		for _ = 1, #bag.left do
			local idx = math.random(#bag.left)
			local pick = bag.left[idx]
			local key = if type(pick) == "table" then pick.id else pick
			if not (skip and skip[key]) or #bag.left == 1 then
				table.remove(bag.left, idx)
				return pick
			end
		end
		return table.remove(bag.left, 1)
	end
	return bag
end
local mapBag = newBag(Config.Maps)
local eventBag = newBag(Config.EventOrder)

function Round.getChar(e): Model?
	if e.player then
		return e.player.Character
	end
	return e.bot
end

function Round.getParts(e): (BasePart?, Humanoid?, Model?)
	local c = Round.getChar(e)
	if not c or not c.Parent then
		return nil, nil, nil
	end
	local h = c:FindFirstChildOfClass("Humanoid")
	local r = c:FindFirstChild("HumanoidRootPart") :: BasePart?
	if h and r and h.Health > 0 then
		return r, h, c
	end
	return nil, nil, nil
end

function Round.entryOf(player: Player)
	for _, e in Round.entries do
		if e.player == player then
			return e
		end
	end
	return nil
end

local function present(e): boolean
	return e.isBot or (e.player ~= nil and e.player.Parent == Players)
end

-- Live count per platform, plus where everyone is.
function Round.countPlatforms(): ({ number }, { [any]: number })
	local counts, where = {}, {}
	for i = 1, Round.layout do
		counts[i] = 0
	end
	for _, e in Round.entries do
		local root = Round.getParts(e)
		if root then
			local i = Arena.platformOf(root.Position)
			if i then
				where[e] = i
				counts[i] += 1
			end
		end
	end
	return counts, where
end

local function aliveCount(): number
	local n = 0
	for _, e in Round.entries do
		if present(e) and Round.getParts(e) then
			n += 1
		end
	end
	return n
end

local function ensureChar(e): boolean
	if Round.getParts(e) then
		return true
	end
	if e.isBot then
		if e.bot then
			e.bot:Destroy()
		end
		e.bot = Bots.spawnModel(e)
		return Round.getParts(e) ~= nil
	end
	local p = e.player
	if not p or p.Parent ~= Players then
		return false
	end
	pcall(function()
		p:LoadCharacter()
	end)
	return Round.getParts(e) ~= nil
end

local function setWalk(speed: number)
	for _, e in Round.entries do
		local _, hum = Round.getParts(e)
		if hum then
			hum.WalkSpeed = speed
		end
	end
end

local function baseGravity(): number
	return currentMap.gravity or DEFAULT_GRAVITY
end

local function applyEvent(id: string)
	Workspace.Gravity = if id == "LOWGRAV" then 70 else baseGravity()
	setWalk(if id == "SPEED" then 30 else 16)
	if id == "BLACKOUT" then
		Arena.setBlackout(true, currentMap)
	end
end

local function resetEvent()
	Workspace.Gravity = DEFAULT_GRAVITY
	setWalk(16)
	Arena.setBlackout(false, currentMap)
	Round.event = "NONE"
	Round.countsHidden = false
	State:SetAttribute("Event", "NONE")
	State:SetAttribute("Golden", false)
end

local function setInMatch(entries, value: boolean)
	for _, e in entries do
		if e.player and e.player.Parent then
			e.player:SetAttribute("InMatch", value)
		end
	end
end

-- Push everyone the same way. Clients move themselves, bots are pushed here.
local function windGust(force: number)
	local a = math.random() * math.pi * 2
	local dir = Vector3.new(math.cos(a), 0, math.sin(a))
	Effect:FireAllClients("wind", { dir = dir, force = force })
	for _, e in Round.entries do
		if e.isBot then
			local root = Round.getParts(e)
			if root then
				root.AssemblyLinearVelocity += dir * force + Vector3.new(0, 8, 0)
			end
		end
	end
end

local function swapTwo(): (string?, string?)
	local alive = {}
	for _, e in Round.entries do
		if Round.getParts(e) then
			table.insert(alive, e)
		end
	end
	if #alive < 2 then
		return nil, nil
	end
	local a = table.remove(alive, math.random(#alive))
	local b = table.remove(alive, math.random(#alive))
	local ra, _, ca = Round.getParts(a)
	local rb, _, cb = Round.getParts(b)
	if not (ra and rb and ca and cb) then
		return nil, nil
	end
	local cfA, cfB = ra.CFrame, rb.CFrame
	ca:PivotTo(cfB)
	cb:PivotTo(cfA)
	Effect:FireAllClients("swap", { a = cfA.Position, b = cfB.Position })
	return a.name, b.name
end

-- Runs a troll now. Only called while a round is RUNNING.
local function runTroll(id: string, buyerName: string)
	if id == "EARTHQUAKE" then
		Arena.crumble(5)
		Effect:FireAllClients("quake")
		announce(buyerName .. " BOUGHT EARTHQUAKE!", "Watch your step", Color3.fromRGB(255, 160, 40), 2)
	elseif id == "WIND" then
		windGust(70)
		announce(buyerName .. " BOUGHT WIND BLAST!", "Hold on!", Color3.fromRGB(160, 220, 255), 2)
	elseif id == "SWAP" then
		local a, b = swapTwo()
		if a then
			announce(buyerName .. " BOUGHT SWAP!", a .. " <-> " .. b, Color3.fromRGB(200, 120, 255), 2)
		end
	elseif id == "LIAR" then
		fakeUntil = now() + 4
		announce(buyerName .. " BOUGHT FAKE COUNTS!", "Don't trust the screens", Color3.fromRGB(255, 80, 80), 2)
	end
end

-- Called by TrollService after a purchase. Returns false only if it cannot ever apply.
function Round.troll(id: string, buyer: Player): boolean
	local name = buyer.DisplayName
	if id == "GOLDEN" then
		goldenNext = true
		announce(name .. " BOUGHT A GOLDEN ROUND!", "Next round pays 3x coins to EVERYONE", Color3.fromRGB(255, 215, 60), 3)
		return true
	elseif id == "REVIVE" then
		local wasIn = false
		for _, e in matchEntries do
			if e.player == buyer then
				wasIn = true
			end
		end
		if wasIn and not Round.entryOf(buyer) and Round.phase ~= "INTERMISSION" and Round.phase ~= "WAITING" and Round.phase ~= "GAMEOVER" then
			pendingRevive[buyer] = true
			Effect:FireClient(buyer, "reviveQueued")
		else
			-- Could not revive: pay coins instead so the purchase is never wasted
			DataService.addCoins(buyer, Config.REVIVE_FALLBACK_COINS, true)
		end
		return true
	end
	if Round.phase == "RUNNING" then
		runTroll(id, name)
	else
		table.insert(trollQueue, { id = id, name = name })
		Effect:FireClient(buyer, "trollQueued", id)
	end
	return true
end

-- Kills anything that falls into the void (players in the lobby too).
local function killLoop()
	local acc = 0
	RunService.Heartbeat:Connect(function(dt)
		acc += dt
		if acc < 0.2 then
			return
		end
		acc = 0
		for _, p in Players:GetPlayers() do
			local c = p.Character
			local r = c and c:FindFirstChild("HumanoidRootPart") :: BasePart?
			local h = c and c:FindFirstChildOfClass("Humanoid")
			if r and h and h.Health > 0 and r.Position.Y < Config.Arena.KILL_Y then
				h.Health = 0
				Effect:FireClient(p, "fell")
			end
		end
		local bots = Workspace:FindFirstChild("Bots")
		if bots then
			for _, b in bots:GetChildren() do
				local r = b:FindFirstChild("HumanoidRootPart") :: BasePart?
				local h = b:FindFirstChildOfClass("Humanoid")
				if r and h and h.Health > 0 and r.Position.Y < Config.Arena.KILL_Y then
					h.Health = 0
				end
			end
		end
	end)
end

local HARD_FIRST = { BLIND = true, LIAR = true, BLACKOUT = true }

-- One round. Returns survivors (empty = nobody made it), plus the margin.
local function runRound(roundNum: number, entries)
	-- Roll the round
	currentMap = mapBag.next()
	local alive = #entries
	local layout = Config.layoutFor(alive)
	local mode = "CLASSIC"
	if roundNum > 1 and alive >= 5 and Round.mode ~= "MIRROR" and math.random() < Config.MIRROR_CHANCE then
		mode = "MIRROR"
	end
	local event = eventBag.next(if roundNum == 1 then HARD_FIRST else nil)
	local golden = event == "GOLDEN" or goldenNext
	goldenNext = false

	Round.layout = layout
	Round.mode = mode
	Round.event = event
	State:SetAttribute("Round", roundNum)
	State:SetAttribute("Layout", layout)
	State:SetAttribute("Mode", mode)
	State:SetAttribute("Event", event)
	State:SetAttribute("Map", currentMap.name)
	State:SetAttribute("Golden", golden)
	for i = 1, 4 do
		State:SetAttribute("Count" .. i, 0)
	end

	Arena.applyMap(currentMap)
	Arena.build(layout, currentMap)
	local placed = {}
	for _, e in entries do
		if ensureChar(e) then
			local root, hum, char = Round.getParts(e)
			if root and hum and char then
				hum.PlatformStand = false
				char:PivotTo(Arena.hubSpawn(#placed + 1, #entries))
				root.AssemblyLinearVelocity = Vector3.zero
				root.Anchored = true
				table.insert(placed, e)
			end
		end
	end
	Round.entries = placed
	setInMatch(placed, true)
	State:SetAttribute("Alive", #placed)

	local duration =
		math.max(Config.BRIDGE_TIME_MIN, Config.BRIDGE_TIME_START - (roundNum - 1) * Config.BRIDGE_TIME_STEP)
	setPhase("COUNTDOWN", Config.COUNTDOWN)
	Effect:FireAllClients("reel", {
		round = roundNum,
		map = currentMap.name,
		mode = mode,
		event = event,
		layout = layout,
		golden = golden,
	})
	task.wait(Config.COUNTDOWN)

	for _, e in placed do
		local root = Round.getParts(e)
		if root then
			root.Anchored = false
			if e.isBot then
				pcall(function()
					root:SetNetworkOwner(nil)
				end)
			end
		end
	end
	applyEvent(event)
	setPhase("RUNNING", duration)
	Effect:FireAllClients("go")
	local endsAt = now() + duration
	for _, e in placed do
		if e.isBot then
			task.spawn(Bots.think, e, Round, endsAt)
		end
	end

	-- Queued trolls fire 2 s into the round
	task.delay(2, function()
		while #trollQueue > 0 and Round.phase == "RUNNING" do
			local t = table.remove(trollQueue, 1)
			runTroll(t.id, t.name)
			task.wait(1.2)
		end
	end)

	local nextGust = now() + 2.5
	local nextCrumble = now() + 3
	local earlyWinner = nil
	while now() < endsAt do
		local counts = Round.countPlatforms()
		local remaining = endsAt - now()
		local hidden = event == "BLIND" and remaining <= Config.HIDDEN_TIME
		local lying = (event == "LIAR" and remaining <= 4) or now() < fakeUntil
		Round.countsHidden = hidden
		for i = 1, layout do
			local shown = counts[i]
			if lying then
				shown = math.random(0, math.max(3, alive // 2))
			end
			Arena.setCount(i, if hidden then "?" else tostring(shown))
			State:SetAttribute("Count" .. i, if hidden then -1 else shown)
		end
		if event == "WIND" and now() >= nextGust then
			nextGust = now() + 3 + math.random() * 1.5
			windGust(45)
		end
		if event == "CRUMBLE" and now() >= nextCrumble then
			nextCrumble = now() + 1.6
			Arena.crumble(2)
		end
		local left = aliveCount()
		State:SetAttribute("Alive", left)
		if remaining <= Config.WARNING_TIME then
			Arena.flash(math.floor(remaining * 4) % 2 == 0)
		end
		if left <= 1 then
			for _, e in placed do
				if present(e) and Round.getParts(e) then
					earlyWinner = e
				end
			end
			break
		end
		task.wait(0.1)
	end
	Round.countsHidden = false

	if earlyWinner or aliveCount() == 0 then
		setPhase("RESULT")
		task.wait(1)
		return if earlyWinner then { earlyWinner } else {}, 0, golden
	end

	-- Collapse, then the snapshot decides
	setPhase("COLLAPSE")
	Effect:FireAllClients("collapse")
	Arena.collapseBridge()
	task.wait(1.4)
	if event == "BLACKOUT" then
		Arena.setBlackout(false, currentMap)
	end

	local counts, where = Round.countPlatforms()
	local occupied = {}
	for i = 1, layout do
		Arena.setCount(i, tostring(counts[i]))
		State:SetAttribute("Count" .. i, counts[i])
		if counts[i] > 0 then
			table.insert(occupied, i)
		end
	end
	if #occupied == 0 then
		setPhase("RESULT")
		return {}, 0, golden
	end

	-- Which platforms fall
	local target = counts[occupied[1]]
	for _, i in occupied do
		target = if mode == "MIRROR" then math.min(target, counts[i]) else math.max(target, counts[i])
	end
	local falling = {}
	for _, i in occupied do
		if counts[i] == target then
			table.insert(falling, i)
		end
	end
	if #falling == #occupied and #occupied > 1 then
		announce("TIE!", "Picking one at random...", Color3.fromRGB(255, 230, 90), 1.6)
		task.wait(1.6)
		falling = { falling[math.random(#falling)] }
	end
	local fallSet = {}
	for _, i in falling do
		fallSet[i] = true
	end

	setPhase("RESULT")
	local names = {}
	for _, i in falling do
		table.insert(names, Config.Platforms[i].name)
	end
	local sub = mode == "MIRROR" and "Mirror round: the LEAST crowded fell" or "The MOST crowded fell"
	if #occupied == 1 then
		sub = "Everyone picked the same platform. Nobody survives."
	end
	announce(table.concat(names, " + ") .. " FALLS!", sub, Config.Platforms[falling[1]].color, 2.6)
	Effect:FireAllClients("drop", falling)
	-- Empty platforms drop too: everything but the safe ones goes
	local dropList = {}
	for i = 1, layout do
		if fallSet[i] or counts[i] == 0 then
			table.insert(dropList, i)
		end
	end
	Arena.dropPlatforms(dropList)
	task.wait(2.2)

	local survivors = {}
	for _, e in placed do
		local i = where[e]
		if i and not fallSet[i] and present(e) and Round.getParts(e) then
			table.insert(survivors, e)
		end
	end
	local safeCount = #survivors
	local margin = math.abs(target - safeCount)
	return survivors, margin, golden
end

local function gatherEntries()
	local list = {}
	for _, p in Players:GetPlayers() do
		if DataService.get(p) then
			table.insert(list, { player = p, id = "p" .. p.UserId, name = p.DisplayName })
		end
	end
	for _ = 1, math.max(0, Config.FILL_TO - #list) do
		table.insert(list, Bots.newEntry())
	end
	return list
end

local function realPlayers(entries): number
	local n = 0
	for _, e in entries do
		if e.player then
			n += 1
		end
	end
	return n
end

local function runGame()
	local entries = gatherEntries()
	if realPlayers(entries) == 0 then
		return
	end
	matchEntries = entries
	pendingRevive = {}
	local total = #entries
	State:SetAttribute("Total", total)
	local realCount = realPlayers(entries)
	for _, e in entries do
		if e.player then
			DataService.inc(e.player, "games", 1)
		end
	end

	local current = entries
	local roundNum, replays = 0, 0
	while true do
		local still = {}
		for _, e in current do
			if present(e) then
				table.insert(still, e)
			end
		end
		-- Revives bought since the last round jump back in
		for player in pendingRevive do
			if player.Parent == Players then
				for _, e in matchEntries do
					if e.player == player then
						table.insert(still, e)
						announce(player.DisplayName .. " REVIVED!", "Bought a second chance", Color3.fromRGB(120, 255, 160), 2)
					end
				end
			end
		end
		pendingRevive = {}
		current = still
		-- Stop when one is left, or when only bots are left
		if #current <= 1 or (roundNum > 0 and realPlayers(current) == 0) then
			break
		end
		roundNum += 1
		local survivors, margin, golden = runRound(roundNum, current)
		resetEvent()

		if #survivors == 0 then
			replays += 1
			if replays > Config.MAX_REPLAYS then
				current = {}
				break
			end
			announce("NOBODY SURVIVED", "Replaying the round...", Color3.fromRGB(255, 90, 90), 3)
			task.wait(Config.RESPAWN_TIME + 1)
			roundNum -= 1
		else
			local surviving = {}
			for _, e in survivors do
				surviving[e] = true
			end
			local place = #survivors + 1
			for _, e in current do
				if not surviving[e] and e.player and e.player.Parent then
					e.player:SetAttribute("InMatch", false)
					Effect:FireClient(e.player, "eliminated", { place = place, total = total, margin = margin, canRevive = #survivors >= 2 })
				end
			end
			for _, e in survivors do
				if e.player then
					DataService.inc(e.player, "rounds", 1)
					local mult = if golden then 3 else 1
					local got = DataService.addCoins(e.player, Config.REWARD_SURVIVE * roundNum * mult)
					Effect:FireClient(e.player, "survived", { coins = got, left = #survivors })
				end
			end
			current = survivors
		end
	end

	-- Unused revives become coins
	for player in pendingRevive do
		if player.Parent then
			DataService.addCoins(player, Config.REVIVE_FALLBACK_COINS, true)
		end
	end
	pendingRevive = {}

	-- Results
	setPhase("GAMEOVER", Config.WIN_CELEBRATION)
	local winner = if #current == 1 then current[1] else nil
	for _, e in entries do
		local p = e.player
		if p and p.Parent and DataService.get(p) then
			local d = DataService.get(p)
			DataService.addCoins(p, Config.REWARD_PLAY)
			if e == winner then
				d.wins += 1
				d.streak += 1
				d.bestStreak = math.max(d.bestStreak, d.streak)
				local got = DataService.addCoins(p, Config.REWARD_WIN + Config.REWARD_WIN_PER_PLAYER * (realCount - 1))
				Effect:FireClient(p, "youWin", { coins = got, streak = d.streak })
			else
				d.streak = 0
			end
			DataService.push(p)
			if Round.onStatsChanged then
				Round.onStatsChanged(p)
			end
		end
	end
	if winner then
		announce(winner.name .. " WINS!", "Last one standing of " .. total, Color3.fromRGB(255, 215, 60), 4)
		local root = Round.getParts(winner)
		Effect:FireAllClients("win", { name = winner.name, pos = if root then root.Position else nil })
	elseif #current > 1 then
		announce("THE BOTS TOOK IT", "Every human got eliminated. Next match soon!", Color3.fromRGB(255, 90, 90), 4)
	else
		announce("NO WINNER", "The bridge took everyone", Color3.fromRGB(255, 90, 90), 4)
	end
	task.wait(Config.WIN_CELEBRATION)
end

local function cleanup()
	resetEvent()
	trollQueue = {}
	matchEntries = {}
	for _, p in Players:GetPlayers() do
		p:SetAttribute("InMatch", false)
	end
	for _, e in Round.entries do
		if e.player and e.player.Parent then
			pcall(function()
				e.player:LoadCharacter()
			end)
		end
	end
	Round.entries = {}
	Arena.clear()
	local bots = Workspace:FindFirstChild("Bots")
	if bots then
		bots:ClearAllChildren()
	end
end

function Round.run()
	Announce = Net.get("Announce")
	Effect = Net.get("Effect")
	Players.RespawnTime = Config.RESPAWN_TIME
	killLoop()

	local first = true
	while true do
		while #Players:GetPlayers() == 0 do
			setPhase("WAITING")
			task.wait(1)
		end
		local t = if first then Config.FIRST_INTERMISSION else Config.INTERMISSION
		first = false
		State:SetAttribute("Round", 0)
		setPhase("INTERMISSION", t)
		task.wait(t)
		local ok, err = pcall(runGame)
		if not ok then
			warn("[Round] game crashed:", err)
		end
		cleanup()
	end
end

return Round
```

## `src/server/ShoveService.luau`

```lua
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
```

## `src/server/TrollService.luau`

```lua
-- Troll developer products: purchase receipts, plus free test buttons in Studio.
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)

local TrollService = {}
local granted: { [string]: boolean } = {} -- PurchaseId -> done (Roblox retries receipts)
local lastTest: { [Player]: number } = {}

function TrollService.init(Round)
	local byProduct = {}
	for _, t in Config.TrollProducts do
		if t.productId ~= 0 then
			byProduct[t.productId] = t
		end
	end

	MarketplaceService.ProcessReceipt = function(info)
		if granted[info.PurchaseId] then
			return Enum.ProductPurchaseDecision.PurchaseGranted
		end
		local player = Players:GetPlayerByUserId(info.PlayerId)
		local product = byProduct[info.ProductId]
		if not player or not product then
			return Enum.ProductPurchaseDecision.NotProcessedYet -- retried when they rejoin
		end
		local ok, applied = pcall(Round.troll, product.id, player)
		if not ok or not applied then
			warn("[Troll] failed to apply", product.id, applied)
			return Enum.ProductPurchaseDecision.NotProcessedYet
		end
		granted[info.PurchaseId] = true
		return Enum.ProductPurchaseDecision.PurchaseGranted
	end

	-- Studio only: products with id 0 can be tested for free.
	Net.get("TrollTest").OnServerEvent:Connect(function(player, id)
		if not RunService:IsStudio() or type(id) ~= "string" then
			return
		end
		if lastTest[player] and os.clock() - lastTest[player] < 1 then
			return
		end
		lastTest[player] = os.clock()
		for _, t in Config.TrollProducts do
			if t.id == id and t.productId == 0 then
				Round.troll(id, player)
			end
		end
	end)
	Players.PlayerRemoving:Connect(function(p)
		lastTest[p] = nil
	end)
end

return TrollService
```

## `src/client/init.client.luau`

```lua
-- Client entry: data sync, shove controls, server effects, retention prompts.
local AvatarEditorService = game:GetService("AvatarEditorService")
local ContextActionService = game:GetService("ContextActionService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local SocialService = game:GetService("SocialService")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)
local Hud = require(script.Hud)
local Fx = require(script.Fx)
local ShopUI = require(script.ShopUI)
local Reel = require(script.Reel)
local TrollUI = require(script.TrollUI)

local player = Players.LocalPlayer
local State = ReplicatedStorage:WaitForChild("GameState")

-- Data -----------------------------------------------------------------
local function onData(view)
	if type(view) ~= "table" then
		return
	end
	Hud.setProfile(view)
	ShopUI.refresh()
end
Net.get("Data").OnClientEvent:Connect(onData)
task.spawn(function()
	for _ = 1, 20 do
		local view = Net.get("GetData"):InvokeServer()
		if view then
			onData(view)
			return
		end
		task.wait(1)
	end
end)

-- Shove ----------------------------------------------------------------
local ShoveRemote = Net.get("Shove")
local lastShove = -100

local function cooldown(): number
	return if State:GetAttribute("Event") == "FRENZY" then Config.SHOVE_COOLDOWN_FRENZY else Config.SHOVE_COOLDOWN
end

local function canShove(): boolean
	return State:GetAttribute("Phase") == "RUNNING" and player:GetAttribute("InMatch") == true
end

local function doShove(_, inputState)
	if inputState ~= Enum.UserInputState.Begin then
		return Enum.ContextActionResult.Pass
	end
	if not canShove() or os.clock() - lastShove < cooldown() then
		return Enum.ContextActionResult.Sink
	end
	lastShove = os.clock()
	ShoveRemote:FireServer()
	-- Lunge forward so a shove feels like a hit, and doubles as a dash.
	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart") :: BasePart?
	if root then
		local look = root.CFrame.LookVector
		root.AssemblyLinearVelocity += Vector3.new(look.X, 0, look.Z).Unit * Config.LUNGE_FORCE
	end
	return Enum.ContextActionResult.Sink
end

ContextActionService:BindAction("OddShove", doShove, true, Enum.KeyCode.F, Enum.KeyCode.ButtonX, Enum.KeyCode.ButtonR1)
ContextActionService:SetTitle("OddShove", "SHOVE")
ContextActionService:SetPosition("OddShove", UDim2.new(1, -170, 1, -150))

RunService.RenderStepped:Connect(function()
	local active = canShove()
	Hud.setShove((os.clock() - lastShove) / cooldown(), active)
	local btn = ContextActionService:GetButton("OddShove")
	if btn then
		btn.Visible = active
	end
end)

-- Knockback (server picked us as the target)
Net.get("Knockback").OnClientEvent:Connect(function(vel)
	if typeof(vel) ~= "Vector3" or vel.Magnitude > 200 then
		return
	end
	local char = player.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	local root = char and char:FindFirstChild("HumanoidRootPart") :: BasePart?
	if not hum or not root then
		return
	end
	hum.PlatformStand = true
	root.AssemblyLinearVelocity = vel
	Fx.shake(0.6)
	task.delay(0.55, function()
		if hum.Parent then
			hum.PlatformStand = false
			hum:ChangeState(Enum.HumanoidStateType.GettingUp)
		end
	end)
end)

-- Announcements ---------------------------------------------------------
Net.get("Announce").OnClientEvent:Connect(function(title, sub, color, duration)
	Hud.announce(title, sub, color, duration)
end)

-- Retention prompts (each at most once per session)
local prompted = { invite = false, favorite = false }
local function maybePrompt()
	local p = Hud.profile
	if not p then
		return
	end
	if not prompted.favorite and (p.wins >= 1 or p.games >= 3) then
		prompted.favorite = true
		task.delay(3, function()
			pcall(function()
				AvatarEditorService:PromptSetFavorite(game.PlaceId, Enum.AvatarItemType.Asset, true)
			end)
		end)
	elseif not prompted.invite and p.games >= 2 then
		prompted.invite = true
		task.delay(3, function()
			pcall(function()
				if SocialService:CanSendGameInviteAsync(player) then
					SocialService:PromptGameInvite(player)
				end
			end)
		end)
	end
end

-- Effects from the server -------------------------------------------------
local handlers = {}

function handlers.go()
	Fx.play("go", 1.2)
	ShopUI.close()
	if player:GetAttribute("InMatch") then
		Hud.announce("GO!", "Pick a side. Fewer = survive.", Color3.fromRGB(120, 255, 120), 1.2)
	end
end

function handlers.collapse()
	Fx.play("collapse", 0.6)
	Fx.shake(0.9)
end

function handlers.drop()
	Fx.play("collapse", 0.4)
	task.delay(1, function()
		Fx.play("fall", 0.9)
		Fx.shake(0.5)
	end)
end

function handlers.reel(data)
	ShopUI.close()
	Reel.show(data)
end

local function myRoot(): BasePart?
	local char = player.Character
	return char and char:FindFirstChild("HumanoidRootPart") :: BasePart?
end

function handlers.wind(data)
	Fx.play("shove", 0.5)
	Fx.shake(0.3)
	local root = myRoot()
	if root and player:GetAttribute("InMatch") and typeof(data.dir) == "Vector3" then
		root.AssemblyLinearVelocity += data.dir * math.clamp(data.force, 0, 90) + Vector3.new(0, 8, 0)
	end
end

function handlers.quake()
	Fx.play("collapse", 0.5)
	Fx.shake(1.1)
end

function handlers.swap(data)
	Fx.play("go", 1.6, data.a)
	Fx.play("go", 1.6, data.b)
end

function handlers.reviveQueued()
	TrollUI.hideRevive()
	Hud.announce("REVIVE READY", "You jump back in at the next round", Color3.fromRGB(120, 255, 160), 3)
end

function handlers.trollQueued(id)
	Hud.toast(id .. " fires in the next round", Color3.fromRGB(255, 200, 80))
end

function handlers.shove(pos)
	Fx.play("shove", 1 + math.random() * 0.2, pos)
end

function handlers.hit(pos)
	Fx.play("hit", 1.4, pos)
end

function handlers.hitConfirm()
	Fx.shake(0.25)
	Hud.toast("SHOVED!", Color3.fromRGB(255, 120, 80))
end

function handlers.fell()
	Fx.play("fall")
	Fx.shake(0.4)
end

function handlers.eliminated(data)
	Fx.play("eliminated")
	local sub = "You placed #" .. data.place .. " of " .. data.total .. ". Next match soon!"
	if data.margin == 1 then
		sub = "ONE player sealed your fate. #" .. data.place .. " of " .. data.total
	end
	Hud.announce("ELIMINATED", sub, Color3.fromRGB(255, 80, 80), 3.5)
	if data.canRevive then
		TrollUI.offerRevive()
	end
	maybePrompt()
end

function handlers.survived(data)
	Hud.announce("YOU SURVIVED!", data.left .. " left standing  +" .. data.coins .. " coins", Color3.fromRGB(120, 255, 120), 2.2)
end

function handlers.youWin(data)
	Fx.play("win")
	local sub = "+" .. data.coins .. " coins"
	if data.streak >= 2 then
		sub ..= "   🔥 " .. data.streak .. " WIN STREAK"
	end
	task.delay(0.2, function()
		Hud.announce("VICTORY!", sub, Color3.fromRGB(255, 215, 60), 4)
	end)
	maybePrompt()
end

function handlers.win(data)
	if data.pos then
		Fx.confetti(data.pos, 90)
	end
	Fx.play("win", 1, data.pos)
end

function handlers.daily(data)
	Hud.announce("DAILY REWARD", "Day " .. data.day .. " streak  +" .. data.amount .. " coins. Come back tomorrow for more!", Color3.fromRGB(255, 215, 60), 4)
	Fx.play("coins", 1)
end

Net.get("Effect").OnClientEvent:Connect(function(kind, data)
	local h = handlers[kind]
	if h then
		h(data)
	end
end)

-- Retention prompt check between matches
local lastPhase
State:GetAttributeChangedSignal("Phase"):Connect(function()
	local phase = State:GetAttribute("Phase")
	if phase == lastPhase then
		return
	end
	lastPhase = phase
	if phase == "INTERMISSION" then
		maybePrompt()
	end
end)

-- Late joiner: match already running
task.delay(2, function()
	local phase = State:GetAttribute("Phase")
	if phase ~= "INTERMISSION" and phase ~= "WAITING" and not player:GetAttribute("InMatch") then
		Hud.announce("MATCH IN PROGRESS", "Watch from the lobby. You're in the next one!", Color3.fromRGB(120, 200, 255), 4)
	end
end)
```

## `src/client/Fx.luau`

```lua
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
```

## `src/client/Hud.luau`

```lua
-- HUD: phase + timer, live side counts, announcements, coins, toasts, tutorial.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local Workspace = game:GetService("Workspace")

local Config = require(ReplicatedStorage.Shared.Config)
local UI = require(script.Parent.UI)
local Fx = require(script.Parent.Fx)

local player = Players.LocalPlayer
local State = ReplicatedStorage:WaitForChild("GameState")

local Hud = {}
Hud.profile = nil :: any

local gui = UI.new("ScreenGui", {
	Name = "OddHUD",
	ResetOnSpawn = false,
	IgnoreGuiInset = true,
	ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
}, player:WaitForChild("PlayerGui"))
Hud.gui = gui

-- Top: status + timer
local top = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 44),
	Size = UDim2.fromOffset(420, 96),
	BackgroundTransparency = 1,
}, gui)
local status = UI.label({ Size = UDim2.new(1, 0, 0.36, 0), Text = "", Font = UI.FONT_BODY }, top)
local timer = UI.label({ Position = UDim2.fromScale(0, 0.34), Size = UDim2.new(1, 0, 0.66, 0), Text = "" }, top)
UI.new("UIScale", {}, timer)

-- Live counts, one box per platform (2-4)
local counts = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 146),
	Size = UDim2.fromOffset(520, 60),
	BackgroundTransparency = 1,
	Visible = false,
	Children = {
		UI.new("UIListLayout", {
			FillDirection = Enum.FillDirection.Horizontal,
			HorizontalAlignment = Enum.HorizontalAlignment.Center,
			Padding = UDim.new(0, 8),
		}),
	},
}, gui)
local countBoxes = {}
for i, slot in Config.Platforms do
	local box = UI.new("Frame", {
		LayoutOrder = i,
		Size = UDim2.fromOffset(122, 60),
		BackgroundColor3 = slot.color,
		Children = { UI.corner(14), UI.stroke(Color3.new(0, 0, 0), 3) },
	}, counts)
	UI.label({ Size = UDim2.fromScale(0.58, 0.7), Position = UDim2.fromScale(0.04, 0.15), Text = slot.name }, box)
	local n = UI.label({ Size = UDim2.fromScale(0.36, 0.9), Position = UDim2.fromScale(0.62, 0.05), Text = "0" }, box)
	UI.new("UIScale", {}, n)
	countBoxes[i] = { box = box, n = n }
end

-- Current mode + event under the counts
local twist = UI.label({
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 212),
	Size = UDim2.fromOffset(560, 30),
	Text = "",
	TextColor3 = Color3.fromRGB(255, 130, 255),
}, gui)

-- Big center announcement
local ann = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.4),
	Size = UDim2.fromOffset(760, 170),
	BackgroundTransparency = 1,
	Visible = false,
}, gui)
UI.new("UIScale", {}, ann)
local annTitle = UI.label({ Size = UDim2.fromScale(1, 0.65), Text = "" }, ann)
local annSub = UI.label({ Position = UDim2.fromScale(0.05, 0.66), Size = UDim2.fromScale(0.9, 0.3), Text = "", Font = UI.FONT_BODY }, ann)
local annToken = 0

function Hud.announce(title: string, sub: string?, color: Color3?, duration: number?)
	annToken += 1
	local token = annToken
	annTitle.Text = title
	annTitle.TextColor3 = color or Color3.new(1, 1, 1)
	annSub.Text = sub or ""
	ann.Visible = true
	UI.pop(ann, 1.6)
	task.delay(duration or 2.5, function()
		if token == annToken then
			ann.Visible = false
		end
	end)
end

-- Toasts (small, bottom-ish)
local toastHolder = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 1),
	Position = UDim2.new(0.5, 0, 1, -150),
	Size = UDim2.fromOffset(460, 200),
	BackgroundTransparency = 1,
	Children = {
		UI.new("UIListLayout", {
			VerticalAlignment = Enum.VerticalAlignment.Bottom,
			HorizontalAlignment = Enum.HorizontalAlignment.Center,
			Padding = UDim.new(0, 6),
		}),
	},
}, gui)
function Hud.toast(text: string, color: Color3?)
	local t = UI.label({
		Size = UDim2.fromOffset(460, 34),
		Text = text,
		TextColor3 = color or Color3.new(1, 1, 1),
		Font = UI.FONT_BODY,
	}, toastHolder)
	UI.pop(t, 1.3)
	task.delay(2.6, function()
		UI.tween(t, 0.4, { TextTransparency = 1 })
		task.wait(0.4)
		t:Destroy()
	end)
end

-- Coins / wins (top right)
local wallet = UI.new("Frame", {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -16, 0, 60),
	Size = UDim2.fromOffset(190, 92),
	BackgroundColor3 = UI.DARK,
	BackgroundTransparency = 0.25,
	Children = { UI.corner(14), UI.stroke(Color3.new(0, 0, 0), 2) },
}, gui)
local coinsLabel = UI.label({
	Position = UDim2.fromScale(0.06, 0.06),
	Size = UDim2.fromScale(0.88, 0.5),
	Text = "🪙 0",
	TextColor3 = UI.GOLD,
	TextXAlignment = Enum.TextXAlignment.Left,
}, wallet)
UI.new("UIScale", {}, coinsLabel)
local winsLabel = UI.label({
	Position = UDim2.fromScale(0.06, 0.58),
	Size = UDim2.fromScale(0.88, 0.36),
	Text = "👑 0 wins",
	TextXAlignment = Enum.TextXAlignment.Left,
	Font = UI.FONT_BODY,
}, wallet)

-- Shove meter (bottom center, PC + console hint; mobile gets its own button)
local shoveBar = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 1),
	Position = UDim2.new(0.5, 0, 1, -24),
	Size = UDim2.fromOffset(220, 40),
	BackgroundColor3 = UI.DARK,
	BackgroundTransparency = 0.2,
	Visible = false,
	Children = { UI.corner(10), UI.stroke(Color3.new(0, 0, 0), 2) },
}, gui)
local shoveFill = UI.new("Frame", {
	Size = UDim2.fromScale(1, 1),
	BackgroundColor3 = Color3.fromRGB(255, 80, 80),
	Children = { UI.corner(10) },
}, shoveBar)
UI.label({ Size = UDim2.fromScale(1, 0.8), Position = UDim2.fromScale(0, 0.1), Text = "[F] SHOVE", ZIndex = 2 }, shoveBar)

function Hud.setShove(fraction: number, visible: boolean)
	shoveBar.Visible = visible
	shoveFill.Size = UDim2.fromScale(math.clamp(fraction, 0, 1), 1)
	shoveFill.BackgroundColor3 = if fraction >= 1 then Color3.fromRGB(255, 80, 80) else Color3.fromRGB(110, 110, 130)
end

-- Tutorial card for brand-new players (first match only)
local tip = UI.new("Frame", {
	AnchorPoint = Vector2.new(0, 0.5),
	Position = UDim2.new(0, 16, 0.55, 0),
	Size = UDim2.fromOffset(300, 190),
	BackgroundColor3 = UI.DARK,
	BackgroundTransparency = 0.15,
	Visible = false,
	Children = { UI.corner(14), UI.stroke(UI.GOLD, 2) },
}, gui)
UI.label({ Position = UDim2.fromScale(0.05, 0.03), Size = UDim2.fromScale(0.9, 0.2), Text = "HOW TO WIN", TextColor3 = UI.GOLD }, tip)
UI.label({
	Position = UDim2.fromScale(0.06, 0.26),
	Size = UDim2.fromScale(0.88, 0.7),
	Font = UI.FONT_BODY,
	TextXAlignment = Enum.TextXAlignment.Left,
	TextYAlignment = Enum.TextYAlignment.Top,
	Text = "1. Run to a platform\n2. The MOST crowded falls\n3. Watch the screens, switch late\n4. Shove people off\n5. Last one standing wins",
}, tip)

function Hud.setProfile(p)
	local old = Hud.profile
	Hud.profile = p
	coinsLabel.Text = "🪙 " .. p.coins
	winsLabel.Text = "👑 " .. p.wins .. " wins" .. (if p.streak >= 2 then "  🔥" .. p.streak else "")
	if old and p.coins > old.coins then
		UI.pop(coinsLabel, 1.4)
		Fx.play("coins", 1.3)
		Hud.toast("+" .. (p.coins - old.coins) .. " coins", UI.GOLD)
	end
	tip.Visible = p.games == 0
	if p.noSave and not (old and old.noSave) then
		Hud.toast("Data failed to load. Progress this session will NOT save.", Color3.fromRGB(255, 90, 90))
	end
end

-- Phase / timer rendering
local PHASE_TEXT = {
	WAITING = "WAITING FOR PLAYERS",
	INTERMISSION = "NEXT MATCH IN",
	COUNTDOWN = "GET READY",
	RUNNING = "BRIDGE COLLAPSES IN",
	COLLAPSE = "COLLAPSE!",
	RESULT = "",
	GAMEOVER = "MATCH OVER",
}

local lastSecond = -1
local lastPhase = ""

local function updateCounts()
	local layout = State:GetAttribute("Layout") or 2
	for i, cb in countBoxes do
		cb.box.Visible = i <= layout
		local v = State:GetAttribute("Count" .. i) or 0
		local t = if v < 0 then "?" else tostring(v)
		if cb.n.Text ~= t then
			cb.n.Text = t
			UI.pop(cb.n, 1.4)
		end
	end
end
for i = 1, 4 do
	State:GetAttributeChangedSignal("Count" .. i):Connect(updateCounts)
end
State:GetAttributeChangedSignal("Layout"):Connect(updateCounts)

local function updateTwist()
	local mode = Config.Modes[State:GetAttribute("Mode") or "CLASSIC"]
	local id = State:GetAttribute("Event") or "NONE"
	local ev = Config.Events[id]
	local parts = {}
	if mode and State:GetAttribute("Mode") == "MIRROR" then
		table.insert(parts, mode.name)
	end
	if ev and id ~= "NONE" then
		table.insert(parts, ev.name)
	end
	if State:GetAttribute("Golden") and id ~= "GOLDEN" then
		table.insert(parts, "3X COINS")
	end
	twist.Text = table.concat(parts, "  +  ")
end
State:GetAttributeChangedSignal("Event"):Connect(updateTwist)
State:GetAttributeChangedSignal("Mode"):Connect(updateTwist)
State:GetAttributeChangedSignal("Golden"):Connect(updateTwist)

RunService.RenderStepped:Connect(function()
	local phase = State:GetAttribute("Phase") or "WAITING"
	local endsAt = State:GetAttribute("EndsAt") or 0
	local remaining = math.max(0, endsAt - Workspace:GetServerTimeNow())
	local sec = math.ceil(remaining)
	local inMatch = player:GetAttribute("InMatch") == true

	if phase ~= lastPhase then
		lastPhase = phase
		counts.Visible = phase == "RUNNING" or phase == "COLLAPSE" or phase == "RESULT"
		if phase == "INTERMISSION" or phase == "WAITING" or phase == "GAMEOVER" then
			twist.Text = ""
		else
			updateTwist()
		end
	end

	local text = PHASE_TEXT[phase] or ""
	if (phase == "RUNNING" or phase == "COUNTDOWN") and not inMatch then
		text = "SPECTATING - " .. text
	end
	status.Text = text
	timer.Text = if endsAt > 0 then tostring(sec) else ""
	timer.TextColor3 = if phase == "RUNNING" and sec <= Config.WARNING_TIME
		then Color3.fromRGB(255, 70, 60)
		else Color3.new(1, 1, 1)

	if sec ~= lastSecond then
		lastSecond = sec
		if endsAt > 0 then
			UI.pop(timer, 1.2)
		end
		if phase == "RUNNING" and sec <= Config.WARNING_TIME and sec > 0 then
			Fx.play("tick", 1 + (Config.WARNING_TIME - sec) * 0.12)
			if inMatch then
				Fx.shake(0.15)
			end
		elseif phase == "COUNTDOWN" and sec > 0 and inMatch then
			Fx.play("tick", 0.8)
		elseif phase == "INTERMISSION" and sec <= 3 and sec > 0 then
			Fx.play("tick", 0.9)
		end
	end
end)

updateCounts()
updateTwist()

return Hud
```

## `src/client/Reel.luau`

```lua
-- "NEXT ROUND" slot machine: MAP / RULE / EVENT spin and land one by one.
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local UI = require(script.Parent.UI)
local Fx = require(script.Parent.Fx)
local Hud = require(script.Parent.Hud)

local Reel = {}

local panel = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.42),
	Size = UDim2.fromOffset(660, 190),
	BackgroundColor3 = UI.DARK,
	BackgroundTransparency = 0.1,
	Visible = false,
	Children = { UI.corner(18), UI.stroke(UI.GOLD, 3) },
}, Hud.gui)
local title = UI.label({ Position = UDim2.fromScale(0.05, 0.03), Size = UDim2.fromScale(0.9, 0.24), Text = "ROUND 1", TextColor3 = UI.GOLD }, panel)

local mapNames = {}
for _, m in Config.Maps do
	table.insert(mapNames, m.name)
end
local modeNames = {}
for _, m in Config.Modes do
	table.insert(modeNames, m.name)
end
local eventNames = {}
for _, id in Config.EventOrder do
	table.insert(eventNames, Config.Events[id].name)
end

local columns = {}
for i, head in { "MAP", "RULE", "EVENT" } do
	local col = UI.new("Frame", {
		Position = UDim2.fromScale(0.03 + (i - 1) * 0.325, 0.3),
		Size = UDim2.fromScale(0.3, 0.64),
		BackgroundColor3 = Color3.fromRGB(40, 34, 56),
		Children = { UI.corner(12) },
	}, panel)
	UI.label({ Size = UDim2.fromScale(1, 0.3), Text = head, Font = UI.FONT_BODY, TextColor3 = Color3.fromRGB(180, 180, 200) }, col)
	local value = UI.label({ Position = UDim2.fromScale(0.05, 0.32), Size = UDim2.fromScale(0.9, 0.38), Text = "?" }, col)
	local desc = UI.label({ Position = UDim2.fromScale(0.05, 0.72), Size = UDim2.fromScale(0.9, 0.24), Text = "", Font = UI.FONT_BODY }, col)
	UI.new("UIScale", {}, value)
	columns[i] = { value = value, desc = desc }
end

local token = 0
function Reel.show(data)
	token += 1
	local my = token
	panel.Visible = true
	UI.pop(panel, 0.8)
	title.Text = "ROUND " .. data.round .. "  -  " .. data.layout .. " PLATFORMS" .. (if data.golden then "  -  3X COINS" else "")
	local mode = Config.Modes[data.mode]
	local event = Config.Events[data.event]
	local finals = {
		{ data.map, "" },
		{ mode.name, mode.desc },
		{ event.name, event.desc },
	}
	local pools = { mapNames, modeNames, eventNames }
	for i, c in columns do
		c.desc.Text = ""
		c.value.TextColor3 = Color3.new(1, 1, 1)
		task.spawn(function()
			local stopAt = os.clock() + 0.9 + i * 0.45
			local step = 0.05
			while os.clock() < stopAt and my == token do
				local pool = pools[i]
				c.value.Text = pool[math.random(#pool)]
				Fx.play("tick", 1.4 + i * 0.1)
				task.wait(step)
				step = math.min(0.14, step * 1.12)
			end
			if my ~= token then
				return
			end
			c.value.Text = finals[i][1]
			c.desc.Text = finals[i][2]
			c.value.TextColor3 = if i == 2 and data.mode == "MIRROR"
				then Color3.fromRGB(255, 120, 255)
				elseif i == 3 and data.event ~= "NONE" then UI.GOLD
				else Color3.new(1, 1, 1)
			UI.pop(c.value, 1.5)
			Fx.play("go", 0.8 + i * 0.15)
		end)
	end
	task.delay(Config.COUNTDOWN - 0.2, function()
		if my == token then
			panel.Visible = false
		end
	end)
end

return Reel
```

## `src/client/ShopUI.luau`

```lua
-- Trail shop. Server decides everything, this only displays and asks.
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)
local UI = require(script.Parent.UI)
local Fx = require(script.Parent.Fx)
local Hud = require(script.Parent.Hud)

local player = Players.LocalPlayer
local BuyRemote = Net.get("Buy")
local EquipRemote = Net.get("Equip")

local ShopUI = {}

local openBtn = UI.button({
	AnchorPoint = Vector2.new(0, 0.5),
	Position = UDim2.new(0, 16, 0.35, 0),
	Size = UDim2.fromOffset(120, 54),
	BackgroundColor3 = Color3.fromRGB(255, 190, 40),
	Text = "SHOP",
}, Hud.gui)

local frame = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.5),
	Size = UDim2.fromOffset(520, 440),
	BackgroundColor3 = UI.DARK,
	Visible = false,
	Children = { UI.corner(18), UI.stroke(UI.GOLD, 3) },
}, Hud.gui)
UI.label({ Position = UDim2.fromScale(0.05, 0.02), Size = UDim2.fromScale(0.6, 0.1), Text = "TRAILS", TextColor3 = UI.GOLD, TextXAlignment = Enum.TextXAlignment.Left }, frame)
local close = UI.button({
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -12, 0, 12),
	Size = UDim2.fromOffset(44, 44),
	BackgroundColor3 = Color3.fromRGB(230, 60, 60),
	Text = "X",
}, frame)

local list = UI.new("ScrollingFrame", {
	Position = UDim2.fromScale(0.04, 0.15),
	Size = UDim2.fromScale(0.92, 0.68),
	BackgroundTransparency = 1,
	BorderSizePixel = 0,
	ScrollBarThickness = 6,
	AutomaticCanvasSize = Enum.AutomaticSize.Y,
	CanvasSize = UDim2.new(),
	Children = { UI.new("UIListLayout", { Padding = UDim.new(0, 8) }) },
}, frame)

local passBtn
if Config.GAMEPASS_2X_COINS ~= 0 then
	passBtn = UI.button({
		Position = UDim2.fromScale(0.04, 0.86),
		Size = UDim2.fromScale(0.92, 0.11),
		BackgroundColor3 = Color3.fromRGB(60, 200, 90),
		Text = "2X COINS FOREVER",
	}, frame)
	passBtn.Activated:Connect(function()
		MarketplaceService:PromptGamePassPurchase(player, Config.GAMEPASS_2X_COINS)
	end)
end

local rows = {}

local function refresh()
	local p = Hud.profile
	if not p then
		return
	end
	for _, trail in Config.Trails do
		local row = rows[trail.id]
		local owned = p.owned[trail.id] == true
		local equipped = p.equipped == trail.id
		if equipped then
			row.btn.Text = "EQUIPPED"
			row.btn.BackgroundColor3 = Color3.fromRGB(90, 90, 110)
		elseif owned then
			row.btn.Text = "EQUIP"
			row.btn.BackgroundColor3 = Color3.fromRGB(60, 160, 255)
		else
			row.btn.Text = "🪙 " .. trail.price
			row.btn.BackgroundColor3 = if p.coins >= trail.price
				then Color3.fromRGB(60, 200, 90)
				else Color3.fromRGB(120, 60, 60)
		end
	end
	if passBtn then
		passBtn.Visible = not p.has2x
	end
end
ShopUI.refresh = refresh

for i, trail in Config.Trails do
	local row = UI.new("Frame", {
		LayoutOrder = i,
		Size = UDim2.new(1, -10, 0, 58),
		BackgroundColor3 = Color3.fromRGB(40, 34, 56),
		Children = { UI.corner(12) },
	}, list)
	local swatch = UI.new("Frame", {
		Position = UDim2.fromOffset(10, 9),
		Size = UDim2.fromOffset(40, 40),
		BackgroundColor3 = Color3.new(1, 1, 1),
		Children = { UI.corner(20) },
	}, row)
	if trail.color then
		UI.new("UIGradient", { Color = trail.color }, swatch)
	else
		swatch.BackgroundColor3 = Color3.fromRGB(70, 70, 80)
	end
	UI.label({
		Position = UDim2.fromOffset(62, 10),
		Size = UDim2.new(0.5, 0, 0, 38),
		Text = trail.name,
		TextXAlignment = Enum.TextXAlignment.Left,
	}, row)
	local btn = UI.button({
		AnchorPoint = Vector2.new(1, 0.5),
		Position = UDim2.new(1, -10, 0.5, 0),
		Size = UDim2.fromOffset(140, 42),
		BackgroundColor3 = Color3.fromRGB(60, 200, 90),
		Text = "",
	}, row)
	rows[trail.id] = { btn = btn }
	btn.Activated:Connect(function()
		Fx.play("click")
		local p = Hud.profile
		if not p or p.equipped == trail.id then
			return
		end
		local remote = if p.owned[trail.id] then EquipRemote else BuyRemote
		local ok, msg, view = remote:InvokeServer(trail.id)
		if view then
			Hud.setProfile(view)
		end
		Hud.toast(msg or "", if ok then Color3.fromRGB(120, 255, 120) else Color3.fromRGB(255, 100, 100))
		refresh()
	end)
end

local function toggle(open: boolean)
	frame.Visible = open
	if open then
		refresh()
		UI.pop(frame, 0.85)
	end
end
openBtn.Activated:Connect(function()
	Fx.play("click")
	toggle(not frame.Visible)
end)
close.Activated:Connect(function()
	Fx.play("click")
	toggle(false)
end)

function ShopUI.close()
	toggle(false)
end

return ShopUI
```

## `src/client/TrollUI.luau`

```lua
-- Troll shop: developer products anyone can buy, alive or dead. Buyer gets shouted out.
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)
local UI = require(script.Parent.UI)
local Fx = require(script.Parent.Fx)
local Hud = require(script.Parent.Hud)

local player = Players.LocalPlayer
local TrollTest = Net.get("TrollTest")
local TrollUI = {}

local function available(t): boolean
	return t.productId ~= 0 or RunService:IsStudio()
end

function TrollUI.buy(id: string)
	for _, t in Config.TrollProducts do
		if t.id == id then
			if t.productId ~= 0 then
				MarketplaceService:PromptProductPurchase(player, t.productId)
			elseif RunService:IsStudio() then
				TrollTest:FireServer(id)
				Hud.toast("[Studio test] " .. t.name, Color3.fromRGB(255, 200, 80))
			end
		end
	end
end

local openBtn = UI.button({
	AnchorPoint = Vector2.new(0, 0.5),
	Position = UDim2.new(0, 16, 0.35, 64),
	Size = UDim2.fromOffset(120, 54),
	BackgroundColor3 = Color3.fromRGB(230, 60, 60),
	Text = "TROLL",
}, Hud.gui)

local frame = UI.new("Frame", {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.5),
	Size = UDim2.fromOffset(520, 470),
	BackgroundColor3 = UI.DARK,
	Visible = false,
	Children = { UI.corner(18), UI.stroke(Color3.fromRGB(230, 60, 60), 3) },
}, Hud.gui)
UI.label({ Position = UDim2.fromScale(0.05, 0.02), Size = UDim2.fromScale(0.6, 0.1), Text = "TROLL SHOP", TextColor3 = Color3.fromRGB(255, 90, 90), TextXAlignment = Enum.TextXAlignment.Left }, frame)
local close = UI.button({
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -12, 0, 12),
	Size = UDim2.fromOffset(44, 44),
	BackgroundColor3 = Color3.fromRGB(90, 90, 110),
	Text = "X",
}, frame)
local list = UI.new("ScrollingFrame", {
	Position = UDim2.fromScale(0.04, 0.14),
	Size = UDim2.fromScale(0.92, 0.83),
	BackgroundTransparency = 1,
	BorderSizePixel = 0,
	ScrollBarThickness = 6,
	AutomaticCanvasSize = Enum.AutomaticSize.Y,
	CanvasSize = UDim2.new(),
	Children = { UI.new("UIListLayout", { Padding = UDim.new(0, 8) }) },
}, frame)

local any = false
for i, t in Config.TrollProducts do
	if available(t) then
		any = true
		local row = UI.new("Frame", {
			LayoutOrder = i,
			Size = UDim2.new(1, -10, 0, 62),
			BackgroundColor3 = Color3.fromRGB(40, 34, 56),
			Children = { UI.corner(12) },
		}, list)
		UI.label({ Position = UDim2.fromOffset(12, 4), Size = UDim2.new(0.6, 0, 0, 30), Text = t.name, TextXAlignment = Enum.TextXAlignment.Left }, row)
		UI.label({ Position = UDim2.fromOffset(12, 34), Size = UDim2.new(0.62, 0, 0, 22), Text = t.desc, Font = UI.FONT_BODY, TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = Color3.fromRGB(200, 200, 215) }, row)
		local b = UI.button({
			AnchorPoint = Vector2.new(1, 0.5),
			Position = UDim2.new(1, -10, 0.5, 0),
			Size = UDim2.fromOffset(120, 44),
			BackgroundColor3 = Color3.fromRGB(60, 200, 90),
			Text = "R$ " .. t.robux,
		}, row)
		b.Activated:Connect(function()
			Fx.play("click")
			TrollUI.buy(t.id)
		end)
	end
end
openBtn.Visible = any

openBtn.Activated:Connect(function()
	Fx.play("click")
	frame.Visible = not frame.Visible
	if frame.Visible then
		UI.pop(frame, 0.85)
	end
end)
close.Activated:Connect(function()
	frame.Visible = false
end)

-- Revive offer right after you get eliminated
local revive = UI.button({
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0.55, 0),
	Size = UDim2.fromOffset(260, 60),
	BackgroundColor3 = Color3.fromRGB(60, 200, 90),
	Text = "REVIVE",
	Visible = false,
}, Hud.gui)
for _, t in Config.TrollProducts do
	if t.id == "REVIVE" then
		revive.Text = "REVIVE  R$ " .. t.robux
	end
end
revive.Activated:Connect(function()
	revive.Visible = false
	TrollUI.buy("REVIVE")
end)

function TrollUI.offerRevive()
	for _, t in Config.TrollProducts do
		if t.id == "REVIVE" and available(t) then
			revive.Visible = true
			UI.pop(revive, 1.3)
			task.delay(6, function()
				revive.Visible = false
			end)
		end
	end
end

function TrollUI.hideRevive()
	revive.Visible = false
end

return TrollUI
```

## `src/client/UI.luau`

```lua
-- Tiny UI helpers so the HUD code stays readable.
local TweenService = game:GetService("TweenService")

local UI = {}

UI.FONT = Enum.Font.FredokaOne
UI.FONT_BODY = Enum.Font.GothamBold
UI.DARK = Color3.fromRGB(22, 18, 32)
UI.GOLD = Color3.fromRGB(255, 215, 60)

function UI.new(className: string, props: { [string]: any }, parent: Instance?): any
	local inst = Instance.new(className)
	for k, v in props do
		if k ~= "Children" then
			(inst :: any)[k] = v
		end
	end
	if props.Children then
		for _, child in props.Children do
			child.Parent = inst
		end
	end
	inst.Parent = parent
	return inst
end

function UI.corner(radius: number?): UICorner
	local c = Instance.new("UICorner")
	c.CornerRadius = UDim.new(0, radius or 12)
	return c
end

function UI.stroke(color: Color3?, thickness: number?): UIStroke
	local s = Instance.new("UIStroke")
	s.Color = color or Color3.new(0, 0, 0)
	s.Thickness = thickness or 3
	s.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
	return s
end

function UI.textStroke(thickness: number?): UIStroke
	local s = Instance.new("UIStroke")
	s.Color = Color3.new(0, 0, 0)
	s.Thickness = thickness or 3
	s.ApplyStrokeMode = Enum.ApplyStrokeMode.Contextual
	return s
end

function UI.label(props: { [string]: any }, parent: Instance?): TextLabel
	props.BackgroundTransparency = props.BackgroundTransparency or 1
	props.Font = props.Font or UI.FONT
	props.TextScaled = if props.TextScaled == nil then true else props.TextScaled
	props.TextColor3 = props.TextColor3 or Color3.new(1, 1, 1)
	props.Children = props.Children or { UI.textStroke(2) }
	return UI.new("TextLabel", props, parent)
end

function UI.button(props: { [string]: any }, parent: Instance?): TextButton
	props.Font = props.Font or UI.FONT
	props.TextScaled = if props.TextScaled == nil then true else props.TextScaled
	props.TextColor3 = props.TextColor3 or Color3.new(1, 1, 1)
	props.AutoButtonColor = true
	props.Children = props.Children or { UI.corner(10), UI.stroke(Color3.new(0, 0, 0), 3), UI.textStroke(2) }
	local b = UI.new("TextButton", props, parent)
	local scale = UI.new("UIScale", { Scale = 1 }, b)
	b.MouseEnter:Connect(function()
		UI.tween(scale, 0.1, { Scale = 1.06 })
	end)
	b.MouseLeave:Connect(function()
		UI.tween(scale, 0.1, { Scale = 1 })
	end)
	return b
end

function UI.tween(inst: Instance, time: number, goal: { [string]: any }, style: Enum.EasingStyle?, dir: Enum.EasingDirection?)
	local t = TweenService:Create(inst, TweenInfo.new(time, style or Enum.EasingStyle.Quad, dir or Enum.EasingDirection.Out), goal)
	t:Play()
	return t
end

-- Pop: scale up past 1 then settle. Needs a UIScale child.
function UI.pop(inst: Instance, from: number?)
	local scale = inst:FindFirstChildOfClass("UIScale") or UI.new("UIScale", {}, inst)
	scale.Scale = from or 1.35
	UI.tween(scale, 0.35, { Scale = 1 }, Enum.EasingStyle.Back)
end

return UI
```
