# 04. Purchase pathways and placement

**When to read this:** read this when the game has a paid product that is hard to find, when a shop, currency display, pad, stand, NPC, end-of-round screen or details page offers a purchase, when the developer asks where to put a product or how to make a failed purchase lead to the shop, or when the developer wants to add another button. Read `03-consumables-and-spend-days.md` for what the product should be, `08-ethics-policy-and-kids.md` for the policy limits on prompts and children, and `roblox-first-minute` for pop-ups on join.

Evidence labels used in this file: `[code path:line]` for something read in the repo, `[user]` for something the developer said or showed, `[inferred]` for Claude's reasoning from evidence, `[speaker anecdote]` for a claim from the source talks that has not been verified, and `[default]` for a rule Claude uses when the evidence is missing and that the developer can change.

---

## 1. Why pathways matter

A product that exists in the game's shop but nowhere else is only as visible as the shop. The first source talk makes this point with a concrete case. The developer's cash product, the currency players buy with Robux, originally had one pathway: a shop icon in the HUD. Every incremental tycoon has one. The speaker added two more pathways, and cash went from "basically no sales" to significant sales. Cash was not the best seller, but the change was large in relative terms `[speaker anecdote]`.

The lesson is not that more buttons always help. It is that a product's sales depend on how many moments in the game offer it, and on whether each offer comes when the player wants what the product gives. Two things drive the outcome: the number of pathways, and the motivation of the player when each pathway appears.

**Pathway** means any place where the game lets a player start a purchase: a button, a prompt, a stand, an NPC, a screen, or a page outside the game. A product can have several pathways. Each pathway should be a deliberate choice, and each should be tested.

---

## 2. The Fogg Behavior Model applied to pathways

B.J. Fogg's Behavior Model says that a behavior happens when three things converge at the same moment: motivation, ability, and a prompt (B = MAP). Use it to decide where a pathway goes and when it appears.

- **Motivation.** How much the player wants the outcome right now. A player who just lost a round, just failed a purchase for lack of currency, or just walked up to a collect pad with a large pile of offline earnings is highly motivated. A player browsing a menu is not.
- **Ability.** How easy the purchase is. Price relative to the player's balance, the number of steps, and whether the game makes the price clear. Roblox's own purchase flow handles the payment, so the game's ability problems are usually about clarity: an unclear price, a product that is not for sale, or a shop that is hard to close.
- **Prompt.** The pathway itself. A prompt only works when motivation and ability are both present. A prompt at a moment of high motivation with clear ability converts well. A prompt at a moment of low motivation converts poorly and irritates the player.

**Implications for Claude:**

- Place a pathway at a high-motivation moment when the purchase is clear and the player can close it easily. The point-of-need offers in section 4 and the pads in section 5 are examples.
- A pathway that appears at a low-motivation moment, such as a HUD button the player never looks at, is still useful as a baseline. It is not a reason to add more pathways of the same kind.
- A pathway that appears at a high-motivation moment but interrupts the play loop costs playtime. The cost has to be measured. Do not assume a high-motivation prompt is free.
- Do not raise motivation artificially. Making the free path painful so that the prompt looks necessary is a dark pattern, and it damages retention (see `03-consumables-and-spend-days.md`, sections 8 and 9).

The Fogg model is a planning tool, not a proof. The speaker's results are consistent with it, but the source does not test it `[inferred]`.

---

## 3. Catalog of pathways

The table below lists the common pathways, the motivation state each one sits in, and the cost each one carries. Claude uses it to pick pathways for a product and to spot a game that has too many or too few.

