# 11 — Luau Implementation (game-agnostic, `--!strict`)

**When to read this:** Phase 3, to size plan items, and Phase 5, before writing any code. Every module here is a **pattern to adapt**, not a drop-in framework. Wire each one into the game's existing save system, remotes, UI framework and naming. If the game already has a working equivalent (for example a ProfileStore-based receipt handler), extend it. Never add a second one.

Rules for all code:
- `--!strict` in every file. `task.*` only. No `wait`/`spawn`/`delay`.
- **Only the server grants anything bought with Robux.** The client may *prompt* a purchase and *show* prices. It never grants, never sets currency, never decides stock.
- **There is exactly one `MarketplaceService.ProcessReceipt` assignment in the whole game.** Search for it first.
- Every remote handler validates argument types, ranges and rate. Treat client input as hostile.
- All tunable values live in one config module: product ids, durations, caps, cooldowns, pack sizes.
- Wrap every Roblox web call (`*Async`, DataStore, MarketplaceService) in `pcall`. Every web call can fail.

Contents:
1. Types and adapters
2. `MonetConfig`: the product catalog
3. `ReceiptProcessor`: safe, idempotent developer product handling
4. `TimedEffects`: consumables with saved expiry (24h lock, 2x offline earnings)
5. `PassService`: game pass ownership
6. `PriceDisplay`: dynamic prices (managed pricing ready)
7. `PurchasePathways`: one prompt entry point with attribution, plus world product stands
8. `ContextualOffer`: capped "not enough currency → open shop" flow
9. `LimitedStock`: honest, global limited editions
10. `PaidRandomGuard`: odds and policy for paid random items
11. `MonetizationTelemetry`
12. Static checks

---

## 1. Types and adapters

```lua
--!strict
-- ReplicatedStorage/Shared/MonetTypes.luau

export type ProductKind = "currency" | "timed" | "instant" | "limited" | "random"

export type ProductDef = {
	id: number,                 -- developer product id from Creator Hub
	key: string,                -- stable internal key, e.g. "Lock24h"
	kind: ProductKind,
	-- kind-specific payload (only the relevant fields are set)
	currency: string?,          -- "currency": which currency
	amount: number?,            -- "currency": fixed amount (prefer scaled packs, see 05)
	scaleToGoal: number?,       -- "currency": fraction of player's next goal cost (0..1)
	effect: string?,            -- "timed": effect key, e.g. "BaseLock", "OfflineX2"
	durationSec: number?,       -- "timed": seconds added per purchase
	maxStackSec: number?,       -- "timed": cap on remaining time after stacking
	limitedKey: string?,        -- "limited": stock key
	fallbackKey: string?,       -- "limited": product key to grant if sold out at receipt time
}

export type GrantResult = "granted" | "duplicate" | "notReady" | "failed"

-- Adapter over the game's EXISTING save system (ProfileStore, DataStore2, custom...).
-- Implement once, in the game's own style. Do not create a second datastore for player data.
export type DataAdapter = {
	-- Wait (bounded) until the player's data is loaded and session-locked. false = not ready.
	waitForData: (player: Player, timeoutSec: number) -> boolean,
	-- Atomically: if purchaseId already recorded -> "duplicate";
	-- else run apply(data), record purchaseId, and persist (or guarantee persistence under
	-- the session lock) -> "granted". On any failure -> "failed" and NO partial change.
	commitPurchase: (player: Player, purchaseId: string, apply: (data: any) -> ()) -> GrantResult,
	getData: (player: Player) -> any?,
}

export type Grant = (player: Player, data: any, def: ProductDef) -> ()

return nil
```

Implementation notes for `commitPurchase`:
- **Session-locked profile stores** (ProfileStore-style): mutating the in-memory profile and appending `purchaseId` to a capped list (for example the last 50–100 ids) is atomic per server. Return `"granted"` only once the store guarantees it will save that state. If the library offers a "save now" or "wait for save", use it for purchases.
- **Raw DataStore without session locking:** use `UpdateAsync` on the player's key. Check the id list and apply the grant inside the same transform. Never use `GetAsync` then `SetAsync`.
- Keep the purchase-id history bounded. Roblox redelivers unprocessed receipts, not ancient ones, so a rolling window is enough.

---

## 2. `MonetConfig`: the product catalog

