# Product design templates

**When to read this:** when a new developer product, game pass, consumable, pathway, contextual offer, limited item or price test is being designed or reviewed, when a currency pack ladder needs checking, or when a monetization change needs a log entry. Read 02-pain-point-product-design.md and 03-consumables-and-spend-days.md first for the reasoning behind the fields. Run the economy and policy checks in 12-audit-checklist.md before any template is marked approved.

These are fill-in templates for Claude to produce in its plan and for the developer to complete. Keep the filled copy in the project's monetization notes, not in game code. Every figure in a filled template must have a source label (section 0.2). Blank fields stay blank until they are known. A template with blanks is a draft and cannot be marked approved.

---

## 0. How to use these templates

### 0.1 Rules before filling anything

- Use the price the platform shows, not a remembered one. Prices change, and regional pricing can change what a player pays.
- Use the 28-day spend window for spend-days figures. The 7-day framing in the source transcript is outdated.
- Write the pain in the player's words, from audience feedback or playtest notes, before you pick a product. A product built from a pain that was never observed is a guess, and the template should say so.
- Every product needs a free path, a pathway and a measurement before it is approved.
- Every figure about the economy must be labeled as one of: [code path:line], [user], [inferred], [speaker anecdote], or [design estimate]. A design estimate is a number the designer chose, not a measurement. Keep it visibly separate.

### 0.2 Evidence labels

Use the same labels as the audit (12-audit-checklist.md, section 1.3). Add one more for templates only:

- **[design estimate]** A number chosen by the designer for planning, such as an assumed income rate before telemetry exists. It must be replaced with a measured value once available.

### 0.3 Template index

1. Product Catalog table
2. Product Opportunity card
3. Consumable spec
4. Pass spec
5. Currency pack ladder calculator
6. Pathway map
7. Contextual offer spec
8. Limited drop spec
9. Price test plan
10. Experiment card
11. Monetization change log
12. Worked examples (three illustrative games)
13. Output Claude should produce
14. Common mistakes

---

## 1. Product Catalog table

One row per product or pass that is listed, planned or retired. Keep the table in sync with the code catalog (see 11-luau-implementation.md for the catalog structure; do not paste code here).

### 1.1 Columns

| Column | What to write | Example |
|---|---|---|
| id | The product or pass ID from the platform, or PLANNED-<short-name> for a draft. Never a placeholder in a live row. | 1234567890 (illustrative) |
| name | The name the player sees. Must match the description. | "Base Lock, 24 hours" |
| type | Developer product, game pass, subscription, or limited item. | Developer product |
| price (Robux) | The price the platform shows on the date of the entry, with the date. | 25 (as of 2026-12-01) |
| pain solved | One pain from the taxonomy in 1.2, plus one sentence in the player's words. | Fear of loss: "I don't want people to take my stuff while I'm away." |
| pathways | The IDs from the pathway map (section 6). | P1, P3 |
| economy impact | The sink or source this touches, and the direction. | Sink of 0 currency; changes exposure to PvP loss |
| sales rank | Rank within the product list by sales in the 28-day window, with the window stated. | 2 of 9 (28 days to 2026-12-10) |
| status | Planned, listed, paused, retired. | Listed |
| free path | The free way to get the same benefit, with its time or effort cost. | Free 60-second lock on a 5-minute cooldown |
| owner and review date | Who owns the row and when it is next reviewed. | Monetization lead, 2027-01-15 |

### 1.2 Pain taxonomy

Use one primary pain per product. Secondary pains can be listed but must not inflate the score.

| Pain | Typical product | What the player says |
|---|---|---|
| Effort or grind | Speed boosts, currency packs, skip items | "I don't want to wait and grind." |
| Fear of loss | Protection items, locks, insurance | "I don't want to lose my stuff while I'm away." |
| Missed gain | Multipliers on offline or idle earnings, bonus rewards | "I'm leaving money on the table." |
| Status or flex | Limited cosmetics, rare-looking items | "I don't want to look like a casual." |
| Convenience | Auto-features, shortcuts, storage | "I'm tired of doing this by hand." |
| Social belonging | Team cosmetics, group items | "My friends all have this." |
| Self-expression | Cosmetics, names, trails | "This is how I want to look." |

Pain notes:

- Effort and grind pains are the easiest to create and the easiest to damage the economy with. Gate them behind the economy check (12-audit-checklist.md, E1).
- Fear of loss pains are the easiest to make worse on purpose. Do not manufacture the threat that the product then removes (12-audit-checklist.md, P5).
- Missed-gain pains depend on offline and idle rules. Check the caps first (12-audit-checklist.md, E3).
- Status and flex pains need true scarcity (see section 8) or no scarcity at all.

### 1.3 Sales rank and reading the table

- A row with a high sales rank and a pain that is not in the taxonomy needs a pain review.
- A row with a high price and a low sales rank is a candidate for an anchor or a retire decision, not a price increase.
- Spread the top sellers across pains. Three top sellers that all solve effort will push the game toward grind pressure.
- Speaker anecdote: the top-selling product was the one solving the most visible pain. That is a pattern worth testing, not a rule. Claude does not assume a new consumable will become a best seller; it records the hypothesis and reads the result.

---

## 2. Product Opportunity card

Use this card before any new product is designed. It is a gate: a card with a blank in the pain, evidence or free path section is not ready for design.