| Pathway | Where it appears | Motivation at that moment | Interruption cost | Notes |
|---|---|---|---|---|
| HUD shop button | Always visible in the HUD | Low to medium (player is not in a purchase state) | Low | Baseline. Almost every game has one. The speaker's only cash pathway before he added more `[speaker anecdote]` |
| "+" next to a currency display | Next to the balance the player watches | Medium to high (player is looking at the number) | Low | The speaker's second cash pathway. Common across games `[speaker anecdote]` |
| Contextual offer at point of need | Pops up after a failed purchase for lack of currency | High | Medium to high | The speaker's third cash pathway. Capped in section 4 |
| In-world physical stand or pad | Points of interest in the map: spawn exit, base entrance, collect pads, upgrade boards | Varies with the moment the player arrives | Low if the player chooses to walk up; high if forced | Section 5. The speaker's 24-hour lock is at the base entrance `[speaker anecdote]` |
| NPC vendor | A character the player walks up to and talks to | Medium (the player chose to talk) | Low | Good for bundles and for explaining a product. The research notes list a vendor NPC as a standard call site for a developer product purchase |
| End-of-round screen | After a round, match or result | High after a loss, medium after a win | Medium | A natural pause. Must never cover "play again", and must not appear as an ad |
| Collect pad | Where offline or round earnings are collected | High (the reward is visible) | Low to medium | The speaker's 2x offline prompt appears here: "Do you want to 2x that for 19 Robux?" `[speaker anecdote]` |
| Upgrade board | Where the player spends local currency on upgrades | Medium to high when the player cannot afford the next upgrade | Medium | A Robux alternative next to a local-currency upgrade is a dual-currency pathway. Check the economy (`05-economy-safety.md`) |
| Experience details page | Outside the game, on the page where the game is listed | Low (discovery) to medium (already interested) | Zero during play | Purchases made here are granted when the player next joins. The product text must say so |
| Join or lobby screen | As the player arrives | Low to medium | High, especially in the first minutes | Avoid for purchases in a new player's first session. Cross-reference `roblox-first-minute` |

**How to use the catalog.** Pick a small set of pathways for each product: one baseline, one or two that match the product's pain, and at most one that interrupts. More pathways are not automatically better (section 6).

---

## 4. The insufficient-funds flow

The speaker's cash flow is the clearest example in the sources. When a player tries to buy something without enough currency, the game shows "You don't have enough money". The speaker asked developers in his server whether the shop should open directly. The consensus he reports was no: opening the shop on the first failure is very annoying and can hurt playtime. His implementation: the first and second failures show only the error. The third failure opens the cash shop directly, with a message such as "Do you need cash? Here's the cash shop." He thinks this happens at most three or five times per play session, though he says he is not sure `[speaker anecdote]`.

The approach is sound. The numbers are the speaker's guess, and the consensus he cites is a community opinion, not a test. Claude should treat the three-failure rule as a starting point, and set its own defaults below.

### 4.1 Default rules Claude applies

These are `[default]` rules. The developer can change any of them after testing. The purpose of each is stated so that the developer can see the trade-off.

1. **Never open the shop on the first failure.** The first failure shows the error and the shortfall. Opening the shop on the first failure is the complaint the speaker reports.
2. **Show a "Get more" element from the first failure, without opening anything.** The error message can carry a small button that opens the shop when the player chooses. This keeps the pathway present without forcing it.
3. **Auto-open at most two times per session by default.** The speaker's upper estimate is three to five. Start lower. Raise the cap only if the developer's data shows that auto-opens do not reduce playtime or D1. The cap is a design number, not a result.
4. **Cooldown between auto-opens.** At least five minutes between auto-opens, by default. Without a cooldown, a player who stays short of currency gets the shop on every purchase attempt.
5. **Easy close, and close counts as a dismissal.** The shop must have a visible close control that works immediately. If the player closes two auto-opened shops in a row, stop auto-opening for the rest of the session. Closing quickly is the signal of annoyance.
6. **Not in combat, not during active PvP, and not in the first minutes of a new player's first session.** A default of five minutes covers the first-session window. Cross-reference `roblox-first-minute` for the onboarding window, which may be longer for some games.
7. **Never auto-open for a paid random item.** If the failed purchase was for a loot box, egg, wheel or other paid random item, do not send the player to a currency shop automatically. Show the item's odds instead. Check `PolicyService:GetPolicyInfoForPlayerAsync` for the restriction on paid random items, and see `08-ethics-policy-and-kids.md`.
8. **Offer the smallest pack that covers the shortfall.** Open the shop with the smallest pack that covers the gap, highlighted, rather than the largest pack. The player is buying what they need, not what the developer would most like them to buy. The developer can choose a different highlight, but the default is the smallest sufficient pack.
9. **Never block the close.** The error message and the shop must each be dismissed with one action. A failed purchase must never leave the player stuck on a modal.