```lua
--!strict
-- ReplicatedStorage/Shared/MonetConfig.luau
local MonetTypes = require(script.Parent.MonetTypes)
type ProductDef = MonetTypes.ProductDef

local Products: { ProductDef } = {
	-- Examples only. Replace ids/keys with the game's real products.
	{ id = 0, key = "CashSmall", kind = "currency", currency = "Cash", scaleToGoal = 0.25 },
	{ id = 0, key = "Lock24h", kind = "timed", effect = "BaseLock", durationSec = 24 * 3600, maxStackSec = 72 * 3600 },
	{ id = 0, key = "OfflineX2", kind = "timed", effect = "OfflineX2", durationSec = 24 * 3600, maxStackSec = 48 * 3600 },
}

local byId: { [number]: ProductDef } = {}
local byKey: { [string]: ProductDef } = {}
for _, def in Products do
	byId[def.id] = def
	byKey[def.key] = def
end

local MonetConfig = {
	Products = Products,
	ById = byId,
	ByKey = byKey,
	Passes = {
		-- [passKey] = passId
	} :: { [string]: number },
	ContextualOffer = {
		triggerOnFailure = 3,        -- open shop on the Nth insufficient-funds failure
		maxPerSession = 3,
		cooldownSec = 120,
		graceSecForNewPlayers = 300, -- never in a new player's first 5 minutes
	},
	DataWaitSec = 15,                -- how long ProcessReceipt waits for data before NotProcessedYet
}

return table.freeze(MonetConfig)
```

A product id of `0` is a placeholder. The static check in §12 fails the build if any remain.

---

## 3. `ReceiptProcessor`: the only `ProcessReceipt`

Rules this code enforces:
1. **One callback for the whole game.**
2. **Look up the player.** If they aren't in this server, return `NotProcessedYet`. Roblox retries later, for example when they join. This also covers products bought *outside* the game on the experience details page: the receipt arrives when the player joins, often before data has loaded.
3. **Wait (bounded) for data.** If it isn't ready, return `NotProcessedYet`.
4. **Grant and record `PurchaseId` atomically.** If the id is already recorded, it's a duplicate: return `PurchaseGranted` without granting again.
5. **Return `PurchaseGranted` only after the grant is committed.** Any error returns `NotProcessedYet`. That doesn't refund the player; it means "try again later".
6. **Unknown product id:** log loudly and return `NotProcessedYet`, never `PurchaseGranted`. Otherwise you take Robux for nothing.

```lua
--!strict
-- ServerScriptService/Monetization/ReceiptProcessor.luau
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local MonetTypes = require(ReplicatedStorage.Shared.MonetTypes)
local MonetConfig = require(ReplicatedStorage.Shared.MonetConfig)

type ProductDef = MonetTypes.ProductDef
type DataAdapter = MonetTypes.DataAdapter
type Grant = MonetTypes.Grant

local ReceiptProcessor = {}

local grants: { [string]: Grant } = {}   -- kind or key -> grant function
local adapter: DataAdapter? = nil
local onGranted: ((player: Player, def: ProductDef, robux: number) -> ())? = nil
local started = false

-- Register a grant by product key (most specific) or by kind (generic).
function ReceiptProcessor.register(keyOrKind: string, grant: Grant)
	assert(grants[keyOrKind] == nil, "duplicate grant for " .. keyOrKind)
	grants[keyOrKind] = grant
end

function ReceiptProcessor.onGranted(callback: (player: Player, def: ProductDef, robux: number) -> ())
	onGranted = callback
end

local function resolveGrant(def: ProductDef): Grant?
	return grants[def.key] or grants[def.kind]
end

local function process(receipt: { [string]: any }): Enum.ProductPurchaseDecision
	local data = adapter
	if data == nil then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	local userId = receipt.PlayerId
	local productId = receipt.ProductId
	local purchaseId = receipt.PurchaseId
	if typeof(userId) ~= "number" or typeof(productId) ~= "number" or typeof(purchaseId) ~= "string" then
		warn("[Receipt] malformed receipt")
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	local player = Players:GetPlayerByUserId(userId)
	if player == nil then
		return Enum.ProductPurchaseDecision.NotProcessedYet   -- retried when they're in a server
	end

	local def = MonetConfig.ById[productId]
	if def == nil then
		warn("[Receipt] unknown product id", productId, "- NOT granting")
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
	local grant = resolveGrant(def)
	if grant == nil then
		warn("[Receipt] no grant registered for", def.key)
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	if not data.waitForData(player, MonetConfig.DataWaitSec) then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	local ok, result = pcall(function()
		return data.commitPurchase(player, purchaseId, function(profileData: any)
			grant(player, profileData, def)
		end)
	end)
	if not ok then
		warn("[Receipt] grant error", def.key, result)
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	if result == "granted" then
		local robux = receipt.CurrencySpent
		if onGranted ~= nil then
			task.spawn(onGranted, player, def, if typeof(robux) == "number" then robux else 0)
		end
		return Enum.ProductPurchaseDecision.PurchaseGranted
	elseif result == "duplicate" then
		return Enum.ProductPurchaseDecision.PurchaseGranted     -- already delivered earlier
	end
	return Enum.ProductPurchaseDecision.NotProcessedYet
end

function ReceiptProcessor.start(dataAdapter: DataAdapter)
	assert(not started, "ReceiptProcessor.start called twice")
	started = true
	adapter = dataAdapter
	MarketplaceService.ProcessReceipt = process
end

return ReceiptProcessor
```

