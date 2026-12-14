# Pricing, Price Ladders and Managed Pricing

When to read this: when the developer asks about prices, price points, currency pack sizes, bundles, starter offers, the choice between a pass and a developer product at a given price, Managed Pricing, regional prices, or revenue estimates. Read it before Claude writes or changes any price, any price label, or any revenue number that the developer will act on.

Evidence labels used in this file: [code path:line] for something read from the repo, [user] for something the developer said, [dashboard] for a number the developer pasted from Creator Hub, [official doc] for Roblox documentation, [press report] for a secondary or Roblox-reported claim, [speaker anecdote] for a claim from the source talks, and [inferred] for Claude's reasoning.

## 1. What Claude can read from the repo

Look for these before proposing any price change:

- **Product and pass tables.** Product ids, pass ids, names, prices, grant amounts. Find where they live (a config module, a data table, a shop definition, or a constants file). Record the path and line. [code path:line]
- **Hard-coded price text.** Labels such as a number followed by a currency word, or a string that repeats a price in a UI. Each one is a finding. Section 11 explains why. [code path:line]
- **Price lookups.** Calls to MarketplaceService:GetProductInfoAsync or MarketplaceService:GetDeveloperProductsAsync. If the repo has neither, every displayed price is almost certainly typed by hand.
- **Purchase prompts.** Call sites of MarketplaceService:PromptProductPurchase and MarketplaceService:PromptGamePassPurchase. Check which price the surrounding UI shows and whether it comes from the same table as the prompt.
- **Ownership checks.** Calls to MarketplaceService:UserOwnsGamePassAsync. A pass whose benefits are checked in several places is a pass whose price gates a large part of the game. Note how many places check it.
- **Economy numbers.** Earn rates per minute, upgrade costs, and the amounts each currency pack grants. These are needed to convert a price into minutes of play (section 6). Cross-check with roblox-core-loop for the sources and sinks.
- **Telemetry.** AnalyticsService:LogEconomyEvent calls with transactionType values such as IAP, Shop or ContextualPurchase, and LogFunnelStepEvent calls around the shop purchase flow. These tell you whether the team can already see where purchases happen. [code path:line]
- **Monetization code that depends on price.** Anything that compares a player's balance to a product price, or that shows an "not enough currency" message. These are the points where a price change can make a purchase prompt appear too early or too late.

Ask the developer for the following, and say which numbers you cannot verify from the repo:

- Top products and passes sorted by sales, with price, units sold and revenue for the last 28 days. The old 7-day windows are not enough (see 10-measuring-monetization.md for the 28-day signal). [dashboard]
- Earned Robux for the period from the earnings view, not Robux spent. Section 13 explains the difference. [dashboard]
- Paying users, conversion (paying users divided by DAU), ARPPU and ARPDAU, per product where the dashboard allows it. [dashboard]
- The price history: every price the developer has used, the date, and what they observed. Developers often forget a price they tested and reverted. [user]
- Whether Managed Pricing is on, and any eligibility message shown in the dashboard. [dashboard]
- Playtime, D1, D7 and bounce before and after any price change. [dashboard]
- Player feedback about prices: complaints about "pay to win", "too expensive", "unfair regional price", or "I paid more than my friend". [user]

Label every number Claude uses in the critique with its source. A price that is typed in the code but not confirmed by the live product page is [code path:line] only; say so.

## 2. Price is a product decision, not a finishing touch

Price changes what the player feels the item is worth. Treat it as a design decision with the same rigour as a feature:

- A price sets the **perceived value** of the item. A low price on a powerful item tells the player the item is a bargain or a mistake. A high price on a small benefit tells the player the game is charging for basics.
- A price sets the **cost of time**. Currency packs make the game's time-based progression skippable at a stated rate. If the rate is wrong, the economy breaks, and the free path becomes punishment (see section 6 and 05-economy-safety.md).
- A price sets **who buys**. A ladder with a big jump between tiers makes the middle tier look like a compromise. A ladder with small steps makes the top tier look like a small upgrade. Each shape selects a different buyer.
- A price sets **trust**. A visible price that changes for the same item without notice, or a price that differs between players in the same server, costs trust. See section 11 and 08-ethics-policy-and-kids.md.