| Field | Content |
|---|---|
| Working title | |
| Target player | Who feels the pain. Include the age note: known age signal, or "assume under-13 present". |
| Pain (player words) | The exact words from feedback or playtest. |
| Pain source | Audience feedback (quote and location), playtest (session and date), dashboard (metric and window), or competitor observation (label as competitor observation, not fact). |
| Pain taxonomy | One primary pain from 1.2. |
| Why now | What changed that makes the pain bigger, such as a new mechanic or a new area. |
| Proposed product | One sentence. |
| Type | Consumable, pass, limited item, subscription, contextual offer, or bundle. Use the type rule from section 3.1. |
| Free path | How a non-paying player gets the same benefit, and the time or effort cost in minutes or steps. |
| Free path fairness check | Does the free path stay playable and fair after this product exists? Yes or no, with the reason. |
| Economy check | Minutes-of-play result from the calculator (section 5), and the sink or cap that applies. |
| Pathways | At least one. Link to the pathway map. |
| Retention risk | Which retention metric could move, and in which direction. |
| Policy check | Paid random? Contextual offer? Urgency copy? Age exposure? Each answer must be yes or no. |
| Measurement | Which event or funnel step will show whether the product works. |
| Hypothesis | "If we add [product] at [pathway], then [metric] will move [direction] by [amount] over [window], because [pain]." |
| Kill criterion | The result that means revert. Written now, before launch. |
| Decision | Build, test, park or drop. |
| Reviewer and date | |

### 2.1 Rules for the card

- The pain source must be something observed, not assumed. A competitor's product list is a competitor observation, not evidence that the audience has the pain.
- If the product only works because the free path is worse than it was, mark the free path fairness check "no" and stop.
- If the product is a pass for a repeatable effect, the type field must say why. Repeatable effects default to consumables (03-consumables-and-spend-days.md).
- The hypothesis must name a metric beyond revenue. Revenue alone is not a kill criterion.

---

## 3. Consumable spec

Use this spec for any repeatable or temporary effect. The consumable default is a developer product. A consumable that behaves like a permanent pass is a mistake, and the spec must not allow it.

### 3.1 Type rule

- Repeatable, temporary, timed or stacking effects are developer products.
- Permanent privileges and cosmetics that never expire are passes.
- Any exception needs a written reason in the spec.

Source for the reasoning: the platform's own guidance is that developer products are for items a player buys multiple times, such as potions, temporary power-ups and in-game currency. The speaker's spend-days argument is a related hypothesis, and the research notes say it should be tested, not assumed.

### 3.2 Fields

| Field | Content |
|---|---|
| Product name and id | |
| Benefit | What the player gets, in one line. |
| Duration | Time in real seconds or minutes, and how it is measured. Specify whether it counts only while the player is in the game, or also while offline. |
| Count or amount | If the benefit is a count (charges, uses), state the count. |
| Stacking rule | One of: refresh (buying resets the timer to the full duration), extend (adds the new duration to the remaining time, up to a cap), stack (multiple active copies apply, up to a cap), refuse (cannot buy while active). Choose one and state the cap. |
| Cap | Maximum active time or maximum active copies. Required if stacking is allowed. |
| Offline behavior | Does the effect run while the player is offline? If yes, state the offline cap and whether it counts against the session cap. |
| Interaction with other multipliers | The combined ceiling with passes and events. See 12-audit-checklist.md, E2. |
| Refresh prompt | When the player can see a reminder that the effect is running low or has ended, and what the reminder offers. It must not be a purchase prompt on a timer. |
| UI | Where the active state shows (HUD icon, timer, world indicator), and what it says when it ends. |
| Free path | The free version and its time or effort cost. |
| Sink or source | What the consumable removes or adds to the economy, per hour of active use. |
| Pathways | Link to the pathway map. |
| Price | Robux, date of the price, and its place on the ladder (section 5). |
| Logging | The economy event and attribution fields. |
| Kill switch | How the consumable is turned off without a release. |
| Description | The exact text the player sees. It must match the code. |
| Test cases | Buy once; buy again while active; buy after expiry; buy while offline-eligible; buy during a receipt retry; buy on a fresh profile. |

### 3.3 Offline behavior guidance

- Offline earnings boosts are the most common place where an economy breaks. Set the offline cap before the price.
- The cap must be stated in the description, not only in code.
- An offline effect that raises the cap of an earnings system without a sink is a red flag. Check 12-audit-checklist.md, E3 before approving.
- Speaker anecdote: a 2x offline earnings item was said to need economy compensation. The compensation is the sink and the cap, not the price.

### 3.4 UI and refresh prompt rules

- The refresh prompt is a reminder, not a sale. It shows the time left and an optional, dismissible action.
- Do not show the refresh prompt on join.
- Do not repeat a refresh prompt after a player dismisses it within the same window.
- If the consumable ends during active play, do not interrupt the core action to sell a replacement.

---

## 4. Pass spec

Use this spec for permanent privileges and cosmetics. Passes are one-time purchases, so the spec must reject anything that is actually repeatable.

| Field | Content |
|---|---|
| Pass name and id | |
| Permanent benefit | What the player keeps forever. |
| Why a pass | Why the benefit is permanent and one-time. One sentence. |
| Ownership check | Where UserOwnsGamePassAsync runs, and when (join, first use, after a prompt). |
| Client signal handling | How the prompt finished event triggers a server re-check, and that it does not grant. |
| Failure behavior | What happens when the ownership check fails (retry, cache, no revoke). See 12-audit-checklist.md, R12. |
| Free path | Whether the benefit can be earned without the pass, and at what cost. If the benefit is a convenience, state the free equivalent. |
| Power effect | If the benefit affects power or income, its cap and its share of the economy. |
| Description | The exact text. Must match the benefit in code. |
| Listed status | Listed on the platform or not. A pass that is not listed does not appear outside the game. |
| Regional pricing | Whether the price is managed by the platform, and the price read path. |
| Pathways | Link to the pathway map. |
| Sales rank | 28-day window. |
| Retention check | Whether the pass raised spend days or Robux per user while playtime moved. |
| Kill switch | Whether the benefit can be switched off in an incident. A switched-off pass benefit must not revoke a paid pass without a documented decision. |

