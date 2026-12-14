# Economy safety: how paid products break economies

When to read this: read this file whenever a developer product, game pass, consumable, currency pack, multiplier, boost, offline earning, auto-collect feature, speed or power upgrade, or any PvP-relevant purchase is part of the monetization critique or plan. Read `roblox-core-loop/references/07-economy-sources-and-sinks.md` alongside it, because a paid grant is a source and a paid protection or boost changes sinks and progression, and the two must be balanced together. Pricing ladders and price tests are in `07-pricing-and-managed-pricing.md`. Purchase placement is in `04-purchase-pathways-and-placement.md`. Consumable design is in `03-consumables-and-spend-days.md`. Limited items and status products are in `06-limiteds-scarcity-and-status.md`. Luau that implements grants, multipliers and logging is in `11-luau-implementation.md`.

## 1. The principle: a paid product is an economy change

A Robux purchase that grants currency is a source flow for the economy, the same as a gameplay reward, with two differences. It can be large in one step, and it arrives on the player's schedule, not the designer's. A paid multiplier changes the rate of every source it touches. A paid boost changes which parts of the loop the player skips. A paid protection changes who is a target in PvP.

The speaker's core warning is that cheap, large currency packs damage the economy: "A huge cash pack for 9 Robux will cook you." [speaker anecdote] The speaker gave no pack sizes, earn rates or stage data, so the warning is a principle to test with this game's numbers, not a measured result. The same applies to his other economy claims in this file.

Rules:

- Before any currency product is approved, translate it into free-play time. A price that looks cheap in Robux can be a large fraction of the early game in minutes.
- Treat every paid grant as a source flow and every paid multiplier as a change to the source rates in the core-loop economy audit (`roblox-core-loop/references/07-economy-sources-and-sinks.md` section 14, steps 5 to 7).
- A paid product that changes who wins a contested interaction is a fairness problem, not only an economy problem (section 7).
- A paid product that is also a retention risk must pass the guardrails in section 9 before it ships.

Evidence to read from the repo:

- Product IDs and product tables, and where they are defined. [code path:line]
- Currency grant code paths, including the `ProcessReceipt` handler and each branch that grants currency or power. [code path:line]
- Every `PromptProductPurchase` and `PromptGamePassPurchase` call site, and what is shown before the prompt. [code path:line]
- Every `UserOwnsGamePassAsync` check and what changes when it returns true. [code path:line]
- Multiplier code: where a multiplier value is read, where it is multiplied into a reward, and whether it runs on the server. [code path:line]
- Offline earning code: the formula, the cap on offline hours, and when the offline amount is computed. [code path:line]
- PvP code: steal, attack, damage and protection branches, and any stat that changes an outcome. [code path:line]

Evidence to ask the developer for:

- Top products sorted by units sold and by revenue, separately. The speaker's method starts here [speaker anecdote].
- Revenue, paying users, ARPPU and ARPDAU by product where the dashboard allows it (`10-measuring-monetization.md`).
- Average currency earned per hour per stage, from the economy dashboard or from the code model (core-loop 07 section 4).
- Retention and playtime split by payer status, if available.
- Audience feedback about the mechanic the product solves. The speaker quotes complaints such as "tired of being attacked and stolen from" [speaker anecdote]. Ask for the actual feedback, not a paraphrase.

## 2. Minutes of play per Robux

The most useful single check for a currency product is how many minutes of free play its Robux price replaces, at the stage where it is sold. Compute it for every currency product:

```
minutes_equivalent = pack_currency_amount / free_earn_rate_per_minute(stage)
robux_per_free_minute = price_in_robux / minutes_equivalent
```

Definitions:

- `free_earn_rate_per_minute(stage)` is the free earn rate at the stage the player is in when the offer is shown. Take it from the per-source table (core-loop 07 section 4) and the loop timing, not from a guess. Label it as an estimate if the timing is estimated.
- Use the stage, not the average. A pack that is harmless for a level-40 player can be most of the early game for a new player.
- Compute at least three stages: the first hour, the mid-game stage where the first real purchase decision happens, and the stage where the dashboard shows most paying users.

Worked example. These numbers are made up for illustration and are not from any game:

| Product | Price | Currency granted | Free earn rate at this stage | Minutes replaced | Hours replaced |
|---|---|---|---|---|---|
| Small pack | 9 Robux | 50,000 | 500 per minute | 100 | 1.7 |
| "One bill" pack | 9 Robux | 5,000,000 | 500 per minute | 10,000 | about 167 |