Rule: never change a price without writing down the reason, the metric it should move, and the metric it must not damage. Section 15 gives the protocol.

## 3. Anchoring and decoy pricing

Anchoring (Tversky and Kahneman, and the later work on anchoring in price judgements) means the first number a person sees shapes their sense of the next number. Decoy pricing (Dan Ariely, Predictably Irrational) means adding a third option that is clearly worse than one of the others, so the target option looks like better value. Ariely's classic example is a subscription page where a print-only option makes the print-and-web bundle look like the obvious choice.

How to apply it in a Roblox game:

- Show the **most expensive option first or prominently** only if it is a real product the developer wants some players to buy. A top tier that nobody should buy is a decoy that exists only to make the middle tier look cheap, and it is a dark pattern when it is the same as a trap (see 08-ethics-policy-and-kids.md).
- Place the **target product** in the middle of a three-option ladder, with a smaller option on one side and a larger one on the other. The middle option is the one most people compare against.
- Make the **decoy honest**. The decoy must offer less value per Robux than the target. If it offers more, it is a second product, not a decoy.
- Do not use anchors that the player cannot check. A struck-through "original price" that never existed is a misleading price. Only show a crossed-out price if the item was actually sold at that price for a stated period.

Speaker example, for illustration only [speaker anecdote]: a speed-boost product sold in three tiers: +10 speed, +30 speed, +100 speed. The +10 tier was the original best seller. Adding a +30 tier at a higher price made +30 the new best seller for a short period. The +100 tier served as the anchor that made +30 look reasonable. The speaker reports that the effect faded ("for a hot minute"), which is the normal pattern: a ladder needs re-checking after each change, because the anchor loses its power as players get used to it.

Decision rule: when a ladder is changed, record which tier became the best seller, how long it stayed there, and whether the total Robux per paying user changed. A change that moves players up the ladder but lowers total Robux per user is not a win.

## 4. Good / better / best

The three-tier ladder is the most common shape in shops. Use it deliberately:

| Tier | Role | Typical design |
| --- | --- | --- |
| Good | Entry point, low commitment, easy to say yes to | Smallest useful benefit. Often the first purchase a new payer makes. |
| Better | Target product, the one the developer wants most players to buy | Clearly more value per Robux than Good, with a benefit that feels like a complete upgrade. |
| Best | Anchor and whale option, for players who want the maximum | Large benefit, higher price. Bought by a small share of payers. |

Rules:

- The **Better** tier should be the best value per Robux among the three. If Best is the best value, players who compare will buy Best and the developer loses margin on the middle tier. If Good is the best value, players will only buy Good.
- The **Best** tier must be a real option. A fake ceiling, a tier that is never sold or cannot be bought, will be seen as a trap and reported.
- Keep the number of tiers small. Three is usually enough. A list of nine items is not a ladder; it is a catalogue, and players stop comparing.
- Give each tier a plain label that says what the player gets. Do not use "Gold", "Premium", or "Ultimate" as the only description of a benefit.
- Check that the top tier's benefit does not break the economy for players who buy it. A top tier that skips all progression for a single payment can make the free path meaningless. Cross-reference 05-economy-safety.md.

Disagreement to note: some developers prefer a two-tier ladder because it is simpler to understand and easier to test. A two-tier ladder has no middle option, so there is no decoy. Default to three tiers when the product has a natural scale of benefit, and two tiers when it does not. [inferred]

## 5. Price points

Do not state a Roblox-wide average price, and do not give Claude a list of "good" prices to copy. What works depends on the game's own item value, its currency rate and its audience. The useful approach is structural:

- Take the cheapest item a new player can buy. It should be cheap enough to be a real first decision, and expensive enough that it is not a reflex purchase. A cheap impulse price is useful only if the item is valuable enough to make the purchase feel like a good decision.
- Take the most expensive item. It should be priced against the largest benefit the game can offer, and checked against the economy so that it does not skip content the free path needs to feel rewarding.
- Look at the gap between the cheapest and the most expensive. Large gaps often reveal a missing middle tier. Small gaps often mean the top item is the same product in a bigger box, which invites players to buy the cheapest one and feel like they have paid enough.
- Look at the price distribution of the top sellers. The developer's own sales show which price points the current audience accepts. Use these, not outside averages.
- Price points that end in a small round amount are common, and players read them as simple. Do not use a price pattern to hide the real value of the item. Show the benefit next to the price.

