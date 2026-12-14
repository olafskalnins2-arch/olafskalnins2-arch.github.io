# Measuring the Core Loop

When to read this: read this file when the critique needs evidence, when the developer asks why players leave or do not return, before adding any analytics call, before reading a dashboard, before designing an A/B test of a loop change, and before writing a playtest plan. Read it before proposing any loop change that the developer will judge by numbers. The rules here decide which numbers count as evidence and which events to add so the numbers can answer the question.

## Principle: measure the loop, not only the game

Most dashboards show concurrent users, visits and revenue. Those numbers say how many people showed up. They do not say whether the core loop worked for them. A core loop is judged by what players do repeatedly and whether they come back to do it. The metrics below follow that idea: they ask whether players return on separate days, how much they play when they do, whether the economy and the progression path behave as designed, and whether each step of the loop is completed.

Rules:

- Before reading any number, state the loop hypothesis in one sentence: "Players explore, fight, loot, sell and upgrade; the upgrade unlocks the next zone; players return to reach the next zone." Every metric the critique uses must map to a step of this hypothesis or to the return behavior the loop is meant to produce.
- Prefer rates and per-user measures over totals. A total that doubled because the audience doubled says nothing about the loop. Per-user play days, per-user playtime and per-user retention answer the loop question.
- Separate the first session from later behavior. A loop can be fine for a day and broken on day 7. Always read retention and play days as a sequence of cohorts, not a single number.
- Use the platform's own definitions where they exist. Roblox defines some of these signals for Home recommendations (see below). When a dashboard definition differs from the one in this file, state which one the critique uses and why.

## Retention: D1, D7 and D30

Retention is the share of new users who come back on a given day after their first session. D1 is the next day. D7 is the share returning seven days after the first day. D30 is the share returning thirty days after.

Definitions to check before use:

- The research notes state the Roblox docs define D7 as the percentage of new users returning on day 8, counted as day 7 from the first day, and that the Roblox docs say that to improve D7 focus on the progression system. The day-counting convention is easy to misread. Before writing D7 into a report, confirm on the dashboard how the day is counted, and record the convention in the report.
- Retention is measured on cohorts. A cohort is the set of users whose first session fell on the same date or within the same window. Compare cohorts by launch date, update date and acquisition source.
- Retention depends on the audience. A launch spike driven by a viral short or a paid campaign brings in players with different intent from organic discovery. Read retention for organic and paid cohorts separately where the data allows.

Diagnostic use:

- D1 measures whether the first session worked. It is mostly a first-minute and onboarding metric (see the roblox-first-minute skill), but it is also affected by whether the core loop is understandable in the first session.
- D7 measures whether there is a reason to return after the first week. Roblox's guidance links D7 to the progression system: if players level too fast they run out of goals, and if they level too slowly they give up. A D7 problem with a good D1 is the classic signature of a progression gap.
- D30 measures whether the meta loop (collection, rebirth, seasons, social status) keeps players for the long term. Low D30 with healthy D7 suggests the end-of-progression content is thin or the endgame loop is not renewing.

Do not invent benchmark targets. Compare the game with its own past cohorts, with the other cohorts of the same game in the same period, and with the design target in the developer's own plan. If the developer has no plan target, propose one and label it as the critique's proposal.

## Play days per user: D1, D2–7 and D8–28

Play days per user counts the number of distinct days on which a user played. The research notes record that Roblox's Home recommendation signals use play days per user in three windows: D1, D2–7 and D8–28. The D1 window is whether the user came back on day one. D2–7 is how many distinct days in the first week. D8–28 is how many distinct days in the following three weeks. Per the research notes, the Home signal considers a 28-day retention window and only organic Home recommendation users count.

Why it matters for the loop:

- Play days are a loop-quality signal, because a loop that players want to repeat produces more days, not just more minutes.
- Play days in the D2–7 window tell whether the first-week loop has a reason to return. Play days in D8–28 tell whether the meta loop holds people.
- Play days are the most direct link between the loop and recommendation exposure, so a weak loop with strong marketing will show a flat or falling play-day curve. Use this to explain why discovery does not compound.