### 4.1 Pass rules

- A pass that is repeatable is a catalog error (see 12-audit-checklist.md, R13). Move it to a consumable spec.
- A permanent power pass needs the same economy check as a consumable. Permanent power is still power.
- Cosmetic passes are usually the lowest-risk passes. Their risk is status pressure on minors, so check the limited and urgency rules first (section 8).

---

## 5. Currency pack ladder calculator

Use this calculator for every currency pack, and for every consumable tier that sells more or less of the same thing at different prices. The output tells the designer whether a tier is a fair anchor or an economy break.

### 5.1 Inputs

- **Stage.** Name the progression stage. Use at least early, mid and late. If the game has no stages, use "start", "first hour" and "steady state".
- **Income per active minute at stage.** The currency a median active, non-paying player earns per minute at that stage. Use telemetry if available. If not, write the number and label it [design estimate].
- **Next major goal at stage.** The cost of the next meaningful unlock or upgrade. Name it.
- **Packs.** For each pack: its name, its Robux price on the date, and its currency amount.

### 5.2 Formulas

Write these into the sheet exactly, so every ladder uses the same arithmetic.

1. **Currency per Robux** = pack amount / Robux price.
2. **Value index** = currency per Robux of this pack / currency per Robux of the smallest pack. The smallest pack is 1.00.
3. **Bonus percent** = (value index minus 1) multiplied by 100.
4. **Minutes-of-play equivalent** = pack amount / income per active minute at stage.
5. **Minutes per Robux** = minutes-of-play equivalent / Robux price.
6. **Percent of next goal** = pack amount / next major goal cost, multiplied by 100.
7. **Adjacent value jump** = value index of this pack / value index of the previous pack. Read it as a ratio.

### 5.3 Flags

These flags are Claude's default review triggers. They are not benchmarks and not platform rules. Change them only with telemetry, and log the change.

- **Minutes flag.** Minutes-of-play equivalent above about 30 at early or mid stage. This flags a pack that buys a large share of early progression. The early-stage threshold is the most sensitive because it is where a new player decides whether to stay.
- **Goal skip flag.** Percent of next goal above 100. One purchase skips the next major goal. Allowed only when the goal is labeled as a late-stage or optional unlock.
- **Jump flag.** Adjacent value jump above 1.5. A large jump between two tiers pulls players to the larger one and makes the smaller one look like a trap. Allowed only when the larger tier is a labeled anchor that is meant to be ignored by most players.
- **Flat ladder flag.** Value index identical across all tiers. A flat ladder gives no reason to buy the bigger pack. It is not an economy break, but it is a design gap.
- **Inversion flag.** A bigger pack gives a lower value index than a smaller one. Always an error unless it is a deliberate promotion with a written reason.

### 5.4 Output row format

For each pack, write one row of the output:

| Stage | Pack | Robux | Amount | Currency per Robux | Value index | Bonus % | Minutes-of-play | Minutes per Robux | % of next goal | Flags |
|---|---|---|---|---|---|---|---|---|---|---|

Write the flags as short codes: MIN, GOAL, JUMP, FLAT, INV. An empty flag column means no flag at that stage.

### 5.5 Reading the output

- A flag is a review trigger. It does not by itself reject the pack. Write a justification or change the pack.
- Fix the flag in order: first the economy (cap, sink, stage gate), then the price, then the amount. Changing the price first hides the economy problem.
- Check every stage. A pack that is fine at late stage can be a break at early stage.
- Record the calculator result in the product's spec and the change log.

### 5.6 Common fixes for flagged packs

- Gate the pack behind a stage so new players do not see it.
- Reduce the amount in the largest pack, not the price, if the goal is to remove the break.
- Add a sink to the currency at the same time as the pack, so the new supply is absorbed.
- Keep the anchor (the largest pack) but label it as a bundle for players who already buy, so it does not become the default.
- Replace a cheap large pack with a time-limited bundle that is clearly labeled. Be careful: the bundle must still pass the calculator and the limited spec.

---

## 6. Pathway map

A pathway is a place or moment where a player can buy a product. The map shows every product and every pathway, so a designer can see coverage, overlap and missing pathways.

### 6.1 Pathway register

| Pathway id | Location | Type | Trigger | Product(s) | Attribution value | Status |
|---|---|---|---|---|---|---|
| P1 | HUD shop icon | UI | Player taps the shop icon | all | shop_hud | |
| P2 | Currency display plus icon | UI | Player taps the plus next to the currency | currency packs | currency_plus | |
| P3 | Base entrance pad | Physical, POI | Player walks onto the pad | 24-hour lock | poi_base_entry | |
| P4 | Failed purchase | Contextual | Player lacks currency for an item, after N failures | currency packs | fail_auto | |
| P5 | Offline collect pad | Contextual, POI | Player walks onto the collect pad with offline earnings | 2x offline | poi_collect | |
| P6 | Post-purchase feedback | Confirmation | Server confirms a purchase | any | post_buy | |
| P7 | Outside-game details page | External | Player buys from the platform page | selected products | external | |

Fill each row. Status is one of: planned, live, retired.

### 6.2 Pathway rules

- Every product has at least one pathway. A product with no pathway is not sellable in practice and the audit flags it (12-audit-checklist.md, P1).
- Physical pathways (points of interest) are placed where the player already goes. Do not put a paid pathway on the only route to the free option.
- Automatic pathways (failed purchase, collect pad) are capped. Record the cap in the pathway row and in the contextual offer spec (section 7).
- More pathways are not automatically better. Each new pathway costs screen space and attention. Record the reason for each pathway in the register. The speaker's claim that more pathways improve sales is an anecdote about one game, and it needs an attribution test before a new pathway is kept.
- Every pathway must carry an attribution value, so the measurement can separate them.

