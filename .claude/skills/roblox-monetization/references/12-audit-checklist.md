# Monetization audit checklist

**When to read this:** after the repository and dashboard evidence has been gathered (see 14-analysis-and-critique.md) and before the critique, the score and the change plan are written. Re-run the relevant groups before any monetization change is approved, and again when a Creator Hub health banner appears, when a refund or purchase complaint arrives, or when a product, price or pathway is about to be added.

This file is the audit Claude runs. It states what to check, the pass criterion for each item, how severe a failure is and where the fix is explained. It does not repeat the theory. Theory lives in 01-monetization-fundamentals.md through 10-measuring-monetization.md, and code lives in 11-luau-implementation.md. Score only what can be verified. An item with no evidence is not a pass.

---

## 1. How to run the audit

### 1.1 Procedure

1. Collect inputs (section 2). Read the repository first. Ask the developer only for what the repository cannot show.
2. Walk the groups in this order: receipt safety, product catalog, purchase pathways and placement, economy safety, limiteds honesty, pricing, policy and kids, measurement, retention guardrails. Receipt safety comes first because a broken receipt handler loses money or grants items twice, and it makes every other number on the dashboard unreliable.
3. Give every item one status:
   - **Pass.** The evidence meets the pass criterion. Cite the evidence with a label (section 1.3).
   - **Partial.** The criterion holds on some paths and fails on others. Name the paths that fail.
   - **Fail.** The criterion does not hold, or the code does the opposite.
   - **Unverified.** The evidence needed is missing. An unverified item scores zero and goes into the data request list (section 5.4).
4. Tick the checkbox only for Pass. Leave Partial, Fail and Unverified unticked and keep the evidence label next to the item.
5. Compute the score (section 4), including the Blocker caps.
6. Write the report (section 5). Propose a numbered change plan. Stop there. Do not write Luau until the developer approves the plan. The implementation rules live in 11-luau-implementation.md.

Run the audit on the code that actually ships. A handler that exists in a file no server script requires is not a handler. Check that the module is required and the callback is assigned at runtime.

### 1.2 Severity

- **Blocker.** The game can lose money or grant things it should not grant. It deceives players, pressures minors, or breaks purchases or policy. A Blocker must be fixed before any new product, price, pathway or limited drop ships. Any failed Blocker caps the overall score (section 4.3).
- **Major.** Material harm to revenue, fairness, economy health, measurability or retention. Fix it in the current plan. A Major that is not fixed must be named in the report with the reason.
- **Minor.** Polish, a measurement gap, an efficiency problem or a low-risk inconsistency. Fix when convenient. Do not let Minors push a Blocker or Major out of the plan.

Severity is about harm if the item is wrong. It is not about how hard the fix is. A one-line fix can be a Blocker.

### 1.3 Evidence labels

Every Pass, Partial and Fail carries one label. Use the strongest label that applies.

- **[code path:line]** Read directly from the repository. Give the full file path and the line number or the function name.
- **[user]** The developer said it, showed a screenshot, or pasted a dashboard figure. Give the date range for any figure.
- **[inferred]** Reasoned from code or data. State the premise. An inferred Pass is weaker than a code-cited Pass and should be re-checked with the developer.
- **[speaker anecdote]** A claim from the source transcripts in 00 or the transcript reference. A speaker anecdote is never enough to pass an item on its own. It can motivate a test. The source material is in source-transcript.md in this folder.

If an item rests on a number, quote the number, the metric name and the window. "Spend days is low" is not evidence. "Spend days per user, Home Recommended-for-You, 28-day window, as shown in the developer's screenshot dated [date]" is.

---

## 2. Inputs

### 2.1 What Claude reads in the repository

Search the whole repository, not only the file the developer mentioned. Monetization code often sits in a shop module, a data module and a server bootstrap at once.

| Item | What to find | Why it matters |
|---|---|---|
| Product catalog | Every developer product ID and game pass ID, the benefit each one grants, and where the price text comes from (a table, a config module or hard-coded strings). | Every later check depends on knowing what each ID is supposed to do. |
| ProcessReceipt handler | Every assignment to the receipt callback, the branch for each ProductId, and the return value of each branch. | The only place a developer product can be granted. Multiple assignments are a Blocker. |
| Prompt call sites | Every call to PromptProductPurchase and PromptGamePassPurchase, the trigger that causes it, whether it runs on the client or the server, and the conditions before it. | Shows where prompts can fire, including on join, on a timer or during an active action. |
| Pass ownership checks | Every call to UserOwnsGamePassAsync, when it runs (join, first use, after a prompt) and what it gates. | Pass benefits must be decided on the server. |
| Pass prompt completion handling | Every handler for the pass prompt finished event (PromptGamePassPurchaseFinished). | This event reports that a prompt closed. It must trigger a server re-check, not a grant. |
| Shop UI | Price text, buy buttons, auto-open logic for the shop, the failed-purchase path and the offer timing. | Pricing, pathway and policy checks all start here. |
| Currency and item grants | Every place currency, items, multipliers, timers, offline earnings and rewards increase. Include loops and background tasks. | Economy safety and receipt safety both depend on the full list of sources. |
| Economy and funnel logging | Every call to AnalyticsService LogEconomyEvent and LogFunnelStepEvent, with the flow type, the transaction type and the custom fields. | Measurement items check whether purchases are logged as IAP and attributed to a pathway. |
| Policy checks | Every call to PolicyService GetPolicyInfoForPlayerAsync and every code path that depends on its result. | Paid random items must respect the restriction, and the check must fail closed. |
| Data layer | The profile load and save path the receipt handler uses, including any session lock and the save-after-grant behavior. | Receipt safety cannot be judged without it. Use the roblox-dev:roblox-datastores skill for the detailed patterns. |
| Ad integration | Every rewarded video call, the ad provider used and how many times an ad can be offered per session. | Ad implementations are regulated (see the policy group). |

