# 11 — Game-agnostic Luau toolkit for core loops

When to read this: in Phase 3 (pick modules for the plan) and Phase 5 (implement approved items). These are reference implementations that work for any genre. They contain no currency names, items or verbs. Everything game-specific goes in `LoopConfig`, which Claude fills in from the Game Profile and Loop Map (`14`).

## How to use

1. **Pick only the modules the approved plan needs.** A game with a healthy economy and a wall in its curve may only need `Curve` + `LoopConfig` changes + `LoopTelemetry`.
2. **Never replace the game's save system, state or remotes.** Implement the small adapters (§1) on top of them.
3. **Put every tunable number in `LoopConfig` (§2)**: prices, rates, cooldowns, curve parameters, drop weights, goals. Optionally override it live with `ConfigService` (§9).
4. **Follow the project's layout, file extension, framework and UI framework.**
5. **Every file uses `--!strict` and `task.*` only.** The server owns currency, progress, rolls and analytics. Every external call goes in `pcall` with a safe default.

APIs used (current as of late 2026):
- `AnalyticsService:LogEconomyEvent`, `LogProgressionEvent`, `LogCustomEvent`
- `Enum.AnalyticsEconomyFlowType`, `Enum.AnalyticsEconomyTransactionType`, `Enum.AnalyticsProgressionType`
- `ConfigService:GetConfigAsync` / `GetConfigForPlayerAsync`
- `PolicyService:GetPolicyInfoForPlayerAsync`

If one errors, check its Creator Docs reference page. Never invent a substitute.

Suggested layout (adapt to the project):

```
shared/  Loop/ LoopConfig, LoopTypes, Curve
server/  Loop/ Adapters, LoopTelemetry, Economy, Progression, RandomRoll,
               SessionGoals, LiveConfig
```

---

## 0. Types

```lua
--!strict
-- shared/Loop/LoopTypes.luau

export type CurrencyKind = "Soft" | "Hard" | "Event" | "Premium"

export type Currency = {
	id: string, -- saved key, e.g. the game's real currency name
	kind: CurrencyKind,
	cap: number?, -- optional wallet cap (anti-inflation / anti-exploit)
}

export type Source = {
	id: string, -- stable, used as analytics SKU
	currency: string,
	amount: number, -- base amount per trigger
	cooldown: number, -- min seconds between grants per player (anti-spam)
	transactionType: string, -- Enum.AnalyticsEconomyTransactionType.<X>.Name
	batchSeconds: number?, -- aggregate analytics for high-frequency sources
}

export type CurveTrack = {
	id: string, -- progression path name in analytics
	currency: string,
	baseCost: number,
	growth: number, -- cost_n = baseCost * growth^n (n = owned tiers, 0-based)
	maxTier: number,
	-- Optional explicit overrides for designed beats (e.g. tier 5 unlocks a zone):
	overrides: { [number]: number }?,
	unlocks: { [number]: string }?, -- tier -> unlock id (zone, verb, item)
}

export type RollEntry = { id: string, weight: number }

export type RollTable = {
	id: string,
	entries: { RollEntry },
	price: { currency: string, amount: number }?,
	robuxLinked: boolean, -- true if bought directly/indirectly with Robux (paid random item policy)
	pity: { after: number, guaranteeIds: { string } }?,
}

export type Goal = {
	id: string,
	stat: string, -- counter name incremented by game code (e.g. core verb count)
	target: number,
	reward: { currency: string, amount: number },
}

export type Config = {
	Currencies: { Currency },
	Sources: { Source },
	Tracks: { CurveTrack },
	Rolls: { RollTable },
	DailyGoals: { Goal },
	CycleTimeBucketsSeconds: { number }, -- e.g. {10, 30, 60, 120, 300}
}

return nil
```

---

## 1. Adapters (implement on the game's existing systems)

```lua
--!strict
-- server/Loop/Adapters.luau
-- CONTRACT. Implement bodies against THIS game's save system. Never add a second one.

export type DataAdapter = {
	WaitForLoaded: (player: Player) -> boolean,
	Get: (player: Player, key: string) -> any,
	Set: (player: Player, key: string, value: any) -> (),
}

local Adapters = {}
Adapters.Data = (nil :: any) :: DataAdapter
return Adapters
```