### 6.3 Coverage check

- Count products with zero live pathways. Each one is a finding.
- Count pathways with zero products. Each one is clutter.
- Check each pathway for the free-path reference: is the free option visible from the same place?

---

## 7. Contextual offer spec

A contextual offer is shown when a player is at a point of need: a failed purchase, a collect pad, a blocked action, the end of a round. It is the highest-risk pathway for pressure, so this spec is mandatory before any offer goes live.

| Field | Content |
|---|---|
| Offer id | |
| Trigger | The exact event that makes the offer appear. Name the code event. |
| Point of need | What the player is trying to do, and why this product helps. |
| Frequency cap per session | Maximum offers of this type in one session. Default: 3 for failed-purchase shop opens (speaker anecdote, uncertain), 1 for most other offers. |
| Cooldown | Minimum time between offers of this type. Default: 10 minutes for any offer type that repeats in a session. |
| Exclusions | Conditions that stop the offer: fresh profile in its first session, active timer, cutscene, the first N minutes of play, a player who declined this offer in the last cooldown window, and any case where the age signal says a minor or where no age signal exists and the offer uses urgency copy. |
| Dismiss behavior | The close action, and what happens after it. A dismissed offer does not reappear in the same window. |
| Copy | The exact text, with no urgency or shame language. |
| Price source | Read from the price API (12-audit-checklist.md, X1). |
| Free alternative | The free route visible on the same screen. |
| Pathway id | The pathway register id. |
| Attribution | The attribution value and the funnel steps. |
| Measurement | Open rate, purchase rate, dismiss rate, and the retention metrics for players who saw the offer versus those who did not. |
| Kill switch | How the offer is turned off without a release. |
| Read date | When the offer is reviewed. |

### 7.1 Cap rules

- Caps are enforced in code, not only described in the spec.
- A cap of zero is valid. Some offers should be disabled for a given audience.
- Never show an offer on join. Never show an offer in the first interaction of a fresh profile.
- Never show an offer on a timer that interrupts active play.
- If the player declines, the offer stops for the cooldown. Do not reword and reshow it as a second offer.

### 7.2 Contextual offer checks

- The trigger must be a real event. A "random" offer that fires on a timer is not contextual; it is an interruption.
- A failed purchase is a reasonable trigger, with the first failure showing only the error. Speaker anecdote: the speaker said the shop should not open on the first failure because it hurts playtime, and that the third failure opened it. The count is uncertain. Keep it as a default and test it.
- The offer should not be the only way forward. If it is, the free path is a gate, and the audit fails it (12-audit-checklist.md, G3).

---

## 8. Limited drop spec

A limited drop sells scarcity, which is a real design lever when it is true and a deceptive practice when it is not. Use this spec for any limited item, limited bundle or timed exclusive. A limited that fails any rule in section 8.2 cannot be approved.

| Field | Content |
|---|---|
| Item id and name | |
| Stock total | The number of copies. Must be the number the server enforces. |
| Global counter | Where the counter is stored, and that it is shared across all servers. |
| Decrement rule | Decremented only on a successful, idempotent grant. A failed grant does not decrement. |
| Display | The exact text: "X left" or "sold out". Read from the server state at display time, with the read time. |
| Start date | Server time at which the drop becomes available. |
| End date | Server time at which the drop ends. Stored on the server. |
| Countdown behavior | Read from server time. Does not reset on rejoin. |
| Sold-out behavior | What the player sees, and whether the item is reoffered (and under what rules). |
| Restock | Yes or no. If yes, the rule and the changelog entry. |
| Price | Robux, date, and its place in the ladder if it is part of one. |
| Target audience note | Whether the age signal is known. If not, the urgency copy is disabled (see 8.2). |
| Free path | Whether a free equivalent exists, or the item is cosmetic-only with no power. |
| Economy impact | None, or the power and sink effect. |
| Pathways | Link to the pathway map. |
| Measurement | Sales by window, sold-out time, and retention of players who did and did not buy. |
| Kill switch | How the drop is stopped in an incident. |

### 8.1 Honesty rules

- A "X left" count that is not enforced on the server is fake. It is a misleading item description and deceptive pressure, and it fails the audit as a Blocker.
- A countdown that resets on rejoin to repeat urgency is fake.
- A sold-out item is shown as sold out. Silent reoffer at a higher price is a failure.
- The speaker's "only 100 of these for sale" and "only 150 antennas" framing is only acceptable when the count is real and enforced on every server.
- Status is a legitimate pain. The status appeal must not depend on a fake scarcity signal.

### 8.2 Policy rules for limiteds

- With no age signal, use descriptive copy: what the item is and its status. Do not use countdown or fear-of-missing-out copy.
- Do not use urgency aimed at a young audience. The default assumption is that a young audience is present.
- Keep the stock total and the end date in the public item description if the game shows them.

### 8.3 Economy rules for limiteds

- A limited that grants power is a power pass with urgency. Apply the power and economy checks (section 4.1 and 12-audit-checklist.md, E-group).
- A cosmetic limited has lower economy risk but still carries status pressure. Apply the policy rules.

---

## 9. Price test plan

A price test changes what a player sees and pays. It must be planned, logged and fair. Use this plan for any price change, bundle reprice, managed pricing test or ladder change.