Record the file path and line for each finding. If a file cannot be read, say so and mark the dependent items Unverified.

### 2.2 What Claude asks the developer for

Ask for these only after the repository has been read. Give the exact metric name and the window, because the window changes the meaning.

**Creator Hub, Monetization > Overview (state the date range for each):**

- Revenue.
- Paying users.
- Conversion, defined as paying users divided by DAU.
- ARPPU, defined as revenue divided by paying users.
- ARPDAU, defined as revenue divided by DAU.

High ARPPU with low ARPDAU means revenue comes from a small share of players. That is a finding, not a fault in itself. Record it, and check it against the retention group.

**Creator Hub, top products:**

- The product list sorted by sales, descending, with name, ID, price and sales count.
- Any product listed but with no sales in the window.

**Home Recommended-for-You signals:**

- Spend days per user. Use the 28-day window. The source transcript used a 7-day framing, which is outdated. Spend days is an important signal, not one of the most important ones (PTR, first-play bounce, play days and playtime).
- Robux spent per user.
- D1 retention, D2 to D7 and D8 to D28 breakdowns, playtime, first-play bounce, PTR and play days.

**Health and listing:**

- Any Creator Hub Monetization > Shop health banner, with a screenshot and date. A banner means a ProcessReceipt problem was detected. Treat it as a Blocker until resolved.
- Which products are listed on the experience details page (outside the game).
- Whether managed pricing or regional pricing is enabled.

**Audience and playtest:**

- Audience feedback about purchases, prompts, theft or grind. Quote the words. Do not paraphrase complaints into praise.
- What a new player does in the first ten minutes, and what they try to buy. Use playtest notes and session recordings if available.
- How refunds or chargebacks affect saved data. If the developer does not know, mark the item Unverified. Do not guess.

---

## 3. The checklist

Each item has a checkbox, a pass criterion, a severity and a fix reference. The fix reference is the file that explains the fix (full filenames). Code samples are in 11-luau-implementation.md only.

### 3.1 Group R: Receipt safety (25 points)

Receipt safety is the highest-weighted group because it governs whether players are charged for things they do not receive, and whether they receive things they did not buy.

- [ ] **R1. One receipt callback.** The callback is assigned exactly once in the whole experience, at server startup. Static pattern: search every server script and module for assignments to the receipt callback. Zero assignments means no product can be granted. More than one means the last assignment wins and the others silently never run.
  - Pass: exactly one assignment, reached on every server start, from one module that routes by ProductId.
  - Severity: Blocker.
  - Fix: 11-luau-implementation.md (receipt router) and 05-economy-safety.md (where grants belong).

- [ ] **R2. Server-only grants.** The receipt callback is only ever set in server code. Static pattern: any receipt handling in a LocalScript, a client module or a RemoteEvent handler is a fail.
  - Pass: the callback lives in server code only.
  - Severity: Blocker.
  - Fix: 11-luau-implementation.md.

- [ ] **R3. Idempotent by PurchaseId.** Every grant is recorded by PurchaseId in the player's saved data, and the handler checks that record before granting. Roblox may deliver the same receipt again if the handler did not return PurchaseGranted, so a grant without a check can be given twice.
  - Pass: a granted-purchases record keyed by PurchaseId exists in the saved profile, is checked before every grant, and is written in the same save as the grant. Any pruning of old records has a written rule that keeps records for the full period in which a receipt could still be redelivered.
  - Severity: Blocker.
  - Fix: 11-luau-implementation.md (idempotent grant), roblox-dev:roblox-datastores skill.

- [ ] **R4. Grant saved before PurchaseGranted.** The handler applies the grant to the profile, confirms the profile save path has accepted it, and only then returns the PurchaseGranted decision. Returning PurchaseGranted before the save is confirmed means a crash after the return loses the item while Roblox considers the purchase delivered.
  - Pass: every PurchaseGranted return is preceded by a confirmed save path in the code, or by a session-locked profile whose persistence is confirmed before the return.
  - Severity: Blocker.
  - Fix: 05-economy-safety.md, 11-luau-implementation.md.

- [ ] **R5. NotProcessedYet when data is not ready.** If the player is not in the server, the profile is not loaded, or the profile is still the default template, the handler returns NotProcessedYet. Roblox retries later, for example when the player next joins. A grant against a default profile can be overwritten when the real profile loads, which loses the item or duplicates it.
  - Pass: the handler checks profile load state and player presence before any grant, and returns NotProcessedYet on either failure.
  - Severity: Blocker.
  - Fix: 11-luau-implementation.md (profile-ready gate).

- [ ] **R6. No grant on failed save.** If the save step errors, the handler does not return PurchaseGranted. NotProcessedYet is the safe default. NotProcessedYet does not refund the player.
  - Pass: the save result is checked and a failure path returns NotProcessedYet and logs the error.
  - Severity: Blocker.
  - Fix: roblox-dev:roblox-datastores skill, 05-economy-safety.md.

- [ ] **R7. Unknown ProductId handled deliberately.** A receipt for a ProductId the code does not recognize is logged and not granted. The return value for that case is chosen on purpose and tested in Studio, because it determines whether Roblox keeps retrying the receipt. The audit does not assume a return value; it checks that one was decided and tested.
  - Pass: the unknown-product branch exists, logs, grants nothing, and has a tested decision value.
  - Severity: Major (Blocker if the product is listed and sellable).
  - Fix: 11-luau-implementation.md.

- [ ] **R8. Outside-game sales handled.** Products sold on the experience details page are processed when the player next joins a server. The handler must work for a player whose first action is joining, not only for a player who was already in the server.
  - Pass: a test exists (or a documented manual test) in which a product is bought outside the game, the player joins, and the grant is applied once. Outside-listed products are identified in the catalog.
  - Severity: Blocker if outside-listed products have no tested join-time path. Major otherwise.
  - Fix: 11-luau-implementation.md, 04-purchase-pathways-and-placement.md (outside-game pathway).