Notes:
- **Grant functions must be pure data changes** on `profileData`. Don't yield, fire remotes or touch the world inside them; do that in `onGranted` after the commit. A grant that yields or errors halfway must not leave a partial change, and the adapter must guarantee that.
- **Visible effects** (VFX, UI toast, moving the player) go in `onGranted` or in a listener on the data change.
- **If Creator Hub shows a "ProcessReceipt needs a fix" banner,** the listed products stop showing *outside* the game until fixed. The usual cause is granting before data loads, or returning `PurchaseGranted` on failure. Fix it, publish, then "Mark as fixed" in the report.

Example registrations:

```lua
--!strict
-- ServerScriptService/Monetization/Grants.luau
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local MonetTypes = require(ReplicatedStorage.Shared.MonetTypes)
local ReceiptProcessor = require(script.Parent.ReceiptProcessor)
local TimedEffects = require(script.Parent.TimedEffects)

type ProductDef = MonetTypes.ProductDef

-- nextGoalCost: adapter into the game's progression (cost of the player's next meaningful upgrade).
return function(nextGoalCost: (data: any) -> number, addCurrency: (data: any, currency: string, amount: number) -> ())
	ReceiptProcessor.register("currency", function(_player: Player, data: any, def: ProductDef)
		local currency = def.currency
		assert(currency ~= nil, "currency product without currency: " .. def.key)
		local amount: number
		if def.scaleToGoal ~= nil then
			amount = math.max(1, math.floor(nextGoalCost(data) * def.scaleToGoal))
		else
			amount = def.amount or 0
		end
		assert(amount > 0, "currency product grants nothing: " .. def.key)
		addCurrency(data, currency, amount)
	end)

	ReceiptProcessor.register("timed", function(_player: Player, data: any, def: ProductDef)
		TimedEffects.extendIn(data, def)
	end)
end
```

Scaled currency packs (`scaleToGoal`) keep a pack worth the same *minutes of play* at every stage. A fixed pack is huge early and worthless late. See `05-economy-safety.md`.

---

## 4. `TimedEffects`: consumables with saved expiry

A timed consumable stores an **absolute expiry** (`os.time()`, server clock) in saved data, so it survives server hops and rejoins. Stacking **extends duration** up to a cap. It never multiplies multipliers. Whether the timer runs while offline must be stated in the product text. This module uses wall-clock time, so it runs while offline, which is the common and simplest choice.

```lua
--!strict
-- ServerScriptService/Monetization/TimedEffects.luau
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local MonetTypes = require(ReplicatedStorage.Shared.MonetTypes)
type ProductDef = MonetTypes.ProductDef

local TimedEffects = {}

-- Expected saved shape (add with a default in the existing schema/migration):
-- data.TimedEffects : { [effectKey: string]: number }  -- unix expiry seconds

local function bucket(data: any): { [string]: number }
	local t = data.TimedEffects
	if typeof(t) ~= "table" then
		t = {}
		data.TimedEffects = t
	end
	return t
end

-- Called INSIDE commitPurchase (pure data change).
function TimedEffects.extendIn(data: any, def: ProductDef)
	local effect = def.effect
	local duration = def.durationSec
	assert(effect ~= nil and duration ~= nil and duration > 0, "bad timed product " .. def.key)
	local now = os.time()
	local effects = bucket(data)
	local current = effects[effect]
	local base = if current ~= nil and current > now then current else now
	local newExpiry = base + duration
	local cap = def.maxStackSec
	if cap ~= nil then
		newExpiry = math.min(newExpiry, now + cap)
	end
	effects[effect] = newExpiry
end

function TimedEffects.remaining(data: any, effect: string): number
	local effects = bucket(data)
	local expiry = effects[effect]
	if expiry == nil then
		return 0
	end
	return math.max(0, expiry - os.time())
end

function TimedEffects.isActive(data: any, effect: string): boolean
	return TimedEffects.remaining(data, effect) > 0
end

-- Free effects (e.g. the free 60-second base lock) use the same store with their own key,
-- so gameplay checks one place: TimedEffects.isActive(data, "BaseLock") or ("BaseLockFree").
function TimedEffects.grantFree(data: any, effect: string, durationSec: number)
	local effects = bucket(data)
	effects[effect] = math.max(effects[effect] or 0, os.time() + durationSec)
end

-- Optional: prune expired entries on load so the saved table stays small.
function TimedEffects.prune(data: any)
	local effects = bucket(data)
	local now = os.time()
	for key, expiry in effects do
		if expiry <= now then
			effects[key] = nil
		end
	end
end

return TimedEffects
```

Gameplay usage, server-side. For example, a steal attempt:

```lua
-- inside the existing, validated steal handler:
if TimedEffects.isActive(victimData, "BaseLock") or TimedEffects.isActive(victimData, "BaseLockFree") then
	return -- locked: reject the steal, tell the thief why
end
```

Replicate the remaining time to the owner for a visible timer, for example as a player attribute `BaseLockUntil = expiry` that the client counts down. Show a refresh offer only near expiry and only once, per `03-consumables-and-spend-days.md`.

**2x offline earnings:** when computing offline earnings on join or at the collect pad, apply the multiplier only for the overlap between the offline period and the effect's active window. Don't apply it to the whole offline period if the effect expired halfway. Cap total offline earnings as the economy design requires (`05`).

---

## 5. `PassService`: game pass ownership

```lua
--!strict
-- ServerScriptService/Monetization/PassService.luau
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")

local PassService = {}

local owned: { [Player]: { [number]: boolean } } = {}
local listeners: { (player: Player, passId: number) -> () } = {}

local function check(player: Player, passId: number): boolean
	local ok, result = pcall(function()
		return MarketplaceService:UserOwnsGamePassAsync(player.UserId, passId)
	end)
	return ok and result == true
end

function PassService.owns(player: Player, passId: number): boolean
	local cache = owned[player]
	if cache == nil then
		return false
	end
	local v = cache[passId]
	if v == nil then
		v = check(player, passId)
		cache[passId] = v
	end
	return v
end

function PassService.onPurchased(callback: (player: Player, passId: number) -> ())
	table.insert(listeners, callback)
end

function PassService.start(passIds: { number })
	Players.PlayerAdded:Connect(function(player: Player)
		owned[player] = {}
		for _, id in passIds do
			owned[player][id] = check(player, id)
		end
	end)
	Players.PlayerRemoving:Connect(function(player: Player)
		owned[player] = nil
	end)
	MarketplaceService.PromptGamePassPurchaseFinished:Connect(function(player: Player, passId: number, purchased: boolean)
		if not purchased then
			return
		end
		-- Re-verify with the web API rather than trusting the event alone.
		if check(player, passId) then
			local cache = owned[player]
			if cache ~= nil then
				cache[passId] = true
			end
			for _, cb in listeners do
				task.spawn(cb, player, passId)
			end
		end
	end)
end

return PassService
```

Pass benefits are **derived from ownership on every join**, never saved as a separate flag that can drift. Passes are durables. Don't sell something as a pass if players expect to re-buy it, or a consumable if players expect to own it forever (`03`).

---

## 6. `PriceDisplay`: dynamic prices

Never hard-code price text like `"R$ 49"`. With Managed Pricing (price optimization and regional pricing), the price a player pays can differ by region or test group. Read it at runtime.

```lua
--!strict
-- ReplicatedStorage/Shared/PriceDisplay.luau  (usable on client for UI)
local MarketplaceService = game:GetService("MarketplaceService")

local PriceDisplay = {}

local cache: { [number]: { price: number?, at: number } } = {}
local TTL = 300

-- Returns the Robux price shown to THIS client, or nil if unavailable (show "..." not a guess).
function PriceDisplay.productPrice(productId: number): number?
	local hit = cache[productId]
	if hit ~= nil and os.clock() - hit.at < TTL then
		return hit.price
	end
	local ok, info = pcall(function()
		return MarketplaceService:GetProductInfoAsync(productId, Enum.InfoType.Product)
	end)
	local price: number? = nil
	if ok and typeof(info) == "table" and typeof(info.PriceInRobux) == "number" then
		price = info.PriceInRobux
	end
	cache[productId] = { price = price, at = os.clock() }
	return price
end

return PriceDisplay
```

Notes:
- Check the current MarketplaceService reference for the exact method name before shipping. Older code uses `GetProductInfo`; newer docs list `GetProductInfoAsync` and `GetDeveloperProductsAsync` for bulk lookups. Use the bulk call to fill a shop in one request.
- The Robux prompt always shows the true price. Your UI must match it, or players see a mismatch and trust drops.
- If the game has trading or gifting and uses Managed Pricing, read `07-pricing-and-managed-pricing.md` about `GetUsersPriceLevelsAsync` before allowing transfers.

---

## 7. `PurchasePathways`: one entry point, attributed

Every pathway (HUD button, "+" next to the currency, world stand, contextual offer, end-of-round screen) calls **one** server function. That lets the server rate-limit prompts, block prompts during forbidden moments, and record *which pathway* led to the purchase.

