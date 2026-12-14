# Experiment loop and guardrails for monetization changes

**When to read this:** Read this before proposing any monetization change (a new developer product, a moved purchase prompt, a new pass, a price change, a new consumable, an ad placement, a subscription offer) and before deciding whether a shipped change should be kept or reverted. Read it together with `10-measuring-monetization.md` for the metrics and instrumentation, and with `12-audit-checklist.md` for the pre-launch checks.

This file does three things. It turns the speaker's working loop into a method Claude can apply to any game. It defines the hypothesis format, the evidence sources and the guardrails. It gives a keep-or-revert decision table. Every number and claim in this file is either a rule with a stated reason, or is labelled as an anecdote, an assumption or unverified.

---

## 1. The loop, and where it comes from

The speaker's loop (Video A, and again in Video B) is:

**research → form hypothesis → launch update → check results → keep or revert**

This is a restatement of the Build-Measure-Learn cycle from Eric Ries, *The Lean Startup* (2011). Ries's cycle is: build the smallest thing that tests an assumption, measure what users do, and learn whether to persist, pivot or stop. The speaker's version adds two things the cycle needs in practice: a research step before the hypothesis, and a "check results" step that covers guardrails, not just revenue.

| Speaker step | Build-Measure-Learn equivalent | What Claude does with it |
|---|---|---|
| Research | Learning before building: understand the baseline and the problem | Read the product list, prices, shop UI and prompt call sites in the repo. Ask for the dashboards. Look at competitor games. Watch play. |
| Form hypothesis | Stating the assumption to be tested | Write the hypothesis in the format in section 2. Refuse to launch without it. |
| Launch update | Build (the minimum change) | Propose the smallest change that tests the hypothesis. One product, one pathway or one price at a time. |
| Check results | Measure | Read the primary metric and every guardrail over a fixed window (section 6). |
| Keep or revert | Learn | Apply the decision table (section 8). Record the outcome. |

**Why the research step matters for monetization:** a product added without knowing the baseline cannot be judged afterwards. The speaker's own first step was "look at your top products and sort by sales", which is research. Without a baseline, "the new product sells" is not evidence of anything.

**Where the speaker's loop is weak:** the speaker describes his process as the thing that worked for him, with one game and a small number of changes. Several of the claims that came out of that process are anecdotes (see section 9). The loop itself is sound. The individual conclusions drawn from it should be checked, not copied.

---

## 2. The hypothesis format

Every monetization change needs one written hypothesis before code is touched. Use this form:

> **We believe** [the change, for which players] **will** [move the primary metric in a stated direction, by at least a stated amount] **because** [the evidence, from at least three sources, labelled]. **We will know it worked if** [primary metric] **over** [read window] **and** [every guardrail stays inside its band]. **We will revert if** [a stated kill condition].

Rules for a good hypothesis:

- **One primary metric.** Pick the single number the change is for: conversion, ARPPU, ARPDAU, product sales of a named product, or the prompt-to-grant rate. Name it. Monetization changes often move several numbers. The change must still be judged against one.
- **A named segment.** "All players" is rarely right. Say whether it is new players (first session), returning players, paying players, or players in one platform or region. A product designed for a mid-game pain should not be judged on first-session players.
- **A direction and a minimum effect.** "Conversion goes up" is not enough. Say how much, or say that the developer must decide what counts as a meaningful move before launch. If nobody can state a threshold, the hypothesis is not ready. Do not invent a threshold on the developer's behalf; propose one based on their baseline noise (section 7) and ask them to confirm.
- **Stated kill conditions before launch.** Decide what would make the team revert before the data arrives. A kill condition written after the data arrives is a rationalisation.
- **Evidence legs.** At least three evidence sources, from at least two categories (section 3). Each leg labelled.
- **Falsifiable.** A hypothesis that cannot be wrong ("this makes the game better") is not a hypothesis. Restate it.

### Worked shape (illustrative, not a recommendation for any game)

"We believe a 24-hour protection consumable for the base will raise paying-user conversion among players who have been robbed at least once, because (a) the top sellers in the product list show a pain-solving consumable performing, (b) players in the observed sessions are being robbed while away, and (c) audience feedback mentions being targeted. We will know it worked if conversion among that segment rises over a 14-day read window and D1 and first-play bounce stay inside their bands. We will revert if D1 for new players drops outside its band or complaints about targeting rise."

