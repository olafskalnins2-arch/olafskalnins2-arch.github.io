# Loop Layers and Structure

When to read this: after you have a loop statement from `01-core-loop-fundamentals.md`, and you need to check how that loop is layered across time, how long each cycle should take, how a single session should end, why a player should return tomorrow, and where the design breaks. Read it when the developer asks about retention, session length, daily rewards, offline progress, rebirth or prestige, seasons, collections, or whether a new system adds a loop or just adds noise.

Genre-neutral. Never assume a currency, item, verb, or genre. Examples are illustrations.

## 1. The three layers

A healthy Roblox game runs its loops at three time scales at once. Each layer is a loop in the Cook sense (input, rules, feedback, player model update), but the cycle length and the kind of learning differ. Name the layer for every loop you find.

| Layer | Cycle length (default heuristic) | Player question at this layer | Typical content |
|---|---|---|---|
| Moment-to-moment | Fractions of a second to about 5 seconds | "Did my input do what I meant, and how good was it?" | Aim, swing, jump, place, collect, confirm, a single hit or pickup |
| Core / session | About 30 seconds to about 5 minutes per pass; a session holds several passes | "What did I just earn, and what can it buy now?" | One full pass of the core loop from section 1 of file 01 |
| Meta / long-term | Hours to weeks | "What am I building toward, and who am I with?" | Collections, rebirth or prestige, seasons, social status, houses or bases, long unlock paths |

These are defaults. Section 4 explains the timing ranges and how to adjust them per game.

### 1.1 Why three layers, not one

A single loop cannot cover all three questions. The moment-to-moment layer makes the game feel good in the hands. The session layer makes each play session feel complete. The meta layer makes the player come back. A game with only a moment-to-moment layer is a toy: fun for minutes, then nothing to return to. A game with only a meta layer is a spreadsheet: a long wait with no act to feel. A game with only a session layer is a treadmill: rewards come, but nothing accumulates into identity or status.

The Roblox core-loops docs define the core loop as the minute-to-minute interaction, the most repeated set of actions, and the progression engine. Those map roughly onto the three layers: the first two are the core/moment layers, and the progression engine is what ties session passes into the meta layer.

### 1.2 Moment-to-moment

**Definition.** The smallest act the player controls, and the immediate response to it. The moment-to-moment layer is where feel lives.

**What to check.**

- **Input latency.** The client should show the response to a player action immediately. The server confirms later. Check whether the client starts an animation, sound, or local UI change before `FireServer` returns. The server is authoritative for outcomes (see the roblox-security skill), but feedback is local.
- **Feedback clarity.** A success, failure, and near miss should look and sound different. If they look the same, the player cannot learn from the act.
- **Juice.** Small effects that make an act feel physical: tweened scale on hit, a sound on contact, a particle burst on reward, a short camera shake for big events. These do not change the rules. The roblox-ui skill covers TweenService, CanvasGroup, and particle patterns; use it when the feedback is weak.
- **Frame cost.** A feedback effect that allocates every frame or runs an unbounded loop will hurt the act it is supposed to celebrate. Check with the roblox-performance skill when juice is heavy.

**Code signals.** Client input handlers (`UserInputService`, `ContextActionService`, `ProximityPrompt.Triggered` on the client side, `Touched` on tools). For each, check the first statement executed: is it a local effect, or a `FireServer` call followed by nothing visible? Look for `task.wait` or tween calls that delay the response. Look for `RunService` connections that run on every frame and do work the act does not need.

**Evidence.** The input handler path and line, the feedback code path and line, and a note on whether the feedback is immediate.

**Why it matters.** The first moments of a new player's first session are dominated by moment-to-moment feel. Weak feedback there is the most common reason a loop looks unfinished even when its numbers are good. This also feeds the 30-second fun test in file 01.

### 1.3 Core / session

**Definition.** One full pass of the core loop, which takes the player from act to reward to power-up to the act again. A session holds several passes.

**What to check.**

- **Reward density.** How often does a pass end in a visible reward? If a pass takes two minutes and the reward is shown only at the end, the player gets one feeling every two minutes. If the pass has a mini-reward every 10 seconds (a number pops, a meter fills), the player gets many. Both can work; the difference is the feel of the loop and its tempo.
- **Power-up visibility.** After a reward, can the player see what it buys and how far away the next purchase is? A visible target that is close makes the loop feel continuous. A target that is off-screen or in a menu the player never opens breaks the loop.
- **Session-end point.** Does the session have a natural stopping point, a moment where the player can reasonably leave? Section 3 covers this.
- **Dual-loop sessions.** The mid-core pattern is a session in which the player can stop after one pass or continue for another. Check whether the code supports stopping at a pass boundary: saves, rewards, and UI all resolve at the pass boundary, and nothing is lost by leaving there.

