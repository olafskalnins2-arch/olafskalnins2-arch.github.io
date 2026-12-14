# The progression engine

When to read this: read this file when the core loop is being critiqued or designed and the question is how repeated actions move the player toward what they want over time. Use it for power-ups, upgrade and rebirth curves, cost math, pacing, plateaus, walls, flow, D7 retention tied to progression, and end-game. Read `07-economy-sources-and-sinks.md` alongside it whenever the progression is paid for with a currency. For Luau code that implements any of this, see `11-luau-implementation.md`.

## 1. What the progression engine is

Roblox's core-loops documentation names three parts of a core loop: the minute-to-minute interaction, the most repeated set of actions, and the progression engine. The transcript's version is the same idea in plainer words: the core loop is "the engine that enables your players to progress through your game," and "these repeated actions slowly move your player towards what they eventually want to get to in your game."

Roblox's documentation also says that without a progression system a game becomes "repetitive, boring, and shallow." Treat that as the baseline. If the game has a loop but no visible movement, the progression engine is missing, and that is the first thing to report.

Three terms must not be confused:

- **Progression** is change in what the player can do or where the player can go. It is the state of the player over time.
- **Content** is what exists in the game for the player to reach: zones, monsters, shops, objectives.
- **Reward** is the discrete payout of one action: coins from a kill, a crate from an objective.

A game can have a lot of rewards and very little progression. A common failure is a game that pays out constantly but never changes what the player can do. Rewards are the inputs; progression is the change they produce. Ask: after an hour of play, is the player meaningfully different in capability, reach, expression or options from the player who started? If not, the progression engine is weak regardless of how many rewards fire.

Each of these is a different question:

- Is there movement? (Progression exists.)
- Is the movement paced? (Timing is designed.)
- Is the movement felt? (The player sees what changed and what it unlocks.)
- Does the movement change the loop? (Horizontal progression adds verbs, not just numbers.)

### Why this matters for retention

The progression engine is the main lever on whether a player returns. Roblox's retention documentation says that to improve D7 retention, focus on the progression system, and that if users level too fast or too slow, adjust task difficulty. It also says to keep enough content available up front so new users have fun in the first session, and that new players decide whether they are interested within minutes. See section 8.

## 2. Diagnostic questions to ask of any game

Before judging pacing, answer these from the code and the design. Write the answers down; they become the evidence in the critique.

1. What does the player do most often? Name the repeated action. Find where it is handled (see section 12).
2. What does the player get from that action? Name the reward type (currency, item, XP, progress bar, drop).
3. What does the reward buy? Name the thing it changes: stat, efficiency, access, verb, or status.
4. What is the first upgrade a brand-new player can buy, and how long does it take to reach? Measure it, do not guess.
5. What is the last thing a player can buy in the first session? If there is none, the first session has no ending goal.
6. Between two upgrades, is there a point where nothing new is visible for more than a few minutes?
7. At what point does the next upgrade cost more than the player earns in a full session?
8. Is there a second loop above the first (rebirth, seasons, collection, mastery) and what does it unlock?
9. What do players at day 30 do? If the answer is "nothing new", flag the end-game (section 10).
10. Can a player skip the loop by paying, by exploiting, or by waiting? Each shortcut is a separate economic and fairness question (see `07-economy-sources-and-sinks.md`).

Answers that cannot be produced from the code are a finding too. If Claude cannot tell what buying the second upgrade does, the game does not communicate its progression.

## 3. Power-up types

Progression rewards fall into five families. Name which family each upgrade belongs to. A game with only one family, usually stat, is almost always thin. The families differ in how they age: stat upgrades are easy to design and quickly become trivial, while new verbs carry much more content per unit of work.

| Type | What it changes | Generic example | What to check | Typical failure |
|---|---|---|---|---|
| Stat | Raw power: damage, speed, capacity, yield, carry limit | A stronger tool that collects more per action | Does the stat change the feel of the action, or only the number? | Stat inflation with no change in play; numbers grow, nothing new is attempted |
| Efficiency | Output per second, time saved, automation | Auto-collect, a machine that runs without the player | Does the efficiency item make the core action optional? | The player stops playing the loop and just watches numbers |
| Access | New places or stages that were gated | A new zone unlocked by a threshold | Is the gate a clear condition? Is the reward on the other side different in kind? | Gate is just "more currency" with no change in content behind it |
| New verb | A new action the player can perform | Fly, trade, craft, summon, pet, sneak | Does the verb interact with the existing loop, or does it sit beside it? | Verb added as a separate minigame that does not feed the main loop |
| Cosmetic and status | Visible identity: skins, titles, trails, rank badges | A title shown above the character | Does it signal achievement to others (social) or express taste? | Cosmetics sold as power, or status with no visible audience |