Speaker examples, which Claude must label as one game's experience [speaker anecdote]:

- A 19-Robux prompt for a 2x offline earnings boost, shown when the player walks onto the pad that collects offline earnings. The prompt appears at the moment of loss aversion (section 7).
- A 24-hour base-protection product, sold as a developer product and placed at the base entrance where players pass often.
- A cash pack priced at 9 Robux for a very large amount of in-game currency. The speaker warns that such a pack "will cook you": a cheap large pack destroys the currency's value. Treat this as the main economic risk of currency pricing, and cross-check 05-economy-safety.md.

Price points are a hypothesis. Test them. Do not lock them in by copying another game.

## 6. Pricing currency packs by minutes of play

Currency packs are the most dangerous price in most games, because they convert real money directly into the thing that the free path takes time to earn. Price them by the time they save, not by the currency amount.

Method:

1. Find the **earn rate**: the amount of currency a typical active player earns per minute at the stage the pack is sold to. Use the economy numbers from the repo (sources and sinks) and the play data from the dashboard, not a guess. [code path:line] [dashboard]
2. Divide the pack's currency amount by the earn rate. The result is the **minutes of play the pack replaces**.
3. Compare that number with the session length and the time a player usually needs to reach the next meaningful unlock. A pack that replaces one minute is a convenience. A pack that replaces the next three hours of progression is a skip button.
4. Set tiers so that the smallest pack replaces a few minutes of play, the middle pack replaces a session or two, and the largest pack replaces a clearly bounded amount of progress.

Heuristics (default, not a rule) [inferred]:

- The smallest pack should be worth a small, real amount of play. A pack that replaces almost nothing will not be bought. A pack that replaces a whole day of play will be bought by the first player who wants it.
- The largest pack should not skip the progression gate that the game uses to hold players. If the top pack skips the stage where players decide whether to stay, it removes the reason to play the free path at all.
- Never tune the pack so the free path becomes a waiting room. If the earn rate is set low so that packs look valuable, the early game is now a paywall. This is a deliberate worsening of the free path, and section 8 of 08-ethics-policy-and-kids.md lists it as a dark pattern.
- Keep a single currency's real-world price consistent across packs. A pack that costs less per unit than the smaller pack is a discount that players will notice and talk about. That is not wrong, but it must be designed on purpose.

The speaker says that cash packs were almost not sold until a cash shop pathway was added, and then cash sales "went from none to significant" [speaker anecdote]. The pack value problem only appears once the pathways work. Fix the pathway (see 04-purchase-pathways-and-placement.md) only after the pack value is safe; a working pathway to an unsafe pack amplifies the damage.

## 7. Consumables and pass price logic

Roblox's own documentation separates the two products:

- A **game pass** is a one-time Robux purchase for a permanent privilege. Use it for things a player owns once: a permanent extra slot, a permanent VIP area, a permanent gamepass benefit.
- A **developer product** is repeatable. Use it for things a player buys again and again: temporary boosts, timed protection, consumable currency, one-use items. [official doc]

The speaker's advice is that consumables belong in developer products, and the reason is retention signals, not only money. He argues that a consumable is bought "today, tomorrow and the next day", which raises the spend-days metric, while a pass is bought once and then drops out of the picture [speaker anecdote]. Roblox lists spend days and Robux spent per user among the discovery signals that matter for Home recommendations. They are not in the group of most important signals, which are PTR, first-play bounce, play days and playtime. The window moved from 7 to 28 days in June 2026, so the old "7-day spend days" framing is out of date. [official doc]

Price logic for passes versus products:

- **Use a pass** when the benefit is permanent and the player would expect to own it. Price it once at a level that the whole player base can reach, because it will be bought by many players and stays in their account.
- **Use a product** when the benefit is temporary or repeated. Price it per use at a level where a player who buys it several times is still a good deal relative to the alternative (time, or a bigger pack), and then check that the repeated purchase does not look like a tax on the free path.
- **Do not put a temporary effect in a pass.** A pass for "2x earnings" that players only need while offline is a pass that pays once and then gives permanent value, which removes the repeat-purchase reason. Speaker example: the 2x offline earnings boost was first designed as a pass. A competitor sold the same effect as a consumable, and the speaker switched it to a product [speaker anecdote]. The design question is what the player should feel is being bought, and the answer defines the product type.
- **Do not make a permanent benefit a product** if the player would feel cheated when it expires. A permanent-looking benefit sold as a timed product is a misleading description, and it is a Rules of Conduct risk (see 08-ethics-policy-and-kids.md).

Caution: the speaker's claim that "every time we add a new consumable that solves a big friction point, it becomes a new best seller" is one team's experience, reported as a rule [speaker anecdote]. It is survivorship: the team remembers the products that sold, not the consumables that did not. Test each consumable; do not assume it will be a best seller.

Price rule of thumb for a consumable [inferred]: the price should be low enough that the player does not stop to compare it with the free alternative, and high enough that buying it every day adds up to a real but not unfair amount. Check the price against the expected number of purchases per paying user, not only the price of one purchase.

## 8. First-purchase and starter offers

A first-purchase offer is a price tuned for a player's first buy. Starter offers are a bundle sold to new players. Both can be useful. Both can be dishonest.

Honest starter offer checklist:

- Show the **real value** of the offer, with the items it contains and their separate prices, so the saving is visible.
- Make the offer **available once per player**, and track that in the saved profile, not only in the client. The check must survive a rejoin and must not reset on a server change. Cross-reference roblox-datastores patterns in the dev skills for saving.
- **Do not use a fake countdown.** A timer that resets when the player closes the window, or a "one hour left" label that is shown forever, is deceptive. If the offer ends on a date, show that date. [inferred] (see section 9 of 08-ethics-policy-and-kids.md for the full rule).
- **Do not hide the offer behind a failed purchase.** An offer that appears only after the player gets an error message is a dark pattern in the timing (see 04-purchase-pathways-and-placement.md).
- **Do not show the offer to players the policy or the age data suggests are under 13 in a way that uses urgency.** See 08-ethics-policy-and-kids.md.
- **Do not show the offer on join.** A purchase prompt on join interrupts the first minute and damages first-play bounce, which is one of the most important discovery signals. Cross-reference roblox-first-minute.

When a starter offer is a good idea [inferred]: the player has just reached a real milestone and a single purchase would make the next session meaningfully better, without making the free path unplayable. The offer is shown in the shop, or at a natural pause, not in the middle of an action.

## 9. Bundles

A bundle groups several items into one purchase. Bundles can lower the cost of the items for the player, which is good, or they can hide the real price, which is bad.

Rules:

- A bundle must be **cheaper than the sum of its parts** at the listed prices, and the listed parts must be shown. A bundle that costs more than its parts sold separately is a trap.
- The bundle must not include items the player **already owns**. Check ownership before showing the bundle, or make the bundle adjust to exclude owned items. A bundle that charges for something the player already has is a complaint waiting to happen.
- A bundle must be **clear about its contents**. "Mega pack" with an unlisted list is a misleading description.
- Do not bundle a consumable with a pass in a way that makes the pass seem mandatory. Keep the pass separate, and let the player choose.
- Do not make a bundle the only way to get an item. Players should be able to buy the parts they need.

Bundle design for the economy [inferred]: a bundle that contains large amounts of currency must be checked against the currency rules in section 6. A bundle is a pack with a bigger number on it, and the same minutes-of-play test applies.

## 10. Managed Pricing

Managed Pricing in Creator Hub combines two features under one opt-in: Price Optimization and Regional Pricing. [official doc]

### 10.1 Price Optimization

Price optimization tests different prices for the same product and reports which one performs better. Claude must not assume the result from the test is the final price. It is a test result on the period it ran. [official doc]

What Claude should check:

- Whether the game is eligible. The eligibility rule is in the docs and the dashboard. An older post reported a historical threshold of roughly 60,000 transactions in 30 days. Treat that number as stale until the current doc confirms it. [press report]
- Whether the product's price is read at runtime (section 11). A product with a hard-coded price will show the wrong price during a test.
- Whether the UI and the prompt show the same price. A price test that changes the amount charged while the label still shows the old number is a misleading description.

### 10.2 Regional pricing

Regional pricing adjusts prices for economic regions. Roblox describes the regional price as a price adjusted for the player's region. Players in different regions can see different prices for the same item. [official doc]

Rules for Claude when the game uses regional pricing:

- Never write code or text that assumes one price for everyone. Read the price for the player in the server (section 11).
- Never describe a regional price as a discount in a way that implies a special deal, unless the developer can show the price was reduced by policy and the item is the same.
- If the game shows a price difference in a trade, gift, or shared-value system, check the price levels (section 12). Otherwise the regional system becomes a way to move items between regions at a profit.
- Expect complaints. Players compare prices with friends. Add a short line to the FAQ or the shop footer that explains regional pricing, if the developer uses it. [inferred]

### 10.3 The VPN default price

A Roblox post about passes says that users whose region cannot be determined, including users on VPNs, see the default price, which is the highest price in the regional table. [press report] Check the current docs whether the same applies to developer products before relying on it.

Implications:

- The default price is the number that matters for players who cannot be placed in a region. Make sure it is a fair price, not a penalty price.
- Do not design a pricing system that depends on a player's VPN status, and do not add messaging that makes a VPN user feel accused.
- If the default price is much higher than the regional prices, the developer should check whether the high default is intended. A large gap is a feature for some players and a source of complaints for others.

### 10.4 Median earnings claim

Roblox has reported that eligible creators who ran a pricing test saw a median earnings increase of about 4 percent. This is a Roblox-reported figure, reported through a secondary source, and not independently verified. [press report]

Use it only as a prior: pricing tests can matter, and a small percentage gain is a realistic expectation for a single test. Do not promise the developer any figure, and do not present the median as the result for their game. Their own test is the only evidence that counts.

## 11. Dynamic prices: never hard-code the price text

The price a player pays may differ from the price written in the code. Managed Pricing, regional prices, and price tests all change the price a player sees. A UI that shows a typed price is wrong when any of these is active.

Rules:

- Read the price at runtime. Use MarketplaceService:GetProductInfoAsync for one product, or MarketplaceService:GetDeveloperProductsAsync to load all products at once. Display the price from the returned data. Do not store the price in a string constant. [official doc]
- Cache the price, but refresh it when the shop opens and before a purchase prompt. A price cached at join can be stale for a long session. Cache for the session only, not for the life of the server. [inferred]
- Never show a price in a UI element that is not connected to the lookup. Price text in a button label, a sign in the world, a billboard, a tooltip, and a store description must all come from the same source. A sign that says "19 Robux" while the prompt charges 25 is a misleading description.
- Handle the failure case. If the price lookup fails, show the item without a price and disable the purchase, or show a neutral "price unavailable" text. Do not fall back to a typed price that might be wrong. [inferred]
- Check the product is actually for sale before prompting. The docs advise checking this before the prompt. A prompt for a product that is not for sale wastes the player's attention and confuses the funnel.

Claude should flag every hard-coded price found in the repo as a finding, label it [code path:line], and propose the runtime lookup as the fix. The fix is a code change, which belongs to the approval step, not to the critique.

## 12. Trading and gifting with managed pricing

Managed Pricing can make the same item cost different amounts to different players. This matters when players can trade or gift items between each other.

- Use MarketplaceService:GetUsersPriceLevelsAsync to find the price level of the players involved in a transfer. The purpose of the check is to stop regional pricing from becoming an arbitrage channel, where a player in a low-price region buys an item and transfers it to a player who would have paid more. [official doc] [inferred]
- If the price levels differ, refuse the transfer, require the receiving player to pay the difference, or limit the transfer. Choose one rule and state it in the UI.
- Do not hide the reason from the player. A refused transfer with no explanation is a frustrating experience. Say that the transfer is limited because of regional pricing.
- Check the API signature and the behaviour in the current docs before writing code. This file contains no code; see 11-luau-implementation.md for the pattern once the design is approved.

## 13. DevEx math for revenue estimates