### 4.2 What to measure

- Auto-opens per session, and how often the cap is reached.
- Close rate on auto-opened shops (closed within a few seconds). A high close rate is the annoyance signal.
- Purchases that follow an auto-open, compared with purchases from the HUD and "+" pathways.
- Playtime, session count and D1 for players who had auto-opens, compared with players who did not, or with a control group where the developer can run one.
- Audience feedback that mentions shop pop-ups, "forced", "pay to progress", or the currency shop.

If the close rate is high, or playtime falls for players who were auto-opened, lower the cap or remove the auto-open. Do not keep it because the purchase count rose. Purchases from players who were annoyed are the most expensive kind of purchase, because they come with complaints and lost players.

### 4.3 Why these defaults

The defaults trade a small loss of conversion for a lower risk of annoyance. The speaker's own goal was to catch players who did not realize the shop existed, and the rules above keep that goal: the "Get more" element is visible from the first failure, so the player who does not know the shop exists still sees it. The auto-open is for the player who keeps failing, and the cap keeps it rare.

---

## 5. Placement: points of interest and foot traffic

### 5.1 The speaker's placement change

The speaker's free base lock was originally placed where the paid 24-hour lock now sits. He told the designer to swap them, because the spot is where the player enters their base, and that is where the foot traffic is. With the paid lock there, it is more likely to be seen `[speaker anecdote]`. He describes the principle as "put your products where players walk the most, at points of interest (POI)". This is what makes a physical product a pathway rather than only a shop item.

The swap has a trade-off that the speaker does not discuss. Moving the free lock away from the entrance makes the free path less visible. A player who was using the free lock may now not find it. The rule below covers this.

### 5.2 Placement rules

- **Keep the free path discoverable.** If a free feature is moved to make room for a paid product, the free feature must still be easy to find. A free path moved to a dead end is a deliberate worsening of the free path, which the research notes treat as a dark pattern.
- **Never place a paid prompt on a required route.** A stand or pad that blocks a corridor the player must pass to progress turns a choice into a forced purchase. The prompt must not block progress. A player who does not want to buy must be able to walk past without interacting.
- **Place a prompt where the player is already going, not in the way.** Points of interest: spawn exits, base entrances, the route between main zones, collect pads the player visits every cycle, and upgrade boards. These are high-traffic places the player passes by by choice.
- **Keep the number of stands per area small.** A map with a stand on every corner feels like an advertising hoarding. Players stop noticing them (ad blindness), and the stands cost visual clarity. Default: one paid stand per distinct point of interest, and not more than a few on the whole map, unless the developer can show that the extra stands convert without costing playtime.
- **Physical products carry the same stock rules as UI products.** A stand that says "only 100 left" must be backed by a real server-side count across all servers (see section 6 and the research notes on fake scarcity).

### 5.3 How to find the foot traffic

Claude does not know the traffic from the code alone. Use the following in order of reliability.

1. **Map reasoning.** Read the map layout and the game loop. List the choke points: spawn exits, the entrance to each base, the route between zones, the collect pads the player must visit every cycle, and the upgrade boards. A place the player must pass repeatedly is a high-traffic place. Label this `[inferred]`.
2. **Existing telemetry.** Ask the developer whether they have heatmap or zone-visit data. A zone-entry count, if logged, shows where players go.
3. **Logged zone events.** If the developer wants to measure traffic, log a zone-entry custom event with a zone name, using `AnalyticsService:LogCustomEvent`, and count it per zone. Log aggregated counts by zone, not per-player positions. Per-player location trails are more data than the question needs, and involve children's data; see `08-ethics-policy-and-kids.md`.
4. **Playtests.** Watch five or more players in the test place and note where they walk, stop and look. The speaker's advice is to play your own game a lot and watch new players `[speaker anecdote]`. A playtest shows where players walk, but not where they would buy.