### Working rules

- Prefer new verbs and access over stats for mid-game. Stats alone run out of room; verbs change what the player attempts. Cook's skill-atom idea (see the source list in section 13) suggests that a new verb is a new building block that later loops reuse.
- Efficiency is useful but dangerous. Use it to remove tedium (a player's time is precious in a short session), not to replace the action the game is about. If the efficiency item removes the core action, the core loop is now optional.
- Access upgrades must change content. If the new zone is the same as the old zone with bigger numbers, the player learns the gate is cosmetic.
- Cosmetics and status are not progression in the power sense, but they are progression in the identity sense. Mention them when the question is why players keep playing after the power is capped. Quantic Foundry's motivation model puts status-like rewards under the Achievement cluster (Power, Completion) and identity-like rewards under Immersion or Creativity. That mapping is a judgement, not a measured fact, so label it as such when you use it.
- Do not treat a paid upgrade as a different family. A paid stat is still a stat; a paid verb is still a verb. The family is about what changes in play; the payment channel is an economy question.

## 4. Vertical versus horizontal progression

- **Vertical progression** increases power: bigger numbers, stronger gear, faster output. It answers "how strong am I."
- **Horizontal progression** adds options: new builds, new areas, new verbs, new cosmetic variants, new ways to combine what the player already has. It answers "what else can I do."

Default mix (a heuristic, not a measured rule):

- First session: mostly vertical, so the player feels growth quickly. Vertical is the easiest kind of progress to read.
- First week: introduce at least one horizontal axis, a new verb or area, before vertical growth becomes trivial.
- Long-term: horizontal dominates, with vertical used as a slow tail (rebirth multipliers, gear tiers) rather than the only source of growth.

When to deviate:

- A short-session game that is mostly a leaderboard may stay vertical for a long time because the comparison is the content.
- A creative or sandbox game may have almost no vertical progression; its progression is horizontal expression. Judge it by whether the player keeps making new things, not by stat curves.

Warning signs for each:

- Pure vertical: stat numbers keep growing, the player's play looks the same at hour 1 and hour 20, and the early zones are abandoned. Look for a new verb or area in the design.
- Pure horizontal: the player feels no growth. Every new option is a lateral change and the player cannot tell whether they are stronger. Add a visible vertical signal, even a small one, such as a clear stat delta.

Check: does each new verb arrive with a reason? A new verb added at level 40 with no earlier hint, no tutorial and no reason to try it is content nobody uses. Ask where the verb is first shown and whether the player is given a reason to try it within one session.

## 5. Pacing math

This section is the mathematical core. The main reference is Anthony Pecorella's idle-game math series ("The Math of Idle Games", Kongregate). The most important results, restated for use in code review:

- Costs in idle and incremental games usually grow exponentially: `cost_n = base × rate^n`, where `n` is how many of the item the player already owns.
- Output is often linear in the number owned: `income = outputPerUnit × owned × multiplier`.
- The rate is usually between 1.07 and 1.15. AdVenture Capitalist's Lemonade Stand is cited as using a rate of 1.07 with base cost 4. Other games in the genre use roughly 1.1 to 1.15. These are the values seen in the genre, not a law; check the game's own table.

### 5.1 How fast exponential costs grow

The multiplier `rate^n` decides how steep the curve is. The table shows how the cost multiple (relative to the first item) grows at three common rates. These values are computed directly from the formula.

| Owned n | rate 1.07 | rate 1.10 | rate 1.15 |
|---|---|---|---|
| 10 | 1.97x | 2.59x | 4.05x |
| 25 | 5.43x | 10.83x | 32.92x |
| 50 | 29.46x | 117.39x | 1,083.66x |
| 100 | 867.72x | 13,780.61x | 1,174,313x |

The reading: at 1.07 the curve is gentle for the first 25 purchases; at 1.15 the curve becomes unplayable by 50 purchases unless income grows at least as fast. A rate of 1.15 is not automatically wrong, but the designer must confirm that income in the same range is growing fast enough, and that the player reaches the high-n region only after a rebirth or prestige reset (section 9).

### 5.2 Linear production versus exponential cost

When output is linear in owned count and cost is exponential, the time to afford the next item behaves in a specific way. Model a single producer: income `I_n = a × n` at `n` owned, and cost of the next item `c_n = b × R^n`. Time to buy the next item from an empty wallet is `t_n = c_n / I_n = (b / a) × R^n / n`. The ratio between consecutive waits is:

`t_(n+1) / t_n = R × n / (n + 1)`

So the wait between purchases shrinks while `R × n / (n + 1) < 1`, and grows after that. The turning point is `n = 1 / (R − 1)`:

- rate 1.07: turning point at about n = 14.3
- rate 1.10: turning point at about n = 10.0
- rate 1.15: turning point at about n = 6.7

Worked example (base 10, rate 1.10, output 1 per second per owned unit):

| Owned n | Cost of next | Income per second | Time to next |
|---|---|---|---|
| 1 | 11.00 | 1 | 11.00 s |
| 2 | 12.10 | 2 | 6.05 s |
| 3 | 13.31 | 3 | 4.44 s |
| 5 | 16.11 | 5 | 3.22 s |
| 8 | 21.44 | 8 | 2.68 s |
| 10 | 25.94 | 10 | 2.59 s |
| 12 | 31.38 | 12 | 2.62 s |
| 15 | 41.77 | 15 | 2.78 s |
| 20 | 67.27 | 20 | 3.36 s |
| 30 | 174.49 | 30 | 5.82 s |

The minimum is near n = 10, which is the turning point. Past that, a single-producer model makes the wait grow. In a real game the model is incomplete: other producers, clicks, quests and rewards also add income, and those can flatten or reverse the curve. Use the model to see the shape, then measure the real game.

Caution: this derivation assumes one producer and income that scales only with that producer. Do not use it to conclude that a real game's waits will grow; use it to recognise when a game's cost rate is outrunning its income rate.

### 5.3 Bulk buying

Buying `k` items in one action, starting from `n` owned, costs the sum of `k` terms of a geometric series:

`total = base × rate^n × (rate^k − 1) / (rate − 1)`

Check with the worked numbers: base 10, rate 1.10, owned 20, buy 10. The closed form gives 1,072.19, and summing the ten individual costs directly also gives 1,072.19. Use the closed form in code so that the bulk-buy button does not loop.

### 5.4 Maximum affordable

Given money `M`, owned `n`, the largest whole number `k` that can be bought is:

`k = floor( log( M × (rate − 1) / (base × rate^n) + 1 ) / log(rate) )`

Worked check: base 10, rate 1.10, owned 20, money 5,000. The inner term is 5,000 × 0.1 / 67.27 + 1 = 8.43, so `k = floor(log(8.43) / log(1.10)) = floor(22.4) = 22`. The total cost of 22 is about 4,803.62, which fits in 5,000.

Code-review rules for these formulas:

- Check that the bulk-buy function uses the closed form or a bounded loop, not an unbounded `while` on money.
- Check the edge case `rate = 1`: the closed form divides by `rate − 1`. A linear-cost game (rate 1) needs a separate branch. Flag any code that divides by `rate − 1` without guarding it.
- Check floating-point handling near whole numbers: `floor` of a value like 21.9999999 gives 21. Verify with a test value. Use a small epsilon or re-verify the total cost against the money.
- Check that the server recomputes the cost. The client may display a price, but the server must decide the charge (see `07-economy-sources-and-sinks.md`).

### 5.5 Time to the next upgrade from earn rate

For any upgrade with cost `C` when the player's balance is `B` and the earn rate is `E` per minute:

`minutes_to_next = max(0, C − B) / E`

This is the single most useful number for pacing review. Compute it at each tier of the progression, using the earn rate measured from the code (section 12) and the cost from the price table. Do not stop at the first tier; compute the whole list, because walls hide in the middle.

Earn rate is not constant. It depends on how often the core action fires, the reward per action, and the multipliers the player already owns. A reliable estimate is:

`E = (reward per action) × (actions per minute) × (multiplier from owned items)`

Estimate "actions per minute" from the loop timing in the code: a cooldown of 5 seconds means at most 12 actions per minute, and the realistic rate is lower because of travel time, respawn and waiting. Label estimates as estimates and give the assumption.

### 5.6 Target curve

Roblox's docs say that a player who levels too fast or too slow indicates a difficulty mismatch, and new players decide interest within minutes. Combining that with the idle-game math above gives a default target curve. These values are design defaults, not measured statistics. They are meant to be adjusted by the game's own analytics.

| Stage | Target time to next upgrade | Where the player should be |
|---|---|---|
| First upgrades (first 3) | 10 to 60 seconds each | Inside the first 3 minutes |
| Early | 1 to 3 minutes each | End of first session |
| Mid-early | 3 to 10 minutes each | Day 1 |
| Mid | 10 to 30 minutes each | Days 2 to 3 |
| Late | Hours, paced by content | About a week |
| Prestige and beyond | Days, paced by reset and season | Weeks |

Rules that follow from the table:

- The first purchase must be reachable in a few minutes. If the first upgrade takes 15 minutes of idle waiting, the new player never learns what upgrades do.
- Each tier's wait should be longer than the one before by a steady factor. A reasonable default is 1.5 to 2 times per tier early, and 2 to 3 times per tier in the mid-game, provided the player is also gaining a new option at each tier. Growth in wait without new options is a wall (section 6).
- The player should always have a visible next goal within one session. A goal that is further away than the session length, with no interim goal, is a plateau.
- Waits should be measured against the real session length. The research notes cite roughly 80% of Roblox usage on mobile (Roblox 2024 annual report), and mobile sessions are short. Use the median observed session, not the idealised one.

Where designers disagree: some argue that early waits should be near zero to hook the player, others that near-zero waits teach the player nothing about the economy. Default to short but non-zero early waits with a visible purchase, and deviate when the game's onboarding teaches the economy in a different way.

### 5.7 Measure, do not only model

The formulas describe a single model. Real games have many earn paths, and players skip, idle, rejoin and grind. Measure:

- Use `AnalyticsService:LogProgressionEvent` with `Start`, `Complete` and `Fail` status for each progression path. The research notes give the signature as `LogProgressionEvent(player, progressionPathName, status: Enum.AnalyticsProgressionType, level: number, levelName: string?, customFields?)`, with convenience functions `LogProgressionStartEvent`, `LogProgressionCompleteEvent` and `LogProgressionFailEvent`. Older `FirePlayerProgressionEvent` is deprecated. Confirm these names against the current API reference before relying on them.
- Use the economy events from `07-economy-sources-and-sinks.md` to measure real earn rate per stage.
- Compare median time-to-level, not average. An average can hide a long tail where a small fraction of players are stuck.
- Compare the start count and complete count per level. A large drop between two levels is a wall or a bug.

When a measurement disagrees with the model, trust the measurement and report the model as the cause of the disagreement only if you can name the cause.

## 6. Plateaus, walls and dead zones

These three words are used loosely. Define them for the critique:

- **Plateau**: the player keeps playing but the next goal is far away relative to the session length, and nothing new is visible in between. The player's progress is flat for a long stretch.
- **Wall**: a single step where the next cost jumps far more than the trend, so the player is blocked until they grind, pay or leave.
- **Dead zone**: a range of levels or content where there is no new verb, area, reward type or meaningful choice. It is different from a wall because the player is not blocked, just bored.

### 6.1 Detect walls from the price table

Most walls are visible in the config table. Procedure:

1. Find the price or upgrade table. Search for names such as `Cost`, `Price`, `Upgrade`, `Tier`, `Level`, `Rebirth`, `Prestige`, `Multiplier`, `Requirement`, and for numeric arrays or dictionaries indexed by level. Common homes are a ModuleScript under ReplicatedStorage or ServerScriptService, a Configs folder, or a table at the top of a script.
2. Extract the sequence of costs in order, or evaluate the formula if the table is generated by one.
3. For each consecutive pair, compute the ratio `cost[i+1] / cost[i]`.
4. Flag ratios above these thresholds (default heuristics):
   - Ratio above 1.5 at any tier is a cliff to explain.
   - Ratio above 2 in the first 10 tiers is a wall unless the tier also unlocks something major.
   - Ratio of 10 or more anywhere is a flagged 10x jump, regardless of stage.
5. Report each flagged jump with its path and line, the two costs and the ratio.

Worked example. A table of costs 50, 60, 72, 86.4, 103.7, 124.4, 149.3 follows a steady 1.2 multiplier. If the next entry is 1,500, the ratio from 149.3 is about 10.05. That is a flagged 10x jump. The critique should say whether the jump is intentional (a new tier of content that justifies it) or a typo (a missing zero, or a formula that changed at a boundary).

### 6.2 Detect plateaus from earn rate

Compute the minutes to next upgrade (section 5.5) at every tier, then compare with the target table in section 5.6. Flag:

- Any tier whose wait is more than about 2 times the target for that stage.
- Any run of three or more consecutive tiers where the wait grows but the player does not gain a new option. That is a dead zone in the making.
- Any tier where the earn rate is flat while the cost grows. The earn rate is the player's income; if it does not grow when the cost does, the curve is a plateau by construction.

Code-review check for flat earn rates: find where reward amount is computed. If the reward per action does not reference any owned multiplier or tier value, the earn rate cannot grow with the player's progress. Confirm whether the multiplier is applied elsewhere (for example in a separate income tick). If it is not applied anywhere, the progression has no vertical growth in the earn path.

### 6.3 Detect dead zones from content

A dead zone is found from the content list, not from numbers. For each level band or tier range, list the verbs, areas, reward types and choices that apply. A band with no change over several tiers is a dead zone. Report the band, not just a single level.

### 6.4 Plateau fixes

Default fixes, in order of preference:

1. Add a visible interim goal inside the plateau: a milestone, a small unlock, a cosmetic checkpoint. This costs little and reduces the perceived wait.
2. Add a new verb or area inside the plateau. This changes the loop rather than just the number.
3. Add an efficiency or access option that removes some waiting or opens a second reward path.
4. Flatten the cost step by spreading it over more tiers, but only if the content is also spread.
5. Lower the cost, last. Cutting costs without adding content makes the progression shorter but no better.

Where designers disagree: some teams prefer to lower costs first because it is easy to tune. Default to fix 1 or 2 first, because lowering cost shortens the game without adding anything to play. Deviate when the content is not ready and the plateau is a pacing problem that a short cost cut will fix temporarily.

## 7. Flow channel: challenge matched to skill

Mihaly Csikszentmihalyi's flow model says that engagement is high when the challenge matches the player's skill. When challenge is below skill, the player is bored; when challenge is above skill, the player is anxious. Later research has refined this model, so treat it as a useful lens rather than a precise law.

Apply it to progression with two questions:

- Does the difficulty of the content rise as the player's power rises? If power grows but the content stays the same, the player is bored. Look for an enemy or objective table that does not scale with the player's tier.
- Does the content outpace the player's power? If the enemies jump far ahead of the player's stats, the player is anxious or stuck. Look for enemy health or damage formulas that grow faster than player power.

Roblox's retention docs say the same thing in practical terms: if users level too fast or too slow, adjust task difficulty. The fix is a matched pair: difficulty and reward should both rise, at a rate the player can notice.

Evidence to look for:

- The enemy or objective table and its scaling. Compare its growth with the player's stat table.
- Fail counts and retry counts per area, if logged.
- Time spent in each area. A large share of time in one area with no progress suggests anxiety; a very short time in every area suggests boredom.

Do not claim a flow problem without evidence from either the code (a clear mismatch in two scaling tables) or the analytics (retries, time-in-area, fail counts). Otherwise, report it as a hypothesis to test.

## 8. D7 retention and progression

Roblox's retention documentation defines D7 as the share of new users who return on day 7 after joining; the research notes write this as "returning on day 8 (day 7)", so check the convention on the analytics dashboard before writing it into a critique. The docs say that to improve D7, focus on the progression system, and that if users level too fast or too slow, adjust task difficulty. They also say to keep enough content available up front so that new users have fun in the first session.

Practical rules:

- Set a D7 checkpoint. A player who joins on day 0 should have reached a new access gate, a new verb or a new visible tier by day 7. If the progression ends before day 7 with no new layer, the D7 retention problem is a progression problem.
- Set a D1 checkpoint. By the end of the first session the player should have seen at least two upgrades and understood what one of them does. This is where the first-minute and first-session design meet the progression engine.
- Check the content available up front. If the first session ends with no goal and no unlocked choice, the player has nothing to come back for.
- Use the Roblox Home recommendation signals as a sanity check. The research notes list play-through rate and first-play bounce rate as the most important signals, and play days per user (D1, D2 to 7, D8 to 28) and playtime per user (capped at 60 minutes per user per day) as among the others. These signals are fed by what players do repeatedly; a weak core loop shows up as low play days and low playtime. Do not state precise thresholds for these signals; the research notes do not provide them.

The critique should connect the progression to the numbers it moves. A progression change that does not plausibly affect play days or D7 should be flagged as cosmetic, not core.

## 9. Rebirth and prestige design

Rebirth, prestige, ascension and similar resets are the usual second loop. They reset the player's progress and let them go further along the curve. In idle games, the reset is the mechanism that keeps the exponential cost (section 5.1) from ending the game: a player who resets can climb the curve again with a permanent multiplier or a new unlock.

Cook's loops-and-arcs framing (section 13) is useful here. A rebirth is a loop the player repeats, but each cycle is an arc through the first loop with a new permanent state.

### 9.1 The main rule

A rebirth must unlock content, a verb, an area or a meaningful choice, not only a multiplier. A multiplier-only rebirth asks the player to do the same loop faster, which is a pacing change, not a new experience. It works for a while and then the player stops, because the loop looks the same.

Check, in code:

- Find the rebirth or prestige handler. Find what it changes on the player: a multiplier value, an unlocked flag, a new area flag, a new tool or ability, a new shop.
- Build a table: for each rebirth count, what is unlocked? If every row is only a multiplier, flag it.
- Check that the reset clears only what the design says it clears. A reset that clears the wrong state (cosmetics, owned tools the player bought with paid currency) is a support and trust problem.

### 9.2 Payback time

A rebirth is only worth doing if the player can recover their prior progress in a reasonable time. Define:

- `payback_minutes` = minutes the player takes to reach the reset point again after rebirth, with the new multiplier.

If payback grows in each cycle faster than the player's session length, the player stops rebirthing. Compute the payback at several rebirth counts using the same earn-rate method as section 5.5, and flag cycles where payback exceeds the median session by a large factor.

### 9.3 Reset cost and gating

- The reset point should be reachable and visible. A rebirth gated behind a cost the player never sees is a hidden wall.
- The reset should feel like a gain, not a loss. Show what the player will have after the reset before they confirm, including the new unlock.
- Do not let the reset reduce paid currency or purchased items without a clear statement. This is a trust and policy issue (see `07-economy-sources-and-sinks.md`).

### 9.4 Where designers disagree

Some designers argue that the multiplier is the whole point of rebirth, and that the player understands it. Default to requiring at least one new unlock per cycle or per few cycles, because a multiplier alone becomes invisible after a few resets. Deviate when the game is a short idle session where the multiplier is the entire experience and the player comes back to it purely for the number.

## 10. End-game and day-30 players

The transcript describes the RPG loop at two extremes: "you're exploring the world for the first time and fighting your very first monster, or you're an end-game player at the final dungeon fighting the hardest monster to get the best gear in the game." The loop is the same at both ends; what changes is the reward and the difficulty. That is the model for end-game.

Day-30 players are the test of whether the progression engine has a second act. Ask:

- What does a player who has maxed the main progression do next?
- Is there a loop above the main loop (harder variants, seasons, collection, rebirth, a leaderboard) that uses the same core action?
- Does the end-game add a new verb, or only a harder version of the old one?

### 10.1 Common end-game options

These options are design patterns, not a ranked list. Name the one the game uses and assess it.

- **Harder variants of the core action**: a higher difficulty tier of the same encounter, with better rewards. Simple to build; risks feeling like more of the same. Works when the difficulty is a real test of mastery.
- **Collection**: a set of items or areas to complete. Works when the completion is visible and the items change how the player plays.
- **Seasons or events**: time-limited content that changes the goal for a period. Roblox's LiveOps documentation describes live events as large, time-limited events that attract new and re-engage lapsed players. Seasons keep the loop fresh without rewriting the core.
- **Social competition**: leaderboards, co-op content, guilds or teams. Ties to the social motivation cluster in Quantic Foundry's model.
- **Status**: rare, visible cosmetics or titles that signal achievement. Works only if other players can see them.
- **New verbs at the top**: a late-unlocked verb that changes the loop. The strongest option when the main loop is well established.

### 10.2 End-game check

Compute the total time for a dedicated player to reach the top of the main progression, using the earn-rate method (section 5.5), and compare it with the amount of content authored. Report:

- Hours to max the main progression for a player who plays the loop every session.
- Hours of authored content in the end-game (number of distinct encounters, areas, objectives).
- The ratio. If the player reaches the top in less time than the content lasts, the end-game is a ceiling with nothing above it, and the day-30 player has nothing new. This is the most common end-game failure.

The thresholds for "enough content" depend on the genre and the update cadence, so do not invent a number. Use the ratio as evidence and let the designer decide.

### 10.3 End-game anti-patterns

- A ceiling with no loop above it: the player maxes the stat and the game stops.
- Harder enemies with the same behaviour: the player just needs more damage. This is vertical progression pretending to be content.
- Gating the end-game behind paid currency only: this is a fairness and trust issue; see `07-economy-sources-and-sinks.md`.
- End-game rewards that the early game cannot reach: players who see a locked end-game with no path have no reason to stay.

## 11. Worked example tables with generic currency names

These tables use generic names. Do not carry these names into a critique of a real game; substitute the game's own.

### 11.1 Idle-style producer ("Coins" and "Generator")

Base cost 10, rate 1.10, output 1 coin per second per generator (linear income). From section 5.2:

| Generators owned | Next cost | Income per second | Seconds to next |
|---|---|---|---|
| 1 | 11.00 | 1 | 11.00 |
| 5 | 16.11 | 5 | 3.22 |
| 10 | 25.94 | 10 | 2.59 |
| 20 | 67.27 | 20 | 3.36 |
| 30 | 174.49 | 30 | 5.82 |

Reading: in this model, waits fall to about 2.6 seconds at 10 generators, then rise. The rise is the cost of the curve catching up with income. In a real game, add clicks, quests and other sources before concluding the wall exists; then re-check with the real earn rate.

### 11.2 Action game ("Power" and "Gear tier")

Power starts at 1.0. Each gear tier multiplies power by 1.5 and costs 3 times the previous tier's cost. Enemy health scales by 1.6 per zone. Check the flow channel (section 7):

- Power after 5 tiers: 1.5^5 = 7.59.
- Enemy health after 5 zones: 1.6^5 = 10.49.

The enemy health grows faster than the player's power, so each zone is harder in relative terms. That is an anxiety risk unless the player also gains new verbs, power sources or gear sets that change the fight. The critique should state the two multipliers, the growth rates and the zone at which the imbalance becomes visible. If the design uses multiplicative stacking of gear and buffs, recompute the total power with the real formula before drawing a conclusion.

### 11.3 Price table with a 10x jump

Costs: 50, 60, 72, 86.4, 103.7, 124.4, 149.3, then 1,500.

- Ratios up to the seventh entry are 1.2.
- The jump from 149.3 to 1,500 is a ratio of 10.05.

Flag it. The critique should state that the jump is either a new tier or an error, and ask the designer which. If it is a new tier, check that the content unlocked at 1,500 justifies the jump.

### 11.4 Rebirth table with multipliers only

| Rebirth count | Multiplier | Unlocks |
|---|---|---|
| 1 | 2x | None |
| 2 | 3x | None |
| 3 | 4x | None |
| 4 | 5x | None |

This table is the anti-pattern from section 9.1. The multiplier grows, but every cycle is the same loop. The fix is to add at least one unlock per cycle or every few cycles.

## 12. Code checks: how to find and evaluate progression

Run these checks in order. Cite every finding with `path:line`.

1. **Find the core action.** Find the RemoteEvent, ProximityPrompt, Touched handler, tool activation or input handler that the player fires most often. Record the handler path and line. The frequency comes from the loop description, not only from the code.
2. **Find the reward on that action.** Follow the handler to where the reward value is computed and added to the player's state. Record the reward amount, any multiplier applied, and the cooldown or debounce.
3. **Find the upgrade or price table.** Use the search terms in section 6.1. Record the table path, its structure and the source of each value.
4. **Find the multiplier.** Search for the variable that the upgrade writes to: a multiplier attribute, a stat value, a tier number. Confirm that the reward in step 2 reads it. If it does not, the earn rate cannot grow with progress.
5. **Find the rebirth or prestige handler, if one exists.** Record what it writes. Build the rebirth table (section 9.1).
6. **Find the gates.** Search for unlock checks: `if player.Level >= ...`, attribute checks, requirement tables. Record each gate and what it opens.
7. **Compute the curve.** Evaluate the cost list. Compute the ratio of consecutive costs. Flag ratios above the thresholds in section 6.1.
8. **Compute the earn rate and time to next.** Use the formula in section 5.5 at each tier. Build the table with the stage target in section 5.6.
9. **Check the flow.** Compare the enemy or objective scaling with the player's stat scaling (section 7).
10. **Check the end-game.** Compare time-to-max (step 8) with the authored content list (section 10.2).
11. **Check the analytics.** Confirm whether `LogProgressionEvent` calls exist for each progression path and whether they cover start, complete and fail. Missing coverage means the critique can only rely on the model; say so.
12. **Check for client authority.** If any progression value (level, power, multiplier, rebirth count) is written from a client-sent argument, flag it as a security issue and route the fix through the server-authoritative patterns in the roblox-security guidance. Do not accept client-reported progress.

Avoid these shortcuts:

- Do not assume a formula from the variable names. Read the expression.
- Do not compute the curve from a single example tier. Compute all tiers, or state the range you checked.
- Do not treat a price displayed in the UI as the true price. The server's price table is the truth; compare both.

## 13. Sources and named principles

Use these names when writing a critique so that the reader can check the origin. Do not cite a principle for a claim it does not make.

- **Roblox core-loops documentation**: the core loop has three parts (minute-to-minute interaction, most repeated actions, progression engine). Without progression, a game becomes repetitive, boring and shallow. The action-RPG example is Explore, Fight, Upgrade.
- **Roblox retention documentation**: D7 is improved through the progression system; adjust difficulty if users level too fast or too slow; keep enough content up front for the first session.
- **Roblox LiveOps documentation**: post-launch engagement comes from a content cadence; live events attract new players and re-engage lapsed ones.
- **Daniel Cook, Lostgarden (skill atoms and loops-and-arcs)**: games are directed graphs of loops that build on each other. A loop is repeated and learned; an arc is a broken loop traversed once (a story beat). A new verb is a new skill atom that later loops can use.
- **Raph Koster, A Theory of Fun (2004)**: fun comes from learning and mastering patterns; boredom comes when a pattern is mastered and nothing new appears.
- **MDA framework (Hunicke, LeBlanc and Zubek, 2004)**: designers build from mechanics, which produce dynamics, which produce the aesthetics players feel. Progression is a dynamic that the designer shapes through mechanics.
- **John Hopson, Behavioral Game Design (Gamasutra, 2001)**: variable-ratio reward schedules produce high, steady activity, and fixed-interval schedules produce pauses after reward. The compulsion loop is anticipation, activity, reward. This has ethical weight, particularly for younger players; see the common mistakes below.
- **Nir Eyal, Hooked (2014)**: trigger, action, variable reward, investment. A progression engine that stores investment (owned items, rebirth count) increases the cost of leaving.
- **Mihaly Csikszentmihalyi, flow**: challenge matched to skill; below means boredom, above means anxiety. Later research has refined the model.
- **Quantic Foundry motivation model**: twelve motivations in six clusters: Action (Destruction, Excitement), Social (Competition, Community), Mastery (Challenge, Strategy), Achievement (Completion, Power), Immersion (Fantasy, Story), Creativity (Design, Discovery). Use it to match rewards to motivations; the mapping in section 3 is a judgement.
- **Anthony Pecorella, The Math of Idle Games (Kongregate)**: exponential cost, linear production, prestige resets, bulk-buy and max-affordable formulas. Rates of 1.07 to 1.15 are the genre range.
- **Nested loops**: moment-to-moment (seconds), core or session loop (minutes), meta or long-term loop (days and weeks: collection, rebirth, social status, seasons). A mid-core game often has a dual loop, where the player can stop after one cycle or continue.

## Common mistakes

- **Counting rewards as progression.** A game with frequent rewards and no change in capability is not progressing. Ask what changes.
- **Only stat upgrades.** A game with only stat tiers runs out of room and then has nothing to do. Look for at least one other family.
- **Pacing by feel alone.** Write down the time-to-next at every tier from the formulas and the earn rate. Do not say "the early game feels slow" without numbers.
- **Trusting the average.** Average time-to-level hides a stuck tail. Use medians and per-level completion counts.
- **Ignoring the first purchase.** If the first upgrade is minutes away, the new player does not learn the loop.
- **Multiplier-only rebirth.** Every reset that only doubles the same numbers becomes invisible within a few cycles.
- **Ceiling with no loop above.** A maxed player with nothing to do is the most common end-game failure.
- **Rate equal to 1 without a branch.** Division by `rate − 1` in the bulk-buy formula fails for a linear-cost game.
- **Unlogged progression.** If progression does not fire analytics events, the design cannot be measured, and the critique must say so instead of guessing.
- **Client-written progress.** Any progression value written from a client argument can be forged. Route it through the server.
- **Hidden walls.** A large cost jump that the player cannot see until they reach it is a surprise, not a challenge.
- **Compulsion without restraint.** Variable-ratio rewards tied to progression raise engagement but also raise the ethical concern Hopson's work describes. Flag it in the critique when rewards are randomized in ways that exploit fixed-interval pauses, especially in games likely to be played by children. Roblox's audience includes a large share of users under 13 (research notes), so be careful about this.

## Output Claude should produce

When applying this file, the critique and plan should contain these items, in this order, each with evidence and `path:line` citations where code is involved.

1. **Progression verdict.** One paragraph: is there a progression engine, is it visible, and is it paced? Use the Roblox definition as the baseline.
2. **Power-up inventory.** A table listing each progression reward found, its family (stat, efficiency, access, new verb, cosmetic or status), the file where it is defined, and whether it changes the loop or only the numbers.
3. **Vertical and horizontal balance.** The share of each. State whether the mix matches the default in section 4 and why.
4. **Pacing table.** Time-to-next at each tier (from section 5.5), with the target from section 5.6 beside it and the ratio. Name the assumed earn rate and the assumptions behind it.
5. **Flagged jumps.** Each cost ratio above the thresholds in section 6.1 with path, line, the two costs and the ratio.
6. **Plateaus and dead zones.** Each with the range of tiers or levels, the reason (earn rate, missing options, missing verb), and the proposed fix from section 6.4.
7. **Flow check.** Whether enemy or objective scaling tracks player power, with the two multipliers stated. Mark it as a hypothesis if there is no analytics evidence.
8. **D1 and D7 checkpoints.** What a new player has reached by the end of the first session and by day 7, and whether the progression supports each. Note the D7 day-numbering convention being used.
9. **Rebirth or prestige table.** If a reset exists, the table from section 9.1, the payback estimates from section 9.2 and the verdict on whether it unlocks content.
10. **End-game verdict.** Time-to-max versus authored content (section 10.2), what the day-30 player does, and the anti-pattern (if any) from section 10.3.
11. **Security note.** Any progression value written from client input, with the route to the server-side fix.
12. **Measurement gaps.** Which progression events are missing from analytics, and which numbers in the critique are estimates.
13. **Open questions for the developer.** Anything the code cannot answer: intended tier counts, intended session length, intended rebirth cadence, whether a 10x jump is intentional.

Keep the critique direct. Name the problem, show the number, and say what would change it. Do not praise a progression engine that has not been measured.