How currencies map:
- If the game stores currency in profile data, `Get`/`Set` read and write that key.
- If it mirrors currency to `leaderstats` for display, keep the mirror updated wherever the game already does it (usually a profile-changed hook). `Economy` (§4) calls one `onBalanceChanged` callback you wire to that.
- New saved keys (tracks, goals, event currency) are added to the profile template with defaults, so old saves reconcile. Never reset existing values.

---

## 2. LoopConfig: the only file with game-specific numbers

Claude writes this from the Loop Map. Every `<...>` is replaced with the game's real ids. Every number is derived in the hand-off: earn rates, time-to-afford, ratios.

```lua
--!strict
-- shared/Loop/LoopConfig.luau
local Types = require(script.Parent.LoopTypes)

local T = Enum.AnalyticsEconomyTransactionType

local Config: Types.Config = {
	Currencies = {
		{ id = "<SoftCurrency>", kind = "Soft" },
		-- { id = "<EventCurrency>", kind = "Event" }, -- events never print the main currency
	},

	Sources = {
		-- The core verb: high frequency, small amount, batched analytics.
		{ id = "<CoreVerb>", currency = "<SoftCurrency>", amount = 0 --[[<n>]], cooldown = 0.25,
			transactionType = T.Gameplay.Name, batchSeconds = 60 },
		-- { id = "<RoundWin>", currency = "<SoftCurrency>", amount = <n>, cooldown = 30, transactionType = T.Gameplay.Name },
		-- { id = "<DailyGoal>", currency = "<SoftCurrency>", amount = <n>, cooldown = 0, transactionType = T.TimedReward.Name },
	},

	Tracks = {
		-- growth 1.07–1.15 is the classic incremental range (Pecorella); see 06 for choosing it.
		{ id = "<ToolTrack>", currency = "<SoftCurrency>", baseCost = 0 --[[<n>]], growth = 1.15, maxTier = 0 --[[<n>]],
			unlocks = { --[[ [5] = "<Zone2>" ]] } },
	},

	Rolls = {
		-- { id = "<Egg1>", robuxLinked = true, price = { currency = "<SoftCurrency>", amount = <n> },
		--   entries = { { id = "<Common>", weight = 70 }, { id = "<Rare>", weight = 25 }, { id = "<Epic>", weight = 5 } },
		--   pity = { after = 50, guaranteeIds = { "<Epic>" } } },
	},

	DailyGoals = {
		-- { id = "Do<Verb>100", stat = "<CoreVerb>", target = 100, reward = { currency = "<SoftCurrency>", amount = <n> } },
	},

	CycleTimeBucketsSeconds = { 10, 30, 60, 120, 300, 900 },
}

return Config
```

`robuxLinked` must be `true` if the roll can be paid for with Robux *directly or indirectly*. That includes rolls paid with a currency that can be bought with Robux, and luck boosts sold for Robux. When in doubt, mark it `true`.

---

## 3. LoopTelemetry (server): economy, progression and cycle events

Wraps the analytics calls. Batches high-frequency sources to stay under limits (the docs say limits reset daily, and recommend aggregating frequent pickups). Uses low-cardinality fields only.