- [ ] **R9. No health banner.** The Creator Hub Monetization > Shop page shows no ProcessReceipt health banner. Per the platform, when an issue is detected on a listed developer product, a banner links to a report, and affected products stop appearing on surfaces outside the game until the fix is published and marked as fixed. Inside the game, nothing changes, so a developer can miss it.
  - Pass: no banner, with a dated screenshot from the developer.
  - Severity: Blocker while the banner is active.
  - Fix: resolve the reported issue in Studio, publish, then mark as fixed (see R1 to R8 for the causes).

- [ ] **R10. No client-side grants.** The client may call the prompt functions. The client may never set currency, inventory, multipliers, pass benefits or any other persistent value from a prompt result or a client event. Optimistic display is allowed only when the server has confirmed the grant.
  - Pass: every persistent change tied to a purchase originates in the server receipt handler or a server pass check.
  - Severity: Blocker.
  - Fix: 11-luau-implementation.md, roblox-dev:roblox-security skill.

- [ ] **R11. Pass benefits decided on the server.** Each pass benefit is granted only after the server calls UserOwnsGamePassAsync for that player and that pass. The check runs on join, and again when the player first uses the benefit. It also runs after a purchase completes inside the session, so the player does not have to rejoin.
  - Pass: a server path exists for each pass benefit, the check is cached for the session, and a client-side pass finished event triggers a server re-check rather than a grant.
  - Severity: Blocker if a benefit is granted from a client signal alone. Major if the benefit only unlocks on rejoin.
  - Fix: 11-luau-implementation.md (pass ownership), 04-purchase-pathways-and-placement.md (post-purchase feedback).

- [ ] **R12. Failed ownership checks do not revoke.** UserOwnsGamePassAsync can fail or yield. A failed check must not silently remove a benefit the player already has. The handler retries with a limit, uses the last known good cached value for the session, and logs the failure.
  - Pass: the error path is wrapped, retries are bounded, and a failed check leaves existing state unchanged.
  - Severity: Major.
  - Fix: 11-luau-implementation.md.

- [ ] **R13. Passes are not used as consumables.** A game pass is a one-time permanent privilege. A pass that behaves like a timed or repeatable item is a catalog error and is also a spend-days problem. Cross-check with C2.
  - Pass: every pass grants a permanent benefit. Repeatable and timed effects are developer products.
  - Severity: Major.
  - Fix: 03-consumables-and-spend-days.md.

- [ ] **R14. Refund and chargeback behavior known.** The team can say what happens to saved state when a purchase is refunded or charged back. The audit cannot verify this from code alone when the game does not handle it explicitly.
  - Pass: a written answer from the developer, plus code that reflects it if the answer requires action.
  - Severity: Major. Mark Unverified until answered.
  - Fix: 05-economy-safety.md.

### 3.2 Group C: Product catalog (10 points)

- [ ] **C1. Every product solves a named pain.** For each Listed product, write one sentence: the player feels this pain, and this product removes it. A product with no pain statement is a hypothesis at best.
  - Pass: every product in the catalog has a pain statement, and the pain is one a player in this genre actually has (audience feedback or playtest evidence).
  - Severity: Major.
  - Fix: 02-pain-point-product-design.md, 13-product-design-templates.md (Product Catalog table and Product Opportunity card).

- [ ] **C2. Consumable and pass fit.** Repeatable, temporary or stackable effects are developer products. Permanent privileges and cosmetics are passes. A permanent pass for a repeatable effect (for example a 2x multiplier sold as a one-time pass) caps spend days.
  - Pass: each product's type matches its effect. Any mismatch has a written reason.
  - Severity: Major.
  - Fix: 03-consumables-and-spend-days.md. Speaker anecdote: switching a 2x offline earnings boost from pass to consumable is said to have raised repeat spending. Treat that as a hypothesis to test, not a rule.

- [ ] **C3. Ladders make sense.** Where a currency or consumable has more than one tier, the tiers form a ladder with a visible anchor, the value per Robux rises in a gentle, designed way, and no tier skips a meaningful milestone for the price. The calculation is in 13-product-design-templates.md (currency pack ladder calculator).
  - Pass: the ladder calculator shows no unlabeled jump in value per Robux between adjacent tiers and no tier that buys past the next major goal in one purchase, at any stage.
  - Severity: Major. Blocker if a tier breaks the economy (see group E).
  - Fix: 07-pricing-and-managed-pricing.md, 13-product-design-templates.md.

- [ ] **C4. Dead products reviewed.** A listed product with no sales in the dashboard window is reviewed: remove it, reposition it, or document why it stays (for example a seasonal item).
  - Pass: no unexplained dead listings.
  - Severity: Minor.
  - Fix: 09-experiment-loop-and-guardrails.md.

- [ ] **C5. Prompts only for sale products.** Code that prompts for a product checks that the product is for sale before prompting. A prompt for an unlisted product wastes the player's time and reads as broken.
  - Pass: every prompt call is preceded by a check that the product is for sale, or is generated from the same list the store reads.
  - Severity: Minor. Major if a prompt on join or a timer can fire for an unlisted product.
  - Fix: 11-luau-implementation.md.

- [ ] **C6. Product IDs in code match the catalog.** Every ID referenced in code exists in the catalog and is Listed. No placeholder, test or zero ID is reachable on the production path.
  - Pass: a cross-check of code IDs against the catalog finds no orphans and no placeholders.
  - Severity: Blocker if a placeholder can be prompted in production. Major for an orphan ID.
  - Fix: 11-luau-implementation.md (catalog table as a single source).

- [ ] **C7. Duplicate benefits justified.** Two products that give the same benefit at different prices exist only for a written reason (for example a ladder anchor or a limited-time bundle).
  - Pass: every duplicate has a reason.
  - Severity: Minor.
  - Fix: 07-pricing-and-managed-pricing.md.

