# Measuring monetization: dashboards, instrumentation and diagnostics

**When to read this:** Read this when a developer asks why revenue is or is not moving, when Claude is asked to diagnose a monetization problem, when a monetization change needs telemetry, or when the repo has purchase or economy logging to review. Read it with `09-experiment-loop-and-guardrails.md` for how to judge a change, and with `11-luau-implementation.md` for the code that emits the events (the MonetizationTelemetry module is described there, not here).

This file covers four things:

1. What the developer's dashboards show, and how to read them.
2. What telemetry the repo should emit so that purchases can be traced from a prompt to a grant to a currency balance.
3. A diagnostics table that maps symptoms to likely causes, evidence and a first move.
4. What to ask the developer for, and what Claude should produce.

Claude does not have dashboard access. Every number in a dashboard reaches Claude only if the developer pastes it. Label every number with its source: [user dashboard, date range], [code path:line], [inferred], or [speaker anecdote].

---

## 1. What the dashboards show

### Monetization > Overview

The Monetization Overview in Creator Hub shows the core revenue metrics. The definitions Claude should use:

| Metric | Definition | Reads as |
|---|---|---|
| Revenue | Money earned from the experience's purchases in the period | The top line. It does not show whether the revenue is healthy. |
| Paying users | Users who purchased in the period | How many players paid at all |
| Conversion | Paying users divided by DAU | Share of daily active users who paid |
| ARPPU | Revenue divided by paying users | Average revenue per paying user |
| ARPDAU | Revenue divided by DAU | Average revenue per active user per day |

**Identity to use when reconciling numbers:** ARPDAU equals conversion multiplied by ARPPU, because revenue divided by DAU equals (paying users divided by DAU) times (revenue divided by paying users). If a developer's numbers do not satisfy this identity, the periods, the user definitions, or the revenue units (Robux versus local currency) differ. Find out which before reasoning from the numbers.

### How to read the three ratios together

- **High ARPPU, low ARPDAU.** Revenue comes from a small subset of players. Most players do not pay. This pattern is common in games with a single high-tier product. It is a risk: the game depends on a few buyers, and the free players see pay-to-win pressure. Check whether conversion can be raised without raising ARPPU, and check the non-payer guardrails in `09-experiment-loop-and-guardrails.md`.
- **Low conversion, normal ARPPU.** The players who buy, buy at a normal rate, but too few players reach the purchase. The problem is usually visibility, timing or pain, not price. Check the pathways (`04-purchase-pathways-and-placement.md`).
- **Normal conversion, low ARPPU.** Many players buy, but cheap. The price ladder may be missing a higher tier, or the consumables do not solve a strong enough pain. The speaker's own fix was adding +30 and +100 speed tiers above the +10 best seller (Video A, step 1). This is an anecdote, but the mechanism (a higher tier for the players who want more) is common.
- **Low conversion and low ARPPU.** The product set does not solve a pain the players feel, and the purchase is not visible. Start with the pain (`02-pain-point-product-design.md`), not the price.

These readings are heuristics. The right comparison is the game's own baseline over the same weekdays, not a benchmark taken from elsewhere. Claude should not quote an industry "good conversion" figure; none is verified in the research notes.

### Product sales, sorted

The speaker's first step is to open the top products and sort by sales, descending (Video A, step 1). This is the single most useful view for product design. Ask the developer for:

- The product name, product id, price and the sales count for each product, for the period, sorted by sales.
- Whether "sales" in the view is a count of purchases or a Robux amount. The sort can differ. Ask which one they used. The speaker does not say.
- The rank change for each product, compared with the previous period, if the dashboard shows it.

Use the sorted list to answer three questions:

1. Which pain is the market paying to solve (the top product is the strongest signal of a pain)?
2. Is there a tier gap (a best seller at the bottom of the price range, with no higher tier)?
3. Is there a product that sells well but has no consumable equivalent, so it is a durable being bought as a one-off?