The example is shaped by the speaker's anecdote. The numbers are placeholders. The developer's own evidence replaces the example.

---

## 3. Evidence legs: at least three sources

The speaker's rule is: cross-reference several sources, because "each source gives the hypothesis legs to stand on." A single source is a single point of failure. The table lists the sources, what Claude can read from the repo, what to ask the developer, and the blind spots of each.

| Source | What Claude reads in the repo | What to ask the developer for | What it tells you | What it cannot tell you |
|---|---|---|---|---|
| Top products by sales (Monetization dashboard) | Product ids, names, prices, product-to-grant mapping in the ProcessReceipt handler | Top products sorted by sales, with price and counts, for at least the last 28 days | Which pain the market already pays to solve | Whether the product is profitable for the game's health, or whether it harmed retention |
| Funnel drop-off (shop and prompt funnel, FTUE funnel) | LogFunnelStepEvent and LogCustomEvent call sites, tutorial step code, shop open paths | Funnel step counts, if they exist; the tutorial step list | Where players stop before a purchase | Why they stopped |
| Engagement and first-session retention (D1, D7, play days, first-play bounce, playtime) | Tutorial and spawn code, first-reward code | D1, D7, play days, first-play bounce, playtime, session length, before and after dates | Whether new or returning players are getting value | Whether a monetization change caused a change, without a control |
| Audience feedback | Nothing, unless the game has in-game feedback hooks | Complaints and praise from Audience Feedback (verify location in Creator Hub), game group, Discord | What players find unfair, confusing, annoying or pay-to-win | How common a complaint is, unless the count is given |
| Observation of play | Nothing; this is a human task | Notes from a playtest session, recordings, or watching new players | Behaviour the metrics cannot show (AFK play, stuck states, ignored UI) | Representativeness of a small sample |
| Competitor research | Nothing in the repo | Names of competitors, what they sell, how they place prompts | Ideas that have worked elsewhere | Competitor sales. Public sales data for other games is usually not visible. A competitor's best-seller is an inference, not a measurement. |

### Rules for using these sources

- **Label every leg.** Use [code path:line] for what the repo shows, [user] for what the developer reports, [inferred] for Claude's own deduction, and [speaker anecdote] for claims from the talks. A hypothesis with three [inferred] legs is weaker than one with one [user] dashboard number.
- **Use at least two categories.** Three product-sales numbers are one category. A sales number plus observed play plus audience feedback is three.
- **Competitor research is a weak leg on its own.** The speaker's inference that "I can almost guarantee Sell Lemons' 2x offline earnings is their best-selling developer product" is a guess about a competitor's data the speaker cannot see. Treat competitor evidence as a reason to test, not as proof.
- **Observation beats assumption, but a single session is not a sample.** The speaker's AFK finding came from watching many players and from audience complaints. One playtest session of one tester is an anecdote; say so.
- **Speaker example, as used by the speaker:** the base-lock consumable was supported by (1) observed AFK players being robbed, (2) audience complaints about being stolen from, and (3) the product's sales once launched. That is three categories. The third category only counts after launch, so it cannot justify the launch alone.

### What Claude should ask for when a leg is missing

If a hypothesis has fewer than three legs, Claude says which categories are missing and asks for them. It does not invent the missing leg. A common gap is that the developer has sales data but no retention data for the same cohorts. In that case, the change is not ready to ship; the developer should either pull the retention numbers or run the change as a smaller test.

---

## 4. One stat at a time

The speaker's Video B lesson 6 is "relentless focus": if a stat is low, focus on that stat and only that stat until it improves. In the example, a game's first-play bounce went from 21% to 15%, and Home impressions rose. The speaker reports CCU going from about 2.5K to about 4.5K as the bounce rate improved.

**Treat this as a working rule with two limits.**

1. **The rule is about the focus of the work, not about ignoring guardrails.** Focus one primary stat per change. Keep every other stat as a guardrail that must not move the wrong way. The speaker's own Video A advice is to check playtime, D1, D7, session time and first-time experience, which is the guardrail list in section 7.
2. **The speaker's result is a correlation, not a controlled test.** The bounce change and the impression rise happened in the same period as other changes. The speaker does not report a control group. Claude should not tell a developer that "improving bounce doubles impressions". It should say that bounce and impressions moved together for one game, and that the developer should test whether the link holds for their own game.