- [ ] **C8. Whale tiers do not gate the free path.** High-price tiers are bundles, anchors or convenience. They do not unlock content that a free player can only reach by buying, unless the free path is also documented and playable.
  - Pass: the free path reaches every gated piece of content at a fair pace (see G3).
  - Severity: Major.
  - Fix: 01-monetization-fundamentals.md, 08-ethics-policy-and-kids.md.

- [ ] **C9. Descriptions are accurate.** The product name and description say what is delivered, how long it lasts, whether it stacks and what it does offline. A description that promises more than the game grants is a misleading item description under the platform rules.
  - Pass: each description matches the code. Duration, stacking and offline behavior are stated in the description and verified by a test.
  - Severity: Blocker if the description is materially misleading. Minor if only the wording is loose.
  - Fix: 08-ethics-policy-and-kids.md, 13-product-design-templates.md (Consumable spec).

- [ ] **C10. Catalog reviewed against best sellers.** The catalog is reviewed each release against the sales-sorted product list. A best seller that solves a pain is protected; a best seller that is cheap relative to the economy is flagged.
  - Pass: a dated review note exists, with the top three sellers and a decision for each.
  - Severity: Minor.
  - Fix: 10-measuring-monetization.md, 09-experiment-loop-and-guardrails.md.

### 3.3 Group P: Purchase pathways and placement (8 points)

- [ ] **P1. Every paid product has a pathway.** Each product can be bought from the shop, and at least one contextual or physical pathway exists where the product is the answer to the player's current problem.
  - Pass: each product's pathways are listed in the pathway map (13-product-design-templates.md).
  - Severity: Major.
  - Fix: 04-purchase-pathways-and-placement.md.

- [ ] **P2. Pathways are counted, not stacked.** More pathways usually help, but every extra button costs screen space and attention, especially on mobile. Check the HUD for clutter and for overlaps with other controls.
  - Pass: the HUD has no more than the design intends, and no pathway covers another control on the supported screen sizes.
  - Severity: Minor.
  - Fix: 04-purchase-pathways-and-placement.md, roblox-first-minute (HUD and first-minute readability).

- [ ] **P3. Auto-open is capped and dismissible.** When a player fails a purchase because they lack currency, the shop does not open on the first failure. It opens after repeated failures, is capped per session, is easy to close, and does not reopen within a cooldown. Speaker anecdote: the first two failures show only the error, the third opens the shop, and the speaker thought it happens three to five times per session. Treat that count as uncertain. Claude's default cap is three auto-opens per session, and the developer can tune it with data.
  - Pass: the code path has a first-failure rule, a session cap, a close action and a cooldown.
  - Severity: Major. Blocker if the shop cannot be closed or reopens continuously.
  - Fix: 04-purchase-pathways-and-placement.md, 11-luau-implementation.md (failed-purchase path).

- [ ] **P4. Free option stays visible and reachable.** Placement of a paid pathway never hides the free option or moves it out of reach. The paid product may sit at a high-traffic point. The free version of the same relief stays in place, and its cost in time is measured (see G3).
  - Pass: at every point where a paid relief is offered, the free route remains visible and reachable.
  - Severity: Major.
  - Fix: 04-purchase-pathways-and-placement.md (points of interest).

- [ ] **P5. Relief is not manufactured.** The game does not make the free path worse in the same release that adds a paid relief for it. Speaker anecdote: a base-protection product was sold after an existing theft mechanic had become a friction point. Selling relief from a pain the game creates is legitimate only while the free path stays fair and playable. Deliberately worsening the free path to sell relief is a dark pattern and costs retention.
  - Pass: a before-and-after comparison of the free path shows no deliberate worsening in the release. Changes to difficulty, timers or penalties have a documented reason that is not "to sell the fix".
  - Severity: Major. Blocker if the change targets minors (see K4).
  - Fix: 08-ethics-policy-and-kids.md, 09-experiment-loop-and-guardrails.md.

- [ ] **P6. Pathway attribution exists.** Each pathway sends a distinct value in the logging, so a sale can be attributed to the pathway that produced it.
  - Pass: each pathway has a distinct attribution value in LogEconomyEvent custom fields or in a funnel step.
  - Severity: Minor.
  - Fix: 10-measuring-monetization.md.

- [ ] **P7. In-world products are clearly labeled.** Physical purchase points in the world have a visible label that says what they are and what they cost. They do not sit in a way that makes a free action look like a paid one.
  - Pass: labels exist and a playtester understands the paid and free options without help.
  - Severity: Minor.
  - Fix: 04-purchase-pathways-and-placement.md.

- [ ] **P8. Pathways do not hijack the core action.** A purchase prompt does not replace the core action the player came to do (for example the button that collects, or the button that joins a match) without a clear choice.
  - Pass: core actions still perform the core action. Any purchase offer is a separate, dismissible choice.
  - Severity: Major.
  - Fix: roblox-core-loop (core action design), 04-purchase-pathways-and-placement.md.

### 3.4 Group E: Economy safety (15 points)

The economy group protects the game's internal balance. Monetization that breaks the economy also breaks retention and eventually revenue. Pair this group with 05-economy-safety.md and roblox-core-loop (sources and sinks).

- [ ] **E1. Minutes-of-play per Robux computed.** For every paid tier, compute the minutes of active play a player would need to earn the same currency at the stage where the product is shown. The method is in 13-product-design-templates.md (currency pack ladder calculator). Claude's default flag is a pack that buys more than about 30 minutes of median non-paying progression at the stage where it is shown. This default is a review trigger, not a benchmark. Deviate with telemetry and say so.
  - Pass: every tier has a computed minutes value at each stage, and no tier exceeds the flag without a written justification.
  - Severity: Blocker if a tier at any stage cooks the economy (for example, a cheap large pack that makes a whole stage optional). Major otherwise. Speaker anecdote: a huge cash pack priced cheaply was described as cooking the economy.
  - Fix: 05-economy-safety.md, 13-product-design-templates.md.