```lua
--!strict
-- server/Loop/LoopTelemetry.luau
local AnalyticsService = game:GetService("AnalyticsService")
local Players = game:GetService("Players")

local LoopTelemetry = {}

type Pending = { amount: number, endingBalance: number, transactionType: string, currency: string }
local pending: { [Player]: { [string]: Pending } } = {} -- player -> sourceId -> totals

local function safe(fn: () -> ())
	local ok, err = pcall(fn)
	if not ok then
		warn(`[LoopTelemetry] {err}`)
	end
end

-- Call AFTER a successful grant/spend. amount is always positive.
function LoopTelemetry.Economy(
	player: Player,
	flow: Enum.AnalyticsEconomyFlowType,
	currency: string,
	amount: number,
	endingBalance: number,
	transactionType: string,
	sku: string?
)
	if amount <= 0 then
		return
	end
	safe(function()
		AnalyticsService:LogEconomyEvent(player, flow, currency, amount, endingBalance, transactionType, sku)
	end)
end

-- Aggregates many small grants of one source into one event per flush.
function LoopTelemetry.EconomyBatched(player: Player, sourceId: string, currency: string, amount: number,
	endingBalance: number, transactionType: string)
	local byPlayer = pending[player]
	if not byPlayer then
		byPlayer = {}
		pending[player] = byPlayer
	end
	local p = byPlayer[sourceId]
	if p then
		p.amount += amount
		p.endingBalance = endingBalance
	else
		byPlayer[sourceId] = { amount = amount, endingBalance = endingBalance,
			transactionType = transactionType, currency = currency }
	end
end

local function flush(player: Player)
	local byPlayer = pending[player]
	if not byPlayer then
		return
	end
	pending[player] = nil
	for sourceId, p in byPlayer do
		LoopTelemetry.Economy(player, Enum.AnalyticsEconomyFlowType.Source, p.currency, p.amount,
			p.endingBalance, p.transactionType, sourceId)
	end
end

function LoopTelemetry.Progression(player: Player, path: string, status: Enum.AnalyticsProgressionType,
	level: number, levelName: string?)
	safe(function()
		AnalyticsService:LogProgressionEvent(player, path, status, level, levelName)
	end)
end

-- Cycle time: how long one full loop takes (e.g. verb -> sell -> spend). Bucketed = low cardinality.
function LoopTelemetry.CycleTime(player: Player, loopName: string, seconds: number, buckets: { number })
	local label = "over"
	for _, b in buckets do
		if seconds <= b then
			label = `<={b}s`
			break
		end
	end
	safe(function()
		AnalyticsService:LogCustomEvent(player, `Cycle_{loopName}`, seconds, {
			[Enum.AnalyticsCustomFieldKeys.CustomField01.Name] = label,
		})
	end)
end

-- Periodic flush + flush on leave.
task.spawn(function()
	while true do
		task.wait(60)
		for player in pending do
			flush(player)
		end
	end
end)
Players.PlayerRemoving:Connect(flush)
game:BindToClose(function()
	for player in pending do
		flush(player)
	end
end)

return LoopTelemetry
```

Notes:
- Economy and progression events record only from the server, and only in published games. Charts take ~24 h. Use Creator Hub's "View Events" to check sooner.
- `transactionType` uses the enum's `.Name` string: `Gameplay`, `Shop`, `IAP`, `TimedReward`, `Onboarding`, etc.
- Keep custom event names a small fixed set. Never include user ids, timestamps or free text.

---

## 4. Economy (server): validated grants and atomic spends

All currency changes go through here, so every source and sink is rate-limited, capped, logged and saved the same way. Game code calls `Grant(player, sourceId)` from its own server-validated handlers, never from client-supplied amounts.

```lua
--!strict
-- server/Loop/Economy.luau
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Adapters = require(script.Parent.Adapters)
local LoopTelemetry = require(script.Parent.LoopTelemetry)
local Config = require(ReplicatedStorage.Shared.Loop.LoopConfig)
local Types = require(ReplicatedStorage.Shared.Loop.LoopTypes)

local Economy = {}

local sourcesById: { [string]: Types.Source } = {}
for _, s in Config.Sources do
	sourcesById[s.id] = s
end
local capById: { [string]: number } = {}
for _, c in Config.Currencies do
	if c.cap then
		capById[c.id] = c.cap
	end
end

local lastGrant: { [Player]: { [string]: number } } = {}
local balanceChanged = Instance.new("BindableEvent")
Economy.BalanceChanged = balanceChanged.Event -- (player, currency, newBalance)

function Economy.Get(player: Player, currency: string): number
	local v = Adapters.Data.Get(player, currency)
	return if typeof(v) == "number" then v else 0
end

local function setBalance(player: Player, currency: string, value: number)
	Adapters.Data.Set(player, currency, value)
	balanceChanged:Fire(player, currency, value)
end

-- Returns the amount granted (0 if rejected by cooldown).
function Economy.Grant(player: Player, sourceId: string, multiplier: number?): number
	local source = sourcesById[sourceId]
	if not source then
		warn(`[Economy] unknown source {sourceId}`)
		return 0
	end
	local now = os.clock()
	local byPlayer = lastGrant[player]
	if not byPlayer then
		byPlayer = {}
		lastGrant[player] = byPlayer
	end
	if now - (byPlayer[sourceId] or -math.huge) < source.cooldown then
		return 0 -- too fast: spam or exploit
	end
	byPlayer[sourceId] = now

	local amount = math.floor(source.amount * math.max(multiplier or 1, 0))
	if amount <= 0 then
		return 0
	end
	local balance = Economy.Get(player, source.currency) + amount
	local cap = capById[source.currency]
	if cap then
		balance = math.min(balance, cap)
	end
	setBalance(player, source.currency, balance)

	if source.batchSeconds then
		LoopTelemetry.EconomyBatched(player, source.id, source.currency, amount, balance, source.transactionType)
	else
		LoopTelemetry.Economy(player, Enum.AnalyticsEconomyFlowType.Source, source.currency, amount, balance,
			source.transactionType, source.id)
	end
	return amount
end

-- Atomic check-and-spend. Returns true only if the player could afford it.
function Economy.Spend(player: Player, currency: string, price: number, sku: string, transactionType: string?): boolean
	if price < 0 or price ~= price then -- reject negative / NaN
		return false
	end
	local balance = Economy.Get(player, currency)
	if balance < price then
		return false
	end
	local newBalance = balance - price
	setBalance(player, currency, newBalance)
	LoopTelemetry.Economy(player, Enum.AnalyticsEconomyFlowType.Sink, currency, price, newBalance,
		transactionType or Enum.AnalyticsEconomyTransactionType.Shop.Name, sku)
	return true
end

Players.PlayerRemoving:Connect(function(p)
	lastGrant[p] = nil
end)

return Economy
```