| Field | Content |
|---|---|
| Test id and name | |
| Product or ladder under test | Product ids and the current price. |
| Hypothesis | "If the price of [product] changes from [A] to [B], then [metric] moves [direction] by [amount] over [window], because [reason]." |
| Price read path | Confirm the displayed price comes from the price API, not a hard-coded label. See 12-audit-checklist.md, X1. |
| Grant keying | Confirm the grant uses the product id, not the price. See 12-audit-checklist.md, X4. |
| Test design | Whether the test is platform-managed (price optimization or regional) or manual. Manual tests change price across the whole audience at a date. |
| Audience split | If the platform splits the audience, record the split and its rules. Do not hand-split the audience by a feature the player cannot see. |
| Fairness | Confirm no player is treated worse in the game for seeing a higher price. Confirm the displayed price equals the charged price. |
| Start and end date | Server-date-based window, with a minimum length set by the expected transaction volume. |
| Metrics | Revenue, paying users, conversion, ARPPU, ARPDAU, spend days, Robux per user, and retention (D1, D7), playtime and first-play bounce. |
| Guardrails | The retention threshold that stops the test early (see the experiment card, section 10). |
| Kill criterion | The result that means revert. |
| Read date | When the result is read. Dashboards generally update within about 24 hours, sometimes up to three days early in a launch (speaker anecdote, and the dashboards may lag). Wait for the window to close before concluding. |
| Result and decision | Keep, revert or extend. |
| Log entry | The change log (section 11). |

### 9.1 Price test rules

- Do not run a price test on a product that is part of a limited drop in the same window. Two changes confound each other.
- Do not run a price test during a launch week without a baseline. Launch weeks are noisy.
- A price increase on a grind pain needs the minutes-of-play check first (section 5). A price decrease on a cheap pack needs the same check, because a lower price can break the economy as easily as a higher one.
- Platform price optimization eligibility has a transaction threshold, and the threshold has changed over time. Check the current docs before planning around it.

---

## 10. Experiment card

Use this card for every monetization change, including new products, price tests and placement changes. It forces the hypothesis, the evidence and the revert rule to be written before the change ships. The loop is research, hypothesis, launch, check, keep or revert. Check results on the whole picture, not only Robux.

| Field | Content |
|---|---|
| Experiment id and name | |
| Hypothesis | One sentence in the form: "If [change], then [metric] moves [direction] by [amount] over [window], because [pain or mechanism]." |
| Evidence source 1 | One of: audience feedback, playtest, dashboard metric, competitor observation (label it as observation). Quote, date, location. |
| Evidence source 2 | A second, independent source. Different from source 1. |
| Evidence source 3 | A third source, such as the onboarding funnel, new-user first-session retention, or a second dashboard metric. |
| Primary metric | The one metric that decides keep or revert. Usually one of: paying-user conversion, ARPDAU, spend days per user, Robux per user. |
| Guardrail metrics | D1 retention, D7 retention, playtime, first-play bounce, PTR, play days, and the session time for new players. Each with a threshold. |
| Thresholds | The exact change in each guardrail that triggers revert. Write them before launch. |
| Baseline window | The dates and the length of the window before the change. |
| Read date | The date the result will be read. Must be after the window closes. |
| Keep rule | When to keep, written now. |
| Revert rule | When to revert, written now. |
| Free path check | Confirm the free path remains fair (12-audit-checklist.md, G3). |
| Economy check | The minutes-of-play and sink effect (section 5). |
| Policy check | Paid random, contextual, urgency, age exposure. Each yes or no. |
| Result | Filled at read date. |
| Decision | Keep, revert or extend. |
| Learning | One sentence on what the result means for the next experiment. |

### 10.1 Evidence rules

- Three sources means three different kinds of evidence. Two dashboard figures are one source.
- A competitor's product list is an observation. It is not evidence that the audience wants the product.
- A speaker's anecdote can start a hypothesis. It cannot be one of the three sources.
- Use the 28-day spend window and state it. Use D1 and D7 retention, and playtime, as guardrails. Record the date range for every figure.

### 10.2 Keep and revert rules

- Keep only if the primary metric moved in the hypothesis direction and no guardrail crossed its threshold.
- Revert if any guardrail crosses its threshold, even when revenue went up. A guardrail regression is a sign the change cost the game something that revenue does not show.
- Extend only if the window was too short for the expected volume. Write the new read date and the reason. Do not extend to rescue a result.
- If the result is inconclusive, revert the change, record that the test was inconclusive, and state what data would settle it.

### 10.3 Reading dashboards

- Dashboards generally update within about a day. New games can take longer. Do not read a result before the window closes.
- A rising revenue figure with a falling playtime figure is a warning, not a win.
- High ARPPU with low ARPDAU means a small group of players pays. That is a finding. Record it and check retention for the non-paying majority.

---

## 11. Monetization change log

One row per change that reaches players. The log is the memory of the monetization work. Without it, the team cannot tell which change caused which result.

| Date | Change | Type (new product, price, pathway, consumable, pass, limited, offer, policy fix, bug fix) | Items affected | Experiment id | Owner | Baseline window | Read date | Result | Decision (keep, revert, extend) | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | |

### 11.1 Log rules

- Write the row on the day the change ships, not after.
- A bug fix that changes what a player gets must be logged as a change, not as a fix.
- A revert is a change. Log it.
- Include the audit score before and after when the change addressed an audit finding (12-audit-checklist.md, section 4).
- Keep the log in the project, in a file the team reads. Do not keep it only in chat.

---

## 12. Worked examples (illustrative, invented games)

The three examples below are illustrative. The game names, numbers, product IDs, prices and audience figures are invented for teaching. They are not real games, they are not data from any real Roblox experience, and they must not be quoted as facts. Each example shows how the templates fit together for one genre.

### 12.1 Example A: "Vault Raiders" (illustrative PvP base-stealing game)