The developer's revenue is what they receive from Roblox, not what players spend. The two are different measures, and mixing them inflates every estimate.

Terms:

- **Robux spent** is what players pay in Robux for products, passes and items. It is the gross figure.
- **Earned Robux** is the amount of Robux the developer is credited with. It is the figure that converts to real money through DevEx. Use the earned figure for revenue estimates. [dashboard]
- **DevEx** (Developer Exchange) is the conversion from earned Robux to USD. The standard rate is $0.0038 per earned Robux, in effect since September 5, 2025 (the previous rate was $0.0035). [official doc]

Estimate method:

1. Get the earned Robux for the period, by product or by category, from the earnings view in Creator Hub. [dashboard]
2. Multiply earned Robux by the rate that applies to that row. For most rows, the standard rate applies: earned Robux multiplied by 0.0038.
3. Handle the US 18+ qualifying rate separately (section 14).
4. Sum the results. Show the total as an estimate, and say which rate each row used.

Worked example with the standard rate only [inferred]: 250,000 earned Robux in a month, at the standard rate, is 250,000 times 0.0038, which equals $950 USD for the month.

Rules:

- **Do not assume a creator share percentage.** Some third-party sources give a percentage for in-experience sales. Roblox's terms are the authority, and the percentage is not verified here. Never write a percentage into the estimate. Ask the developer to read the earned Robux figure from their dashboard, and say "check your dashboard's earned Robux" when the number is needed.
- **Do not confuse spend with earnings.** A chart that says "Robux spent: 1 million" does not mean the developer earned 1 million Robux. Check which figure the chart uses.
- **Do not mix rates.** The 18+ qualifying rate applies only to qualifying sales. Multiplying the entire total by the higher rate overstates the estimate.
- **Label the output.** Any revenue number in a critique must say whether it is earned Robux, a USD estimate, gross spend, or a speaker's claim.
- **Check currency and refunds.** Refunds, chargebacks, and adjustments reduce the earned figure. Ask whether the figures are net of these before quoting a number.

Speaker figures, labelled as such [speaker anecdote]: a game at about 1K CCU with a run rate near $6K USD per month, which later reached roughly $15K per month. Another speaker reported a run rate of $963 per day, roughly $29K per month. Neither figure is verified. Claude must not use them to estimate the developer's game, and must not cite them as benchmarks.

## 14. US 18+ DevEx rate note

Roblox's official page confirms a higher DevEx rate for certain qualifying US purchases by adults. Third-party sources cite a rate of about $0.0054 per earned Robux, effective June 8, 2026. The qualifying rate applies to certain sales categories, which the research notes list as passes, Robux subscriptions, select in-game items and private servers. [official doc] [press report]

Rules:

- Confirm the rate on the current Roblox DevEx page before quoting it. Do not quote the third-party figure as the official one.
- Do not assume every earned Robux is at the higher rate. Only qualifying sales get it.
- If the developer's audience is mostly under 18, the higher rate will affect a small share of earnings and should not drive pricing decisions. Pricing for a child audience must follow 08-ethics-policy-and-kids.md first.
- The higher rate does not change the value of a Robux to the player. Do not raise prices because the developer's exchange rate has changed. A price change for a player-facing product must be justified by the player's value, not by the developer's income.

## 15. Price testing protocol

Use this protocol for any price change, including a Managed Pricing test, a manual price change, or a change to a product's position in the ladder.

1. **Write the hypothesis.** Name one product, one price change, one primary metric (for example paying users for product X, or ARPPU for the shop), and the direction you expect. Say why. Use evidence from the top-products list, from player feedback, and from the funnel. [inferred]
2. **Name the guardrails.** Choose the metrics that must not get worse: first-play bounce, D1, D7, playtime, play days, session length, and complaints. A price change that raises revenue but lowers D1 is not a win. [inferred]
3. **Change one variable.** Change the price, or the placement, or the copy. Not all three together. A test with several changes cannot tell you which one caused the result.
4. **Run it long enough.** Dashboards generally update within about 24 hours, and new games can take up to about 3 days to show full data. Run the test across at least one weekday and one weekend, so day-of-week effects do not decide the result. [official doc] [inferred]
5. **Do not decide on tiny numbers.** If a product sells a handful of times a day, a week will not distinguish a real change from noise. Say so, and either extend the test or accept that the result is uncertain.
6. **Decide in advance.** Write down the rule before the test: keep the change if the primary metric improves and no guardrail gets worse by more than the agreed amount; revert otherwise. Do not move the goalposts after seeing the results.
7. **Record the result.** Keep a short log: date, product, change, metrics before and after, decision. The log is the only defence against the developer repeating a change that already failed.