- [ ] **E2. Multipliers capped.** Every multiplier (2x, 3x, a +N speed or +N rate item) has a documented stacking rule and a maximum combined value in code. Multipliers that multiply each other, from passes, consumables and events together, are checked for the combined ceiling.
  - Pass: the code applies a total cap, and the combined maximum is written in the catalog.
  - Severity: Blocker if the combined multiplier is unbounded. Major if bounded but never documented.
  - Fix: 05-economy-safety.md, 03-consumables-and-spend-days.md.

- [ ] **E3. Auto and offline earnings bounded.** Auto-collect, passive income and offline earnings are bounded in time and in amount. A paid auto-collect that removes the active loop entirely is an economy risk, and the speaker's own instinct was to refuse that product for this reason. Speaker anecdote: an auto-collect pass was rejected because it could wreck the economy.
  - Pass: offline and auto earnings have a documented maximum duration and amount, and any paid version of them is a bounded boost, not a replacement for the loop.
  - Severity: Blocker if a paid product removes the active loop or earnings are unbounded. Major if bounded but generous with no sink.
  - Fix: 05-economy-safety.md, roblox-core-loop (sources and sinks), 03-consumables-and-spend-days.md.

- [ ] **E4. Consumable stacking rules exist.** Each consumable states what happens when bought while already active: extend, refresh, stack or refuse. The rule is enforced in code.
  - Pass: a stacking rule exists in code and in the description, and a test covers the repeat purchase.
  - Severity: Major.
  - Fix: 13-product-design-templates.md (Consumable spec), 03-consumables-and-spend-days.md.

- [ ] **E5. Every paid currency has a sink.** Any currency that can be bought with Robux has at least one sink that keeps the supply in check, and the sink is tuned so that paid and earned currency interact sensibly.
  - Pass: a sink table exists with the amount each sink removes per hour at each stage.
  - Severity: Major.
  - Fix: 05-economy-safety.md, roblox-core-loop (economy sources and sinks).

- [ ] **E6. Currency grants have bounds.** Every loop, timer or background task that grants currency is bounded and yields. Static pattern: search for loops that add currency with no wait, no exit condition or no bound on the amount per tick. A loop of that shape can grant unbounded currency from a bug and can stall the server.
  - Pass: every currency-granting loop yields, has an exit, and has a bound on the amount per tick or per session.
  - Severity: Blocker.
  - Fix: 11-luau-implementation.md (grant loop bounds), roblox-dev:roblox-performance skill.

- [ ] **E7. Server computes item costs.** The server validates the in-game price of any item bought with in-game currency. The client never sends a cost or a balance that the server trusts.
  - Pass: purchase of in-game items is validated on the server against the server's own balance and price table.
  - Severity: Blocker.
  - Fix: roblox-dev:roblox-security skill, 11-luau-implementation.md.

- [ ] **E8. Paid skips do not break gates others wait on.** A paid item that skips a gate (a timer, an unlock or a grind) is checked against the progression curve. If other players wait at that gate, a paid skip changes the economy for everyone who sees it.
  - Pass: a progression check shows the gate's time cost, the paid skip's price and the free time cost, and a rationale for the ratio.
  - Severity: Major.
  - Fix: roblox-core-loop (progression curve), 05-economy-safety.md.

- [ ] **E9. Trading and transfers handled.** If players can transfer items or currency, transfer limits and price-level behavior are set. Managed pricing transfer behavior (see 07-pricing-and-managed-pricing.md, item X3) is checked.
  - Pass: transfer rules are documented, enforced on the server, and checked against price levels where managed pricing is used.
  - Severity: Major if transfers can move paid value between accounts without limits. Minor if transfers are absent.
  - Fix: 07-pricing-and-managed-pricing.md, 05-economy-safety.md.

- [ ] **E10. Inflation monitored.** The team tracks currency supply and sink rates over time, so a monetization change can be checked for inflation.
  - Pass: a dashboard or logged metric exists for currency supply and sinks per day.
  - Severity: Minor.
  - Fix: 10-measuring-monetization.md.

### 3.5 Group L: Limiteds honesty (5 points)

Limited items sell status and scarcity. Scarcity is a real and legitimate design lever when it is true. A fake counter is a deceptive item description and deceptive pressure, and it is especially serious when the audience includes children.

- [ ] **L1. Stock is real and global.** The stock count is stored and enforced on the server across all servers. A per-server count, or a count the client decrements, is fake stock.
  - Pass: a global counter exists in a central store, decremented only on a successful, idempotent grant.
  - Severity: Blocker.
  - Fix: 06-limiteds-scarcity-and-status.md, 11-luau-implementation.md (global stock).

- [ ] **L2. Displayed count equals the server count.** Any "X left" text is read from the server state and matches it. A count that never changes, or changes independently of sales, is a fake count.
  - Pass: the displayed count is the server count, with a time stamp on the read.
  - Severity: Blocker.
  - Fix: 06-limiteds-scarcity-and-status.md.

- [ ] **L3. Sold-out is honest.** Sold-out items show as sold out and are not silently reoffered at a higher price or in a new wrapper. Any restock is announced with its rules.
  - Pass: sold-out state is visible, and any restock or reprice has a changelog entry.
  - Severity: Major.
  - Fix: 06-limiteds-scarcity-and-status.md, 11-luau-implementation.md.

- [ ] **L4. Deadlines are real.** An end date or countdown reflects server time, and a limited offer does not reset on rejoin to create repeated urgency. A fake timer is a Blocker.
  - Pass: the end time is stored on the server and the countdown is read from it. Repeated "last chance" offers are not produced by a reset.
  - Severity: Blocker for a fake timer. Major for a timer that is real but reset in ways that mislead.
  - Fix: 06-limiteds-scarcity-and-status.md, 13-product-design-templates.md (Limited drop spec).