**Scenario.** Players gather currency in an open world and can steal from other players' bases. A base lock stops theft. The free lock is short and has a cooldown. The team wants a paid option that protects a base for longer.

**Evidence (illustrative).**
- Audience feedback quote, illustrative: "I keep getting robbed while I'm asleep." (source: a feedback thread, dated)
- Playtest note, illustrative: three of five new testers did not know the free lock existed.
- Dashboard, illustrative: spend days per user is low; PTR and first-play bounce are the weakest signals.

**Product Opportunity card (filled).**

| Field | Content |
|---|---|
| Working title | Long Base Lock |
| Target player | Players who build a base and log off for long periods. Age signal: none. Assume under-13 present. |
| Pain (player words) | "I keep getting robbed while I'm away." |
| Pain source | Audience feedback thread (illustrative), playtest notes (illustrative). |
| Pain taxonomy | Fear of loss. |
| Why now | A new raid mechanic was added last release. |
| Proposed product | A 24-hour base lock as a developer product, with the free 60-second lock unchanged. |
| Type | Consumable (developer product). Repeatable and timed, so not a pass. |
| Free path | Free 60-second lock on a 5-minute cooldown. Time cost: about 5 minutes of waiting per 60 seconds of protection, if the player stays at base. |
| Free path fairness check | Yes. The free lock is unchanged, and the raid mechanic is not made worse in the same release. |
| Economy check | No currency sink or source. Changes exposure to raid loss. Check the raid loss rate in the telemetry before the change. |
| Pathways | P3 (base entrance pad), P1 (HUD shop). |
| Retention risk | Playtime could fall if players stop raiding to avoid frustration. Watch playtime and first-play bounce. |
| Policy check | Paid random: no. Contextual: no (the pad is physical and player-initiated). Urgency copy: no. Age exposure: assume present, so the copy is descriptive only. |
| Measurement | Economy event with IAP transaction type on each grant. Funnel step at the pad. |
| Hypothesis | If the 24-hour lock is sold at the base entrance, then paying-user conversion rises by an amount to be set after baseline, over 28 days, because fear of loss is the player's pain. |
| Kill criterion | Revert if D1 or first-play bounce moves against threshold, or if playtime falls beyond threshold. |
| Decision | Test. |

**Catalog rows (illustrative).**

| id | name | type | price | pain | pathways | economy impact | sales rank | status | free path |
|---|---|---|---|---|---|---|---|---|---|
| 1000001 (illustrative) | Base Lock, 24 hours | Developer product | 25 (illustrative, 2026-12-01) | Fear of loss | P1, P3 | Exposure to raid loss | 2 of 4 (28 days) | Listed | Free 60-second lock, 5-minute cooldown |
| 1000002 (illustrative) | Cash pack, small | Developer product | 25 (illustrative) | Effort | P1, P2, P4 | Source of currency | 1 of 4 (28 days) | Listed | Earn currency by raiding |

**Currency pack ladder (illustrative).** The early stage income is a design estimate: 20 cash per active minute. The next major goal is a base upgrade costing 3,000 cash.

| Stage | Pack | Robux | Amount | Currency per Robux | Value index | Bonus % | Minutes-of-play | Minutes per Robux | % of next goal | Flags |
|---|---|---|---|---|---|---|---|---|---|---|
| Early | Small | 25 | 500 | 20.00 | 1.00 | 0 | 25 | 1.00 | 16.7 | |
| Early | Medium | 75 | 1,600 | 21.33 | 1.07 | 7 | 80 | 1.07 | 53.3 | MIN |
| Early | Large | 200 | 5,000 | 25.00 | 1.25 | 25 | 250 | 1.25 | 166.7 | MIN, GOAL |

Reading the example: the medium pack is near the minutes flag at early stage, because 80 minutes of early income is a large share of progression. The large pack skips the base upgrade in one purchase and buys 250 minutes of early income. Both flags point to the same fix: the large pack should be gated to the mid stage, or its amount reduced, and the sink on cash should be checked before the price changes.

**Pathway map (illustrative).** P1 HUD shop, P2 plus icon by currency, P3 base entrance pad (POI), P4 failed purchase on a raid action, capped. The base lock pathway is P3 only, so it is placed where the player enters the base. The free lock stays in the same place on the same screen.

**Experiment card (illustrative).**

| Field | Content |
|---|---|
| Hypothesis | If the 24-hour lock is sold at the base entrance, then paying-user conversion rises over 28 days, because fear of loss is the pain. |
| Evidence 1 | Audience feedback quote (illustrative). |
| Evidence 2 | Playtest notes: testers did not see the free lock (illustrative). |
| Evidence 3 | New-user first-session retention for players who log off with a base (illustrative). |
| Primary metric | Paying-user conversion, 28-day window. |
| Guardrails | D1 retention, first-play bounce, playtime per session for new players. |
| Thresholds | Revert if D1 falls by more than the agreed margin, or if first-play bounce rises by the agreed margin, or if new-player playtime falls by the agreed margin. The margins are set by the team before launch. |
| Baseline window | The 28 days before the change. |
| Read date | After the 28-day window closes. |
| Keep rule | Keep if conversion rises and no guardrail crosses threshold. |
| Revert rule | Revert if any guardrail crosses threshold. |

Speaker anecdote, for context only: a 24-hour base lock sold at the base entrance is said by the speaker to have become a top seller quickly. That is one game's claim. Vault Raiders must test it on its own data.

### 12.2 Example B: "Gear Foundry" (illustrative idle or incremental game)

**Scenario.** Players produce gears over time, including while offline. Offline earnings are capped. The team wants a paid boost to offline earnings, and wants a currency ladder that is not a break.