### How to choose the focus stat

- Choose the weakest stat that blocks the next goal. If the goal is revenue and conversion is low because new players never reach the shop, the focus is the funnel step that is failing, not the revenue number.
- Do not choose a focus stat that the change cannot move. A pass for a permanent upgrade will not move spend days.
- If two stats are both weak, pick one for this change and queue the other for the next.

### Where designers disagree

Some designers prefer a composite metric (for example, revenue per 100 playtime minutes) because one-stat optimisation can hurt other stats. Others prefer one stat because it makes decisions clear. The default for this skill is **one primary metric plus explicit guardrails**. Use a composite only when the developer already uses one and can explain its weights. Do not invent a composite for the developer.

---

## 5. Update cadence and measurement noise

### What the speaker says

- In launch week, the speaker's team updated daily, sometimes twice a day (Video B, lesson 2). The message is "money loves speed".
- Data takes about 24 hours to update, sometimes up to three days early in a launch (Video B, lesson 7).

### What the data can and cannot support

- **Fast iteration is fine for bugs, copy and presentation.** A typo in a shop description or a moved icon does not need a multi-week read window. Ship these fast.
- **Fast iteration is risky for economy and price changes.** A price or a new consumable can change spend behaviour within hours, and a one-day read can mislead. Two reasons: the data for the first day is incomplete, and early buyers are often the most engaged players, not a typical sample.
- **Measurement noise is large for small products.** A product with 40 buyers per day will swing by large percentages from one day to the next. Claude should ask for counts, not only percentages, and should call a result inconclusive when the counts are too small to separate signal from variation. Use a standard two-proportion or before-and-after comparison with the developer, and do not invent a significance threshold.
- **Revenue is heavy-tailed.** A few large buyers can dominate ARPPU for a day. Check whether a change moved revenue from one whale or from many players.

### The default rules

- **One monetization change per read window where possible.** If two changes ship together, a change in conversion cannot be attributed. Stack changes only when they touch different surfaces and the developer accepts that the attribution is partial.
- **Use a read window that outlasts the data delay.** Do not decide on day one. The minimum for a decision is one full day after the data stabilises, and in practice the window in section 6.
- **Keep a change log with dates.** Every monetization change gets a date and an entry in the experiment register (section 10). Without dates, the developer cannot tell which change moved which number.
- **Do not change the same product twice in one window.** Flip-flopping on a price or a placement destroys the baseline for the next test.

---

## 6. Read windows and the data calendar

Use this table to decide what can be read and when. Times are relative to the moment of launch for the change.

| Window | What can be read | What must not be decided yet |
|---|---|---|
| Hour 0 to 24 | Errors, failed purchases, ProcessReceipt health, prompt call rate, obvious crashes, whether the product appears in the shop | Revenue, conversion, any verdict |
| Day 1 to 3 | Early revenue, early conversion, early funnel shape, complaints that spike; check for bugs and regressions | Keep or revert for economy or price changes |
| Day 3 to 7 | Stable revenue and conversion for the exposed group; first-session retention for new players in the window | D7-based decisions |
| Day 8 and later | D7 for cohorts that first played after launch becomes readable. D7 needs seven days after a player's first session. | Long-horizon effects, which can need more than a month |
| 28 days | The Home signals spend days and Robux spent per user are now measured over 28 days (changed from 7 days in June 2026). A 28-day window is the minimum for a spend-days verdict. | Anything shorter than a full cycle for the developer's game |

### Rules for these windows

- **Retention needs time by definition.** A D1 result for players who started on launch day is available only after one day has passed for them. A D7 result needs seven days. A change that is judged on D7 cannot be judged before about eight days after launch, and the exact date depends on the developer's data delay.
- **The speaker's 24-hour lock result is an early read.** The speaker says the 24-hour lock "became our top seller" two days after launch (Video A). That is a valid signal of demand, and an incomplete signal of harm. It is not a verdict on retention.
- **Do not read the same window twice with different expectations.** Pick the window before launch.

### The experiment alternative for price and product tests