Rules:

- Compute play days per user per window and show the distribution, not only the mean. A mean hides a split between players who play every day and players who never return. Show the share of users with zero play days in each window.
- Compare play days per user across cohorts, and check whether a loop change moves the D2–7 distribution before it moves D8–28.
- Use the window definitions above when the critique quotes the Home signals. If the dashboard does not expose the exact Home definition, say the metric is an approximation and name the approximation.

## Playtime per user

Playtime per user is the total time a user played in the window. The research notes record that the Home signal for playtime is capped at 60 minutes per user per day. So any time above 60 minutes on one day does not add to the recommendation signal for that day. Use the capped definition when the critique discusses Home signals.

Rules:

- Read playtime together with play days. Playtime per user can rise because one session got longer or because more days were played. A loop with long sessions on few days has a different problem from a loop with short sessions on many days (see the diagnostics table below).
- Do not set a target for total playtime without the play-day context. A longer session is not automatically a better loop; it can mean the loop is slow, stuck or padded with waiting.
- When the critique cites the 60-minute cap, state that the cap applies to the signal, not to the player's real time, and that the raw playtime is still useful for loop diagnosis.

## Intentional co-play days and qualified sessions

The research notes list two further Home signals as important, though less so than play-through rate, first-play bounce and play days: intentional co-play days per user (days on which the user played with others, by intent), and qualified play sessions per user (sessions that meet the platform's quality definition). The exact qualification rule is the platform's and may change. Check the current definition in the Roblox creator documentation before writing it into a report.

Use them for loop diagnosis:

- Intentional co-play days show whether the loop has a social reason to play. A loop that players only play alone, with no co-play, has no social reward, which the Quantic Foundry clusters (see file 08) would flag as missing Social motivations.
- Qualified sessions show whether the session is real play rather than a bounce or a short idle visit. A rising total of sessions with a falling share of qualified sessions suggests the loop is being entered but not completed.

## Session length and sessions per day

Session length is the time from join to leave for one session. Sessions per day is the number of sessions a user starts in a day.

Rules:

- Define a session the same way across all metrics. Use the platform's session definition where one is provided. Do not mix a dashboard session definition with a custom one in the same chart.
- Read session length and sessions per day together. The pattern tells a different story in each quadrant:
  - Long sessions, few per day: the player plays deeply when they come, which can be healthy for a mid-core loop, but check that they come back at all (play days).
  - Short sessions, many per day: the loop works as a quick return loop, typical for games where a session is a single cycle. Check that cycles are completed, not only started.
  - Long sessions, many per day: the loop is strong, or the game has a timer that calls people back. Check which.
  - Short sessions, few per day: the loop is not working for this cohort. Start with the first-minute and early-loop diagnostics.
- Look at the distribution, not only the average. A median session length of several minutes with a long tail of very long sessions often comes from idle or AFK players. Check the tail before using it.
- Separate idle time from play time where the game can detect it. Waiting in an empty lobby, or a character standing still with no input, should not count as loop engagement. Add a cycle-completion event (below) to separate engaged time from idle time.

## Economy dashboard: sources, sinks and average wallet

The Roblox economy dashboard shows top sinks, top sources and average wallet balance (research notes, from Roblox's "Balance virtual economies" and "Economy events" documentation). These three views answer the questions a loop designer needs.

Health rules:

- The balance of sources and sinks should be close to zero in net. The research notes give the rule: total sources minus total sinks should be close to zero. A large positive net means the currency is accumulating, which means the economy is inflating and the loop's reward has no lasting weight. A large negative net means the economy is draining faster than players earn, which means scarcity, frustration and pressure to buy.
- Watch the average wallet balance over time, and especially for paying players. The research notes say that if the average balance keeps growing, especially among payers, the economy needs more sinks.
- Watch the top source. One source dominating the sources (a rule of thumb: more than half of total source volume) means the loop has a degenerate strategy: the dominant source is the optimal path and the others are not being played. The threshold is a Claude default, not a platform rule; adjust it to the game's loop.
- Watch the top sink. If one sink takes nearly all currency, the currency has a single purpose, and if that purpose is blocked or saturated, the currency stops mattering.
- Hard sinks destroy value (consumed items, upgrade costs, fees). Soft sinks transfer value between players (trades, gifts). General MMO economy practice holds that soft sinks do not fight inflation because the total stays the same. Count only hard sinks when judging inflation.

Event-driven currency: the research notes say it is safest to give events a unique event currency that is used only in an event shop, so the main economy is not disturbed. Use this when the critique is asked about a limited-time event.

Economy-to-loop diagnostics:

- Sources high, sinks low: the loop produces more currency than it consumes. The fix is a sink on the loop's own path (an upgrade cost, a repair, a consumable), not only a store item.
- Sinks high, sources low: the loop is expensive relative to its reward. Check the source-to-sink ratio per loop cycle (see the reward-per-cycle baseline in file 08).
- Average wallet rising while play days are flat: players hoard. Usually means nothing in the loop asks for the currency. Add a sink or a visible goal.
- A source that is only used by one cohort (paying players, for example) suggests the economy is being bent to a payment path. Check it before blaming the loop.

Note the research claim that the economy dashboard charts can take about 24 hours to appear and that a "View Events" tool can verify events. Plan a verification step (see instrumentation below) before trusting a new event.

## Progression events

Progression events record where players are on the progression path. The research notes record that AnalyticsService:LogProgressionEvent takes a progression path name, a status (Start, Complete, Fail or Custom, from Enum.AnalyticsProgressionType), a level number, an optional level name and optional custom fields. Convenience functions exist for Start, Complete and Fail (research notes). The older FirePlayerProgressionEvent and FireInGameEconomyEvent are deprecated; do not use them in new code. Verify the current signatures against the Roblox API reference before writing calls, because the notes are a summary.

Progression paths are the lanes along which the progression engine moves players: levels, zones, rebirths, ranks, story chapters, tutorial steps. Each path should have its own events.

Rules:

- Log a Start when the player enters a level or zone, a Complete when they clear it, and a Fail when they lose or abandon it. Without Fail, a difficulty spike looks like a quiet drop-off.
- Use a stable level name or number. Do not change the level number scheme mid-experiment without a note; a renumbered level breaks the cohort comparison.
- Log at the server, in the same code path that advances the player's progression. Client-only progression logs can be spoofed or can miss the cases where the server rejects the advance.
- Log rebirths and resets as their own progression path, with the level reached before the reset as a custom field or in the level value. A rebirth is a loop-cycle boundary, and its count is the meta loop's clearest measure.

Code-aware checks:

- Find the server function that increments level, unlocks a zone, or resets for rebirth. Record path and line. Each of these is a place where a progression event belongs.
- Find any existing progression logs. If there are logs on the client only, flag them.
- Check whether the progression level is a single number, a zone name or a combination. The progression path name should identify the lane, and the level should identify the step inside it.

## Instrumentation design

Instrumentation is the code that writes events for the metrics above. Design it before the change it measures, so the baseline exists when the change ships.

### Principles

- Log state changes on the server, after the change succeeds. An economy event before a transaction completes may record a sale that never happened.
- Keep event names and custom fields low cardinality. A name or field that takes thousands of distinct values (a player name, a random ID, a free-text string) makes the data unusable for grouping. Use fixed names and bucketed values.
- Batch high-frequency events. The research notes say economy events have daily limits that reset daily, and that high-frequency events such as coin pickups should be batched. Summarize many small pickups into one event per cycle or per interval rather than one per pickup.
- Do not log personal data. Log game-state events only. See the ethics note in file 08 about under-13 players.
- Test with the platform's verification tools before trusting a new event. The research notes mention a "View Events" tool for economy events and a roughly 24-hour delay before charts appear.

### LogEconomyEvent for every source and sink

The research notes give the signature: AnalyticsService:LogEconomyEvent(player, flowType, currencyType, amount, endingBalance, transactionType, itemSKU, customFields). The flowType is Enum.AnalyticsEconomyFlowType Source or Sink. The amount is always positive; the flow type says the direction. The endingBalance is the player's balance after the transaction. The transactionType is an enum such as Gameplay, Shop, IAP, TimedReward or Onboarding (research notes). The itemSKU is an optional string. Custom fields are a dictionary with at most three entries.

Rules:

- Log every source and every sink that changes a currency balance: loot, sales, quest rewards, timed rewards, shop purchases, upgrade costs, repairs, consumables, trades and any paid currency grant. An unlogged source makes the economy dashboard lie.
- Call the event after the transaction succeeds, on the server, with the balance after the transaction in endingBalance.
- Use the transactionType enum to separate the sources of each flow. Gameplay for loop actions, Shop for store purchases, IAP for real-money purchases, TimedReward for login or playtime rewards, Onboarding for tutorial grants.
- Use itemSKU for the item or source identifier when it helps grouping. Keep the SKU values fixed and documented.
- Limit custom fields to three and choose the three that answer the diagnostic question: for example the loop step that produced the source, the zone, and the cohort flag (not personal data).
- For high-frequency sources, batch: accumulate the pickups in server memory, and log one source event for the sum at the end of a cycle with the same endingBalance. Do not batch in a way that loses the balance at the time of the log.
- Verify the economy events appear in the dashboard after the expected delay, and check the totals against a manual count in a test session.

Code-aware checks: find every function that changes a currency field on the server. Search for the currency attribute or field names and for any `+=` or `-=` on a balance, and check that each has a matching economy event. Record any that do not.

### LogCustomEvent for loop cycle completions and cycle time buckets

A loop cycle is one complete pass through the core loop: explore, fight, loot, sell, upgrade, for example. The cycle completion is the most direct measure of loop quality. Log one LogCustomEvent per completed cycle, with a fixed event name such as `loop_cycle_complete`.

For cycle time, use buckets rather than raw seconds, so the event stays low cardinality. Example buckets: under 30 seconds, 30 to 60 seconds, 1 to 3 minutes, 3 to 10 minutes, over 10 minutes. The bucket boundaries are a starting proposal; choose them from the game's own cycle-time distribution, and state them in the plan. Do not invent a target for the cycle time; the design intent from the developer's plan is the target.

Rules:

- Log the completion once per cycle, on the server, when the cycle's final step succeeds.
- Log the cycle time bucket as a custom field or as part of the event name only if the cardinality stays small. Prefer a custom field with a fixed set of bucket labels.
- Do not put user IDs, random IDs or free text in the event name. The name is a grouping key.
- Use the cycle count per user per day to check loop engagement. A user with many cycles on one day is in the loop; a user with none is not. This is a better engagement signal than raw playtime, because it excludes idle time.
- Use the cycle time distribution to find loop speed problems. A distribution that piles up in the longest bucket shows a loop that is too slow for the player's attention; a distribution with almost all cycles in the shortest bucket can show a loop with no meaningful depth.

Code-aware checks: find the function that ends the loop's last step, such as a sell completion or an upgrade purchase. Record its path and line. The cycle-complete event belongs there, not in the first step.

### Funnels for loop steps

A funnel measures how many players who start a step complete it, and how many move on to the next step. For the core loop, each step is a funnel step: for example Explore, Fight, Loot, Sell, Upgrade. A funnel makes drop-off visible at the step where it happens.

The research notes list LogFunnelStepEvent with a funnel session ID. Verify the current signature in the Roblox API reference. The pattern is: generate one funnel session ID per cycle (or per session, depending on the funnel design), and send one funnel step event for each step with that ID. The ID ties the steps of one cycle together.

Rules:

- Define the steps from the loop's actual sequence in the code, not from the design document. Record the steps as they happen, in order.
- Generate the funnel session ID once per cycle on the server and keep it in the player's state for the cycle. Do not regenerate it per step.
- Log a step event when the step succeeds. If a step can fail, log the failure as a separate step or as a custom field, not as a silent omission.
- Keep step names fixed and short.
- A step with a large drop-off relative to the previous step is the first place to look. Check that step's code for errors, unclear feedback, and a difficulty spike.

Caution: a funnel built on the first session alone measures onboarding. A funnel built per cycle measures the loop. Decide which the critique needs before writing the events.

### Experiment assignment

Per the research notes, per-player config is available through ConfigService:GetConfigForPlayerAsync(player), with global config through ConfigService:GetConfigAsync(). Experiments are described as 14 to 60 days. Use the per-player call for experiment assignment, and log the assigned variant as a custom field on the loop events so every metric can be split by variant. Verify the current API before writing the assignment code.

## Diagnostics: which metric pattern points to which loop problem

The table gives the first hypothesis for each pattern. Treat each as a lead to check, not a verdict. Confirm the cause with the progression, economy and funnel data before writing it into the critique.

| Pattern | Likely loop problem | What to check next |
|---|---|---|
| Good D1, bad D7 | Progression gap after the first session; no clear next goal, or the next step is too far or too easy | progression Start and Fail events by level; the level where players stop; the difficulty curve |
| Good D1, bad play days D2–7 | First session works but there is no reason to return in the first week | cycle completions per user on day 2 onward; whether daily or timed rewards exist; whether the next goal is visible |
| Long sessions, low play days | The loop holds players for one session but gives no reason to come back | whether the session ends at a natural stopping point; timers and events that call people back; D8–28 play days |
| Short sessions, high play days | The loop works as a quick return loop; check whether depth is shallow | cycle time buckets; whether cycles complete; whether the reward per cycle is big enough to matter |
| Average wallet growing, play days flat | Missing sinks; currency has nothing to buy or pay for | economy sinks; whether a sink sits on the loop's path; whether a top sink exists |
| One source dominates | Degenerate strategy: the dominant source is the best path and the others are unplayed | source breakdown by loop step; reward per cycle for each source; whether the dominant source is safe to play repeatedly |
| Sources far exceed sinks | Inflation; rewards have no lasting weight | total sources minus sinks over time; hard sinks on the loop path |
| Sinks far exceed sources | Scarcity; the loop is too expensive or too slow for the reward | source-to-sink ratio per cycle; cycle time distribution; Fail counts |
| Progression Start high, Complete low at one level | Difficulty spike at that level | Fail events at that level; funnel steps inside it; scaling tables |
| Cycle completions per user low, cycle time bucket in the longest bucket | The loop is too slow for players' attention | which step takes longest; wait or travel time in the loop |
| Funnel drop-off concentrated at one step | That step is unclear, broken or too hard | the step's code path for errors; its feedback (file 08); its difficulty |
| High first-play bounce | First-minute problem, not core loop | route to the roblox-first-minute skill; check the onboarding path |
| High playtime, low co-play days | Solo fun with no social reason to play together | co-play days; social rewards in the loop (file 08 Social reward type) |
| Rising sessions, falling qualified-session share | Players are entering the loop but not completing it | cycle completions per session; funnel completion rate |
| Retention up after a change, economy net flat | The change helped retention without disturbing the economy | confirm the change did not add an unlogged source; check guardrails |
| Retention down after a change, economy net shifted | The change moved the economy; the loop change likely caused it | which source or sink moved; progression Fail counts |

Rules for diagnostics:

- Never draw a conclusion from one metric. Require at least two independent signals before naming a cause in the critique.
- Check for confounders: a launch spike, a live event, a holiday, a platform change, a paid campaign or an update that changed many things at once. Separate these before attributing a change to the loop.
- Check sample size before reading a per-cohort or per-variant difference. A small cohort produces wide swings that look like findings.
- When the data is missing, say so. A missing metric is a finding: it means the loop cannot yet be judged on that point, and the plan's first item should be the instrumentation.

## Experiments for loop changes

A loop change should be tested before it is judged. An experiment compares the changed loop with the current one, using the same metrics and a random assignment.

Rules:

- Change one thing at a time. A test that changes the reward rate, the progression curve and the first-minute flow together cannot tell which change moved the metric.
- Run the experiment for 14 to 60 days (research notes). Shorter tests miss the D7 and play-day effects; longer tests delay decisions. Choose the duration from the metric window: a D2–7 play-day effect needs at least a week after the first session.
- Define the primary metric before the experiment starts. For a loop change, the primary metric is usually play days per user in the window that the change targets (D2–7 for a first-week change, D8–28 for an endgame change), or the D7 retention.
- Define guardrail metrics: first-play bounce, economy net, revenue per user, complaint rate and session length. A change that improves the primary metric and breaks a guardrail is not a win.
- Write the stop rule in advance. Do not stop early because the numbers look good in the first days; early results are noisy and often reverse.
- Split all metrics by variant, and log the variant on the loop events.
- Keep the control group on the current loop for the full duration. A control that receives other updates during the experiment is not a control.
- Record the result as a short table: change, variant, primary metric before and after, guardrails, duration, decision and the next experiment.

Experiments on prices use Experiments as well; the research notes say the same tool can A/B test prices and Configs can change prices live. Apply the same one-change rule to them, and keep the ethics rules from file 08 in force for any price test on items aimed at children.

## Playtesting the loop

Analytics show what players did. Playtesting shows why, and it can test the loop before it reaches players.

### Day-1 versus day-30 alt accounts

Create test accounts at each stage of the loop: a new account that has only the starting state, an account at the day-7 state, and an account at the day-30 state. Create the states with a test-only data path, not with the live data store. Walk the loop on each account and record:

- What the player sees and does on each step.
- How long each step takes.
- What reward each step gives, in the units the economy uses.
- Whether the next goal is visible, and how far away it is.
- Whether the loop still feels rewarding at that stage (the flow channel in file 08).

The comparison between the day-1 and day-30 accounts shows whether the loop changes meaning over time. A loop that is fun for a new player and dull for a day-30 player has a progression or endgame problem. A loop that is dull for a new player and fine at day 30 has a first-session problem.

Rules:

- Gate test commands so they cannot run in production. The roblox-testing skill covers gated cheat remotes for live-state QA. Use the same gate for loop tests; never ship a test command that a player can call.
- Use the test accounts to measure time per step and reward per step, and copy those numbers into the critique. Playtest numbers are not analytics, so label them as playtest results.
- Repeat the walk-through with a second tester where possible. One tester's pace is one data point.

### Speed-running progression with test commands

Speed-running progression means using test-only commands to move a test account through the progression path quickly, and measuring the time and resources each level takes at the game's real rates. Use it to check the progression curve against the design target, not to find the fun.

Steps:

1. Write the target curve from the developer's plan: time or number of cycles to each level, and resources per level.
2. Use a gated test command to set a test account to a level, grant a resource amount, or skip a wait. Record the state.
3. Play each level at the game's normal pace, not with the test command, and record time and resources spent.
4. Compare the normal-pace result with the target curve and with the progression Start and Complete events from live play, if they exist.
5. Report where the curve is off: the level where the time jumps, the level where the cost outruns the reward, and the level where difficulty spikes.

Rules:

- Speed-running is for progression pacing only. It cannot judge difficulty or fun, because the test account skips the experience.
- A progression curve that is correct on paper can still feel wrong. Confirm with a normal-pace playtest.
- Any test command that changes currency or progression must be gated and must log its use, so the test data is not mixed with live data. Use a test-only flag in custom fields where the event supports it.

### Multi-client playtests

Playtest the loop with more than one client where the loop has social steps: co-op, trading, competition, shared goals. Record who did what, and whether the social reward fired for each player. A social reward that only fires for one player of a pair is a bug in the critique.

## Analysis practice

- Compare cohorts by first-session date, and show the cohort size next to every rate.
- Read retention curves as curves, not single points. A D7 number alone does not show whether the curve flattened or kept falling.
- Use the same time window for every compared cohort. A D30 for an old cohort and a D7 for a new one is not a comparison.
- Adjust for known events: launch week, holidays, updates, live events and paid campaigns. Mark them on the chart.
- Keep the critique to what the data supports. If the data cannot distinguish two causes, say so, and propose the event or experiment that would.

## Report template

Use this structure when the critique reports loop metrics. Fill every field; write "not available" where the data is missing, and treat each missing field as a plan item.

```
Loop hypothesis: <one sentence: the steps and the return reason>
Date range and cohorts: <dates, cohort definition, sizes, paid or organic split>
Retention: D1 <value>, D7 <value>, D30 <value> (day-count convention: <state it>)
Play days per user: D1 <dist>, D2–7 <dist>, D8–28 <dist>; share with zero days per window <values>
Playtime per user (capped 60 min/day signal): <values or distribution>
Co-play days and qualified sessions: <values>
Session length and sessions per day: <median, tail, quadrant>
Economy: sources <top 3 with share>, sinks <top 3 with share>, net <value>, average wallet <trend>
Progression: Start/Complete/Fail by level <the level with the largest drop>
Cycle completions per user and cycle time buckets: <distribution>
Funnel drop-off by loop step: <largest drop and the step>
Diagnostic matches: <pattern from the table, with the two or more signals that support it>
Confounders checked: <list>
Gaps and missing events: <list with the event to add>
Proposed experiment: <one change, primary metric, guardrails, duration, stop rule>
```

## Common mistakes

- Reading concurrent users or visits as loop health.
- Comparing a D7 for one cohort with a D7 for another with a different convention for day counting.
- Using average playtime without the play-day distribution, which hides a split between loyal and lapsed players.
- Treating the 60-minute playtime cap as a limit on real play, instead of a limit on the Home signal.
- Logging economy events before the transaction succeeds, so the economy reports sales that never completed.
- Logging a source for pickups one at a time, then hitting the daily limit and losing the data.
- Using a unique ID or a free-text string as an event name, which makes every event a separate group and the data unreadable.
- Logging progression only on the client, so server-rejected advances appear as progress.
- Attributing a retention change to the loop when a launch, a live event or a campaign happened in the same window.
- Stopping an experiment early because the first week looks good.
- Changing several loop elements in one experiment.
- Using a speed-run with test commands as evidence that the loop is fun.
- Shipping a test command without a gate.

## Output Claude should produce

When applying this file, Claude's critique and plan include:

- The loop hypothesis, in one sentence, stated before the metrics are read.
- A metrics block in the report template format, with each value cited to its source (dashboard, event name or code path), and with missing values listed.
- The diagnostic matches from the table, each with at least two supporting signals and the confounders checked.
- A list of missing instrumentation, per progression path, per economy source and sink, per loop cycle and per funnel step, with the code path and line where each event belongs (for example the server function that increments the level or completes the sale).
- Each proposed event with its name, the fixed custom fields, the bucket definitions for cycle time, and the batching rule for high-frequency sources.
- An experiment proposal with one change, a primary metric, guardrails, a 14 to 60 day duration, and a stop rule.
- A playtest plan with the day-1 and day-30 account states, the speed-run steps with their gated commands, and the expected outputs.
- A note on any policy or ethics issue in the metrics or events, such as personal data or pressure mechanics, with a reference to file 08.

Keep the output direct. Do not state a benchmark, threshold or target that the developer has not set, unless it is labeled as the critique's proposal. Cite the dashboard, event or code location for each number.