- [ ] **L5. Status copy is not urgency copy aimed at minors.** Status and flex appeals are a legitimate pain. Urgency aimed at children (fear of missing out on a shrinking stock, a countdown to a cosmetic) is a policy risk.
  - Pass: copy describes the item and its status, not a deadline pressure, when no age signal exists.
  - Severity: Blocker when urgency copy targets minors. Major otherwise.
  - Fix: 08-ethics-policy-and-kids.md, 06-limiteds-scarcity-and-status.md.

### 3.6 Group X: Pricing (7 points)

- [ ] **X1. Prices read at runtime.** Product prices shown in the UI come from MarketplaceService GetProductInfoAsync or GetDeveloperProductsAsync, cached per session. Static pattern: search UI strings and product tables for hard-coded currency text ("R$" followed by digits) that is shown to players.
  - Pass: no displayed price is hard-coded. A failed price lookup shows a neutral state (for example "price unavailable") rather than a stale number.
  - Severity: Major. Blocker if a hard-coded price is shown and the real price differs.
  - Fix: 07-pricing-and-managed-pricing.md, 11-luau-implementation.md (dynamic price display).

- [ ] **X2. Price shown equals price charged.** The text the player sees matches the amount the prompt charges. Regional or optimized prices change the amount, so a static label is a mismatch.
  - Pass: the displayed price is the value returned by the price API at the time of display, and the prompt is the same product.
  - Severity: Major. Blocker if the mismatch is persistent and misleads players about the cost.
  - Fix: 07-pricing-and-managed-pricing.md.

- [ ] **X3. Managed pricing readiness.** The game can take managed pricing (price optimization plus regional pricing) with no code change. That needs prices read at runtime (X1), no logic keyed to a specific price value, grants keyed by product ID rather than price, and transfer behavior that respects price levels.
  - Pass: a check for price-keyed logic finds none. Gifting and trading (if any) use the price-level check.
  - Severity: Major.
  - Fix: 07-pricing-and-managed-pricing.md.

- [ ] **X4. Grants keyed by product ID, not price.** The receipt handler and any pass check identify the product by ID. Logic that checks a price to decide what to grant breaks under price tests.
  - Pass: no grant branch reads a price.
  - Severity: Major.
  - Fix: 11-luau-implementation.md.

- [ ] **X5. Price tests logged and fair.** Price tests are recorded with start, end and hypothesis (see 13-product-design-templates.md, Price test plan). A test does not show different prices to players in a way that feels unfair, and a player who sees a higher price is not treated worse in the game.
  - Pass: a test log exists, and any price variation is documented.
  - Severity: Minor. Major if a test is unlogged and unexplained.
  - Fix: 07-pricing-and-managed-pricing.md, 09-experiment-loop-and-guardrails.md.

- [ ] **X6. Currency-to-Robux conversions are accurate.** Any on-screen statement of what a Robux buys in game currency uses the same ladder and the same numbers the store uses.
  - Pass: conversions in UI match the ladder calculator.
  - Severity: Minor.
  - Fix: 13-product-design-templates.md (pack ladder calculator).

- [ ] **X7. Subscriptions priced sensibly.** If in-experience subscriptions exist, check their price against the minimum and the regional behavior the platform applies, and check that they grant a recurring benefit that a player can understand. Treat any subscription as a recurring-spend product for the spend-days and retention checks.
  - Pass: subscription benefit and price are documented and tested.
  - Severity: Minor.
  - Fix: 03-consumables-and-spend-days.md, 07-pricing-and-managed-pricing.md.

### 3.7 Group K: Policy and kids (15 points)

This group carries the most Blockers because it protects players who may be under 13. The research notes record Roblox-reported age-check figures for Q1 2026 in which roughly a third of age-checked users were under 13. Those are platform-reported figures, not figures about this game. The default assumption is that the audience includes children unless the game has a verified age signal. Re-check the current platform figures before quoting them, and cite the source and date.

- [ ] **K1. Paid random odds shown.** Any paid random item (loot box, egg, wheel, enhancement or luck boost bought with Robux directly or indirectly) shows each outcome's percentage before purchase, and the percentages sum to 100 percent.
  - Pass: odds are visible before purchase, and the sum is verified in code or in a test.
  - Severity: Blocker.
  - Fix: 08-ethics-policy-and-kids.md.

- [ ] **K2. Paid random respects the policy restriction.** The game checks PolicyService GetPolicyInfoForPlayerAsync and reads ArePaidRandomItemsRestricted before offering any paid random item. The check fails closed: if the policy call fails or times out, paid random is not offered.
  - Pass: the policy check exists before every paid random offer, and its failure path hides the offer.
  - Severity: Blocker.
  - Fix: 08-ethics-policy-and-kids.md, 11-luau-implementation.md (policy gate).

- [ ] **K3. No misleading descriptions.** Descriptions, thumbnails and labels do not promise what the game does not deliver. A fake stock count or a fake timer is also a misleading description.
  - Pass: a sample of descriptions matches the code and the content.
  - Severity: Blocker.
  - Fix: 08-ethics-policy-and-kids.md, C9 in this file.

- [ ] **K4. No dark patterns.** The game does not use pre-selected purchases, confirmation buttons that read as cancel, shame or guilt copy, countdown pressure aimed at minors, or repeated prompts after a player declines. Blocking a core feature behind a paid prompt shown repeatedly is a dark pattern.
  - Pass: prompts have a clear, equal decline option and no repeated re-ask after a decline in the same window.
  - Severity: Blocker when aimed at minors or when a player is cornered. Major otherwise.
  - Fix: 08-ethics-policy-and-kids.md, 04-purchase-pathways-and-placement.md.

- [ ] **K5. Contextual offers capped.** Contextual offers (offers shown at a point of need) have a session frequency cap and a cooldown between offers. The cap and cooldown are in code and are written in the offer spec (13-product-design-templates.md, Contextual offer spec).
  - Pass: a cap and a cooldown exist and are enforced by the server or the offer system.
  - Severity: Major. Blocker if there is no cap and offers repeat on a timer.
  - Fix: 04-purchase-pathways-and-placement.md, 13-product-design-templates.md.