Before/after comparisons are confounded by everything else that changes over time: weekday mix, holidays, Home algorithm changes, competitor launches, game updates and seasonal events. A randomised split removes most of these, because both groups live through the same period.

- **For price or product tests, prefer a concurrent control.** Randomly assign players to the old and new variant, and compare them over the same dates.
- **The repo may already use a ConfigService pattern for remote values.** If it does, the experiment can be built on it: the server reads a variant assignment, the product or price depends on the variant, and the dashboards split by variant. The brief for this skill gives a planning default of 14 to 60 days for such a test. **This duration is not verified in the research notes. Check the current experiment and config documentation before promising a window to the developer.**
- **If the repo has no experiment mechanism,** Claude should say so and propose the smallest one, rather than building a full framework. The implementation belongs in `11-luau-implementation.md`.
- **Randomisation must be by player, not by server.** A server-level split puts players on the same variant in the same session and can mix players across variants in the dashboards. Check that the assignment is stable for a given player across sessions. Do not store personal data in the assignment.
- **Do not test a price on players who cannot see the difference.** A variant that changes a price in a product the player never sees is not a test of anything.

Price tests have an extra constraint. Managed Pricing and regional pricing change what a player pays by region. A price experiment must account for regional price levels, or it will read regional mix as a treatment effect. See `07-pricing-and-managed-pricing.md`.

---

## 7. Guardrail metrics

A guardrail is a metric that must not get worse beyond a band while the primary metric is being optimised. Every monetization change has guardrails. Claude should list them in the hypothesis and ask the developer for the baseline of each before launch.

### The default guardrail list for monetization changes

| Guardrail | Where it comes from | Why it is a guardrail | What a bad outcome looks like |
|---|---|---|---|
| D1 retention | Developer retention analytics (verify location in Creator Hub) | A change that drives early players away harms every later metric | D1 for new players falls outside its band after the change |
| D7 retention, read as play days | Home Recommended-for-You signal "play days" (the most important signal group); D7 retention from the developer | Play days are the cleanest long-run health signal Roblox publishes | Play days drop, or D7 falls for cohorts that first played after launch |
| Playtime | Home signal "playtime" (most important group) and developer session analytics | A monetization change that makes players leave faster is almost always a pay-to-skip or annoyance signal | Average playtime per user falls outside its band |
| First-play bounce | Home signal "first-play bounce" (most important group) | New players leaving in the first moments makes every downstream metric worse | Bounce rises after a change to the first minutes, a join pop-up, or a shop prompt that fires early |
| Session length | Developer session analytics | A short session can mean a shop prompt is in the way | Average session length falls, especially for new players |
| FTUE funnel | Tutorial step code, funnel events if present, developer funnel reports | A new prompt in the first session can break onboarding | A tutorial step has a higher exit rate after the change |
| Conversion (paying users divided by DAU) | Monetization > Overview | Primary for many changes; also a guardrail for changes aimed at ARPPU | Use as guardrail when the primary is ARPPU or a product |
| ARPDAU | Monetization > Overview | Revenue per player per day balances conversion against ARPPU | Use as guardrail when the change is a higher price tier |
| Refund and complaint signals | Creator Hub audience feedback (verify location); refund data if the developer can see it | Refunds and complaints are the signal that players feel the price or pressure is unfair | Complaints about the product or about pressure rise. If refund data is not visible, mark it "not available" rather than guessing. |
| Audience feedback | Creator Hub audience feedback and the game's community channels | Qualitative signal that the metrics miss | Repeated complaints about a mechanic, a prompt, pressure, or a fairness issue |

### How to set a band without inventing numbers

- **Measure the noise first.** Use the developer's last several weeks of daily values for each guardrail, with no monetization changes in that period. The band is the normal variation in that data. Do not invent a band from a rule of thumb.
- **Set the band before launch.** A band set after the data arrives is not a band.
- **Use direction, not only level.** A guardrail that falls is a concern even if it stays inside a generous band. A guardrail that rises is usually good for retention, but check whether it rose because a player was pushed into a purchase.
- **Check guardrails for the right segment.** A product aimed at paying players can move payer metrics a lot while leaving non-payers unchanged. Non-payer D1 is often the guardrail that matters most. Pay-to-win and pay-to-skip problems show up in non-payers first.