```lua
--!strict
-- ServerScriptService/Monetization/PurchasePathways.luau
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local MonetConfig = require(ReplicatedStorage.Shared.MonetConfig)
local MonetizationTelemetry = require(script.Parent.MonetizationTelemetry)

export type Pathway = "hud_shop" | "currency_plus" | "world_stand" | "contextual" | "round_end" | "other"

local VALID: { [string]: boolean } = {
	hud_shop = true, currency_plus = true, world_stand = true,
	contextual = true, round_end = true, other = true,
}

local PurchasePathways = {}

local lastPrompt: { [Player]: number } = {}
local pending: { [Player]: { productId: number, pathway: Pathway } } = {}
local MIN_INTERVAL = 1.0
local blockers: { (player: Player) -> boolean } = {}   -- return true to block (e.g. in combat)

function PurchasePathways.addBlocker(fn: (player: Player) -> boolean)
	table.insert(blockers, fn)
end

function PurchasePathways.prompt(player: Player, productKey: string, pathway: Pathway): boolean
	local def = MonetConfig.ByKey[productKey]
	if def == nil or def.id == 0 then
		return false
	end
	local now = os.clock()
	local last = lastPrompt[player]
	if last ~= nil and now - last < MIN_INTERVAL then
		return false
	end
	for _, blocked in blockers do
		if blocked(player) then
			return false
		end
	end
	lastPrompt[player] = now
	pending[player] = { productId = def.id, pathway = pathway }
	MonetizationTelemetry.pathwayPrompted(player, def.key, pathway)
	MarketplaceService:PromptProductPurchase(player, def.id)
	return true
end

-- Last pathway that prompted this product for this player (for attribution in onGranted).
function PurchasePathways.lastPathwayFor(player: Player, productId: number): Pathway?
	local p = pending[player]
	if p ~= nil and p.productId == productId then
		return p.pathway
	end
	return nil
end

-- Remote from client UI: (productKey: string, pathway: string)
function PurchasePathways.bindRemote(remote: RemoteEvent)
	remote.OnServerEvent:Connect(function(player: Player, keyRaw: unknown, pathwayRaw: unknown)
		if typeof(keyRaw) ~= "string" or typeof(pathwayRaw) ~= "string" then
			return
		end
		if #keyRaw > 64 or not VALID[pathwayRaw] then
			return
		end
		PurchasePathways.prompt(player, keyRaw, pathwayRaw :: Pathway)
	end)
end

function PurchasePathways.start()
	-- Prompt closed. This is NOT a grant signal: grants happen only in ProcessReceipt.
	MarketplaceService.PromptProductPurchaseFinished:Connect(function(userId: number, productId: number, purchased: boolean)
		local player = Players:GetPlayerByUserId(userId)
		if player == nil then
			return
		end
		local p = pending[player]
		if p ~= nil and p.productId == productId then
			MonetizationTelemetry.promptClosed(player, productId, p.pathway, purchased)
		end
	end)
	Players.PlayerRemoving:Connect(function(player: Player)
		lastPrompt[player] = nil
		pending[player] = nil
	end)
end

return PurchasePathways
```

### World product stands at points of interest

Tag a part `ProductStand` and give it a `ProductKey` attribute. The server owns the `ProximityPrompt`, so a client can't fire purchases for arbitrary products. Put stands where foot traffic is highest: base entrance, collect pad, upgrade board (`04-purchase-pathways-and-placement.md`).

```lua
--!strict
-- ServerScriptService/Monetization/ProductStands.luau
local CollectionService = game:GetService("CollectionService")
local PurchasePathways = require(script.Parent.PurchasePathways)

local ProductStands = {}

local function setup(stand: Instance)
	if not stand:IsA("BasePart") then
		return
	end
	local key = stand:GetAttribute("ProductKey")
	if typeof(key) ~= "string" then
		warn("[ProductStands] missing ProductKey on", stand:GetFullName())
		return
	end
	local prompt = Instance.new("ProximityPrompt")
	prompt.ActionText = (stand:GetAttribute("ActionText") :: string?) or "Buy"
	prompt.ObjectText = (stand:GetAttribute("ObjectText") :: string?) or ""
	prompt.HoldDuration = 0.25       -- tiny hold prevents accidental taps on mobile
	prompt.RequiresLineOfSight = false
	prompt.MaxActivationDistance = 10
	prompt.Parent = stand
	prompt.Triggered:Connect(function(player: Player)
		PurchasePathways.prompt(player, key, "world_stand")
	end)
end

function ProductStands.start()
	for _, stand in CollectionService:GetTagged("ProductStand") do
		setup(stand)
	end
	CollectionService:GetInstanceAddedSignal("ProductStand"):Connect(setup)
end

return ProductStands
```

**Contextual moments** like the 2x offline earnings prompt at the collect pad call `PurchasePathways.prompt(player, "OfflineX2", "contextual")` from the server's collect handler, *after* showing the free amount collected. Never block the free collect behind the prompt.

---

## 8. `ContextualOffer`: capped "not enough currency" flow