**Caveat on heatmaps.** A heatmap shows where players were, not where they would buy. A busy corridor may be a transit route, where players pass without looking at anything. The conversion measure for a placement is purchases divided by prompt impressions (how many times the prompt was shown or interacted with), not only the number of people who walked by.

### 5.4 Implementation constraints for physical prompts

Physical products are commonly built with a `ProximityPrompt`. Section 4 of `11-luau-implementation.md` (PurchasePathways) holds the code. The rules here are the design constraints the code must satisfy:

- The `Triggered` event of a prompt is client-side input. The client may ask to start a purchase. The server must decide whether the request is valid before the purchase proceeds: the player is near the pad, the product is still listed and for sale, any cooldown is over, and the player is not in a restricted state such as combat.
- The `PromptProductPurchase` call is made where the research notes describe it: on a player action such as a button or a vendor NPC. Before the code relies on calling it from a server script, check the current Roblox documentation for which context the call is allowed in. The research notes do not settle this question `[unverified]`.
- The grant never happens in the prompt. The grant happens in the `ProcessReceipt` callback on the server, which is idempotent and records the `PurchaseId`. A physical stand must not grant anything because a prompt was shown or the player pressed a key.
- A physical stand must not show a price the server does not confirm. Read the price at runtime with `MarketplaceService:GetProductInfoAsync` so that a price test or regional price shows the price the player actually pays (research notes, managed pricing).

---

## 6. Limits: more pathways is not unlimited

The speaker says that "the more pathways, the better, usually but not always" `[speaker anecdote]`. The research notes list the reasons for the "not always". Claude must apply them.

- **Screen space.** Every extra button costs screen space. The research notes give a Roblox-reported figure of about 80 percent of users on mobile (verify the current figure before quoting it). A mobile HUD with five floating shop buttons is crowded, and the small screen makes each element harder to hit and harder to read. Check the HUD layout on a small screen, not only in the developer's editor window.
- **Attention.** Each pathway competes for the player's attention. A player who sees many offers may stop noticing any of them, which is the same ad blindness that applies to stands.
- **Cannibalization.** A new pathway may move sales from an existing product or pathway rather than add new sales. A "+" next to cash may simply move purchases from the HUD shop button to the "+" button. Measure total revenue per paying user, not revenue per pathway. The pathway with the most clicks is not necessarily the one that adds revenue.
- **Pressure.** A pathway that appears at a moment of high motivation can feel like pressure. The more often it appears, the more it feels that way. This is why the insufficient-funds flow caps its auto-opens (section 4).
- **Clutter for new players.** A new player who sees five purchase options in their first minute has more to process than the game needs. Keep the first session quiet (see `roblox-first-minute`).

**Default for Claude:**

- At most two persistent pathways per product (for example, the HUD shop and a "+" next to the currency), plus contextual pathways that appear only at a point of need.
- Each new pathway is a test, not a permanent change. Add it, measure total revenue per paying user and playtime for a defined window, and keep it only if total revenue rises without a playtime loss.
- Do not add a pathway for a product that has no real pain behind it. A pathway for an item the player does not want wastes space.

---

## 7. Outside-the-game pathways: the details page

The research notes say developer products can be sold on the experience details page, outside the game. A purchase made there is processed when the player next joins a server. The receipt is handled by the same `ProcessReceipt` callback.

**Rules:**