The same price buys 100 times the currency. The second pack is the "cook you" pack the speaker describes. It removes roughly a week of free play at a few hours a day from a single purchase. [speaker anecdote for the warning; the numbers are illustrative]

Decision rules:

- Claude's default flag: a single purchase that replaces the free time to the next major progression gate at the stage where it is sold. This is a heuristic chosen for this skill, not a platform rule. Flag it as a risk and let the developer decide.
- A stronger flag: a single purchase that replaces more than half of the free play to the next gate. Report it as high risk.
- A purchase that replaces less than a single session is usually convenience and safe to sell. Check the sink side before approving it (section 3).
- For consumables, compare cost per minute saved, not the price alone. A 19-Robux boost that saves 10 minutes costs 1.9 Robux per minute saved. A 19-Robux boost that saves 4 hours costs far less per minute. Put both on the same table before you judge them.

Evidence labels: the earn rate is [code path:line] plus a loop-timing estimate, so label the result [inferred] until the developer confirms the timing.

## 3. Scale packs to progression, not to fixed amounts

A fixed-amount pack has a value that changes with the player's stage. The same 50,000 currency is 100 minutes of free play at stage 2 and a few seconds at a later stage, where earn rates are much higher. So fixed packs become trivial late and dangerous early. That is the usual reason a pack that looked fine at launch breaks the economy a month later (core-loop 07 section 7 describes the same pattern as inflation).

Fix: define each pack as a share of the cost of the next progression goal at the stage where it is sold:

```
pack_currency = share × cost_of_next_goal(stage)
```

Rules:

- The share is a designer choice. Claude's default for a convenience pack is a small share of the next goal, so that the pack saves time without removing the gate. The number is a heuristic chosen for this skill, not a standard. Put the share in the critique and let the developer set it.
- Keep the Robux price in a stable band across stages when possible, so the purchase is understood. If the Robux price changes with the stage, the player is paying more for the same thing later, which feels unfair.
- Implement scaling as stage bands with fixed product IDs, not as a grant amount computed inside the receipt handler. A fixed product ID per band keeps the receipt deterministic, makes each offer auditable in the product table, and avoids a grant that depends on state the player can change between prompt and receipt. The Luau pattern is in `11-luau-implementation.md`.
- Re-check every band whenever the earn rate, the cost curve or the number of stages changes. A pack that was sized for the old curve is now a different product.

Anti-patterns:

- A "biggest pack" that is sized for the endgame and sold at the start.
- A pack that scales with a multiplier that the player can buy separately. That stacks two paid products into one hidden pack (section 4).
- Packs whose currency amounts are hard-coded in two places that disagree, one for the UI and one for the grant. Check this in the code (core-loop 07 section 14, price table audit).

## 4. Multipliers: stacking math

Multipliers are the quickest way to make a source wrong. Each paid or event multiplier looks small on its own. They compound.

Design sanity formula:

```
effective_rate = base_rate × Π over categories ( 1 + Σ bonuses in that category )
then clamp to the published cap
```

Rules:

- Stack bonuses additively within one category. Two separate "2x" boosts of the same kind give 1 + 1 + 1 = 3x, not 4x. Claude's default for same-category stacking is additive; deviate only if the design explicitly wants compounding and the developer has modeled it.
- Multiply across different categories only with a cap. A 2x offline boost, a 2x game pass, a 1.5x event bonus and a 3x temporary boost multiply to 18x if they are all multiplicative, which is far beyond what the sink curve was built for.
- Set a published ceiling for the total multiplier and check the sink curve against it. The ceiling must be a number in the design, not a comment.
- Check whether the multiplier applies to the source it claims to. A multiplier that applies to offline earnings only is different from one that applies to active income, and a multiplier on the offline cap is different again.
- Check whether any multiplier multiplies another multiplier's output (income on income). That is compounding, and it is the most common source of accidental inflation.

Code checks:

- Find every place a multiplier is read and every place it is multiplied into a reward. Count them. A reward that is multiplied in three places is a common finding. [code path:line]
- Confirm the multiplier is computed on the server from the owned-pass check or the active timer, not from a client-sent value.
- Confirm the timers for temporary boosts are stored with an end time and not a local countdown that resets on rejoin.

