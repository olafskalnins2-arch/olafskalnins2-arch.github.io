# Economy: currencies, sources, sinks and paid items

When to read this: read this file whenever a currency, a price, a shop, a reward that grants currency, a trade, a premium purchase, a random item or an economy analytics question is part of the core-loop critique or design. Read `06-progression-engine.md` alongside it, because most progression is paid for with currency and the two must be balanced together. For Luau that implements any of this (server handlers, receipt processing, batching), see `11-luau-implementation.md`.

## 1. Why the economy is part of the core loop

The transcript describes the economy as the link between the loop's output and its next input. In Jailbreak, the player explores, completes an objective, earns currency, and then "power[s] up so you can do better things." In Robloxian High School, showing up to class and doing activities earns currency, which pays for houses, furniture and cars. In the RPG example, defeated enemies drop items "they can sell for money or gear they can equip."

In each case the currency is the connector: the reward from the core action becomes the power or the access that feeds the next cycle. If the currency is wrong, the loop is wrong, even when the core action is fun. A currency that is too easy to earn makes every purchase trivial. A currency that is too hard to earn makes the core action feel pointless. A currency that accumulates without limit makes the price table meaningless.

Roblox's documentation on balancing virtual economies frames the same concern: sources and sinks must be managed so the economy stays healthy as the game grows. The economy dashboard, described in section 13, is the official way to see the balance over time.

## 2. Vocabulary

Use these terms consistently in the critique. Where the game uses its own names, map them onto these terms in the first paragraph.

- **Currency**: a tracked balance in a player's state (wallet, leaderstat, attribute, data store field). Items are not currencies unless they are counted and spent as a unit of exchange.
- **Source**: an event that adds currency to a player. Gameplay rewards, daily rewards, sales of items to a vendor, quest payouts and playtime rewards are sources.
- **Sink**: an event that removes currency from the system. Purchases from a vendor that consume the currency, upgrade costs, crafting costs, repair fees and gambling costs are sinks.
- **Transfer**: an event that moves currency from one player to another. A transfer changes who holds the currency but not the total. It is not a source and not a sink.
- **Flow**: a single source or sink event with an amount and a direction. The analytics API records flows (section 12).
- **Balance** or **wallet**: the amount one player holds at a point in time.
- **Average wallet balance**: the average balance across players, shown on the economy dashboard. It is the main signal for inflation.

Terminology warning. The research notes use "hard sink" for a sink that removes value permanently from the game, and "soft sink" for a transfer between players, which does not fight inflation. Some game communities use "hard" and "soft" in the opposite sense or use them for currencies rather than sinks. Do not assume the meaning. Write the definition in the critique, for example: "Sink (removes currency from the system): the vendor purchase at `shop.lua:88`. Transfer (moves currency between players, not counted as a sink): the trade at `trade.lua:41`."

## 3. Currency types

Name the currency types by how the player acquires them, not by their label. Labels vary between games; acquisition does not. The common families are:

| Type | How it is acquired | Typical use | Design rule |
|---|---|---|---|
| Soft (earned) | Gameplay, time, quests, sales | Most common purchases, upgrades | Must be the main progression currency; sinks must match sources |
| Hard or premium (paid) | Bought with real currency | Convenience, cosmetics, shortcuts | Must not be required to finish the main progression; see section 10 |
| Event | Earned only during a time-limited event | Event shop items, event cosmetics | Must be isolated from the main economy; see section 9 |
| Premium item | A non-currency paid product | Access passes, VIP-style perks, game passes | Treat as a product with its own entitlement check, not as currency |

Rules:

- Each currency has one clear purpose. A currency that buys everything is a currency that means nothing. Ask: for each currency, what are the two most common things it buys?
- Each currency has at least one source and one sink that the player can see. A currency with no visible sink is an inflation risk.
- Do not give a currency two conflicting meanings. A currency earned for winning and also used to repair gear is two currencies pretending to be one.
- Name the currencies in the critique by the game's own terms and say which family each belongs to.