**Evidence (illustrative).**
- Dashboard, illustrative: Robux spent per user is low; spend days per user is flat.
- Playtest note, illustrative: players log off with the offline cap full and never return to collect.
- Audience feedback, illustrative: "The offline cap is too small to bother."

**Product Opportunity card (filled, condensed).**

| Field | Content |
|---|---|
| Working title | Offline Boost, 2 hours |
| Target player | Players who log off often. Age signal: none. Assume under-13 present. |
| Pain (player words) | "I'm leaving money on the table." |
| Pain source | Playtest note and audience feedback (both illustrative). |
| Pain taxonomy | Missed gain. |
| Proposed product | A 2x offline earnings consumable with a 2-hour duration, plus the existing 8-hour offline cap. |
| Type | Consumable. A permanent 2x offline pass would be a power pass with no sink, and is rejected by the type rule. |
| Free path | The offline cap is 8 hours at 1x. The free path is to collect more often. Time cost: a return visit every 8 hours. |
| Free path fairness check | Yes, if the free offline cap is not reduced in the same release. |
| Economy check | Offline earnings at 2x for 2 hours, with the 8-hour cap, has a computed ceiling of earnings. Confirm that the sink absorbs it. |
| Pathways | P5 (offline collect pad, POI), P1 (HUD). |
| Retention risk | Players who buy the boost and log off may return less often. Watch D7 and sessions per day. |
| Policy check | Contextual offer at the collect pad, capped to one per session. No urgency copy. Age exposure assumed present. |

**Consumable spec (illustrative, condensed).**

| Field | Content |
|---|---|
| Benefit | 2x offline earnings. |
| Duration | 2 hours, counted only while the boost is consumed by offline time. Offline time counts against the duration until the duration ends. |
| Stacking rule | Extend, capped at 8 hours of active boost. |
| Offline behavior | Runs while offline. Offline cap stays 8 hours. |
| Interaction | Combined ceiling is the 8-hour offline cap times 2 for the boost. No further multipliers apply to offline earnings. |
| Refresh prompt | On return, shows the boost remaining. No purchase prompt on return. |
| Description | "Doubles offline earnings for 2 hours, up to 8 hours total. Stacks up to the cap." (must match code) |

**Currency pack ladder (illustrative).** Early stage income is a design estimate of 40 coins per active minute. Mid stage is measured as 400 coins per active minute from telemetry (illustrative). The next major goal at mid stage is a 9,000-coin upgrade.

| Stage | Pack | Robux | Amount | Currency per Robux | Value index | Bonus % | Minutes-of-play | Minutes per Robux | % of next goal | Flags |
|---|---|---|---|---|---|---|---|---|---|---|
| Early | Small | 49 | 1,000 | 20.41 | 1.00 | 0 | 25 | 0.51 | 11.1 | |
| Early | Medium | 99 | 2,400 | 24.24 | 1.19 | 19 | 60 | 0.61 | 26.7 | MIN |
| Early | Large | 199 | 5,500 | 27.64 | 1.35 | 35 | 137.5 | 0.69 | 61.1 | MIN |
| Early | Jumbo | 499 | 15,000 | 30.06 | 1.47 | 47 | 375 | 0.75 | 166.7 | MIN, GOAL |
| Mid | Small | 49 | 1,000 | 20.41 | 1.00 | 0 | 2.5 | 0.05 | 11.1 | |
| Mid | Jumbo | 499 | 15,000 | 30.06 | 1.47 | 47 | 37.5 | 0.08 | 166.7 | MIN, GOAL |

Reading the example: the next major goal is the same 9,000-coin upgrade at both stages, so the percent column is comparable across rows. At early stage the medium and large packs are flagged for minutes, and the jumbo pack buys 375 minutes of early income and skips the upgrade in one purchase. At mid stage the small pack is cheap in minutes, but the jumbo still buys 37.5 minutes and still skips the upgrade. Gating the jumbo pack to mid stage clears the early flags only. The mid-stage flags remain, so the fix is to reduce the jumbo's amount or relabel it as a late-game anchor, and to check the coin sink before the price changes. Changing the Robux price first would hide the problem. The jump from small to medium is 1.19, under the jump flag.

**Experiment card (illustrative).**

| Field | Content |
|---|---|
| Hypothesis | If the 2x offline boost is sold as a 2-hour consumable at the collect pad, then paying-user conversion rises over 28 days, and D7 and sessions per day do not fall beyond threshold. |
| Evidence 1 | Playtest note about the cap being full at log-off (illustrative). |
| Evidence 2 | Audience feedback (illustrative). |
| Evidence 3 | Competitor observation: a similar idle game sells a similar boost as a consumable. Labeled as observation, not as proof that the audience will buy. |
| Primary metric | Paying-user conversion over 28 days. |
| Guardrails | D7 retention, sessions per day, playtime per session, and the offline earnings share of total earnings (if the share rises sharply, the sink check fails). |
| Revert rule | Revert if D7 falls beyond threshold, or if the offline share of earnings exceeds the design limit. |
| Policy check | Contextual offer capped at one per session with a cooldown. No urgency. |

**Pathway and offer note.** The collect pad is the point of need. The offer appears only when the player is at the pad and has a full offline cap. It is not shown on join. It is not shown more than once per session.

### 12.3 Example C: "Plank Rush" (illustrative obby or round-based game)

**Scenario.** Players climb an obstacle course with checkpoints, and rounds end with a reward screen. Players who fall lose time. The game is aimed at a young audience. The team wants a skip-style product and a cosmetic limited, and it must not make the free path worse or add pressure.

**Evidence (illustrative).**
- Playtest note, illustrative: new players fall repeatedly at one stage and leave.
- Dashboard, illustrative: first-play bounce is the weakest signal.
- Audience feedback, illustrative: "The hard part is frustrating, not fun."