- [ ] **K6. No purchase prompts on join.** No purchase prompt, shop auto-open or offer appears during the join sequence, before the first gameplay action, or in the first minutes unless the player asked for it. Cross-check with roblox-first-minute.
  - Pass: no prompt fires during join or in the first interaction. A test confirms this on a fresh profile.
  - Severity: Major. Blocker if a prompt fires on join for a fresh profile.
  - Fix: 04-purchase-pathways-and-placement.md, roblox-first-minute (pop-ups on join).

- [ ] **K7. Copy does not pressure children.** Copy does not tell a child to get Robux from a parent, to spend, or to hurry without a reason, and does not use social pressure against players who do not buy. This is the default rule in this audit. It is not a quoted platform rule, so cite it as Claude's default.
  - Pass: a copy review finds no pressure language aimed at a young audience.
  - Severity: Blocker.
  - Fix: 08-ethics-policy-and-kids.md.

- [ ] **K8. Rewarded ads follow the platform integration.** Rewarded video uses Roblox's native integration (enabled in Game Settings > Monetization for eligible creators). Third-party rewarded video implementations had to migrate by May 4, 2026, and are no longer permitted. Check the ad provider in code and in the settings.
  - Pass: only the native integration runs, and the game meets the eligibility requirements it relies on.
  - Severity: Blocker for a third-party rewarded video. Minor for an eligibility gap the team has not acted on.
  - Fix: 04-purchase-pathways-and-placement.md, 10-measuring-monetization.md.

- [ ] **K9. Rewarded ads capped and optional.** Rewarded ads are optional, capped per session, and never a gate on the core loop. A rewarded ad that is the only way to progress is a retention risk and a policy risk.
  - Pass: each ad placement is optional and capped in code, and no core action depends on an ad.
  - Severity: Major.
  - Fix: 04-purchase-pathways-and-placement.md, 09-experiment-loop-and-guardrails.md.

- [ ] **K10. Age signal handling.** If the game has or uses any age signal, the audit records how it is used. If it has none, the audit treats the whole audience as potentially including under-13 players, and K4, K5 and K7 apply at the strictest level.
  - Pass: a written statement of the assumption exists, and copy and offers match it.
  - Severity: Major.
  - Fix: 08-ethics-policy-and-kids.md.

### 3.8 Group M: Measurement (6 points)

- [ ] **M1. Paid grants logged as IAP.** Each grant from a purchase is logged with AnalyticsService LogEconomyEvent, flow type Source, transaction type IAP, with the amount and the ending balance. The event is server-side and happens after the save succeeds.
  - Pass: every receipt grant path logs an IAP economy event, and no event is logged before the save.
  - Severity: Major.
  - Fix: 10-measuring-monetization.md, 11-luau-implementation.md (economy events).

- [ ] **M2. Economy sinks logged.** Currency spent on items is logged as a Sink with the matching transaction type, so the economy can be reconciled.
  - Pass: sinks are logged for each paid-currency spend path.
  - Severity: Minor.
  - Fix: 10-measuring-monetization.md.

- [ ] **M3. Purchase funnel logged.** Shop purchase flows log LogFunnelStepEvent steps: open shop, view product, prompt, purchase result. The steps give drop-off between prompts and purchases.
  - Pass: each step is logged, with a funnel session identifier.
  - Severity: Minor.
  - Fix: 10-measuring-monetization.md, 04-purchase-pathways-and-placement.md.

- [ ] **M4. Pathway attribution recorded.** Each purchase records which pathway produced it (see P6).
  - Pass: a custom field or funnel step carries the pathway value.
  - Severity: Minor.
  - Fix: 10-measuring-monetization.md.

- [ ] **M5. Dashboard figures obtained.** The figures in section 2.2 are obtained with their window and date. Without them, the revenue and retention parts of the score are Unverified.
  - Pass: the dashboard figures listed in 2.2 are provided with dates.
  - Severity: Major.
  - Fix: 10-measuring-monetization.md, 14-analysis-and-critique.md.

- [ ] **M6. Change baselines recorded.** Each monetization change has a baseline window before the change and a read date after it (see 09-experiment-loop-and-guardrails.md, and the Experiment card in 13-product-design-templates.md).
  - Pass: a dated baseline exists for the last release.
  - Severity: Minor.
  - Fix: 09-experiment-loop-and-guardrails.md.

### 3.9 Group G: Retention guardrails (9 points)

Monetization is judged against retention. A product that raises revenue while cutting D1, playtime or bounce is not a win by default. Speaker anecdote: the speaker described checking whether a new product cooked playtime, D1, D7, session time and first-time experience. Make those the default checks.

- [ ] **G1. No retention regression from the last change.** Compare D1, D7, playtime and first-play bounce before and after each monetization change, over the same windows. Set the threshold for a regression in the experiment card before the change ships.
  - Pass: the comparison is recorded, and no retention metric has moved against the threshold without a decision logged.
  - Severity: Major. Blocker if a regression is found and the change stays live with no decision.
  - Fix: 09-experiment-loop-and-guardrails.md, 10-measuring-monetization.md.

- [ ] **G2. Playtime not eaten by spend.** A product that raises spend days or Robux per user while playtime falls is a warning, not a win. Record the direction of both.
  - Pass: playtime and spend moved together or in the intended direction.
  - Severity: Major.
  - Fix: 03-consumables-and-spend-days.md, 10-measuring-monetization.md.

- [ ] **G3. Free path reaches the content at a fair pace.** For each paid relief or gate, a player who spends nothing can reach the same content. Measure the free time cost with the calculator in 13-product-design-templates.md. The pace is judged against the game's own progression, not against an external number.
  - Pass: the free time cost for each gate is recorded and is judged fair by the team and by playtest evidence.
  - Severity: Major. Blocker if the free path is effectively unreachable.
  - Fix: 05-economy-safety.md, roblox-core-loop (progression curve), 08-ethics-policy-and-kids.md.