This is the speaker's flow with safe defaults: show the plain error on the first failures, and open the shop on the Nth failure. Caps per session, a cooldown, and never in a new player's first minutes. The server decides; the client only opens the shop UI when told.

```lua
--!strict
-- ServerScriptService/Monetization/ContextualOffer.luau
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local MonetConfig = require(ReplicatedStorage.Shared.MonetConfig)
local MonetizationTelemetry = require(script.Parent.MonetizationTelemetry)

local ContextualOffer = {}

type State = { failures: number, shown: number, lastShown: number, joinedAt: number }
local state: { [Player]: State } = {}
local openShopRemote: RemoteEvent? = nil
local blockers: { (player: Player) -> boolean } = {}

function ContextualOffer.addBlocker(fn: (player: Player) -> boolean)
	table.insert(blockers, fn)
end

-- Call from the server's purchase handler whenever a player can't afford an in-game item.
-- Returns true if the shop was opened (caller then skips the plain error toast).
function ContextualOffer.onInsufficientFunds(player: Player, currency: string): boolean
	local s = state[player]
	local remote = openShopRemote
	if s == nil or remote == nil then
		return false
	end
	local cfg = MonetConfig.ContextualOffer
	s.failures += 1
	local now = os.clock()
	if now - s.joinedAt < cfg.graceSecForNewPlayers then
		return false
	end
	if s.failures < cfg.triggerOnFailure or s.shown >= cfg.maxPerSession then
		return false
	end
	if s.shown > 0 and now - s.lastShown < cfg.cooldownSec then
		return false
	end
	for _, blocked in blockers do
		if blocked(player) then
			return false
		end
	end
	s.failures = 0
	s.shown += 1
	s.lastShown = now
	MonetizationTelemetry.contextualShown(player, currency, s.shown)
	remote:FireClient(player, currency)   -- client opens the shop on the matching currency tab
	return true
end

function ContextualOffer.start(remote: RemoteEvent)
	openShopRemote = remote
	Players.PlayerAdded:Connect(function(player: Player)
		state[player] = { failures = 0, shown = 0, lastShown = 0, joinedAt = os.clock() }
	end)
	Players.PlayerRemoving:Connect(function(player: Player)
		state[player] = nil
	end)
end

return ContextualOffer
```

Client rules: the shop opens with a clear close button, and the first focus is on the item the player was trying to buy and what it costs. Don't auto-prompt a Robux purchase. Opening the shop is the offer; the player chooses. Measure playtime and bounce before and after (`09`, `10`).

---

## 9. `LimitedStock`: honest, global limited editions

"Only 100 for sale" must mean 100 across **all servers, forever**. A per-server counter or a counter that resets is deceptive. A developer product purchase can't be refunded by your code, so the design is **reserve first, prompt second**:

1. The player taps buy. The server reserves one unit in a global store, with an expiry.
2. If reserved, the server prompts the purchase.
3. `ProcessReceipt` converts the reservation to "sold" and grants the item.
4. If the prompt closes without purchase, or the reservation expires, the unit is released.
5. If a receipt arrives with no valid reservation and the stock is gone (rare: expiry plus a late purchase), grant the configured **fallback** (`fallbackKey`, e.g. an equivalent value of currency or a non-limited variant) and tell the player. Never take Robux for nothing.