**Important design note.** The first-play bounce is the weakest signal. A paid skip at that stage can look like a revenue win while it deepens the bounce problem for free players, who are most of the audience. The first fix is the stage design, not a product. The product check below is therefore a "not yet" decision, which is a valid outcome of the card.

**Product Opportunity card (filled, condensed).**

| Field | Content |
|---|---|
| Working title | Checkpoint Skip (consumable) |
| Target player | Young players who fail the hard stage. Age signal: none. Assume under-13 present. |
| Pain (player words) | "I keep falling here." |
| Pain taxonomy | Effort or grind. |
| Proposed product | A checkpoint skip that moves the player one stage forward, once per use. |
| Type | Consumable (per use). Not a pass, because each use is one-off. |
| Free path | Practice the stage, and the stage's checkpoint remains free. Time cost: unknown until telemetry exists; label as unknown. |
| Free path fairness check | Not yet. The stage is the bounce problem, so the free path is not fair until the stage is fixed. |
| Economy check | Not applicable to currency, but a skip removes a progression gate for the player. Check the gate's purpose. |
| Pathways | A checkpoint pad at spawn (POI). Not on the stage itself. |
| Retention risk | High. A skip at a hard gate can reduce practice and raise D1 risk. Watch D1 and first-play bounce. |
| Policy check | Young audience assumed. Contextual offer must not show on the first fall, and no urgency copy. |
| Decision | Park. Fix the stage first. Re-open the card after the first-play bounce moves. |

**Why the decision is "park".** The card shows a pain (falling), a free path that is not fair yet, and a retention risk that is high. A skip sold at the moment of frustration would be a manufactured-relief pattern in the sense of 12-audit-checklist.md, P5, and it would be sold to an audience where the policy checks assume children are present. The correct next step is a design change to the stage, logged as an experiment, with the first-play bounce as the primary metric.

**Limited drop (illustrative).** A seasonal trail is offered for two weeks. It is cosmetic. Its end date is stored on the server and read from server time. Its counter is global, and stock is set to a finite total that the server enforces. The item description states the end date. The copy is descriptive, not urgent, because the audience assumption includes young players. The seasonal trail is the only limited in this game for now.

| Field | Content |
|---|---|
| Item id and name | 2000001 (illustrative), Seasonal Trail |
| Stock total | 5,000 (illustrative), enforced by a global counter |
| Decrement rule | On a successful, idempotent grant only |
| Display | "Available until [server date]" and a stock line that reads from the server at display time |
| End date | Server time, stored on the server |
| Sold-out behavior | Shown as sold out. Not reoffered in the same season. |
| Policy | No urgency copy. Descriptive only. Age assumption applied. |
| Economy impact | None. Cosmetic. |
| Pathways | P1 (HUD shop), P6 (post-purchase feedback) |

**VIP pass (illustrative).** A permanent pass gives a cosmetic trail and a name color. It has no power effect, so it has low economy risk. It is listed. Its ownership check runs on join and after a purchase in session. It does not appear on any contextual offer. Its free path is the seasonal trail for some players, but the pass is not the only way to a visible trail, so the free path check passes.

---

## 13. Output Claude should produce

When these templates are applied to a game, Claude produces:

1. A filled product catalog table for the game's current products, with every figure labeled.
2. One product opportunity card for each proposed product, with a kill criterion, or a park or drop decision with a reason.
3. A consumable spec or pass spec for each product, with the type rule checked.
4. A pack ladder calculator output for each currency or consumable ladder, with flags and the fix for each flag.
5. A pathway map that shows coverage and attribution for every product.
6. A contextual offer spec for each automatic offer, with caps and cooldowns.
7. A limited drop spec for each limited, with the server-enforcement evidence.
8. A price test plan for each price change, with the read path and grant keying verified.
9. An experiment card for each change, with three evidence sources, guardrails and a revert rule written before launch.
10. A change log entry for each change that reaches players.

Claude does not produce these outputs as final until the 12-audit-checklist.md Blockers that touch the product are passed. Claude does not produce Luau in these outputs. For code, point to 11-luau-implementation.md after the developer approves the plan.

---

## 14. Common mistakes

- **Filling a template from memory.** Prices, windows and counts change. Read the current value and label its date.
- **Using the 7-day spend framing.** The window is 28 days. Spend days is an important signal, not one of the most important ones.
- **Writing a pain that was never observed.** A pain must come from audience feedback, playtest or dashboard evidence, or the card says it is a hypothesis.
- **Choosing a pass for a repeatable effect.** A pass is permanent. Repeatable effects are consumables.
- **Skipping the free path.** Every card needs a free path and a fairness check.
- **Setting a price before the minutes check.** Run the calculator first. The price is the last thing to change.
- **Leaving a flag unexplained.** Each flag needs a justification or a fix in the spec.
- **Treating a speaker anecdote as evidence.** Use it to write a hypothesis, then test it.
- **Writing a fake countdown or stock count.** It is a Blocker, not a campaign tactic.
- **Putting a paid pathway on the only route to the free option.** The free option must stay visible and reachable.
- **Writing a kill criterion after the launch.** The revert rule must exist before the change ships.
- **Keeping a change on revenue alone.** Revenue is one metric. Retention and playtime decide the keep.
- **Forgetting the log.** A change without a log row cannot be learned from.
- **Copying another game's product.** A product that works in one game may not fit another. Test it in this game's data. Roblox deprioritizes non-unique experiences, so a clone is not a substitute for a designed product.
- **Filling the worked examples with real game names or real numbers.** The examples in section 12 are invented. Do not present them as data.