Report the maximum effective multiplier the game can reach, with the stack that produces it, in the critique. Name the products in the stack.

## 5. Auto-collect, AFK and idle earnings

Auto-collect converts an active verb into a passive source. It is the most powerful change in this family, because it changes what the loop is, not only how fast the loop runs. The core-loop critique treats the active verb as the link between the core action and the reward (core-loop 07 section 1).

The speaker's example is useful. His game requires the player to run between servers to collect data, and an auto-collect pass was suggested. He rejected it because "auto-collect could wreck the entire economy of the game" [speaker anecdote]. He also noticed AFK players, which made no sense for an active game. The default this skill takes from that example: do not sell auto-collect unless the developer has modeled the passive rate as a source and the sinks absorb it.

Rules:

- Treat any passive earn rate as a time-based source (core-loop 07 section 4). Compute passive currency per hour for a player who does nothing, and compare it with the active rate.
- If the passive rate is near or above the active rate for a typical player, the active verb is optional. That is a loop finding, not only an economy finding.
- Do not sell a pass that removes the active verb while the verb is the core loop. Selling the removal of the verb sells away the thing the game is about.
- If a passive source is sold, cap it. Put the cap in the design and in the code, and state the time it covers.

Diagnosing AFK in an active game:

- Measure the share of playtime with no input, if the platform allows it [inferred; confirm what the data can show]. A high share in a game designed to be active is a loop signal, not a player problem.
- Ask why players are AFK. In the speaker's game the AFK players were being robbed by PvP, which made idle safety a rational choice [speaker anecdote]. A player who must stay at the base to avoid losses will often leave the game running.
- Check whether AFK time counts toward playtime metrics. If it does, a rise in playtime may be AFK, not engagement [inferred]. Do not read the playtime signal without separating the two. The discovery signals are in `10-measuring-monetization.md`.

Common mistake: treating AFK as a monetization opportunity without checking whether the loop itself pushed the player to AFK. Fix the reason first; sell relief only if the relief is fair and the free path is still playable (section 7).

## 6. Offline earnings: 2x with progression compensation

Offline earnings are a time-based source that runs for every player every day. Core-loop 07 section 4 says offline income is a larger source than it looks for that reason. A 2x offline product doubles that source for the buyer, and the speaker says it must be compensated [speaker anecdote]: "If I have 2x offline earnings, my economy and long-term progression must compensate for it."

Compute before shipping:

- Offline currency per hour at each stage (the offline rate), times the average number of offline hours that count per day (the cap, the usual absence pattern, and the day rhythm), times the multiplier. This is the extra currency the product adds per day per buyer.
- Compare that figure with the sinks for the same player per day (core-loop 07 sections 5 and 6). If the extra currency exceeds the sinks a buyer can absorb, progression is compressed for that buyer.
- Check the offline cap. A cap bounds the multiplier's effect; a player who is away for days receives at most the cap times the multiplier. If there is no cap, the multiplier is unbounded and the product must not ship until a cap exists.

Compensation options, in order of preference for Claude's default:

1. Cap the offline window, and let the multiplier act on the capped amount only. This keeps the effect bounded.
2. Raise the cost of the next gates for everyone, so the buyer's faster accumulation buys convenience, not skipped gates. This touches the free path, so re-check time-to-gate for a non-payer.
3. Make the multiplier affect convenience items only, not progression gates. Deviate only if the developer has modeled it.

Do not compensate by making the free path worse on purpose (section 9 and `08-ethics-policy-and-kids.md`).

Recurring purchase risk: a 2x offline consumable that the player re-buys each day is a daily treadmill. It creates the spend-days pattern that the speaker's method depends on [speaker anecdote]. The consumable design rules are in `03-consumables-and-spend-days.md`. Check that the product saves real time and does not ask the player to pay for time they would have had anyway, because that is a fairness problem, not a convenience.

Prompt and placement: the speaker's prompt appears when the player walks over the offline collect pad, reading "Do you want to 2x that for 19 Robux?" [speaker anecdote]. This is a strong placement because the pain is the largest at that moment. Check the prompt for three things:

- It shows the actual pending amount, and the 2x result of that amount, computed from the same number the grant will use. A prompt that shows a stale or estimated number is a misleading description.
- It is dismissible without a repeat prompt in the same moment.
- The player who declines still collects the normal amount. A prompt that removes the base amount is a dark pattern.