Caution: a bestseller is not automatically healthy. The speaker's best-selling pain products (speed, protection) all touched the economy or fairness. A bestseller that worsens playtime or D1 is a problem. See `09-experiment-loop-and-guardrails.md` section 8.

### Newer dimensions

The research notes list newer dimensions in the Monetization dashboard: **active payer status**, **first-played cohort** and **platform spender status**. Their exact labels may change, so check the current dashboard before quoting them.

- Use **first-played cohort** to separate purchases from new players and from returning players. A product that performs for returning players and not for new players has a different diagnosis.
- Use **active payer status** to separate players who paid recently from players who paid once. A product that only moves one-time buyers is a different product from a consumable that brings players back.
- Use **platform spender status** to see whether spending differs by platform. Many Roblox games are mobile-heavy (the research notes give about 80% mobile for the platform as a whole; check the developer's own mix). A pathway that works on desktop may not work on a small mobile screen.

### Home signals: spend days and Robux spent per user

Roblox's Home Recommended-for-You signals are averages per user, measured from users who joined organically through Home. Two of them are relevant to monetization:

- **Spend days:** the average number of unique days a user spends Robux in the experience.
- **Robux spent per user:** the average Robux spent per user.

These are in the second-tier group of Home signals, which the discovery documentation describes as "important" but not "most important". The most-important group is PTR (play-through rate), first-play bounce, play days and playtime. The window for these signals moved from 7 days to 28 days in June 2026, with breakdowns for D1, D2 to 7 and D8 to 28.

**Correct the speaker's framing.** Video A says consumables "really pump" the 7-day spend-days stat, and the speaker treats it as a headline goal. Two corrections:

1. The window is now 28 days. Any spend-days reasoning must use the 28-day figure, and the developer must compare like with like.
2. Spend days is important but not the most important signal. Optimising it at the expense of play days, playtime or bounce is a poor trade.

Consumables do increase the number of days a player spends Robux, because the player has a reason to buy again. That is the mechanism the speaker describes. It is worth tracking. It is not automatically good, and the "every consumable becomes a bestseller" observation is survivorship from one team's games.

### Creator Rewards, ads and subscriptions: keep them separate

Do not blend these into product revenue when evaluating a product:

- **Creator Rewards** (launched July 2025, per the research notes). Daily Engagement pays a fixed Robux amount per day when the experience is one of the first three an Active Spender plays for ten minutes or more in that day. Audience Expansion pays for bringing new or reactivated users. These are platform payouts that depend on Roblox's own rules and on inauthentic-activity review. They are not product sales.
- **Rewarded video ads.** Rewarded video is available to eligible creators (the research notes give the eligibility conditions, including age, ID verification, a public game and at least 2K unique visitors a month; check current requirements). Ad revenue is not product revenue. Third-party rewarded-video implementations were required to migrate to Roblox's native format by May 4, 2026, per the research notes.
- **Roblox Plus and subscriptions.** Roblox Plus gives subscribers a discount on Robux purchases of in-game items. The research notes say Roblox covers the discount and creator earnings per item are unchanged. Subscriptions in experiences can be bought in Robux as well as local currency. These affect buyer behaviour and the purchase mix. Track the subscribed-player share of purchases separately. Verify the specifics in the current Roblox documentation before quoting them to the developer.

If the dashboard shows these as one combined revenue figure, ask the developer to split them, or label the figure as combined in any analysis.

### Currency: Robux and DevEx

Dashboards usually show Robux. The developer's money is earned Robux converted through DevEx, a separate rate. The research notes give:

- The standard DevEx rate was $0.0038 per earned Robux from September 5, 2025 (previously $0.0035).
- A qualifying-rate change took effect for U.S. 18+ creators on June 8, 2026, which the research notes describe as a 42% increase. Third-party sources cite a specific rate; the research notes say the official page confirms a rate exists but do not confirm the third-party figure.

**Rule:** Always check the current DevEx page before converting revenue to dollars, and always state which rate was used. Do not quote a dollar figure from a rate you have not checked. Do not state a creator's revenue share percentage; the research notes say it is not verified here.

---

## 2. Reconciling numbers before diagnosing

Before any diagnosis, Claude confirms:

1. The date range, and whether it is the same for every number.
2. The unit: Robux or USD, and gross or net.
3. Whether the numbers include Creator Rewards, ads, Roblox Plus effects or subscriptions.
4. Whether the DAU is the same definition as the one used in the ARPDAU figure.
5. The data delay. Dashboards are generally about 24 hours behind. New games can take longer (the speaker reports up to three days early in a launch). Do not diagnose from a day that is still updating.
6. Whether a change shipped in the window, and when.

If any of these is unknown, Claude says so in the diagnosis, and asks the developer to confirm before the diagnosis is used for a decision.

---

## 3. Instrumentation design

Telemetry answers the questions the dashboards cannot: which pathway led to a purchase, where a purchase flow stopped, and how a Robux purchase became in-game currency and then went out again. The events below are the ones the research notes describe. Their exact names and argument lists must be checked against the current Roblox API reference before writing code (the code itself goes in `11-luau-implementation.md`).

### Principles for all purchase telemetry

- **The grant is the source of truth.** A purchase is complete only when the server has granted the item and saved the grant (see the ProcessReceipt rules in `11-luau-implementation.md`). Log the grant, not the click.
- **Log economy and grant events on the server.** Client events can be faked. A client-side event is useful to diagnose the UI, but it must never be used as evidence of a sale.
- **Use the platform's player argument, not personal data.** Pass the player object as the API requires. Do not put usernames, user ids, or other personal details in custom fields. The data is for product decisions, and the platform already attributes it.
- **Keep custom fields few.** The research notes say that for economy events, at most three custom fields are allowed. Check the limits for each event type in the docs before adding fields.
- **Only published games emit economy events** (research notes). Test instrumentation in a published place or in the tooling the docs describe, and do not assume a Studio test appears on the dashboard.
- **One event per real action.** Retries and reconnects must not double-count. Log after the idempotent grant check, not before it.
- **Consistent names in one module.** The repo should route all monetization telemetry through one module, so that the names and fields do not drift. Recommend that structure; the module itself is described in `11-luau-implementation.md` (MonetizationTelemetry).

### 3.1 Economy events for currency bought with Robux

Use the economy event to record currency entering the game from a Robux purchase, and currency leaving the game in shops.

- **Source, bought with Robux.** Log a source flow with the transaction type for an in-app purchase (the research notes name the IAP transaction type). Record the currency type, the amount granted, the balance after the grant (ending balance) and the item SKU, which is the product name or id, in a custom field if needed.
- **Sink, spent in a shop.** Log a sink flow when currency is spent in a shop, with the shop transaction type, the amount spent and the ending balance.
- **Gameplay sources and sinks.** Gameplay income and spending can also be logged, with their own transaction types. These matter for the economy check: a Robux source with no matching sink is a sign of inflation or of a currency that never gets used.

**Why this matters.** The speaker warns that cash packs priced too cheaply "will cook you" (a 9 Robux pack in his example) and that 2x offline earnings must be compensated by the economy (Video A, steps 4 to 7). The economy events are the only way to see whether the currency the packs produce is being spent, or piling up. A currency that grows faster than it is spent is the economic signature of a cheap pack. See `05-economy-safety.md` and the roblox-core-loop skill for the sources and sinks analysis.

**Rules:**

- Log the grant after the grant is saved, not when the prompt opens.
- Log the ending balance from the server's state, not from the client.
- A purchase that ends with NotProcessedYet is not granted and must not be logged as a grant.

### 3.2 Funnel events for the purchase flow

Use the funnel event for recurring purchase flows. The research notes describe the purchase flow as steps (open shop, view product, prompt, purchase). This skill uses four steps:

| Step | Meaning | Logged by |
|---|---|---|
| 1. Pathway shown | An entry point is visible to the player: the HUD shop icon, the "+" next to a currency, a physical product in the world, or a trigger such as a repeated failure | Client, when the entry point is shown or when the trigger fires |
| 2. Opened | The shop or purchase screen opened | Client |
| 3. Prompt | The purchase prompt was called for a product | Client or server, at the prompt call |
| 4. Granted | The server granted the product after the receipt was processed | Server, in the grant path only |

**Rules for the funnel:**

- **Give each funnel session an id** (the funnel session id in the event), generated once per shop session, so that the steps of one session can be linked. Do not use a player's user id as the session id. Generate a random id per session.
- **Name the funnel once** and keep the name stable. A renamed funnel splits the history.
- **Use step names as well as numbers,** so that a later reader can see which step is which without the code.
- **Log step 4 only in the grant path.** A prompt that closes without a purchase has steps 1 to 3 and no step 4. That gap is the prompt-to-grant drop-off, which is the key measure of price and value.
- **Include the product id and the pathway id in the custom fields** of steps 1 and 3. Without them, the funnel cannot say which pathway sold which product.

### 3.3 Custom events for pathway attribution

The research notes describe the custom event as a way to record a named event with an optional value and custom fields. Use it to attribute prompts to their pathway.

- Log an event when a prompt is called, with the pathway id (for example, the HUD shop, the "+" icon, the failure trigger, a physical product) as a custom field.
- Use the attribution to answer: which pathway produced the prompts, and which pathway produced the grants. The speaker's cash example had three pathways (Video A, step 5). With attribution, the developer can see whether the third pathway (the auto-open after repeated failure) produced sales or only prompts.
- **Keep the pathway ids stable.** Use a fixed list in the code, not free text.

### 3.4 The prompt-closed signal

The brief for this skill asks Claude to include `PromptProductPurchaseFinished` for prompt outcomes. The research notes do not verify its exact arguments or the situations in which it fires. Check the current API reference before writing code. The design rules are these:

- **It signals that a prompt closed, and whether the purchase flag was set.** The flag is useful for funnel diagnosis: a prompt that closed with the flag false was cancelled or failed; a prompt that closed with the flag true was a purchase attempt that succeeded on Roblox's side.
- **It is not a grant signal.** The flag being true does not mean the item has been granted. The grant happens only in the ProcessReceipt callback, on the server, after the grant is saved. A flag that is true with no grant is normal if the receipt is still being processed, or is being held as NotProcessedYet.
- **Never grant from this event.** Granting from the prompt-closed event lets a purchase go through without a receipt, and causes double grants or grants without payment.
- **Do not assume it fires for every purchase path.** A purchase can complete outside the running server, for example when a product is bought from the experience details page and the receipt is processed when the player next joins. Check the docs for which paths fire the event, and design the funnel to rely on the grant step, not on this event.

### 3.5 Where the grant is logged

The grant log is the one that matters most for monetization analysis. Put the economy event and the funnel step-4 event in the same function that performs the grant in the ProcessReceipt handler, after the grant is saved and before the handler returns the decision that the purchase was granted. The code belongs in `11-luau-implementation.md`. Claude checks in the repo:

- Is there a single grant function, or are grants scattered across handlers?
- Is the grant idempotent by PurchaseId, so a retry cannot log a second grant?
- Does a failed save return NotProcessedYet, and does the log get skipped in that branch?

---

## 4. Attribution: from pathway to revenue

Once the events exist, the developer can build a pathway-by-product table:

| Pathway | Prompts | Grants | Prompt-to-grant rate | Revenue (Robux) | Notes |
|---|---|---|---|---|---|
| (for example) HUD shop | count | count | grants / prompts | sum | |
| (for example) "+" icon next to currency | count | count | grants / prompts | sum | |
| (for example) failure trigger | count | count | grants / prompts | sum | Check how often it fires per session |
| (for example) physical product in the world | count | count | grants / prompts | sum | |

Read the table with these rules:

- **Prompts per pathway show reach. Grants per prompt show value.** A pathway with many prompts and few grants is an intrusion or a price problem. A pathway with few prompts and high grants is under-exposed.
- **Track the trigger frequency for automatic pathways.** A failure-triggered shop is only as intrusive as its cap. Check how many times per session it fires. The speaker's own cap was "three or five times per play session, I think" (Video A, step 5), and he is unsure of the number. Claude should ask the developer to measure it.
- **Attribution is partial.** A player may see the HUD shop and buy through the physical product. Report the attribution as "first pathway in the shop session", and say so.

---

## 5. Diagnostics

Use this table to match a symptom to likely causes. Each row names the evidence to pull first and one first move. Use the developer's own baselines and their dashboards, and label every cause as [inferred] until the evidence confirms it. Apply one change at a time (see `09-experiment-loop-and-guardrails.md`).

| Symptom | Likely causes (most to least likely, for a typical game) | Evidence to check first | First move | Guardrails to watch |
|---|---|---|---|---|
| **Low conversion** (paying users divided by DAU is low against the game's own baseline) | No visible pathway for new players; the pain is not felt yet; first purchase is too expensive; the shop sits behind menus; prompts come at the wrong time; the product set does not solve a pain | Pathway impressions and opens; the FTUE funnel reaching the shop; first-session purchase counts; product list and prices | Make one existing pathway visible at the point of need, without adding pressure. Or add one low-price entry product that solves an existing pain. | FTUE funnel, D1, first-play bounce |
| **Low ARPPU** (revenue per paying user is low, conversion is normal) | Products are too cheap; no higher tier for players who want more; consumables do not solve a strong pain; the bestseller is cheap and the top tier is missing | Product sales sorted, with prices; buyer distribution across price points; the top product's sales trend | Add one higher tier above the current best seller, as the speaker did with +30 and +100 speed (Video A, step 1). Check the economy first (`05-economy-safety.md`). | Economy sinks and sources, ARPDAU, playtime |
| **High ARPPU, low ARPDAU** (revenue from a small subset of players) | A few large buyers; one high-tier product; most players never see a purchase; free players feel pressure | Conversion; active payer status; whale share of revenue if available; non-payer D1 and playtime | Test a lower-priced entry product or a consumable with a fair free path, one at a time. Check that the free path is still playable. | Non-payer D1, playtime, complaints about pay-to-win |
| **Many prompts, few purchases** (prompt-to-grant rate is low) | Price does not match the value; the product's description does not say what it does; the price is shown too late in the flow; the product is wrongly listed or not for sale when prompted; the player cancels for reasons outside the game | Funnel steps 3 and 4 for each product; the PromptProductPurchaseFinished flag ratio, read as a diagnostic only; product descriptions; product-listing health in the dashboard | Change the value (what the product does), its price tier or its copy. Do not add pressure. Check that the product is for sale before the prompt, as the docs advise. | Refunds, complaints, conversion |
| **Many purchases, playtime drops** (pay-to-skip is hurting the loop) | A product removes a wait that is the core of the loop; the free path became slower or the product is the only path to progress; a purchase is being nudged at a pain the game created | Playtime and session length before and after; the free-path timers and how long the wait is; purchases per session; purchases by segment | Restore the free path's pace or add a cap or a choice, not a worse free path. Do not deliberately worsen the free path to sell relief. | Playtime, D1, D7 for non-payers, complaints |
| **Spend days flat** (players do not buy again) | All purchases are durables, passes, or one-off products; no consumable solves a recurring pain; spend is a single spike at the start | Spend days (28-day window) and Robux spent per user; product mix of passes versus developer products | Add a consumable that solves a recurring pain, not a pass for an item the player will want to buy again. The speaker's argument is that consumables drive spend days (Video A, step 4). Test it; survivorship applies. | Economy, fairness, complaints |
| **Revenue up, D7 down after a monetization update** | Pressure or unfairness is pushing players away; a new prompt is in the path of a routine action | D7 for cohorts that first played after launch, against the prior cohort; the prompt's placement; complaints | Revert or move the prompt. See `09-experiment-loop-and-guardrails.md` section 8. | D7, play days, playtime |
| **Revenue up, complaints up** | The product or prompt is perceived as unfair, misleading or pressuring | Audience feedback; refund signals if visible; the product description | Read the complaints. If they are about the product's fairness or accuracy, revert and fix the description. | Complaints, refunds, audience feedback |
| **Revenue down, no change made** | Seasonality or a competitor event; a dashboard delay; a grant bug that stops purchases from being granted; an algorithm change in Home | Daily revenue for the period; receipt errors in the Shop health banner; the Home signals for the period; the calendar | Check the pipeline before changing the product. Fix a grant bug first. | Not applicable until the cause is known |
| **Receipts charged, not granted** | Grant path returns NotProcessedYet too often; a data-load race (the receipt arrives before the player's data loads, per community reports); a save failure | Shop health banner for ProcessReceipt; server logs of NotProcessedYet; grant-versus-charge counts | Fix the grant path first (see `11-luau-implementation.md`). This is a bug, not a monetization verdict. | Refunds, complaints |

### Notes on the diagnostics

- **The "many prompts, few purchases" row is about value and clarity, not pressure.** A low prompt-to-grant rate is a signal that the product is not worth the price as presented. Adding a more aggressive prompt to fix it is the wrong move.
- **The "many purchases, playtime drops" row is the one the speaker's warnings point at.** The speaker's protection and speed products are pain-solvers. A pain-solver is healthy only while the free path is fair. Claude should check the free path first, every time, before recommending more of a pain-solver.
- **A bestseller does not end the diagnosis.** A product can rank first and still be the cause of a playtime drop.

---

## 6. Reading the numbers: noise, seasonality and attribution

- **Ask for counts, not only percentages.** Conversion from 40 paying users to 46 is a 15% change and is probably noise. The count is the first check.
- **Revenue is heavy-tailed.** A few large buyers can move ARPPU for a day. Ask for the share of revenue from the largest payers if the dashboard shows it, or flag that it is not available.
- **Seasonality is real.** Weekend, holiday and event periods change behaviour. Compare the same weekdays, or compare with a control period, and say which one was used.
- **Concurrent changes confound.** Any change in the window can explain the number. Ask for a changelog for the period before attributing a result to a monetization change.
- **Home algorithm changes move the population.** A change in Home recommendations changes who plays, which changes conversion and ARPPU without any product change. Check the Home signals for the same period.

---

## 7. What to ask the developer

Ask for the following. Mark each item as received, not available, or asked-and-declined.

1. **Monetization > Overview**, daily, for the last 28 days or more: revenue, paying users, conversion, ARPPU, ARPDAU. Ask for the date range and unit.
2. **Top products sorted by sales**, for the same period, with the product name, product id, price, and the sort basis (count or Robux).
3. **The newer dimensions** for the same period: first-played cohort, active payer status, and platform spender status, if available.
4. **Spend days and Robux spent per user**, from the Home signals, over the 28-day window, with the D1, D2 to 7 and D8 to 28 breakdowns if shown.
5. **Playtime, play days, first-play bounce and PTR** for the same period, and for the periods before and after each monetization change.
6. **Audience feedback** for the period (Creator Hub; verify location), with the count and a sample of the wording.
7. **A monetization changelog** with dates: each product added, removed, repriced or moved.
8. **ProcessReceipt health**: whether the Shop health banner shows any issue, and the date of the last fix.
9. **Refund and chargeback information**, if the developer can see it. If they cannot, record it as not available and do not infer it.
10. **Creator Rewards, ad and subscription revenue** shown separately, if the developer can split it.
11. **Telemetry output**: whether economy, funnel and custom events are being logged, and for how long.
12. **The DevEx rate** the developer used for any dollar figure.

If the developer cannot provide items 1 to 4, Claude cannot diagnose the monetization. Say so, and give the minimum set of answers that would allow a partial diagnosis.

---

## 8. What to produce

When applying this file, Claude writes:

1. **A telemetry plan** for the game, in a table: event, purpose, where it runs (server or client), the fields, the grant-only rule where it applies, and whether it is missing from the repo or present at [code path:line].
2. **A dashboard request list**, from section 7, with the items marked received, not available or outstanding.
3. **A diagnosis** for each symptom, matched to the table in section 5. Each cause is labelled [user], [code path:line], [inferred] or [speaker anecdote]. The diagnosis states which reading of the three ratios applies and why.
4. **A reconciliation note** (section 2): the date ranges, units, and whether the numbers are complete.
5. **A numbered list of proposed changes**, each one linked to a hypothesis in the format of `09-experiment-loop-and-guardrails.md`, with the primary metric and the guardrails named.
6. **Open questions** for the developer, limited to what changes the diagnosis.

Claude does not produce a verdict on a product from one number. It produces a diagnosis from the pattern across the ratios, the sorted product list, the funnel and the guardrails.

---

## 9. Common mistakes

- **Treating revenue as health.** Revenue can rise while playtime, D1 and fairness fall. Read the guardrails before the revenue.
- **Using sales count as success without price.** A cheap product with a high count can earn less than a dear one with a low count. Read revenue, not only the count.
- **Logging grants on the client.** Client events are not evidence of a sale. Log grants on the server, after the grant is saved.
- **Treating PromptProductPurchaseFinished as a grant.** The flag is a prompt outcome, not a grant. See section 3.4.
- **Adding funnel steps without a funnel session id.** Without the id, the steps of one session cannot be linked, and the prompt-to-grant rate cannot be computed.
- **Putting personal data in custom fields.** Do not pass user ids, names or other personal details in custom fields. Use the platform's player argument as the API requires, and keep the fields to product data.
- **Diagnosing from a day that is still updating.** Dashboards are generally about a day behind, and new games can take longer. Wait for the data to settle.
- **Quoting the 7-day spend days as a goal.** The window is now 28 days, and spend days is not in the most-important signal group. See section 1.
- **Blending Creator Rewards, ads and subscriptions into product revenue.** Split them, or label the total as combined.
- **Quoting a DevEx dollar rate you have not checked.** Check the current page first, and state the rate.
- **Quoting a creator revenue share as a fact.** It is not verified in the research notes. Do not state it.
- **Blaming a product for a drop without checking the pipeline.** A grant bug or a dashboard delay can look exactly like a product that stopped selling.
- **Adding a more aggressive prompt to fix a low prompt-to-grant rate.** The fix is value and clarity, not pressure. See `08-ethics-policy-and-kids.md`.
- **Treating the speaker's "every new consumable becomes a bestseller" as a rule.** It is one team's experience, and it is survivorship. Test each consumable.
- **Counting the same purchase twice on retry.** The grant log must sit behind the idempotent grant check. See `11-luau-implementation.md`.

---

## 10. Pointers

- `09-experiment-loop-and-guardrails.md`: how to judge a change, guardrails, decision table.
- `11-luau-implementation.md`: ProcessReceipt, the grant path, the MonetizationTelemetry module, and the event calls in code.
- `05-economy-safety.md`: sources and sinks, inflation and deflation checks, and the economy-event design for currency.
- `04-purchase-pathways-and-placement.md`: pathway design and placement.
- `08-ethics-policy-and-kids.md`: pressure, fairness, paid random items and the young audience.
- `12-audit-checklist.md`: the monetization audit checklist.
- roblox-core-loop skill: economy sources and sinks, progression, spend days versus the core loop.
- roblox-first-minute skill: the FTUE funnel and onboarding prompts.
- roblox-market-fit skill: packaging and whether the product set fits the market.