```lua
--!strict
-- ServerScriptService/Monetization/LimitedStock.luau
local DataStoreService = game:GetService("DataStoreService")

local LimitedStock = {}

local store = DataStoreService:GetDataStore("LimitedStock_v1")
local RESERVE_SEC = 300

type Record = { cap: number, sold: number, holds: { [string]: number } } -- holds: userId -> expiry

local function clean(rec: Record, now: number)
	for uid, expiry in rec.holds do
		if expiry <= now then
			rec.holds[uid] = nil
		end
	end
end

local function holdsCount(rec: Record): number
	local n = 0
	for _ in rec.holds do
		n += 1
	end
	return n
end

local function update(key: string, cap: number, fn: (rec: Record) -> boolean): (boolean, Record?)
	local changed = false
	local ok, result = pcall(function()
		return store:UpdateAsync(key, function(old: any): any
			local rec: Record = if typeof(old) == "table" then old else { cap = cap, sold = 0, holds = {} }
			-- A limited's cap may only go DOWN after launch, never up (that would break the promise).
			rec.cap = math.min(rec.cap, cap)
			clean(rec, os.time())
			changed = fn(rec)
			if not changed then
				return nil -- abort write
			end
			return rec
		end)
	end)
	if not ok then
		warn("[LimitedStock] UpdateAsync failed", key, result)
		return false, nil
	end
	return changed, result :: Record?
end

-- Step 1: reserve. Returns true if the player may be prompted.
function LimitedStock.reserve(key: string, cap: number, userId: number): boolean
	local uid = tostring(userId)
	local changed = update(key, cap, function(rec: Record): boolean
		if rec.holds[uid] ~= nil then
			rec.holds[uid] = os.time() + RESERVE_SEC
			return true
		end
		if rec.sold + holdsCount(rec) >= rec.cap then
			return false
		end
		rec.holds[uid] = os.time() + RESERVE_SEC
		return true
	end)
	return changed
end

-- Step 3: inside the grant flow (before commitPurchase). true = sell the limited; false = grant fallback.
function LimitedStock.confirm(key: string, cap: number, userId: number): boolean
	local uid = tostring(userId)
	local changed = update(key, cap, function(rec: Record): boolean
		if rec.holds[uid] ~= nil then
			rec.holds[uid] = nil
			rec.sold += 1
			return true
		end
		if rec.sold + holdsCount(rec) < rec.cap then
			rec.sold += 1
			return true
		end
		return false
	end)
	return changed
end

-- Step 4: prompt closed without purchase.
function LimitedStock.release(key: string, cap: number, userId: number)
	local uid = tostring(userId)
	update(key, cap, function(rec: Record): boolean
		if rec.holds[uid] == nil then
			return false
		end
		rec.holds[uid] = nil
		return true
	end)
end

-- For UI: remaining = cap - sold - active holds. Cache this; don't read on every frame.
function LimitedStock.remaining(key: string, cap: number): number?
	local ok, rec = pcall(function()
		return store:GetAsync(key)
	end)
	if not ok then
		return nil
	end
	if typeof(rec) ~= "table" then
		return cap
	end
	local r = rec :: Record
	clean(r, os.time())
	return math.max(0, r.cap - r.sold - holdsCount(r))
end

return LimitedStock
```

Wiring and caveats:
- **`confirm` is a web call.** Call it in the receipt path *before* `commitPurchase`, choosing which grant to apply based on its result. If `confirm` itself errors, return `NotProcessedYet` and let Roblox retry. A double confirm on retry is avoided because the hold is consumed the first time, and the second call then goes to the "remaining stock" branch. For strict exactly-once semantics, also record `PurchaseId` in the stock record. That's recommended for high-value drops.
- **DataStore write limits:** one key per limited item is a hot key during a drop. For drops that sell out in seconds across many servers, use `MemoryStoreService` (a sorted map or hash map) for the live counter, and persist the final sold count to a DataStore. Keep the same reserve/confirm/release semantics.
- **Display the live remaining count from `remaining`,** cached for 15–60 s. Never show a number the server didn't compute.
- **Sold out means sold out.** Re-releasing the "same" limited later breaks the promise. A new edition gets a new key and a new, visible name.

---

## 10. `PaidRandomGuard`: paid random items

Use this guard if anything random is bought with Robux, directly or indirectly: eggs, crates, wheels, luck boosts, enhancement chances. Policy details are in `08-ethics-policy-and-kids.md`.

```lua
--!strict
-- ServerScriptService/Monetization/PaidRandomGuard.luau
local PolicyService = game:GetService("PolicyService")

local PaidRandomGuard = {}

local restricted: { [Player]: boolean } = {}

-- Fail CLOSED: if the policy call fails, treat the player as restricted.
function PaidRandomGuard.isRestricted(player: Player): boolean
	local cached = restricted[player]
	if cached ~= nil then
		return cached
	end
	local ok, info = pcall(function()
		return PolicyService:GetPolicyInfoForPlayerAsync(player)
	end)
	local value = true
	if ok and typeof(info) == "table" and typeof(info.ArePaidRandomItemsRestricted) == "boolean" then
		value = info.ArePaidRandomItemsRestricted
	end
	restricted[player] = value
	return value
end

export type Odds = { { item: string, percent: number } }

-- Odds shown to the player BEFORE purchase must sum to 100.
function PaidRandomGuard.validateOdds(odds: Odds): boolean
	local total = 0
	for _, o in odds do
		if o.percent < 0 then
			return false
		end
		total += o.percent
	end
	return math.abs(total - 100) < 1e-6
end

function PaidRandomGuard.forget(player: Player)
	restricted[player] = nil
end

return PaidRandomGuard
```

The server must refuse to prompt a paid random product for a restricted player, and the UI must hide it. The odds table shown in UI comes from the **same** config the roll uses, so the displayed odds can never drift from the real ones.

---

## 11. `MonetizationTelemetry`