- [ ] **G4. Every product has a kill switch.** A product or pathway can be turned off without a code release, by a config value or a live flag. This matters when a receipt bug or an economy break appears.
  - Pass: a documented switch exists for each product group, and a test confirms it works.
  - Severity: Minor. Major for the receipt path, where a fast disable is needed in an incident.
  - Fix: 11-luau-implementation.md (config and flags), 09-experiment-loop-and-guardrails.md.

---

## 4. Scoring

### 4.1 Group weights

| Group | Items | Points |
|---|---|---|
| R. Receipt safety | 14 | 25 |
| C. Product catalog | 10 | 10 |
| P. Purchase pathways and placement | 8 | 8 |
| E. Economy safety | 10 | 15 |
| L. Limiteds honesty | 5 | 5 |
| X. Pricing | 7 | 7 |
| K. Policy and kids | 10 | 15 |
| M. Measurement | 6 | 6 |
| G. Retention guardrails | 4 | 9 |
| Total | 74 | 100 |

Receipt safety is weighted highest because a handler error affects the money the game takes in and the items players receive. Policy and kids carries high weight because its failures have the highest external cost.

### 4.2 Item credit

- Pass = 1.0 credit.
- Partial = 0.5 credit.
- Fail = 0 credit.
- Unverified = 0 credit, and listed in the data request list.

Group score = group points multiplied by (sum of item credits divided by the number of items in the group). Round each group to one decimal place. The overall score is the sum of group scores.

### 4.3 Caps

Caps apply after the sum.

- Any failed Blocker: overall score capped at 59. The verdict is "Do not ship purchase changes until the Blocker is fixed."
- Any unverified Blocker and no failed Blocker: overall score capped at 79. The verdict is "Provisional, pending evidence."
- Both caps are stated in the report next to the score. A capped score is shown uncapped and capped, so the developer sees how far the game is from the cap.

### 4.4 Verdict bands

| Score | Verdict |
|---|---|
| 90 to 100 | Sound. Ship changes with the normal experiment loop. |
| 75 to 89 | Good. Fix the Majors in the current plan. |
| 60 to 74 | Risky. Fix the Blockers and Majors before adding products. |
| Below 60 | Unsafe. Stop new monetization work until the Blockers are fixed. |

The bands are Claude's default for communication. They are not a published standard.

---

## 5. Report template

Write the report in this order. Keep it short where the evidence is short. Do not pad it.

### 5.1 Summary

- Game name, date of audit, repository path, dashboard date range.
- Score (uncapped and capped), verdict, and the single biggest risk in one sentence.
- Whether the audit is provisional (Unverified Blockers present).

### 5.2 Score table

A table with each group, its points, its credit and its score. Show the item counts for Pass, Partial, Fail and Unverified in each group.

### 5.3 Findings by severity

For each Blocker, then Major, then Minor:

- ID and title (for example "R3. Idempotent by PurchaseId").
- Status (Partial, Fail or Unverified).
- Evidence with label and location.
- What the risk is, in one or two sentences, with the principle named (for example "a receipt redelivered after a missed decision can grant twice").
- Fix reference (full filename).

Do not list Pass items except to note which Blockers passed.

### 5.4 Data request list

Each Unverified item, with the exact data needed, the metric name, the window and the reason it is needed. Keep the list short and specific. A request for "your analytics" is not useful. A request for "Monetization > Overview, paying users and ARPPU, last 28 days, screenshot" is.

### 5.5 Numbered change plan

A numbered list. Each entry has: the change, the item it fixes, the severity, the file that explains it, the expected effect and the measurement that will show whether it worked. Order by severity, then by dependency. Receipt fixes come before any new product.

Also list what must not change in this release, and why (for example "do not add a new pass until R3 passes").

### 5.6 Approval gate

End with: "Approve this plan, or tell me which items to change. I will not write Luau until you approve." Nothing in the implementation step starts before that approval.

---

## 6. Common mistakes

- **Marking receipt items Pass because a handler exists.** Existence is not safety. Check the branches, the save order, the default profile path and the return values.
- **Trusting a client event as a grant.** The pass finished event tells the client the prompt closed. It does not prove ownership. The server must check.
- **Counting Unverified as Pass to make the score look good.** Unverified scores zero. Keep the number honest and ask for the data.
- **Treating a speaker anecdote as evidence.** Revenue claims, CCU claims and "every consumable becomes a best seller" are anecdotes. They can motivate a test. They cannot pass an item.
- **Using the 7-day spend framing.** The current window is 28 days. Spend days is an important signal, not one of the most important ones.
- **Passing fake scarcity.** A stock count that is not enforced on the server is a Blocker, not a design choice.
- **Auditing only the shop UI.** Receipt, grant, economy and policy checks live in server code and data code. The shop is the least important place to start.
- **Ignoring outside-game sales.** A product listed on the details page can be bought when no player is in the game. Check the join-time path.
- **Scoring pricing without reading the price source.** A hard-coded label can be correct today and wrong the moment a price test starts.
- **Skipping the kids check because the game is "for everyone".** The audience is what it is. Without an age signal, assume children are present.
- **Writing the fix before the approval.** The plan is the deliverable of this audit. The Luau comes after the developer agrees.

---

## 7. Output Claude should produce

When this checklist is applied, the output is:

1. A short audit report (section 5), with the score, the caps and the verdict.
2. Every Blocker and Major with evidence labels and file locations.
3. The data request list for every Unverified item.
4. A numbered change plan with a measurement for each change.
5. A statement that nothing has been implemented, and an approval request.

The output does not include code, does not include a new product proposal without its pain statement and calculator result, and does not recommend a purchase change that fails a Blocker. When the developer approves the plan, the implementation follows 11-luau-implementation.md, and the design of any new product follows 13-product-design-templates.md.