**Code signals.** The reward-granting function (file 01 section 6.3). The save call site: is progress written after each pass, on a timer, or only on leave? The session length or stop-point logic, if any. Any cooldown or timer that sets the pass length (the cooldown is the pass-length floor).

**Evidence.** The reward path, the save path, the cooldown value, and the pass-boundary behavior.

**Why it matters.** The session layer determines whether a play session feels worth starting and worth ending. Mobile play, which the research notes put at roughly 80% of Roblox usage (Roblox 2024 annual report, as summarized in the research notes), means many sessions are short. A loop that needs 20 uninterrupted minutes before the first reward will lose those players.

### 1.4 Meta / long-term

**Definition.** The layer that carries progress across sessions and days. It is where collection, rebirth or prestige, seasons, social status, building (houses, bases, decorations), and long unlock paths live. Meta is not a separate game; it is the memory of the core loop.

**What to check.**

- **Persistence.** Does the player's progress from the core loop persist? Check the data path: the profile, the data store wrapper, the saved fields. A reward that is lost on leave is a session-only reward, not a meta reward. The roblox-datastores skill covers safe persistence.
- **Identity.** Does the meta layer give the player something to show? Collections, badges, titles, houses, outfits, a visible rank. A meta layer with nothing visible is invisible progress.
- **Reset loops (rebirth and prestige).** Prestige resets progress in exchange for a permanent multiplier, a new tier, or a new access. The rule to check: the reset should make the next run faster, deeper, or different, not just the same run again with a number boost. Check the multiplier code: does the core loop's reward read the prestige value?
- **Seasons and time-limited content.** Events and seasonal content run on a schedule. Check the schedule source (server time, config value, or a hard-coded date) and whether the event content is gated by it. The Roblox LiveOps docs describe Live Events as large, time-limited events that attract new players and re-engage lapsed ones. Configs (ConfigService) allow live tuning without a server restart, per the research notes.
- **Social status.** Leaderboards, shared houses, visible rank, co-op bonuses, trading. These make a meta layer social. Check whether any meta reward depends on another player. If it does, the fellowship aesthetic (MDA) is in play and the loop should be tested with more than one player.

**Code signals.** Data-store reads and writes for collections and counters; `leaderstats` or attributes used for visible rank; multiplier fields read by the core reward code; schedule and reset code for seasons and dailies; any `OnTeleport`, party, or trade code that makes a reward depend on another player.

**Evidence.** The persisted fields, the reset code, the schedule source, and the reads of each meta value by the core loop. Note any meta value that the core loop never reads: that is a dead end (section 5).

**Why it matters.** The meta layer is where the play-day signals come from. Players return to a game because something of theirs is waiting. Check that the meta layer is waiting for them and that it is connected to the core loop.

### 1.5 Arcs, not layers

Cook's distinction helps here. An arc is a broken loop: something the player goes through once. A story beat, a cutscene, a unique boss, a one-time tutorial, a single big event, a quest that never repeats. Arcs are valuable. They structure the game, create surprise, and give the developer a way to deliver content. They are not layers. Do not count an arc as the meta loop.

When you see a system that is an arc, label it as an arc. Ask whether the arc feeds a loop, for example whether the boss drops an item the core loop uses. An arc that feeds nothing is decoration.

## 2. Nested loops: how the layers connect

The layers are nested, not parallel. A moment-to-moment act is inside a session pass; a session pass is inside a meta arc; a meta step is inside a season. The connection is the reward: the output of one layer is the input of the next.

### 2.1 The nesting rule

- The output of a moment-to-moment act is a unit of reward (a drop, a point, a meter fill).
- The output of a session pass is a power-up or a unit of meta progress.
- The output of a meta step is a change to the moment-to-moment act (a new tool, a new layout, a new multiplier) or a new identity (a title, a house, a collection entry).

If any layer's output does not become the input of another layer, that layer is disconnected. Check each arrow.

### 2.2 Diagram notation

Use text arrows for short descriptions in chat. Use mermaid when the nesting is more than three steps. Keep the same labels as the loop statement in file 01 section 7, so the diagrams and the statement agree.