- The product text must say when it is granted. "Granted when you next join" or equivalent. A player who buys from the details page and does not join will see nothing, and will feel cheated.
- The first join must handle the receipt correctly. The research notes describe a common cause of failure: the receipt arrives when the player joins, before data has loaded. The correct behavior is to wait for the profile to load and then grant. If the grant is attempted before the data is loaded, return `NotProcessedYet`. Roblox retries later. `NotProcessedYet` does not refund anything, so this path must be tested end to end.
- Test the flow with a fresh account that has no profile yet, and with a returning account. Both must receive the product exactly once.
- Be careful with a product that is only sold outside the game. A product that exists only on the details page and is never offered inside the game is a surprise purchase for a player who did not expect it. Keep it visible inside the game too, or describe clearly what it does.
- Check the Creator Hub banner for `ProcessReceipt` health problems. If the banner appears, affected products stop showing outside the game until the fix is published and marked as fixed (research notes). Inside the game, nothing changes, so a developer may not notice the problem without checking.

**Why this matters for placement.** The details page is a pathway with no playtime cost, because the player is not in the game. Its motivation is low (discovery), so conversion is lower. Use it for a product that a player would buy before playing, such as a starter product, a clearly described bundle or a permanent pass. Do not use it for a timed consumable that the player needs in the middle of play, because the grant happens on a later join.

---

## 8. Pathway by product type

These are starting recommendations. Each is `[default]` and must be checked against the game's evidence.

| Product type | Recommended pathways | Avoid |
|---|---|---|
| Currency pack | HUD shop, "+" next to the currency, contextual offer at a failed purchase (capped) | Auto-open on first failure; a currency pack shown on a join screen |
| Timed boost | HUD shop, a physical pad at the point where the effect matters (for example collect pad), contextual "Renew" in the timer | A pop-up on every expiry; a prompt during combat |
| Timed protection | A physical stand at the base entrance or the route into the base, plus the shop | A prompt that blocks the entrance; a prompt during the first session |
| Offline earnings multiplier | Collect pad, at the moment the earnings are shown | A prompt for players with no offline earnings to collect |
| Permanent pass | Shop, NPC vendor, details page | A pop-up on join; a pass with a physical stand on a required route |
| Status cosmetic | Shop, a player-visited spot such as a spawn area or a display | A prompt that appears during a fight |

---

## 9. Pathway map template

Claude fills in one row per product and pathway. Keep it in the critique, not in the game. Replace the placeholders with the game's own names.

| Product | Pathway | Location and trigger | Motivation state | Prompt rule | Events logged | Keep or revert metric |
|---|---|---|---|---|---|---|
| `<product name>` | HUD shop | Always visible | Low | Click only | Funnel: open shop, view product, prompt, purchase | Purchases via pathway per prompt impression |
| `<product name>` | "+" by currency | Next to the balance | Medium | Click only | Funnel as above, with pathway name in custom fields | Revenue per paying user, total (not per pathway) |
| `<product name>` | Contextual offer | After the third failed purchase for lack of currency | High | Capped per section 4 | Economy event with transaction type ContextualPurchase | Playtime and close rate for auto-opened players |
| `<product name>` | Physical stand | Base entrance, server-validated | Varies | Never on a required route | Purchase via pathway, zone-entry count | Purchases per prompt impression, playtime |
| `<product name>` | Details page | Outside the game | Low | None | Purchase on details page, grant on join | Grant success rate on first join |

**Events.** `LogFunnelStepEvent` records the steps of a recurring purchase funnel: open shop, view product, prompt, purchase. `AnalyticsService:LogEconomyEvent` records a sink or source with a transaction type. The research notes name `Enum.AnalyticsEconomyTransactionType.IAP` for a Robux purchase and `ContextualPurchase` for a purchase at a point of need. Check the names in the current documentation before writing them into code. Both are server-only, and published experiences only. Implementation in `11-luau-implementation.md`.

---

## 10. Measuring a pathway

For each pathway, measure three things:

1. **Reach.** How many players saw the pathway (prompt impressions, shop opens, zone entries).
2. **Conversion.** Purchases through the pathway divided by impressions.
3. **Cost.** Playtime, session count, D1 and D7 for players who saw the pathway, compared with players who did not, or with the period before the change.