Where designers disagree: some argue that a single currency keeps the economy simple. Default to two (one earned, one premium or event) because a single currency makes premium shortcuts and event rewards hard to isolate. Deviate for very small games where the simplicity benefit is large and the economy is short.

## 4. Sources

Sources come in a handful of kinds. List every source in the game, with its code location and its approximate amount per action, before judging the economy.

- **Action rewards**: a kill, a delivery, an objective completed, a successful crime or arrest (the transcript's Jailbreak examples). These are the main source in most games and the most common cause of imbalance.
- **Time-based rewards**: idle income, playtime rewards, timed chests. The transcript mentions playtime-style rewards indirectly through class attendance and season passes. Check whether time-based income continues when the player is away. Offline income is a larger source than it looks because it runs for every player every day.
- **Attendance and daily rewards**: the transcript's Robloxian High School example, where "just showing up for class earns you currency." These are low per action but reliable per day. They must be counted in the daily source total.
- **Quest and objective payouts**: one-time or repeatable rewards tied to goals. Repeatable quests are a steady source; one-time quests are a one-time injection.
- **Sales**: selling items to a vendor. A sale converts an item into currency. This is a source for the seller, and if the item was itself paid for with currency, the net effect on the economy depends on the buy price and sale price. Check both sides.
- **Drops and loot**: random rewards from enemies or chests. Check the expected value per drop, not only the minimum or the maximum.
- **Season passes and battle passes**: a source that is both gameplay and paid. Check what is paid for and what is earned.
- **Shop grants**: a currency sold for real currency (section 10). This is a source of soft currency that is paid for. Count it separately.
- **Admin or event grants**: manual payouts, compensation, testing. Log them as a separate source so that they do not hide inside gameplay totals.

Per-source check: for each source, record `amount per action`, `actions per hour` (from the loop timing), and `where in code`. Multiply to get `currency per hour` from this source. Repeat for every source and sum.

## 5. Sinks

Sinks are the most neglected part of most economies. Designers add sources readily and sinks grudgingly, which is why inflation is the most common economic failure.

Sink kinds:

- **Vendor purchases that consume currency**: the player buys an item, the currency leaves the system. This is a hard sink in the research-note sense: value leaves the game.
- **Upgrade costs**: an upgrade consumes currency. The cost curve in `06-progression-engine.md` is a sink curve. Upgrades are often the largest sink in progression-heavy games, so check the upgrade cost table against the source rate.
- **Crafting costs**: consumed materials or currency in a recipe. Check whether the crafting cost removes currency or only items.
- **Repair and maintenance fees**: currency removed for upkeep. These are useful sinks because they tie spending to the core loop, but they can frustrate if they are too punishing.
- **Fees**: a trading or marketplace fee that is destroyed rather than given to someone else is a sink. A fee that is paid to another player is a transfer.
- **Rebirth or reset costs**: a reset that consumes currency is a sink. Check whether the reset clears the currency or only part of it.
- **Gambling or random costs**: a chance-based purchase where the currency is consumed regardless of the result. Subject to the paid random items rules in section 11 when paid with Robux, directly or indirectly.
- **Expiring currency**: currency or event currency that disappears at the end of an event. This is a sink at the moment of expiry; log it.
- **Cosmetic purchases**: a sink with no power benefit. Cosmetics are often the healthiest sink because they remove currency without changing the balance of play. Check whether there are enough cosmetics to absorb the expected surplus.

Design rules for sinks:

- A sink should be something the player wants. A tax the player cannot avoid feels like punishment. A purchase the player wants feels like a choice.
- Sinks should scale with the economy. A sink with a fixed price becomes trivial as wallets grow. Tie sink costs to progression stage, or add sinks at higher tiers.
- Sinks should be visible. A player who loses currency with no reason to understand it feels cheated.
- Do not use transfers as sinks. A trade fee paid to another player is not a sink for the economy; it is a redistribution. Count it correctly.

## 6. The balance rule: sources minus sinks is about zero

The research notes cite the official economy health check: total sources minus total sinks should be close to zero. Over a long period, the currency in circulation should not grow without bound. If the average wallet balance keeps rising, and especially if it rises among paying players, add sinks.

How to apply it:

- Compute `sources per hour` and `sinks per hour`, both summed over all currency events for the segment being checked. Use a representative period (a full day is a good default, because daily rewards and sessions have a daily rhythm).
- Compute `net per hour = sources − sinks`. A persistently positive net is inflation pressure. A persistently negative net is deflation pressure.
- Compare net with the change in average balance over the same period from the dashboard. If the balance grows while the net is near zero, the flows are incomplete (missing logs) or the wallets are concentrated among a few players.
- Repeat the check for segments: free players, paying players, new players, long-term players. The aggregate can look balanced while one segment inflates.

Rule of thumb for the critique: the net should be small compared with the gross flow. If sources are 1,000 per hour and sinks are 950 per hour, the net is 5 percent of the gross, which is probably close to balanced over the period. If sources are 1,000 and sinks are 200, the economy is inflating by 80 percent of the gross flow. Report the ratio, not just the sign.

Do not invent a target ratio. The health of an economy depends on the purpose of the currency and the length of the game. Use the net-to-gross ratio as evidence, and let the designer decide the target.

## 7. Inflation and deflation symptoms

Recognise these from the design, the code or the analytics.

Inflation symptoms:

- Prices stop mattering. The most expensive item costs a tiny share of the average wallet.
- The average wallet balance grows over weeks, especially among paying players.
- New content is obsolete on arrival because the player can buy it immediately.
- Players ask for "bigger numbers" constantly, or the price table keeps getting new zeros.
- A reward that used to feel large feels trivial, which means the cost curve is no longer matching the earn rate.
- Price increases do not reduce purchases because players can afford them.

Deflation symptoms:

- Players hoard currency and do not buy. The average balance grows, but in the opposite sense: the balance is high and the sinks are unused.
- The grind feels pointless because nothing is affordable.
- Price cuts do not increase purchases, because the player is not short of money, or because the price is so high that cuts do not matter.
- Players trade for currency outside the game, or complain that the economy is "stuck."

Symptoms can be contradictory across segments. A balance that is high for paying players and low for free players is a segment problem, not a single economy problem. Check the segments separately (section 6).

## 8. Hard sinks versus soft sinks and trading economies

Use the research-note meanings, stated plainly:

- A **hard sink** removes currency from the game permanently. Vendor purchases that consume currency, repair fees and destroyed trade fees are hard sinks.
- A **transfer** (sometimes called a soft sink by some communities) moves currency from one player to another. It does not fight inflation because the total is unchanged.

Trading economies add complexity:

- When players can trade items or currency with each other, prices are set by the players, not the designer. The price table becomes a reference, not a rule.
- Trading creates a secondary market. Check whether the market is inside the game (server-tracked) or outside (players trade by other means). Only the first can be measured.
- Duplication and scam risks rise with trading. Trades must be server-authoritative: both sides confirmed on the server, with the items removed and added in one step, and logged. A trade that accepts item IDs from the client is an exploit.
- A trade fee is a useful hard sink if it is destroyed, and a neutral transfer if it is paid to a player or a system account. Decide which is intended and count it accordingly.
- Restrictions apply to paid random results. If the player's policy restricts paid random items, they cannot trade the results (section 11).

Default for trading: if the game does not need player-to-player trade to deliver its core loop, do not add it. Trading adds a market that the designer must maintain. Deviate when trade is the core loop (a collection or marketplace game) or when the game's audience expects it.

## 9. Event currency isolation

The research notes state that the safest way to run an event is to generate a unique event currency that is used only in an event shop, so the main economy is untouched.

Why this works:

- The event economy can inflate or deflate without affecting the main economy.
- The event ends cleanly: the currency expires and the shop closes, with no leftover balance that disrupts the main economy.
- Players are not confused about which currency buys what.
- Analytics stays clean: event sources and sinks are separated by currency type.

Rules for event currency:

- Give the event currency its own currency type name and its own economy analytics entry (section 12).
- Keep the event currency out of the main shop, and keep the main currency out of the event shop unless a controlled conversion is designed.
- Set an expiry. At the end of the event, the currency is either converted at a fixed, logged rate or expires as a logged sink. An unlimited event balance is a future inflation risk.
- If a conversion exists, log both sides and cap it. A conversion from event currency to main currency is a source for the main economy, so it must be counted as one.
- Check the event shop's sinks as well as its sources. An event with generous sources and a shop with few items will have a large expiring balance at the end.

Where designers disagree: some argue that events should reward the main currency so that players are not forced to engage with a second currency. Default to isolation, because it protects the main economy. Deviate when the event is small and the main currency is itself under-used.

## 10. Robux and in-app purchase integration: principles

Note first that these are design heuristics, not platform policy. The official policy on paid random items is in section 11. The principles below are the research notes' guidance and common practice in the genre. Label them as heuristics in the critique.

- **Do not sell soft currency in amounts that make the main progression skippable.** If a purchase grants enough currency to buy the whole early progression in one action, the free path becomes pointless and the player's sense of achievement is lost. Compute the number of hours of free earning that a purchase replaces at the player's current stage. If the result is most of the early game, flag it.
- **Keep the free path viable.** A player who never pays should still be able to reach the end of the main progression, even if more slowly. Check the time-to-max for a free player (section 10.2 of the progression file) and compare it with the time for a paying player.
- **Sell convenience, time, cosmetics or access rather than power, where possible.** This is a common principle in the genre. It keeps the paid option from undermining the core loop. Deviate when the game is built around a paid progression model and the audience understands it.
- **Tag every premium transaction in analytics.** Use the IAP transaction type in the analytics call (section 12) so that premium flows are separable from gameplay flows.
- **Process purchases on the server, and make grants idempotent.** The developer product receipt callback (MarketplaceService:ProcessReceipt) can be called more than once for the same purchase. Grants must be tracked so that a repeated receipt does not grant twice. See `11-luau-implementation.md` for the implementation.
- **Never trust a client-reported purchase.** The client can say it bought something; only the server's receipt processing decides the grant.
- **Make the premium price visible in the same currency the player is thinking in.** A player who cannot tell how much of the game a purchase buys will feel tricked, even if the purchase is fair.

Where designers disagree: some teams sell large currency bundles at the top of the price range, arguing that they fund development. Default to bundles that fund convenience or cosmetic goods and that leave the free path intact. Deviate when the game's economy is designed around the bundles and the design has been tested at the scale it implies.

## 11. Paid random items: the official policy

The research notes record Roblox's official policy on paid random items. Treat the points below as the rules Claude checks, and recheck the current policy page before stating them as final, because the research notes carry the date of the update as reported.

### 11.1 Scope

The policy applies to random items bought with Robux, directly or indirectly. The research notes list the kinds of items in scope:

- Prize wheels.
- Egg hatching.
- Loot chests.
- Enhancement items.
- Luck boosts.

Indirect purchases count. In-game currency that was itself bought with Robux is treated as a paid route. A chest bought with a paid currency is in scope even though the chest does not show a Robux price.

Scope check, in code: find every random roll that a player can trigger by spending anything (soft currency that came from a paid bundle, paid event currency, or a direct purchase). Mark each one as in scope if any part of the spend is traceable to Robux. If the game can tell that a currency is paid, the scope check is simple. If the game cannot tell, the game has a classification gap that must be closed before launch.

### 11.2 The odds requirement

The research notes record the requirement this way: the actual numerical odds must be shown before purchase. The 2026 update in the notes says that every outcome and its probability must be shown as a percentage before purchase, and that the percentages must sum to 100 percent. The notes say this was prompted by a Korean law and applies worldwide.

Treat the regulatory origin as reported in the research notes, not as independently verified. The operative requirement for review is:

- Every possible outcome is listed.
- Each outcome shows a probability as a percentage.
- The percentages sum to 100 percent.
- The odds are visible before the purchase is confirmed.

Code checks:

- Find the odds table and the roll. They must come from the same source. A common failure is a UI that shows one table while the roll uses another.
- Sum the displayed percentages. Rounding to one decimal place can make the sum 99.9 or 100.1. Check the rounding rule and make sure the displayed sum is exactly 100 percent.
- Check luck boosts. A boost that changes the odds must update the displayed odds, or show the effect before purchase.
- Check that the odds are shown before the purchase, not only in a tooltip reached after purchase, and not only in a help page.
- Check that the display is accurate for every rarity tier, including rare outcomes that round to zero. A 0.04 percent outcome shown as 0.0 percent is a display error.

### 11.3 Policy state check

The research notes give the policy check as `PolicyService:GetPolicyInfoForPlayerAsync(player).ArePaidRandomItemsRestricted`. If the value is true, users cannot interact with paid random item generators, and they cannot trade their results. The following is a minimal sketch of the server-side check. Confirm the exact field and call against the current API reference before using it.

```luau
local PolicyService = game:GetService("PolicyService")

local function arePaidRandomItemsRestricted(player: Player): boolean
	local ok, info = pcall(function()
		return PolicyService:GetPolicyInfoForPlayerAsync(player)
	end)
	if not ok or info == nil then
		return true -- fail closed: hide paid random items if the policy cannot be read
	end
	return info.ArePaidRandomItemsRestricted == true
end
```

Rules:

- Check the policy on the server before any paid roll, not only in the UI. The client check is for display; the server check is for the grant.
- Fail closed. If the policy check errors, treat the player as restricted and hide the paid roll. This is a design choice the critique should state; it is the safer default because the policy is a hard constraint.
- Check the policy when the player joins, and re-check before each paid roll if the result can change during a session. Cache only with a clear expiry.
- Enforce the restriction on trades of paid random results as well as on rolls.

### 11.4 Common paid-random mistakes

- Showing odds only after the purchase.
- Showing odds as a ratio or as "rare" without percentages.
- Odds that do not sum to 100 percent because of rounding or because a hidden outcome is missing.
- Luck boosts that change the odds without updating the display.
- Rolling on the client, which allows the displayed odds and the actual odds to diverge.
- Paid random items that the game treats as ordinary items (a chest that can be traded freely) when the policy restricts their trade.
- A chest bought with in-game currency that was itself bought with Robux, and that the design treats as "free" because no Robux price is shown on the chest.

## 12. Analytics: LogEconomyEvent

The research notes give the signature and the rules for `AnalyticsService:LogEconomyEvent`. Use them as the reference and confirm them against the current API documentation before writing any code. The signature as recorded:

`AnalyticsService:LogEconomyEvent(player, flowType, currencyType, amount, endingBalance, transactionType, itemSKU, customFields)`

- `player`: the player the flow belongs to.
- `flowType`: `Enum.AnalyticsEconomyFlowType.Source` or `Enum.AnalyticsEconomyFlowType.Sink`.
- `currencyType`: a string naming the currency.
- `amount`: a number, always positive. The direction comes from `flowType`, not from the sign.
- `endingBalance`: the player's balance after the transaction.
- `transactionType`: a string. The research notes give examples such as `Enum.AnalyticsEconomyTransactionType.Gameplay.Name`, `.Shop.Name`, `.IAP.Name`, `.TimedReward.Name` and `.Onboarding.Name`.
- `itemSKU`: an optional string identifying the item.
- `customFields`: an optional dictionary. The research notes say there is a maximum of three custom fields.

Rules from the research notes and the official docs:

- The call is server-only and works only in published games.
- Call it after the transaction has succeeded, not before. If the transaction fails, do not log it as a flow.
- Limits reset daily. High-frequency events, such as coin pickups, should be batched rather than logged one by one.
- Charts can take about 24 hours to show data. Use the "View Events" tool to confirm a new event is arriving before relying on the dashboard.

Minimal correct call (server script, after a successful grant):

```luau
local AnalyticsService = game:GetService("AnalyticsService")

AnalyticsService:LogEconomyEvent(
	player,
	Enum.AnalyticsEconomyFlowType.Source,
	"Coins",
	amount,
	newBalance,
	Enum.AnalyticsEconomyTransactionType.Gameplay.Name,
	"coin_pickup"
)
```

The batching pattern for frequent sources (coin pickups, enemy drops) is to accumulate the pending amount per player in memory and log one event per batch, for example every N seconds or when the pending total passes a threshold, plus a final flush when the player leaves. The flush on leave must run before the player's state is discarded. The lifecycle details belong to `11-luau-implementation.md`, and the save-on-leave pattern belongs with the data-store rules in the roblox-datastores guidance.

### 12.1 Logging audit

For each currency write site found in the code (section 14), check:

- Is there a matching `LogEconomyEvent` call on the server?
- Is the call made after the successful change, with the correct flow direction?
- Is the `currencyType` string consistent with the other calls for the same currency? A typo creates a second currency in the dashboard.
- Is the `transactionType` correct for the source? Gameplay rewards should not be logged as shop purchases.
- Is the `amount` positive?
- Is the `endingBalance` the balance after the change and not before?
- Is a high-frequency source batched?
- Is there any logging on the client? Economy events should not be sent from the client; flag any such call as wrong.

Missing logs make the economy invisible. The critique must state where coverage is missing, because the dashboard will show only what is logged, and the design can only be judged from logged flows plus the code model.

## 13. Reading the economy dashboard

The research notes say the economy dashboard shows top sinks, top sources and average wallet balance. Read it as follows:

- **Top sinks dominated by one item or one shop.** The whole economy depends on one sink. If that item is removed or becomes obsolete, the economy has no sink. Report the concentration.
- **Top sources dominated by one activity.** The economy depends on one loop. This is fragile: a change to that activity changes the whole economy.
- **Average wallet balance growing over time.** Inflation pressure, as in section 6. Check whether the growth is concentrated in paying players.
- **Average wallet balance falling over time.** Deflation pressure, as in section 7. Check whether sinks are too expensive or whether sources have dropped.
- **Split by transaction type.** Compare gameplay, shop, IAP, timed reward and onboarding flows. A large IAP share of the currency supply is a sign that the economy depends on premium spending, which is a fairness and retention risk to report.
- **Latency.** Remember the roughly 24-hour delay. Do not judge an event or a patch within the first day.

Caveats:

- The dashboard reflects logged flows. If a source is not logged, it does not appear. Check coverage (section 12.1) before interpreting the dashboard.
- Average balance is an average. Look for a skewed distribution by checking the per-segment flows.
- A short period can mislead. Use at least a full daily cycle, and preferably a week, before concluding that a trend exists.

## 14. Auditing an economy from code

Use this procedure. It is slower than reading the dashboard, but it works before the game has data and it finds the sources the dashboard misses.

1. **Inventory the currencies.** Search for the currency names, the leaderstat names, attribute names used for currency, data store keys and the price tables. Record each currency and its family (section 3).
2. **List every write site.** Search for every place the balance changes: arithmetic assignments (`+`, `-`, `+=`), attribute writes, value object writes, data store field writes, and calls to functions that wrap them. Record `path:line` for each.
3. **Classify each write.** For each site, decide: source, sink, transfer, admin or migration. A migration or a one-time fix is neither; mark it so that it does not distort the flow totals.
4. **Check authority.** For each write, confirm that the amount is computed on the server from server-side state. If the amount or the decision to grant comes from a client-sent argument, it is an exploit. Route it to the server-authoritative patterns in the roblox-security guidance.
5. **Quantify each source.** Record `amount per action`, `actions per hour` and `currency per hour`. The actions-per-hour figure comes from loop timing (a cooldown, a travel time, a respawn), not from a guess. Label the estimate.
6. **Quantify each sink.** Record `price`, `purchase frequency per hour` and `currency per hour`. For upgrades, use the cost curve from `06-progression-engine.md`.
7. **Compute net per hour** at each progression stage: `sum(sources) − sum(sinks)`. Compare with the stage's cost curve and with the earn rate from `06-progression-engine.md` section 5.5.
8. **Compute accumulation.** Net per hour times session length and times play days gives the expected balance growth. Compare this with the observed balance on the dashboard when it is available.
9. **Segment.** Repeat steps 5 to 7 for a free player and for a paying player, if the premium routes are visible in code. The average hides segment problems.
10. **Hunt exploits.** Check for:
    - Duplication: a reward granted twice on the same event (for example, a touch that fires on each body part, or a remote that is not debounced).
    - Client-side currency writes or client-sent amounts.
    - Rewards without cooldowns, debounce or rate limits.
    - Offline or rejoin exploits: a reward that can be claimed again by leaving and rejoining, or time rewards that are computed from a client clock.
    - Receipt replay: a developer product grant that is not idempotent.
    - Trade duplication: an item or currency that exists on both sides after a trade.
11. **Check logging coverage** (section 12.1).
12. **Check persistence.** Confirm that the balance is saved and that a failed save does not roll back a successful grant. Route data-store questions to the roblox-datastores guidance.
13. **Report.** Give a sources table, a sinks table, the net per hour at each stage, the flagged exploits, the logging gaps and the segment differences. Cite every finding with `path:line`.

Common audit findings:

- A source that exists only in one branch of the code, and is therefore rarely reached.
- A sink that is defined in the price table but never called.
- A currency that is written in three places with three different formulas for the same reward.
- A reward amount hard-coded in two files that disagree (the UI price is not the server price).
- A currency that is never saved, so it resets on rejoin. This is a bug, not a balance issue, but it changes the observed economy.

## 15. Prices, configs and experiments

Prices should live in one place. Roblox's configs let designers change values live without a server restart. The research notes give these API points, to be confirmed against the current documentation:

- `ConfigService:GetConfigAsync()` reads the global config.
- `ConfigService:GetConfigForPlayerAsync(player)` reads a per-player config, used for experiments.
- `snapshot:GetValue(key)` reads a value from the snapshot.
- Configs are read on the server only.

Use configs for prices and flash sales, so that a price can be changed without a code release. Use experiments for price tests: the research notes say Experiments can run for 14 to 60 days, and that they are the way to A/B test prices.

Rules:

- One price table. Every server handler reads prices from the same module or config key. Two sources of truth produce mismatches.
- Clients display, the server decides. The client may show a price from the same table, but the server must compute the charge and reject a mismatch.
- Test one price variable at a time. Changing the price and the reward in the same experiment makes the result unreadable.
- Measure the effect on the sinks and the balance, not only on purchases. A price cut that increases purchases but accelerates inflation is a bad trade.
- Put a stop condition in every price test. Decide in advance which metric triggers a rollback.

Code checks:

- Search for the same price literal in the client and the server. A duplicate is a future mismatch.
- Search for price changes made by direct edits to a table in code rather than through the config. These cannot be changed live.
- Confirm that the experiment assignment is per player and stable for the test duration, so the player does not see the price change between sessions.

## 16. Common mistakes

- **Counting only gameplay sources.** Shop grants, admin grants and timed rewards are sources too. Missing them makes the economy look tighter than it is.
- **Sinks as afterthoughts.** A game with many sources and one shop will inflate. Add sinks at the same time as sources.
- **Confusing transfers with sinks.** A trade is not a sink. A fee paid to a system account is not a sink if the account redistributes it.
- **Single currency for everything.** Premium, event and earned currencies merged into one balance make isolation impossible.
- **Premium power that skips the core loop.** Selling enough currency to buy the early game in one action removes the core loop for paying players.
- **Odds shown after purchase.** For paid random items this is a policy problem, not just a design problem.
- **Rounding odds to a sum other than 100.** The rounding must be checked, not assumed.
- **Client-side currency writes.** Any currency change decided on the client is an exploit surface.
- **Double grants from receipts.** Developer product callbacks can repeat. Without idempotency, a repeated receipt grants twice.
- **Batching nothing.** Logging every coin pickup exhausts the daily event limits and hides the important events.
- **Logging on the client.** Economy events are server-side. A client-side call is wrong, and the data cannot be trusted.
- **Unlabeled event currency.** Event currency that is not isolated and has no expiry becomes a permanent inflation source.
- **Ignoring the segment.** Paying and free players have different economies. A balanced average can hide one segment in deep inflation.
- **Trusting the dashboard too early.** A patch judged within a day of its release is judged on partial data.

## 17. Where designers disagree, and the default

| Question | Default | Deviate when |
|---|---|---|
| One currency or two? | Two: one earned, one premium or event | Very small games with a short economy |
| Sell soft currency for Robux? | Yes, if it does not make the early game skippable and the free path stays viable | The game is built around paid progression and the audience knows it |
| Allow player-to-player trade? | No, unless trade is the core loop | The game is a collection or marketplace game |
| Event currency isolated or shared? | Isolated, with a logged expiry or capped conversion | A very small event with a small main economy |
| Price test length | 14 to 60 days, one variable at a time | A short, low-risk price change with a clear metric |
| Fail closed on policy check? | Yes | Never; this is a hard constraint, not a preference |

## 18. Output Claude should produce

When applying this file, the critique and plan should contain these items, in this order. Cite every code finding with `path:line`.

1. **Currency inventory.** Each currency, its family from section 3, its purpose, and its visible sources and sinks.
2. **Sources table.** Each source with its code location, amount per action, actions per hour, currency per hour, and whether it is logged.
3. **Sinks table.** Each sink with its code location, price, frequency, currency per hour, and whether it is logged. Transfers are listed separately and are not counted as sinks.
4. **Net per hour.** Sources minus sinks at each progression stage, for free and paying segments where the code allows, with the net-to-gross ratio stated.
5. **Inflation or deflation verdict.** Which symptoms from section 7 are present, with the evidence (table, formula, or dashboard reading).
6. **Authority findings.** Each client-authoritative currency write, with the route to the server-side fix.
7. **Exploit findings.** Each duplication, replay, rejoin or trade issue, with path and line.
8. **Premium assessment.** Whether premium currency can skip the core loop, with the hours of free earning a bundle replaces at the relevant stage (section 10).
9. **Paid random items check.** Scope list, odds table, sum check, display check, luck-boost check, policy check location. State that the regulatory origin in section 11.2 is as reported in the research notes.
10. **Analytics coverage.** Which currency write sites have a `LogEconomyEvent` call, which do not, and any batching gaps or wrong transaction types.
11. **Price table audit.** Where prices live, duplicate literals, and any price that cannot be changed live.
12. **Estimates and assumptions.** Each actions-per-hour and sink-frequency estimate, labelled as an estimate with its basis.
13. **Open questions for the developer.** The intended sink mix, the intended premium policy, the intended event isolation, whether a trade system is planned, and any figure the code cannot answer.

Keep the critique direct. Name the imbalance, give the number, and say what the developer must decide. Do not praise an economy that has not been measured.