Text form:

```
[moment] Mine node --> Ore drop --> [session] Sell ore --> Coins --> Buy pickaxe tier --> [moment] Mine faster
                                                                          |
                                                                          v
                                                         [meta] Tier milestone unlocks new area
```

Mermaid form (illustrative):

```mermaid
flowchart LR
  subgraph Moment
    A[Mine node] --> B[Ore drop]
  end
  subgraph Session
    B --> C[Sell ore]
    C --> D[Coins]
    D --> E[Buy pickaxe tier]
  end
  subgraph Meta
    E --> F[Tier milestone unlocks area]
    F --> G[Collection entry]
  end
  E -->|faster mining| A
```

Rules for diagrams:

- Label each arrow with what passes along it (a resource, a state, a permission).
- Mark dead arrows with `X` or the word `dead`, and mark open loops (no return arrow) with `open`.
- Mark arcs with a dotted arrow (`-.->`) and label them "arc".
- Keep one diagram per role for asymmetric games (file 01 section 7.3 explains why).
- Cite the code for each arrow in the critique text, not in the diagram.

## 3. Session design

### 3.1 Natural stopping points

A session should end at a point the player can leave without a sense of loss. The standard to test: at every point the player might want to stop, the save has happened, the reward has been shown, and the next step is visible. Stopping points are a design feature, not an accident.

Rules:

- **Stop at a pass boundary.** Save and show the reward at the end of each pass, not only at the end of a long timer.
- **Show the next step before the stop.** A player who leaves without knowing what is next will not come back for it. The HUD, the pop-up, or the UI at the boundary should show one next target.
- **Do not punish leaving.** A player who quits mid-pass should not lose the pass's reward or the progress already made. Losing progress on leave makes players reluctant to start; losing it on crash is a data bug, which the roblox-datastores skill covers.
- **Avoid stopping points that are also friction.** A reward screen that blocks the next action for several seconds at every pass teaches players to leave. Make the pass boundary a short beat, not a wall.

### 3.2 Dual-loop sessions

The mid-core pattern: one loop the player can complete in a short time, and a longer loop the player can enter when they want more. The player chooses to stop after the short loop or continue into the longer one.