Speaker's process, which this protocol formalises [speaker anecdote]: "research, form hypothesis, launch update, check results, keep it or revert". The speaker explicitly warns that "check results" must include playtime, D1, D7, session time and first-time user experience, not only Robux [speaker anecdote]. Use his process, with the guardrails made explicit.

Speed warning: the speaker argues that speed matters, with updates daily or twice a day during launch [speaker anecdote]. Speed without a test log produces many changes and no knowledge. Fast cycles are good only when each one has a hypothesis and a revert rule.

Test scope limits:

- Do not test a price that changes the meaning of a benefit mid-session. A player who has already bought something must not see its effect change because a price changed.
- Do not run a price test on a starter offer while the offer's real value is hidden from players.
- Do not test a price on a child-directed surface without first reading 08-ethics-policy-and-kids.md.

## 16. Guardrails

These are hard limits for any pricing change:

- **No hard-coded prices in the UI.** Section 11.
- **No prices that differ inside one server without a stated, visible reason.** Regional prices are allowed. Hidden differences are not.
- **No bundles that cost more than their parts.** Section 9.
- **No currency pack that skips a gate the free path is meant to hold.** Section 6.
- **No temporary effect sold as a permanent benefit, or the reverse.** Section 7.
- **No price change without a revert rule.** Section 15.
- **No revenue claim without a source.** Section 13.
- **No dark pattern in the price display.** The price shown must be the price charged, and the value must be clear. See 08-ethics-policy-and-kids.md for the full list.

## Common mistakes

- Typing a price into a label and forgetting that Managed Pricing or a regional price will change what is charged.
- Using earned Robux and Robux spent as if they were the same figure.
- Applying the 18+ rate to the whole earnings total.
- Treating the speaker's "consumables always become best sellers" as a rule.
- Putting a permanent benefit into a timed product because it is easier to sell repeatedly, then being surprised when players complain that they paid for something that disappeared.
- Making the top tier of a ladder an unbuyable decoy.
- Setting the largest currency pack so cheap that it erases the value of the currency, which the speaker calls "cooking" the economy.
- Showing a starter offer with a fake timer that resets.
- Running several price, placement and copy changes at once and then claiming one of them won.
- Quoting a creator share percentage or a median earnings figure as if it applied to this game.

## Output Claude should produce

When this file is applied to a developer's game, the critique and plan must contain:

1. A **price inventory**: every product and pass with its price, grant, source path and line, and whether the displayed price is read at runtime. Hard-coded prices are listed as findings.
2. A **ladder review** for each group of related products: the tiers, their value per Robux, the best seller, and whether the ladder has a clear target.
3. A **currency pack review** with the minutes-of-play value for each pack, the earn rate used and its source, and any pack that skips a gate.
4. A **pass versus product review**: each item's type, whether that type matches the benefit (permanent or repeated), and any mismatch.
5. A **starter offer and bundle review** against the honesty checklist in sections 8 and 9.
6. A **Managed Pricing status**: whether it is on, eligibility as shown in the dashboard, the regional and VPN default implications for this game, and any trading or gifting that needs the price-level check.
7. A **revenue estimate** with the method in section 13, the earned Robux figure the developer supplied, the rate applied to each row, and the label for every number.
8. A **numbered change plan** where each change has: the hypothesis, the metric it should move, the guardrails, the revert rule, and the source of the evidence. Mark each change as a code change, a dashboard setting, or a test.
9. A **list of questions** the developer must answer before approval: the earned Robux figure, the price history, the player feedback about prices, and the current Managed Pricing status.

Do not write Luau in the critique. The implementation follows approval and is covered in 11-luau-implementation.md.