### Guardrails the speaker names, mapped to this list

The speaker's Video A check list (playtime, D1, D7, session time and first-time experience) is covered by rows 1, 2, 3, 4, 5 and 6 of the table above. The speaker does not name refunds or audience-feedback thresholds; they are added here because they are the earliest visible signal of unfair pricing.

---

## 8. Keep or revert: the decision table

Apply this table after the read window closes. "Primary" is the one metric named in the hypothesis. "Guardrails" are the list above.

| # | Primary | Guardrails | Decision | Next step |
|---|---|---|---|---|
| 1 | Up, meaningfully | All inside band | **Keep** | Keep the change. Run one more window to confirm the effect is stable. Record it in the register. |
| 2 | Up, meaningfully | One of playtime, D1, D7 or FTUE falls outside band | **Do not keep as shipped** | Revert, or redesign the price, placement or product value. Do not simply keep and hope. Re-test the smaller version. |
| 3 | Up, meaningfully | Complaints or refunds rise about fairness or pressure | **Pause, then revert** | Read the feedback. If the complaint is about the product's fairness, the change is a dark pattern in effect, whatever it was meant to be. Revert. |
| 4 | Up, meaningfully | Free path has become unplayable or the economy has inflated or deflated | **Revert immediately, then fix the economy** | Revenue gained at the cost of the economy is not a gain. See `05-economy-safety.md` and the roblox-core-loop skill. |
| 5 | Flat | All inside band | **Inconclusive, not a win** | If data is thin, extend the window. If the window is complete, revert or leave as-is, but do not count it as a success in the register. A flat monetization change adds code and support load for no return. |
| 6 | Down | Flat | **Revert** | Restore the previous state. Check the data pipeline first (section 9) in case the drop is a measurement problem. |
| 7 | Down | Any guardrail down | **Revert** | Restore the previous state. Record the failed hypothesis so it is not retried unchanged. |
| 8 | Any | Data incomplete (under one full day, or a known dashboard delay) | **Wait** | No decision yet. Set a date to read again. |
| 9 | Any | Receipt errors, NotProcessedYet spikes, or purchases charged but not granted | **Hotfix first, then re-read** | This is a bug, not a monetization verdict. Fix the grant path (see `11-luau-implementation.md` and the roblox-datastores skill) before reading revenue again. |

### Decision rules

- **A keep needs a confirmed primary move and clean guardrails.** A primary move with a guardrail falling is not a keep.
- **A revert is not a failure.** Record it. The register should show reverts as often as keeps, or it is not being honest about the loop.
- **When in doubt on a price change, revert.** Prices are easy to raise later and hard to lower without damage. A price cut is harder to undo than a product removal. This is a judgement call, not a law.
- **Never keep a change because it made money if it hurt the economy or fairness.** Money from pressure is not a durable signal (see `08-ethics-policy-and-kids.md`).

---

## 9. How to revert correctly

A revert is a monetization change too, and it has its own failure modes.

- **Do not revert by refusing receipts.** Removing a product from the shop is safe. Changing the ProcessReceipt handler so that purchases already charged are no longer granted causes refunds, chargebacks and complaints. Players who bought the product keep the right to the grant. The handler must keep granting already-charged PurchaseIds. See `11-luau-implementation.md` for the receipt rules.
- **Keep the old product ids in the grant mapping** for as long as any purchase of them could still be in a receipt queue. Removing the mapping can strand a purchase.
- **Save the pre-change state.** Before launch, record the product list, prices, prompt call sites and UI state. A revert should be a single known step, not a reconstruction from memory.
- **Check the data before reverting.** A drop in revenue can be a dashboard delay, a bad date window, or a broken telemetry call. Check the dashboards and the telemetry events (see `10-measuring-monetization.md`) before assuming the change caused it.
- **Annotate the dashboards** with the change date and the revert date if the developer's dashboard allows it. If it does not, keep the register.

---

## 10. The experiment register

Claude should keep one register of monetization experiments for each game, in the developer's own repo or documentation, and update it at every decision. The register is the only way to tell, later, which changes worked.

Each row:

- **Date** of launch and of decision.
- **Change** in one sentence.
- **Hypothesis** in the format of section 2.
- **Evidence legs**, labelled (section 3).
- **Primary metric** and its baseline value.
- **Guardrails** and their bands.
- **Read window**.
- **Outcome** with the numbers.
- **Decision** from section 8 (keep, revert, pause, inconclusive, wait).
- **Next step.**

A register with only keeps is suspicious. A register with no baselines cannot be judged.

---

## 11. Other Video B lessons relevant to the development process

These lessons are about how the team works, not about monetization directly. Claude mentions them only when they bear on a concrete problem in the repo or in the team's process. Each one is the speaker's experience, labelled as such.

### Playtest constantly, with a test place and playtesters

- The speaker keeps a live game and a test place, and sends playtesters a link to the test place (Video B, lesson 3). The point is to watch new players and to test changes before they reach the live game.
- The speaker's line is "If you're not at the top of your own game's playtime leaderboard, you're not testing enough." This is rhetoric. The useful part is the habit of playing the game as a new player, regularly.
- Claude's role: when a monetization change has no playtest, ask whether a test place exists and whether a new player has played the change. For test setup and multi-client playtesting, see the roblox-dev:roblox-testing skill.
- **QA Central** is a third-party Discord server the speaker names for finding testers. It is not a Roblox service. Claude should describe it as a third-party community, and should not present it as an official channel.

### Test task before hiring, and pay for non-trivial test work

- The speaker says to give candidates a paid or unpaid test task before hiring, for example a sample model, and to set a deadline and standard (Video B, lesson 1).
- **Ethics rule:** a short sample is a fair ask. A large unpaid task that is then used in the product is not. If a test task takes more than a trivial amount of work, pay for it. Claude should flag any plan that asks a contractor to do substantial production work for free.
- The speaker's "radical ownership" point is valid as management advice, but Claude should not give personnel advice on specific people. It can suggest a standard, a deadline and a clear acceptance check.

### Launch early instead of building for months

- The speaker says "don't spend months building and adding too much. Launch, because the real work starts when you get data" (Video B, lesson 7 story).
- The principle is the Lean Startup point that learning comes from shipping. It is the reason this file asks for one small change per window.
- The limit: launching early is not the same as launching something not unique. See section 12 on the clone story.

### Patience, and cross-referencing data

- Covered in sections 5 and 6. The speaker's "data takes about 24 hours" is a real constraint, and the 3-day early-launch delay is the speaker's observation.

### Network by giving value

- The speaker says to offer something of value when asking for help: money for a consultation, or a report of a game-breaking bug in another developer's game (Video B, lesson 4). The principle is reciprocity. Claude may suggest it when a developer is looking for collaborators or feedback. It is not a monetization rule.

### Thumbnails and volume testing

- The speaker ran two ad campaigns of 25 thumbnails each (50 total) for a game, and says AI-made thumbnails outperformed hired artists on CTR and PTR for him (Video B, lesson 5).
- **The 25-per-campaign figure is unverified.** The research notes do not confirm a per-campaign limit for ad tests. The claim that AI thumbnails always beat artists is the speaker's experience.
- For thumbnail testing, packaging, icon and title work, see the roblox-market-fit skill. Monetization is not the place to run thumbnail experiments.

---

## 12. The clone story: do not treat it as advice

The speaker tells a story (Video B, lesson 7) of a polished game that "flopped", and a competitor that launched an identical game with the same core loop and mechanics and a slightly changed map, and got about 10K CCU.

**Do not treat this as advice to clone.**

- It is one anecdote. The speaker does not report the competitor's data or the cause of the result.
- Roblox deprioritises experiences that are not unique. The uniqueness and originality rules that apply to discovery mean that a near-copy with a changed map is not a safe strategy. See the roblox-market-fit skill for the rules and for how to find a real gap.
- The useful insight is narrower. The speaker's own advice is to do competitor research and find a gap before investing months in building, and to launch rather than polish. That insight is kept in section 11. The clone itself is not.
- When a developer asks whether to copy a competitor's loop, Claude should refer them to roblox-market-fit and should not endorse the clone story.

---

## 13. What to ask the developer for an experiment

Before proposing a change, Claude asks for, and records the answers to:

1. The current hypothesis, and the evidence for each leg (categories and labels).
2. The primary metric, its baseline and the period the baseline covers.
3. The guardrails and their normal variation over several weeks, with no monetization changes in that period.
4. The launch date and the read window they commit to.
5. Whether any other change ships in the same window (a changelog entry is enough).
6. Whether a control or concurrent variant is possible, and if not, what the developer will accept as weaker evidence.
7. The kill conditions, stated in advance.
8. The data the developer can share: daily values for the primary and guardrails, product sales sorted by sales, and any audience feedback from the window.
9. Whether receipt errors are visible in the Shop health banner (see `10-measuring-monetization.md`).

If the developer cannot answer items 2, 3 or 7, the change is not ready to launch. Say so, and propose the minimum needed to make it ready.

---

## 14. Common mistakes

- **Reading a 24-hour result as a verdict.** Data takes about a day to stabilise and can take up to three days in a launch. Keep the read window in section 6.
- **Changing a price, a placement and an economy value in one update.** Three changes cannot be attributed. Split them.
- **Calling bestseller rank a success.** A product can rank first and still be harming D1, playtime or fairness. Rank is a signal of demand, not of health.
- **Copying the speaker's metric as a goal.** "7-day spend days" is an old framing. The current Home window is 28 days, and spend days is not in the most-important signal group. Do not set spend days as the target without first checking that it is the constraint.
- **Using competitor research as proof.** A competitor's result is a reason to test, not evidence that the change works.
- **Keeping a change that raised revenue and lowered playtime.** Revenue up with playtime down is the classic sign of pay-to-skip pressure. Revert or redesign.
- **Reverting by refusing receipts.** This creates refund and complaint problems. See section 9.
- **Setting the guardrail band after the data arrives.** That is not a guardrail.
- **Running the experiment on the wrong segment.** A paying-player product judged on all players will look weaker than it is; a free-player change judged on payers will look like nothing happened.
- **Counting a flat result as a win.** A flat result with no harm is inconclusive, and it adds maintenance cost.
- **Ignoring the non-payer.** Non-payers are where pay-to-win and pay-to-skip problems appear first. Their D1 and playtime are guardrails.
- **Using "fake urgency" as a lever.** A timer, a fake stock count or a countdown that the game does not enforce is not an experiment worth running. See `06-limiteds-scarcity-and-status.md` and `08-ethics-policy-and-kids.md`.

---

## 15. Output Claude should produce

When applying this file, Claude writes:

1. **The hypothesis** for each proposed monetization change, in the format of section 2, with the three or more labelled evidence legs.
2. **The primary metric and guardrails** for each change, with the baseline values the developer supplied, and the bands (marked "proposed, confirm with developer" if the developer has not yet supplied the noise data).
3. **The read window** and the decision date, with the data calendar from section 6.
4. **The kill conditions**, stated before launch.
5. **The experiment design**: a plain A/B split, a concurrent control, or a before/after comparison with its confounds listed. For price tests, the regional pricing note from section 6.
6. **A request list** for the developer: the items in section 13 they have not supplied.
7. **The register entry** for each change (section 10), in the developer's repo or documentation.
8. **A decision recommendation** for any change already shipped, using the table in section 8, with the outcome numbers quoted from the developer's data and each number labelled.

Claude does not write the Luau for experiments or telemetry here; it points to `11-luau-implementation.md`. Claude does not tell the developer that a change worked until the decision table says so.

---

## 16. Pointers

- `10-measuring-monetization.md`: dashboards, instrumentation (economy, funnel, pathway and prompt-closed events), and diagnostics.
- `05-economy-safety.md`: economy sinks and sources, and how to tell a monetization change has broken the economy.
- `07-pricing-and-managed-pricing.md`: price tests, regional pricing and managed pricing.
- `08-ethics-policy-and-kids.md`: pressure, fairness, paid random items and the young audience.
- `11-luau-implementation.md`: receipt handling, telemetry module, experiment assignment, and the grant path.
- `12-audit-checklist.md`: pre-launch checks.
- roblox-core-loop skill: economy sources and sinks, progression.
- roblox-first-minute skill: onboarding, first-minute prompts and FTUE funnels.
- roblox-market-fit skill: packaging, thumbnails, uniqueness, and whether to copy a competitor.
- roblox-dev:roblox-testing skill: test places and playtesting.