Example pattern (from the transcript's logic, not a claim about any specific game): a short pass that always yields a reward, and an optional longer activity (a harder area, a bigger objective, a trip to a far location) that yields a bigger reward. The player can do one short pass and leave, or do the long activity. Both are complete sessions.

Check: is the short loop complete and rewarding on its own? If the only way to get any reward is the long loop, the short loop is not a loop; it is a prelude. Check: is the long loop optional without penalty? If skipping it costs the player progress they would otherwise have had, the choice is not real and the loop is pressure, not choice.

### 3.3 Session length on mobile

Use these as design defaults, labeled as heuristics. Replace them with the developer's play data when they have it.

- **Target first session:** the player should complete at least one full pass of the core loop within the first 2 to 3 minutes, and see a reward and the next target before the first stop.
- **Typical session:** a natural stopping point every 3 to 10 minutes for short-session players, with longer sessions available as an option.
- **Long session:** reserved for players who opt into the longer loop. Do not require long sessions for the core reward path.

Reason: the research notes report that mobile is roughly 80% of Roblox usage (Roblox 2024 annual report, as summarized), and that a third or more of daily active users are under 13 (as summarized in the research notes, not independently verified here). Short attention and touch input are the default condition. Design the loop for it first, and add depth for players who stay longer.

### 3.4 Reasons to return tomorrow

Players return for one of four reasons, and a healthy loop has at least one. Check which ones the game uses.

1. **Something is waiting.** A timer completes, a crop grows, a building finishes, a resource accrues while the player is away. This is offline or time-based progress.
2. **A daily goal is open.** A short set of objectives resets each day, and completing them gives something.
3. **A social reason.** Friends are online, a shared house needs visiting, a team event is running.
4. **The meta layer advances.** The next milestone, collection, or season step is close enough to want.

**Offline growth, as a pattern.** Press coverage and community writing describe Grow a Garden as a game in which plants grow while the player is offline, and treat this as a major reason players return (press-reported; the research notes do not verify player counts, so do not cite numbers). The general mechanism is useful regardless of the example: a value stored with a timestamp, and a calculation on return that converts elapsed time into progress.

Code pattern to check: on load, compare a stored server timestamp with the current server time and compute progress for the elapsed interval, capped at a maximum. Use server time, never the client clock, because a client clock is not trusted. The cap matters: uncapped offline progress makes the game trivial to return to after weeks, and makes the wait meaningless.

**Timers and anti-patterns.** Timers that create a sense of loss (a grown crop rots if the player is away too long, a building is lost if not collected) are powerful and can cause harm, especially for young players. Use them with the ethics guardrails in section 5.

### 3.5 Mapping return reasons to Roblox play-day signals

The research notes (June 2026 update of the discovery docs) list play days per user as one of the most important Home recommendation signals, with buckets D1, D2 to D7, and D8 to D28. Use the buckets to decide what each return reason is for.

| Play-day bucket | What brings the player back | Design to check |
|---|---|---|
| D1 (return the next day, the first time) | The first session ended with something waiting, or a clear next step | Stop points, offline or timed reward on first session, first-day goal |
| D2 to D7 | A repeating reason: daily goal, growing timer, social schedule | Daily reset code, offline progress cap, friend-visit hooks |
| D8 to D28 | The meta layer: collection, rebirth, season, status | Persistence, visible identity, season schedule, reset loops |

Playtime per user is capped at 60 minutes per user per day for the purpose of that signal (research notes). Do not design the return loop to extend daily session time past that. Design for frequency of return and co-play, which the research notes list as important, not for hours per day. A design that pushes for long sessions on day 1 and gets nothing extra from the cap is a design you should flag.

Co-play days (intentional play with friends) map to the social return reason. Check whether any loop step makes a friend's presence matter: shared goals, shared spaces, or rewards for playing together.

## 4. Loop timing

### 4.1 Default cycle times per layer

These are heuristics, not facts. Use them to decide whether a loop is obviously too fast, too slow, or misaligned. Always tune against the developer's data or playtests. Label your output as heuristic when you use these numbers.

| Layer | Default pass time (heuristic) | Reasoning |
|---|---|---|
| Moment-to-moment act | Feedback under about 0.1 s; act cycle about 0.5 to 5 s | Response times under about 0.1 s feel instant; under about 1 s keeps flow; longer than about 10 s loses attention (general HCI response-time guidance) |
| Core loop, first session | One full pass in roughly 15 to 60 s | The first reward must arrive before the player decides the game is slow |
| Core loop, mid-game | One pass in roughly 30 s to 3 min | Enough to build a little anticipation without dead air |
| Core loop, late game | One pass in roughly 2 to 10 min, with bigger rewards | Bigger payoffs justify longer waits, if the mini-rewards along the way continue |
| Session | Natural stop roughly every 3 to 10 min for short-session players | Matches typical mobile short sessions |
| Meta milestone | Roughly one to a few days for early milestones, longer later | Matches the D1 to D8 to D28 play-day buckets |
| Season | Several weeks; check the developer's content cadence | Matches LiveOps cadence and the research notes' note on 14 to 60 day experiments |

### 4.2 How cycle time should change as the player progresses

The general rule: early cycles should be short and dense in reward, and later cycles can be longer, but the player should always have a reward within a short distance of the act.

Two ways to keep this true:

1. **Keep a mini-reward inside every pass.** Even a long late-game pass should show progress along the way: a meter filling, a number climbing, a stage transition. The player should not wait for the big reward with no signal.
2. **Keep time-to-next-purchase inside the session.** The time the player needs to save for the next meaningful upgrade should be comparable to a typical session length in the mid-game. If it is much longer than a session, the player stops feeling the link between effort and progress.

### 4.3 The exponential cost problem (idle and incremental math)

Many Roblox progression systems are idle or incremental in shape: production accumulates, costs rise, and the player buys upgrades over time. The math determines whether the cycle time stays reasonable.

Anthony Pecorella's "The Math of Idle Games" series (Kongregate) is the standard reference for this math, as summarized in the research notes. The core formulas:

- **Cost of the nth item:** cost_n = base × rate^n. Costs grow exponentially.
- **Production:** often linear in the number owned, so income grows slowly while costs grow fast.
- **Bulk-buy cost of k items starting at n owned:** base × rate^n × (rate^k − 1) / (rate − 1).
- **Maximum affordable count from money M:** floor( log( M × (rate − 1) / (base × rate^n) + 1 ) / log(rate) ).

The research notes cite a lemonade-stand style example with rate 1.07 and base cost 4, and other idle games in the 1.1 to 1.15 range. Use these as examples of the math only. They are not claims about any specific Roblox game.

Illustration of the formula with rate 1.07 and base 4: the cost of the 50th item is about 4 × 1.07^50, roughly 118. The cost of the 100th is about 4 × 1.07^100, roughly 3,470. If income is roughly linear, the time to save for each next item grows quickly. That is the design lever: the rate controls how fast the time-to-next-purchase grows, and the rate should be chosen so the time stays inside a session through the mid-game.

Rules for Claude:

- When you see an exponential cost in code (a multiplier applied to a cost each purchase, or a cost computed from an owned count), compute the cost at the mid-game and late-game owned counts, using the developer's actual numbers.
- Estimate the time to afford the next item with the developer's income rate. Report it as time-to-next, the number a player feels.
- Report the point where time-to-next exceeds a typical session. That is the wall. A wall is a finding, not a fix; say where it is and what it costs the developer in retention.
- Do not recommend a specific rate without the developer's numbers. Recommend a method, and show the arithmetic.

### 4.4 Prestige resets and the curve

Prestige and rebirth reset the curve so the player can go further along it. The reset is a loop of its own: play the curve, reach the limit, reset, get a multiplier, play the curve again faster. Check that the reset returns the player to a loop that feels meaningfully different, not a repeat with a bigger multiplier that makes the early passes trivial. If the first pass after a reset is trivially fast and the mid-game is reached in the same time as the first run, the reset is a skip, not a new loop.

## 5. Failure modes

Each failure mode below has a symptom in code and a test. Name the failure mode in the critique when you find it.

### 5.1 Broken loop

**Definition.** A step in the loop has no payoff. The player does the act and nothing useful follows, or the reward is granted but never shown, or the link to the next act is missing.

**Symptoms.** A reward path that writes a value nothing reads. A purchase whose effect is never applied. A pass whose output is never displayed. A step where the code waits for a condition that never becomes true.

**Test.** For each arrow in the loop statement, find the code that makes the arrow happen. If the arrow has no code, the loop is broken at that step.

### 5.2 Dead end

**Definition.** A reward exists but buys nothing meaningful. The player can spend it, but spending does not change the act or the player's reach. Common examples: cosmetic-only sinks for the main currency, upgrades that scale a number nobody reads, or a resource that becomes useless after the first purchase.

**Symptoms.** A purchase path whose effect is written to a field the core act never reads. Stat upgrades that are applied but not used in the reward formula. A currency with no sink in the loop's path.

**Test.** For each sink, find the read of the purchased value by the core act. If no read exists, or the read has no effect on the reward or the reach, the sink is a dead end. Check the economy: the research notes list the economy dashboard's top sinks and sources, and the AnalyticsService economy events, as the way to measure this on the live game. Recommend that the developer check sinks there when the code suggests a dead end.

### 5.3 Loop with no exit to meta

**Definition.** The session loop is fun, but its rewards disappear when the session ends. Nothing carries over. Players can play for an hour and leave with nothing that persists.

**Symptoms.** Rewards held only in client state or in a session table. A save that does not include the loop's reward. A reset on join that clears session progress.

**Test.** Follow the reward from the core pass to the save. If the reward never reaches a persistent store, the loop has no exit to meta. Check the persistence path with the roblox-datastores skill rules.

### 5.4 Meta without core

**Definition.** The meta layer is rich (collections, rebirths, seasons, houses) but the moment-to-moment act is thin or absent. The player is managing a spreadsheet of progress without doing an act they feel.

**Symptoms.** Meta screens and menus with many values and few player verbs. A core act that is one click per several minutes. Collections filled by a timer with no act.

**Test.** Count the player's verbs in the core layer. If the repeated verb is "wait" or "open menu", the meta layer has no core.

### 5.5 Too many parallel loops on day 1

**Definition.** A new player is shown several loops at once, each with its own currency, goal, and timer. The player cannot tell which one matters, so none feels like a loop.

**Symptoms.** Multiple currencies visible in the first session. Several daily timers on the first screen. A tutorial that teaches two or three unrelated acts. A shop with several resource types and no clear priority.

**Test.** Count the loops, currencies, and timers the new player sees before their first reward. If more than one loop is competing for attention in the first session, name the one that should win and suggest hiding or delaying the others until the first loop is learned. Cook's skill-chain framing supports this: teach one loop, then stack the next on it.

## 6. Common mistakes

- **Designing the meta layer before the core act works.** A meta layer on a weak core makes the weakness last longer.
- **Treating a timer as a loop.** A timer is a reason to return. It is not a loop unless the player does something in the wait that matters.
- **Assuming longer sessions are better.** The playtime signal is capped. Frequency of return is the better target.
- **Using variable reward on paid currency without checks.** See section 7.
- **Making offline progress uncapped.** Uncapped offline progress removes the reason to play after a long absence.
- **Trusting the client clock for offline progress.** Use server time.
- **Calling an arc a loop.** A boss, a quest chain, a single event: label them as arcs.
- **Ignoring the first session's stop point.** The first stop is the most important stop. Check it first.
- **Giving the same timing advice for every genre.** The defaults are starting points. Tune against the developer's playtests.
- **Quoting press numbers as fact.** Grow a Garden and similar examples are press-reported. Say so.

## 7. Compulsion loops, reward schedules, and ethics

### 7.1 The compulsion loop

John Hopson's "Behavioral Game Design" (Gamasutra, 2001) describes game rewards in terms of operant conditioning. The compulsion loop is the cycle of anticipation, activity, and reward. Anticipation is the expectation of a reward, activity is the act that leads to it, and reward is the payoff that restarts the anticipation.

Hopson's central observations, as summarized in the research notes:

- Variable-ratio schedules (the reward comes after an unpredictable number of actions) tend to produce high, steady activity.
- Fixed-interval schedules (the reward comes after a fixed time) tend to produce pauses after each reward, then a rise in activity as the next reward approaches.

Use these as the classic descriptions. They describe behavior in controlled settings and are not guarantees for any game.

### 7.2 Reward schedules

| Schedule | Reward comes after | Typical behavior (classic description) | Roblox example shape (illustrative) |
|---|---|---|---|
| Fixed ratio | A fixed number of actions | Steady work, pause after reward | Every fifth ore gives a bonus |
| Variable ratio | An unpredictable number of actions | High steady rate; hard to stop | Random drop chance on each act |
| Fixed interval | A fixed time | Pause after reward, rise near the next reward | Daily reward timer |
| Variable interval | An unpredictable time | Steady checking | Random event that appears at unknown times |

Design implications for Claude to check:

- A game that uses variable ratio on the core act makes the act very engaging. That is a valid design choice for mastery-oriented games, but it needs the ethics checks in section 7.4 when the audience includes young players and when the reward can be bought.
- A game that uses fixed-interval timers for daily rewards creates a return reason (section 3.4) but also a pause pattern. Make sure the pause is a choice, not a wall.
- A game that mixes schedules should be checked for which schedule drives which purchase.

### 7.3 The Hooked model

Nir Eyal's "Hooked" (2014) describes a habit loop: trigger, action, variable reward, and investment. The trigger starts the loop (external such as a notification, or internal such as boredom). The action is the simplest behavior that is expected to pay off. The variable reward is the payoff, unpredictable in kind or size. The investment is what the player puts in (time, data, currency, social commitment), which makes the next trigger more likely.

Use the Hooked model as a lens to describe what a return loop is doing, and check it against section 7.4 before you recommend any part of it. The Hooked model is a description and a design vocabulary. It is not a quality standard, and a loop can be built on it in a healthy or unhealthy way.

Mapping to Roblox:

- **Trigger:** a timer completing, a friend joining, a notification the platform provides, the player's own memory of a waiting reward.
- **Action:** the shortest act that pays off, which is usually the core loop's repeated verb.
- **Variable reward:** drops, rare outcomes, random events.
- **Investment:** time in the game, progress saved, a collection started, a house decorated, a friend relationship.

### 7.4 Ethics guardrails for an under-13 audience

The research notes report that a third or more of Roblox daily active users are under 13 (as summarized; not independently verified). That means the default audience for many loops includes children. Use these guardrails as hard rules in your critique, and cite them when you flag a problem. They are design judgment, not legal advice. Check current Roblox policy and the developer's own obligations; this skill does not replace them.

Rules:

1. **Do not attach variable-ratio random rewards to paid currency without disclosure.** Official Roblox policy for paid random items (random items bought with Robux, directly or through in-game currency, such as prize wheels, egg hatching, loot chests, enhancement items, and luck boosts) requires showing the actual numerical odds before purchase. The 2026 update in the research notes says each outcome and its probability must be shown as a percentage before purchase, summing to 100%. Check the odds are shown.
2. **Check the paid random item restriction.** The PolicyService call `GetPolicyInfoForPlayerAsync(player)` returns `ArePaidRandomItemsRestricted`. When it is true, players cannot interact with paid random generators or trade results. A loop that depends on paid random items must handle that case.
3. **Do not pressure purchase with countdowns that punish inaction.** A limited-time offer with a fear-based countdown is a pressure pattern. Use time-limited events for engagement (LiveOps Live Events are described by Roblox as attracting new players and re-engaging lapsed ones) and do not use them to make a child feel they will lose something important if they wait.
4. **Do not punish absence destructively.** A timer that destroys progress (a crop that rots, a building lost) creates loss anxiety. If you recommend a timer, recommend that the loss be a missed opportunity, not a loss of owned value.
5. **Make daily goals optional.** Daily goals are a reason to return. Make skipping them cost nothing the player already earned.
6. **Avoid streak anxiety.** Streaks that break and reset to zero create pressure to log in even when the player is unwell or busy. Prefer streaks that pause or forgive a missed day, or do not use streaks.
7. **Keep stopping points real.** A player should be able to stop at a pass boundary without losing progress or facing a penalty (section 3.1).
8. **Do not use social pressure as a loop.** A reward that depends on a friend's behavior, where the player feels they are letting the friend down, is a pressure pattern. Co-play rewards are fine when they are a bonus, not a requirement.
9. **Avoid the Hooked model's investment step as a trap.** Investment that the player cannot reverse or see the value of, such as a large irreversible spend of currency, is a risk. Show what the investment buys before it is spent.

When a loop fails a guardrail, state the rule, cite the code and the line, and propose the smallest change that keeps the loop's fun while removing the pressure. Do not remove the loop wholesale unless the developer asks.

## 8. Putting it together: a layered review

When you critique a game's loop structure, run the following sequence. It takes the file 01 analysis and adds layer, timing, and session checks.

1. **Layer inventory.** List every loop you find, tagged moment, session, or meta, with its loop statement from file 01 section 7.
2. **Connection check.** Verify each nesting arrow (section 2.1). Mark disconnected layers.
3. **Stopping points.** Find the first, typical, and long stopping points. Check each against section 3.1.
4. **Return reasons.** List the return reasons the game uses (section 3.4), and map them to play-day buckets (section 3.5).
5. **Timing.** Estimate pass time at each stage, compare it with the defaults in section 4.1, and state whether it is measured or inferred.
6. **Exponential check.** If the game uses costs that grow by a multiplier, do the arithmetic from section 4.3 with the developer's numbers.
7. **Failure modes.** Check section 5 in order: broken loop, dead end, no exit to meta, meta without core, too many loops on day 1.
8. **Ethics check.** Run section 7.4 against any variable reward, timer, streak, or paid random item.
9. **Diagram.** Produce the nested diagram (section 2.2) with the same labels as the loop statement.

## 9. Output Claude should produce

When this file is applied in a critique or plan, produce the following:

1. **Layer table.** Each loop with its layer, its loop statement, its pass time (measured or heuristic), and its code evidence (path:line).
2. **Nesting diagram.** The diagram from section 2.2, in mermaid or text form, with dead arrows and open loops marked.
3. **Session findings.** The first, typical, and long stopping points, and whether each passes section 3.1. Name the first-session stop point explicitly.
4. **Return findings.** The return reasons in use, the play-day buckets they serve, and any gap (for example, "no D2 to D7 reason exists").
5. **Timing findings.** Pass time at each stage against the defaults, with the arithmetic for any exponential cost, and the time-to-next figure at the mid-game and late-game owned counts when the data allows.
6. **Failure modes.** Each failure mode from section 5 that applies, with the symptom, the code evidence, and the test result.
7. **Ethics findings.** Each guardrail from section 7.4 that the game fails, with the rule and the evidence.
8. **Numbered change plan input.** For each finding, one proposed change in plain words, the expected effect (named as a hypothesis, not a promise), and the measurement that would confirm it. Do not write Luau here. Changes that need code are handed to the implementation stage; if the implementation reference is present, it is `11-luau-implementation.md`.

Keep every heuristic labeled as heuristic. Keep every press claim labeled as press-reported. Keep every number traceable to the research notes, the official docs, or the developer's data. If a value is missing, say so and name the measurement that would supply it.