Wiring examples (in the game's own validated server code):

```lua
-- core verb handler, after the server validated the action (distance, tool, target state):
Economy.Grant(player, "<CoreVerb>", toolMultiplier)

-- shop purchase remote: the client sends only an item id; price comes from server config
if Economy.Spend(player, "<SoftCurrency>", ItemConfig[itemId].price, itemId) then
	Inventory.Give(player, itemId)
end
```

If the save system is shared across servers with session locking (ProfileStore/ProfileService), the in-memory profile is the source of truth and `Spend` is atomic within the server. Never read a balance from the client.

---

## 5. Curve (shared): pacing math

Pure functions. Use them in the critique (Phase 2 calculations) and at runtime.

```lua
--!strict
-- shared/Loop/Curve.luau
local Types = require(script.Parent.LoopTypes)

local Curve = {}

-- Cost of the next tier when `owned` tiers are owned (0-based).
function Curve.Cost(track: Types.CurveTrack, owned: number): number
	local o = track.overrides and track.overrides[owned + 1]
	if o then
		return o
	end
	return math.floor(track.baseCost * track.growth ^ owned + 0.5)
end

-- Cost of buying k tiers starting at `owned` (geometric series; ignores overrides).
function Curve.BulkCost(track: Types.CurveTrack, owned: number, k: number): number
	local r = track.growth
	if r == 1 then
		return track.baseCost * k
	end
	return math.floor(track.baseCost * r ^ owned * (r ^ k - 1) / (r - 1) + 0.5)
end

-- How many tiers `money` can buy starting at `owned` (ignores overrides).
function Curve.MaxAffordable(track: Types.CurveTrack, owned: number, money: number): number
	local r = track.growth
	local b = track.baseCost * r ^ owned
	if money < b then
		return 0
	end
	if r == 1 then
		return math.floor(money / track.baseCost)
	end
	local k = math.floor(math.log(money * (r - 1) / b + 1) / math.log(r))
	return math.min(k, track.maxTier - owned)
end

-- Seconds to afford the next tier at a given earn rate (currency per second).
function Curve.TimeToAfford(track: Types.CurveTrack, owned: number, balance: number, earnPerSecond: number): number
	local need = Curve.Cost(track, owned) - balance
	if need <= 0 then
		return 0
	end
	if earnPerSecond <= 0 then
		return math.huge
	end
	return need / earnPerSecond
end

-- Analysis helper: returns rows for the progression table and flags walls.
export type Row = { tier: number, cost: number, ratio: number, seconds: number, wall: boolean }
function Curve.Table(track: Types.CurveTrack, earnPerSecondAt: (tier: number) -> number, sessionSeconds: number): { Row }
	local rows: { Row } = {}
	local prev = 0
	for owned = 0, track.maxTier - 1 do
		local cost = Curve.Cost(track, owned)
		local eps = earnPerSecondAt(owned)
		local seconds = if eps > 0 then cost / eps else math.huge
		local ratio = if prev > 0 then cost / prev else 1
		local hasUnlock = track.unlocks ~= nil and track.unlocks[owned + 1] ~= nil
		table.insert(rows, {
			tier = owned + 1,
			cost = cost,
			ratio = ratio,
			seconds = seconds,
			wall = (ratio >= 10 or seconds > sessionSeconds) and not hasUnlock,
		})
		prev = cost
	end
	return rows
end

return Curve
```

`TimeToAfford` assumes the player spends nothing else meanwhile. Say so when presenting numbers. When earn rate grows with tiers (usual), pass `earnPerSecondAt` built from the game's real production values.

---

## 6. Progression (server): buying tiers, unlocking content, logging

```lua
--!strict
-- server/Loop/Progression.luau
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Adapters = require(script.Parent.Adapters)
local Economy = require(script.Parent.Economy)
local LoopTelemetry = require(script.Parent.LoopTelemetry)
local Config = require(ReplicatedStorage.Shared.Loop.LoopConfig)
local Curve = require(ReplicatedStorage.Shared.Loop.Curve)
local Types = require(ReplicatedStorage.Shared.Loop.LoopTypes)

local Progression = {}

local tracksById: { [string]: Types.CurveTrack } = {}
for _, t in Config.Tracks do
	tracksById[t.id] = t
end

local unlocked = Instance.new("BindableEvent")
Progression.Unlocked = unlocked.Event -- (player, unlockId) — game code reacts (open zone, give verb)

local function tiersKey(trackId: string): string
	return `Tier_{trackId}`
end

function Progression.Owned(player: Player, trackId: string): number
	local v = Adapters.Data.Get(player, tiersKey(trackId))
	return if typeof(v) == "number" then v else 0
end

-- Client remote handler should call this with ONLY a validated trackId string.
function Progression.BuyNext(player: Player, trackId: string): boolean
	local track = tracksById[trackId]
	if not track then
		return false
	end
	local owned = Progression.Owned(player, trackId)
	if owned >= track.maxTier then
		return false
	end
	local cost = Curve.Cost(track, owned)
	if not Economy.Spend(player, track.currency, cost, `{trackId}_{owned + 1}`) then
		return false
	end
	local newTier = owned + 1
	Adapters.Data.Set(player, tiersKey(trackId), newTier)
	LoopTelemetry.Progression(player, trackId, Enum.AnalyticsProgressionType.Complete, newTier, `Tier{newTier}`)

	local unlockId = track.unlocks and track.unlocks[newTier]
	if unlockId then
		unlocked:Fire(player, unlockId)
	end
	return true
end

return Progression
```

Pair it with UI that always shows the **next** tier's cost, its effect, and a progress bar toward it. The next goal must always be visible (`06`).

---

## 7. RandomRoll (server): weighted rolls, % odds for UI, pity, policy gate

```lua
--!strict
-- server/Loop/RandomRoll.luau
local PolicyService = game:GetService("PolicyService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Adapters = require(script.Parent.Adapters)
local Economy = require(script.Parent.Economy)
local LoopTelemetry = require(script.Parent.LoopTelemetry)
local Config = require(ReplicatedStorage.Shared.Loop.LoopConfig)
local Types = require(ReplicatedStorage.Shared.Loop.LoopTypes)

local RandomRoll = {}

local rng = Random.new()
local tables: { [string]: Types.RollTable } = {}
for _, t in Config.Rolls do
	tables[t.id] = t
end

local restrictedCache: { [Player]: boolean } = {}

-- true = player may NOT use paid random item generators (or trade their results).
function RandomRoll.IsRestricted(player: Player): boolean
	local cached = restrictedCache[player]
	if cached ~= nil then
		return cached
	end
	local ok, info = pcall(function()
		return PolicyService:GetPolicyInfoForPlayerAsync(player)
	end)
	-- Fail CLOSED: if the policy can't be read, treat as restricted.
	local restricted = not ok or typeof(info) ~= "table" or info.ArePaidRandomItemsRestricted ~= false
	restrictedCache[player] = restricted
	return restricted
end

-- Odds for display BEFORE purchase: every outcome as a %, summing to 100.
export type OddsRow = { id: string, percent: number }
function RandomRoll.Odds(tableId: string): { OddsRow }
	local t = tables[tableId]
	if not t then
		return {}
	end
	local total = 0
	for _, e in t.entries do
		total += e.weight
	end
	local rows: { OddsRow } = {}
	local acc = 0
	for i, e in t.entries do
		local pct = math.floor(e.weight / total * 10000 + 0.5) / 100 -- 2 decimals
		if i == #t.entries then
			pct = math.floor((100 - acc) * 100 + 0.5) / 100 -- force exact 100.00 sum
		end
		acc += pct
		table.insert(rows, { id = e.id, percent = pct })
	end
	return rows
end

local function pick(t: Types.RollTable): string
	local total = 0
	for _, e in t.entries do
		total += e.weight
	end
	local r = rng:NextNumber() * total
	for _, e in t.entries do
		r -= e.weight
		if r <= 0 then
			return e.id
		end
	end
	return t.entries[#t.entries].id
end

-- Returns the rolled id, or nil if refused (restricted / can't afford / unknown table).
function RandomRoll.Roll(player: Player, tableId: string): string?
	local t = tables[tableId]
	if not t then
		return nil
	end
	if t.robuxLinked and RandomRoll.IsRestricted(player) then
		return nil -- UI must offer a non-random alternative or hide the generator
	end
	if t.price and not Economy.Spend(player, t.price.currency, t.price.amount, tableId) then
		return nil
	end

	local result = pick(t)

	if t.pity then
		local key = `Pity_{tableId}`
		local count = (Adapters.Data.Get(player, key) :: number?) or 0
		count += 1
		local guaranteed = table.find(t.pity.guaranteeIds, result) ~= nil
		if not guaranteed and count >= t.pity.after then
			result = t.pity.guaranteeIds[rng:NextInteger(1, #t.pity.guaranteeIds)]
			guaranteed = true
		end
		Adapters.Data.Set(player, key, if guaranteed then 0 else count)
	end

	LoopTelemetry.Progression(player, `Roll_{tableId}`, Enum.AnalyticsProgressionType.Custom, 1, result)
	return result
end

game:GetService("Players").PlayerRemoving:Connect(function(p)
	restrictedCache[p] = nil
end)

return RandomRoll
```

Rules:
- Show `RandomRoll.Odds(tableId)` in the purchase UI **before** purchase, for every outcome, as %. If pity exists, explain it in the UI too.
- Luck boosts change the odds. If they're sold (directly or indirectly) for Robux, show the boosted odds before purchase as well.
- Restricted players: hide the generator, or offer a guaranteed (non-random) purchase. Never let them trade results of paid random items.
- The `Roll_<table>` progression path above is one low-cardinality option for tracking roll outcomes. Keep the outcome ids a small fixed set.

---

## 8. SessionGoals (server): daily goals as an honest reason to return

```lua
--!strict
-- server/Loop/SessionGoals.luau
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Adapters = require(script.Parent.Adapters)
local Economy = require(script.Parent.Economy)
local LoopTelemetry = require(script.Parent.LoopTelemetry)
local Config = require(ReplicatedStorage.Shared.Loop.LoopConfig)

local SessionGoals = {}

type State = { day: number, progress: { [string]: number }, claimed: { [string]: boolean } }

local function today(): number
	return math.floor(os.time() / 86400) -- UTC day index
end

local function load(player: Player): State
	local raw = Adapters.Data.Get(player, "DailyGoals")
	local d = today()
	if typeof(raw) ~= "table" or raw.day ~= d then
		local fresh: State = { day = d, progress = {}, claimed = {} }
		Adapters.Data.Set(player, "DailyGoals", fresh)
		return fresh
	end
	return raw :: State
end

-- Game code calls this from validated server events (e.g. after each core verb).
function SessionGoals.Count(player: Player, stat: string, n: number?)
	local s = load(player)
	s.progress[stat] = (s.progress[stat] or 0) + (n or 1)
	Adapters.Data.Set(player, "DailyGoals", s)
end

function SessionGoals.Claim(player: Player, goalId: string): boolean
	local s = load(player)
	for _, g in Config.DailyGoals do
		if g.id == goalId and not s.claimed[g.id] and (s.progress[g.stat] or 0) >= g.target then
			s.claimed[g.id] = true
			Adapters.Data.Set(player, "DailyGoals", s)
			local balance = Economy.Get(player, g.reward.currency) + g.reward.amount
			Adapters.Data.Set(player, g.reward.currency, balance)
			LoopTelemetry.Economy(player, Enum.AnalyticsEconomyFlowType.Source, g.reward.currency, g.reward.amount,
				balance, Enum.AnalyticsEconomyTransactionType.TimedReward.Name, g.id)
			return true
		end
	end
	return false
end

return SessionGoals
```

Daily goals must be **made of the core loop** ("do the verb N times", "reach the next tier"), not of chores outside it. Goals that pull play away from the loop are parasitic (`05`). Keep the reward proportional to roughly one session of normal earning, so it doesn't inflate the economy (`07`).

Note: `Claim` writes the balance through the data adapter directly, to keep the module self-contained. If the game uses `Economy`'s `BalanceChanged` to update the HUD, route the grant through a dedicated source in `Economy` instead.

---

## 9. LiveConfig (server): tune the loop without a server restart

```lua
--!strict
-- server/Loop/LiveConfig.luau
-- Reads numeric overrides from Creator Hub Configs; falls back to LoopConfig defaults.
local ConfigService = game:GetService("ConfigService")

local LiveConfig = {}

local snapshot: any = nil

function LiveConfig.Init()
	local ok, result = pcall(function()
		return ConfigService:GetConfigAsync()
	end)
	if ok then
		snapshot = result
	else
		warn(`[LiveConfig] using defaults: {result}`)
	end
end

-- key example: "Source_<CoreVerb>_Amount", "Track_<ToolTrack>_Growth"
function LiveConfig.Number(key: string, default: number): number
	if not snapshot then
		return default
	end
	local ok, v = pcall(function()
		return snapshot:GetValue(key)
	end)
	return if ok and typeof(v) == "number" then v else default
end

-- Per-player value (enrolls the player in an experiment for this key).
function LiveConfig.NumberForPlayer(player: Player, key: string, default: number): number
	local ok, v = pcall(function()
		return ConfigService:GetConfigForPlayerAsync(player):GetValue(key)
	end)
	return if ok and typeof(v) == "number" then v else default
end

return LiveConfig
```

Apply overrides once at startup, e.g. `source.amount = LiveConfig.Number("Source_X_Amount", source.amount)`. For live mid-session updates, use the snapshot's refresh and update facilities as documented on the ConfigService reference page. Use per-player values only for real experiments (14–60 days, one change at a time), and log the variant as a custom field so dashboards can split by it.

---

## 10. Static checks (Phase 1 / Phase 2)

Run these read-only searches and report hits as `path:line`:

| Pattern | Finding |
|---|---|
| Currency or stat writes inside `*.client.*` scripts, or remotes whose handlers add currency from a client-supplied amount | Client-authoritative economy. Blocker. |
| `OnServerEvent` handlers granting rewards with no cooldown, distance or ownership check | Spam or exploit source. |
| `while true do` / `while task.wait(` loops that add currency with no cap or AFK check | Uncapped idle income: inflation and exploits. |
| `+=` on currency in many unrelated files | No single economy path, so it can't be balanced or logged. Recommend `Economy`. |
| No `LogEconomyEvent` / `LogProgressionEvent` | Blind economy and progression. |
| Price or upgrade tables with a cost ratio ≥ 10× between consecutive tiers | A wall (verify that no unlock compensates). |
| Costs growing slower than production for the whole ladder | A runaway economy: everything becomes trivially affordable. |
| `math.random` / `Random` used for rewards on the client | Client-decided rolls. Blocker. |
| Roll or egg purchase code with no odds UI, or odds not in % | Paid random items policy violation (if Robux-linked). |
| No `PolicyService` usage near paid rolls | Missing the restricted-user gate. |
| Event shop paying out the main currency | Event inflation. |
| Progress stored only in attributes or leaderstats without saving | Progress loss. |
| `wait(` / `spawn(` / `delay(`; missing `--!strict` | Code health. |

Static hits are candidates. Confirm each with the code path and with numbers before ranking it.