## 7. Pay-to-win in PvP

The principle: pay for convenience, cosmetics and time-limited protection, not for dominance in a contested interaction. Classify every paid product before it ships:

| Class | Example | Default |
|---|---|---|
| Convenience | Saves time on activities nobody contests | Allowed, with a sink and progression check (sections 2 and 3) |
| Cosmetic | Changes appearance, no mechanical effect | Allowed. Also see `06-limiteds-scarcity-and-status.md` |
| Protection | Time-limited defence, such as a base lock | Allowed if the free path has a real defence too and the paid one is not the only way to be safe |
| Contested power | Faster stealing, more damage, longer reach, better detection, speed that decides a race or a steal | Avoid. Flag. Only deviate with explicit design reasoning and a fairness test |

Speed is the tricky class. In the speaker's game, speed changes how a player runs between servers and how exposed they are to theft [speaker anecdote]. If speed changes who gets a steal or who escapes one, it is contested power, not convenience. Check the code path that uses speed in an interaction, not only the stat's name. [code path:line]

Fairness tests:

- The non-payer test. Could a non-payer with the same time and skill win a contested outcome? If the answer is no, the product is pay-to-win.
- The victim test. Measure the victim rate by payer status: how often a non-payer is a target, compared with a payer. If non-payers are repeatedly the victims, the game is farming the people who do not pay, and the feedback will say so.
- The protection test. If the free protection is weaker than the paid one, ask why. A deliberately weak free path to sell relief is a dark pattern, and it costs retention (section 9 and `08-ethics-policy-and-kids.md`).
- The target-pool test. When more players buy protection, the pool of unprotected targets shrinks, and the remaining targets are the non-payers. Measure the unprotected share over time. If it falls, the attackers' experience degrades, or the non-payers are farmed.

The speaker's sequence has a sound structure and a risk. He first added a free base lock on a timer, borrowed from another game in the genre, then sold a 24-hour lock as a developer product, which became a top seller within days [speaker anecdote]. The structure is acceptable if the free lock stays a real defence. The risk is that the paid lock is the only effective defence for the player who matters most, and the free lock is a token. Check the strength of both before approving.

Principle from the research notes: selling relief from a pain the game creates (theft, grind) is legitimate only while the free path stays fair and playable. The pain itself is a design problem to fix first.

## 8. Logging paid currency: LogEconomyEvent with IAP

Every Robux-funded grant should be separable from earned currency in the economy dashboard. The mechanism is the transaction type on the Source flow.

Rules:

- Log the grant as a Source flow with the IAP transaction type, after the grant is saved and the receipt decision is final. Do not log a grant that failed. This is the same rule as core-loop 07 section 12.
- Use the product's SKU as the item identifier, so each paid product is visible in the flows.
- Log the spend of paid currency as a Sink with the normal transaction type (Shop or Gameplay). The spend is not an IAP flow.
- The dashboard cannot tell which coins are paid when they are spent, if one balance is shared. An event log records amounts and balances, not origin. If the developer needs a paid-versus-earned spend split, track a paid-origin balance in the player's profile and decide which balance a spend consumes first. Document the rule. Claude should flag this as a gap when the question is asked.
- A custom field (three at most) can carry the paid-origin balance after the transaction, so the dashboard can see the paid share over time. This is a suggestion; confirm the field names and limits against the current docs.
- Premium currency with its own currency type is the default when the paid currency buys core progression (core-loop 07 section 3 and section 17). A separate currency type makes the split trivial. If the premium balance is also the earned balance, one currency type with IAP tags on the grant is the fallback. Say which one the game uses.
- Do not log economy events from the client (core-loop 07 section 12.1).

The enum names come from the research notes (IAP, ContextualPurchase, Gameplay, Shop, TimedReward, Onboarding). Confirm each against the current documentation before writing code. Use IAP for every Robux-funded currency grant. Use funnel events for the purchase pathway (`04-purchase-pathways-and-placement.md`) rather than a currency flow.

## 9. Retention guardrails

Every paid product can move retention. Set the guardrails before the product ships, not after the first week of data.

Guardrail set:

| Metric | Why it matters for a paid product | Watch for |
|---|---|---|
| D1 retention | First-day return is the first casualty of a bad paywall | A drop in new-player D1 after a new prompt or pop-up |
| D7 retention | Shows whether the economy works after the first week | A paid product that lifts D1 but not D7 |
| Session length and playtime | A product that shortens sessions is a product that shortens the game | Playtime per user falling while revenue rises |
| First-play bounce | Discovery signal; the most important Home Recommendations signal | Bounce rising after a purchase prompt in the first minute |
| Play days | Discovery signal; among the most important | Fewer days played per user after a paid consumable |
| FTUE and first-session completion | A paid product shown before the first goal is a retention risk | Completion falling after a shop or prompt is added early |
| Spend days (28-day) and Robux spent per user | Revenue shape signals, named as important, not most important | Spend days rising while play days fall |

Rules:

- Write the stop condition for each guardrail before launch. The threshold must be a number and the baseline must be written down. Claude should not choose thresholds after the data arrives.
- Claude's default baseline: a same-period comparison from before the change, with the same weekday mix, plus the trailing four weeks for normal variation. A drop is a trigger only if it falls outside the normal variation of that window. The default is a heuristic, not a platform rule.
- Split every guardrail by payer status. A product can raise revenue while lowering play for the non-paying majority, and the average can look fine.
- Do not judge a product in the first day. The dashboards generally lag about 24 hours, and new games can lag longer. The speaker reports up to three days early in a launch [speaker anecdote]. Use at least a full daily cycle, and a week for trend claims (core-loop 07 section 13).
- Run price and product changes as experiments with one variable at a time (`09-experiment-loop-and-guardrails.md`).
- Note that spend days and Robux per user are not the discovery signals that matter most. The most important signals are PTR, first-play bounce, play days and playtime [research notes; Roblox discovery docs]. A consumable that raises spend days while lowering play days or first-play bounce hurts the signals that bring players in. The 28-day window replaced the 7-day window in June 2026 [research notes]; the speaker's "7-day spend days" is the old framing.

Stop rule template (write it into the critique, not into code):

- Metric and baseline.
- Threshold for pause.
- Threshold for rollback.
- Who decides, and how fast.

## 10. Speed, power and boost ladders

The speaker's ladder is "+10 speed", then "+30 speed" added, then "+100 speed" for the whales [speaker anecdote]. The ladder is a common design. The questions are whether each tier is worth its price and whether the core verb still matters at the top.

Step 1: compute the overall speedup, not the stat change. A speed boost only speeds up the part of the loop it touches. Use Amdahl's law, which is well known in performance work:

```
overall_speedup = 1 / ((1 − f) + f / s)
f = fraction of loop time the boost affects
s = boost factor on that part
```

Illustrative example. These numbers are made up, not from the speaker's game. Assume a base speed of 16 units, so +10 is 1.63x, +30 is 2.88x and +100 is 7.25x. Assume 60 percent of each cycle is movement (f = 0.6) and 40 percent is fixed time such as collection, a timer or a cooldown.

| Tier | Boost factor s | Overall loop speedup |
|---|---|---|
| +10 | 1.63 | about 1.30x |
| +30 | 2.88 | about 1.64x |
| +100 | 7.25 | about 2.07x |

The +100 tier costs several times the +10 tier and gives about 60 percent more overall speed. That is diminishing returns, and it is caused by the fixed part of the loop, not by the boost. This is the first thing to check.

Step 2: identify the fixed constraints. Cooldowns, collection timers, server travel times and respawns are not changed by speed. A boost on a constraint that is not the bottleneck has little value. Find the binding constraint in the loop from the code and the timing in `roblox-core-loop/references/` (the progression and loop files).

Step 3: find the cap. If content finishes at a speed the +30 tier already reaches, the +100 tier is worth nothing beyond that cap. A top tier that buys nothing is a decoy, which is a legitimate pricing technique (anchoring and decoy pricing, Ariely; see `07-pricing-and-managed-pricing.md`), but it is only fair if the developer says so in the critique and the tiers are not used to sell power that matters in PvP.

Step 4: does the core verb still matter? At the top tier, ask whether the player must still do the verb that the loop is built around, such as collecting, fighting, crafting or deciding. If the boost removes the decision (for example, automatic travel that avoids every encounter), the top tier turns the loop into a waiting game, and the buyer has bought the removal of the game. Check it in the code and in playtesting. Claude's default: each tier should speed up the verb, not skip it.