The keep-or-revert rule is the same as in `03-consumables-and-spend-days.md`, section 10. Keep a pathway if total revenue per paying user rises and the cost is within normal variation. Revert it if the cost rises, even when the pathway's own conversion looks good.

Pathway tests should run for a defined window. Data takes about 24 hours to update, and new experiences can take longer `[speaker anecdote]`. A pathway added on Monday and judged on Tuesday is judged on noise.

---

## 11. Evidence Claude reads from the repo and asks the developer for

**From the repo (`[code path:line]`):**

- Every shop button, "+" button, pad, stand, NPC and screen that calls a purchase.
- Every `PromptProductPurchase` and `PromptGamePassPurchase` call site, and the context it runs in (client or server).
- Every `UserOwnsGamePassAsync` check that gates a pass benefit.
- The insufficient-funds code: where the error is raised, whether it counts failures, whether it opens the shop, and whether there is a cap or cooldown. Record the file and line.
- Map layout data if present: spawn, base entrances, collect pads, upgrade boards.
- The `ProcessReceipt` handler, to see how it handles a purchase made outside the game and a purchase made before data loads.
- Analytics calls: `LogFunnelStepEvent`, `LogEconomyEvent`, `LogCustomEvent`.

**From the developer (`[user]`):**

- Shop opens, prompt impressions and purchases by pathway, if logged.
- Revenue, paying users and conversion over 28 days.
- Top products by sales, and which pathway each came from.
- Playtime, session count, D1 and D7, and first-play bounce, for players who saw the auto-open or the physical stands.
- Heatmap or zone-visit data, if any.
- Audience feedback about shop pop-ups, forced purchases, or pay to progress.

Label every conclusion. A conclusion Claude drew from the repo is `[code path:line]`. A conclusion from the dashboard is `[user]`. A conclusion from reasoning is `[inferred]`.

---

## Common mistakes

- Adding pathways without measuring total revenue per paying user, and crediting each pathway with the full gain.
- Opening the shop on the first failed purchase.
- Auto-opening the currency shop for a paid random item.
- Auto-opening with no cap or no cooldown.
- Placing a paid prompt on a required route, so that progress requires a purchase decision.
- Moving the only free path to a dead end to make room for a paid one.
- Putting a stand on every corner, which turns the map into an advertisement.
- Judging a pathway on one day of data.
- Reading heatmap traffic as purchase intent.
- Showing a "only N left" count that is not enforced on the server.
- Granting a purchase from a prompt or a key press rather than from the `ProcessReceipt` callback.
- Selling a product only on the details page, with no explanation that it is granted on the next join.
- Logging per-player location trails for traffic when zone counts would answer the question.
- Treating the speaker's three-failure rule and its three-to-five estimate as a tested value.

---

## Output Claude should produce

When applying this file, Claude writes the following in its critique and plan:

1. **Pathway map.** One row per product and pathway, using the template in section 9, with each row labeled by evidence type.
2. **Insufficient-funds spec.** The failure count, the "Get more" behavior, the auto-open cap, the cooldown, the close rule, the excluded states (combat, PvP, first session, paid random items), and the smallest-sufficient-pack rule, each with the code location that must change.
3. **Placement recommendations.** Each recommended physical location with the foot-traffic evidence, the required-route check, and the free-path check. Any move that makes a free path less visible is flagged with its trade-off.
4. **Limits check.** The number of pathways per product, with the screen-space and clutter concerns for small screens.
5. **Measurement plan.** Reach, conversion and cost for each pathway, the comparison window, and the keep-or-revert rule.
6. **Questions for the developer.** The values in section 11 that Claude needs before concluding a pathway is safe.
7. **Code pointers.** A pointer to `11-luau-implementation.md` under PurchasePathways and ContextualOffer for the implementation. No Luau code in the critique itself.

Keep the critique plain. Name the motivation state of each pathway, the cost it carries, and the number or signal that would show the pathway is working or failing. Do not describe any pathway as guaranteed to lift sales, and do not repeat the speaker's numbers as though they were measured.