```lua
--!strict
-- ServerScriptService/Monetization/MonetizationTelemetry.luau
local AnalyticsService = game:GetService("AnalyticsService")
local HttpService = game:GetService("HttpService")

local MonetizationTelemetry = {}

local F1 = Enum.AnalyticsCustomFieldKeys.CustomField01.Name
local F2 = Enum.AnalyticsCustomFieldKeys.CustomField02.Name

local funnelSession: { [Player]: string } = {}

local function safe(fn: () -> ())
	local ok, err = pcall(fn)
	if not ok then
		warn("[MonetizationTelemetry]", err)
	end
end

-- Robux-bought currency: a Source with transaction type IAP, so dashboards separate paid vs earned.
function MonetizationTelemetry.currencyBought(player: Player, currency: string, amount: number, endingBalance: number, productKey: string)
	safe(function()
		AnalyticsService:LogEconomyEvent(
			player,
			Enum.AnalyticsEconomyFlowType.Source,
			currency,
			amount,
			endingBalance,
			Enum.AnalyticsEconomyTransactionType.IAP.Name,
			productKey
		)
	end)
end

-- Purchase funnel: 1 Prompted -> 2 Closed(bought or not) -> 3 Granted
function MonetizationTelemetry.pathwayPrompted(player: Player, productKey: string, pathway: string)
	local sid = HttpService:GenerateGUID(false)
	funnelSession[player] = sid
	safe(function()
		AnalyticsService:LogFunnelStepEvent(player, "Purchase", sid, 1, "Prompted", {
			[F1] = productKey,
			[F2] = pathway,
		})
	end)
end

function MonetizationTelemetry.promptClosed(player: Player, productId: number, pathway: string, purchased: boolean)
	local sid = funnelSession[player]
	if sid == nil or not purchased then
		return
	end
	safe(function()
		AnalyticsService:LogFunnelStepEvent(player, "Purchase", sid, 2, "Bought", {
			[F1] = tostring(productId),
			[F2] = pathway,
		})
	end)
end

function MonetizationTelemetry.granted(player: Player, productKey: string, pathway: string?)
	local sid = funnelSession[player]
	safe(function()
		if sid ~= nil then
			AnalyticsService:LogFunnelStepEvent(player, "Purchase", sid, 3, "Granted", {
				[F1] = productKey,
				[F2] = pathway or "unknown",
			})
		end
		AnalyticsService:LogCustomEvent(player, "ProductGranted", 1, {
			[F1] = productKey,
			[F2] = pathway or "unknown",
		})
	end)
end

function MonetizationTelemetry.contextualShown(player: Player, currency: string, countThisSession: number)
	safe(function()
		AnalyticsService:LogCustomEvent(player, "ContextualShopShown", countThisSession, {
			[F1] = currency,
		})
	end)
end

function MonetizationTelemetry.forget(player: Player)
	funnelSession[player] = nil
end

return MonetizationTelemetry
```

Notes:
- **Log only after success.** `currencyBought` and `granted` fire from `ReceiptProcessor.onGranted`, never from the prompt.
- **Purchases from outside the game** (details page) have no pathway and no funnel session. They log `granted` with pathway `"unknown"`. That's expected.
- **Use at most 3 custom fields per event,** and keep field values low-cardinality: product keys and pathway names, never user ids.
- **Every earned or spent currency event elsewhere in the game** should use the game's existing `LogEconomyEvent` calls (see `roblox-core-loop`). This module only adds the Robux side.

---

## 12. Static checks (run before hand-off, report every hit)

```
grep -rn "ProcessReceipt" --include=*.lua* .                  # exactly ONE assignment
grep -rn "PurchaseGranted" --include=*.lua* .                 # each one only after a committed grant
grep -rn "PromptProductPurchaseFinished" --include=*.lua* .   # must NOT grant anything
grep -rnE "R\\$ ?[0-9]+|[0-9]+ ?Robux" --include=*.lua* .     # hard-coded price text
grep -rnE "id = 0[,} ]" --include=*.lua* .                    # placeholder product ids
grep -rn "UserOwnsGamePassAsync" --include=*.lua* .           # server-side, pcall-wrapped
grep -rn "ArePaidRandomItemsRestricted" --include=*.lua* .    # present if anything random is sold
grep -rnE "\\bwait\\(|\\bspawn\\(|\\bdelay\\(" <new files>
grep -rL "^--!strict" <new files>
grep -rn "OnServerEvent" <new files>                          # each validates types, ranges, rate
```

Also verify by reading:
- **No currency, item or effect is granted in a client script** or in response to a client remote that names an amount.
- **Every product in Creator Hub has a grant registered,** and every registered key has a product.
- **Timed effects are checked on the server** where the gameplay rule lives: steal handler, earnings tick, offline-earnings calculation.
- **The contextual offer cannot fire during onboarding,** combat, or more than the configured cap per session.
- **Limited stock UI shows only server-computed numbers.**
- **The odds UI reads the same table the roll uses.**

State plainly in the hand-off: **none of this has been run in Studio.** Test purchases in Studio use test Robux, and they still exercise `ProcessReceipt`. Test:
- buying while data is still loading (simulate a delayed `waitForData`);
- rejoining after a failed grant;
- buying the same consumable twice quickly;
- a limited selling out across two test servers.