Step 5: check whether the tier mix is a price signal or a product signal. The speaker reports that +30 became the best seller "for a hot minute" before another product took over [speaker anecdote]. Read the unit and revenue split for each tier, plus ARPPU (`10-measuring-monetization.md`). A tier that sells many units at a low price is a price test result, not proof that the product is wanted at its high price.

Step 6: check the stacks. Speed boosts often stack with other multipliers, such as an event bonus or a pass. Compute the maximum stack and the effect on the overall loop, not only on the stat (section 4).

Design defaults for a ladder:

- Each tier adds something a different kind of player needs: longer duration, a wider scope, or a new capability that is not just a bigger number. A tier that only adds a larger number is the weakest design.
- Each tier's effect saturates before the top tier's price is justified. Show the overall speedup table to the developer.
- The top tier is useful, but not required to reach any content that the free player can reach.
- Speed in a contested interaction is contested power (section 7). A ladder that adds speed in a race or a steal is pay-to-win, whatever the tier is called.

## Common mistakes

- Pricing a currency pack by the Robux amount and never converting it to minutes of play.
- Using a fixed currency amount for packs across all stages.
- Adding multipliers one at a time, without computing the maximum stack.
- Adding auto-collect or a passive earn rate without modeling it as a source.
- Selling 2x offline earnings with no offline cap, or with a cap that does not bound the multiplier's effect.
- Treating AFK time as engagement without separating it from playtime.
- Selling protection that is only effective when paid, while the free protection is a token.
- Treating a stat boost as a linear speedup when a fixed part of the loop limits it.
- Assuming a bestseller tier is the right tier without reading the revenue and ARPPU split.
- Logging paid grants with the wrong transaction type, or not logging them at all.
- Judging a paid product on Robux revenue alone, without the guardrails in section 9.

## Where designers disagree

| Question | Default | Deviate when |
|---|---|---|
| Sell auto-collect? | No, unless the passive rate is modeled and capped | The game is idle by design and the active verb is not the core loop |
| Sell a 2x offline multiplier? | Yes, only with an offline cap and progression compensation | The offline window is short and the multiplier is small relative to the sinks |
| Use one convenience pack per stage band? | Yes, with fixed product IDs per band | The game has very few stages and a single pack is enough |
| Stack same-category multipliers additively? | Yes | The developer has modeled compounding and accepts the inflation risk |
| Sell speed in a PvP-relevant game? | No, if speed decides a contest | The game's speed is only cosmetic or only affects non-contested travel |
| Split paid and earned currency types? | Yes, when paid currency buys core progression | The paid currency is convenience only and the game is small |

## Output Claude should produce

When applying this file, the critique and plan should contain these items, in this order. Cite every code finding with `path:line`.

1. **Currency product table.** Every currency product, its Robux price, currency amount, the stage it is sold at, and the minutes of free play it replaces at three stages (section 2).
2. **Pack scaling finding.** Whether packs are fixed or scaled to progression, and the proposed stage bands with product IDs (section 3).
3. **Multiplier stack.** Every multiplier, its category, its source, the maximum stack, and whether the design sets a cap (section 4).
4. **Passive and AFK finding.** Passive currency per hour, the active rate, whether AFK is a loop signal, and whether any auto-collect is proposed (section 5).
5. **Offline earning analysis.** Offline currency per day per buyer, the cap, the sinks that absorb it, and the proposed compensation (section 6).
6. **PvP classification.** Every paid product in the contested, convenience, cosmetic or protection class, with the fairness tests run and their results (section 7).
7. **Logging plan.** The IAP Source logging for each Robux grant, the Sink logging for spend, the paid-origin tracking decision, and any gaps (section 8).
8. **Guardrail table.** The metrics, baselines, thresholds and stop rules, written before launch (section 9).
9. **Ladder assessment.** Overall speedup per tier, the binding constraint, the cap, whether the core verb survives at the top tier, and the revenue split (section 10).
10. **Estimates and assumptions.** Each earn rate, offline hour count, and tier multiplier, labelled as an estimate with its basis.
11. **Open questions for the developer.** The intended share for packs, the offline cap, the intended PvP fairness policy, the protection design, the dashboard's paid-spend capability, and any figure the code cannot answer.

Keep the critique direct. Name the product, give the number, and say what the developer must decide. Do not praise an economy that has not been measured, and do not present a speaker anecdote as evidence.
