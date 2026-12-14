# Enhancing a Live Loop

When to read this: read this file when the Roblox game is already published and players are already in it, when the developer asks what to add next, when a live update or season is being planned, when retention or playtime has dropped, or when a new feature would change an existing economy. Use it together with 05-systems-must-tie-back.md, which defines the system-to-stage mapping that this file depends on.

Sources: the transcript "Core Loops" (Level Up short, presenter Dan), the section "Enhancing the core loop"; the Roblox core-loops, LiveOps essentials, economy, retention and Configs/Experiments documentation as recorded in the verified research notes; and the design theory named inline. Where a claim comes from a press report or from general game-design knowledge, this file says so.

---

## 1. The principle: a live loop is improved, not replaced

### 1.1 What the transcript says

The transcript describes three ways a live game improves its core loop:

1. **Add more to do inside an existing stage.** Robloxian High School (RHS) "recently added activities you can do in classes. Instead of just standing there... there are different activities to do and different goals to have."
2. **Refresh the world.** RHS "update[s] the map frequently", which "breathes new life into the game and into how players interact with the core loop."
3. **Reward engagement with the loop.** "Things that simply augment the core loop, such as a season pass or class attendance rewards. These are ways to reward players for engaging with your game's core loop."

The transcript does not attribute the season pass to RHS explicitly; it lists it as an example of augmentation. Treat it as an example of the pattern, not as a confirmed RHS feature.

### 1.2 What the three moves have in common

Each move keeps the loop the same and changes what happens inside it. None of them replaces the act with a different act. This is the default for a live game: the players already know the verbs, the economy is already tuned, and the data already exists. A live change that changes the verbs is a larger decision, and it needs the stronger evidence described in section 4.

### 1.3 The rule

When a developer asks for something new in a live game, first identify which of the three moves it is, or whether it needs a new tier, a meta loop, a social layer or an event (section 4). Do not start with the feature. Start with the metric that shows the problem, then the stage that metric belongs to, then the smallest change to that stage.

---

## 2. LiveOps essentials

The Roblox LiveOps essentials documentation describes LiveOps as the post-launch support that maintains engagement. The points that matter for loop design are:

- **Regular content cadence.** Live games need a predictable rhythm of new content. Unpredictable updates make it hard for players to form habits, and they make it hard for the team to measure what changed.
- **Live Events.** The docs describe these as large, time-limited events that attract new players and re-engage lapsed ones. A live event is a short-term change to a loop, not a new permanent loop.

From these, the rules for Claude are:

- Ask for the developer's content cadence before recommending anything. If there is none, the first recommendation is a cadence the team can sustain, not a larger feature.
- Treat every event as having a start, an end, and a plan for what happens to its content and currency when it ends (section 6.3).
- Map each live change to a metric and an expected direction before it ships. "Players will like it" is not an expectation.

### 2.1 Cadence

Cadence is the number of content changes per period that the team can deliver with quality. Rules:

- Pick a cadence the team has actually shipped before. Check the history of the repository, the changelog, or the commit log for prior update frequency. Do not assume a cadence the team has never met.
- Separate the content types by how often they change: maps and small variations often, tiers and economy changes less often, meta and season systems on a fixed schedule. The RHS example changes the map frequently, which is a low-cost variation, not a new loop.
- Keep a fixed day or week for updates when possible. Players and the team both benefit from a known rhythm.
- Do not ship a season, event, and tier in the same week unless they were planned together. Stacked changes make it impossible to attribute a metric movement.

---

## 3. Choosing the kind of change

There are five kinds of live change for a loop. Choose one by the problem the data shows, not by which is most exciting.

| Kind | What it changes | Use when the data shows | Example (illustrative) |
|---|---|---|---|
| Deepen a stage | More variety, options or goals inside one existing stage | Players repeat the same act with no variety; the act stage has few feeders (05-systems-must-tie-back.md, 5.1) | New class activities, new objectives inside a mission |
| Add a tier | New content above the current top of the progression ladder | Most players reach the top of the ladder and stop; progression events show a cluster at the last level | A new zone with higher reward and a higher power requirement |
| Add a meta loop | A loop that spans sessions or weeks: seasons, collections, prestige, achievements | Players return but have nothing that accumulates across sessions; play days fall after the first week | A season pass with a track of rewards; a collection that completes over weeks |
| Add a social layer | Changes that make the loop played with others | Players play alone and leave; co-play is low; friends are not used in the explore stage | Group objectives; teleport to friends; shared goals |
| Add an event | A time-limited change to one or more stages, with its own currency or content | You need a short spike in attention, or to bring back lapsed players | A limited-time mode; a seasonal event shop |

### 3.1 Decision procedure

1. **Name the metric that is failing.** Use one of the metrics in section 5.1. If none is failing, the answer is probably "no change yet".
2. **Find the stage the metric belongs to.** Use the stage map. Example: a low first-session play-through rate points at the first stage a new player reaches, not at the end-game.
3. **Choose the cheapest kind that could move that metric.** Order from cheapest to most expensive: deepen a stage, add an event, add a tier, add a social layer, add a meta loop. This order is a default, not a law. Deviate when the metric points at a missing loop feature that a cheaper kind cannot reach.
4. **Write the expected direction.** Example: "We expect the average playtime per user to increase, and D7 to not decrease, because the new activity gives a second reason to stay in class." If the team cannot write the expectation, the change is not ready.
5. **Set the stop condition.** Define in advance when the change is reverted or extended.

### 3.2 Deepen a stage

Deepening is the RHS move. Rules:

- Add variety to a verb the player already performs. A new class activity is the same act (attendance) with a new goal. This does not require a new currency or a new shop.
- Check that the new variety returns to the loop. Each activity must end in the reward stage, the same as the existing act. An activity that pays nothing is a parasitic system (05-systems-must-tie-back.md, 4.2).
- Keep the difficulty curve smooth. A new activity that is far harder than the old act will push players out of the stage. The Csikszentmihalyi flow model (challenge matched to skill; boredom below, anxiety above) is the reason for this rule. Later research has refined the model, so use it as a guide, not as a measurement.
- Prefer variants that reuse the existing reward path. Each new reward path is a new edge the economy must balance.

### 3.3 Add a tier

A tier is new content above the current top of the progression ladder. Rules:

- Check where players stop. If progression events show many players clustered at the last level, a tier is a candidate. If players are spread across levels and still leaving, a tier is the wrong fix.
- Add the new tier with the same verbs as the existing ladder, unless the data shows a verb problem. Changing the verbs in the new tier splits the loop.
- Calibrate the tier's reward and its power requirement against the existing economy (section 6.1). A tier that pays much more than the previous one inflates the economy for everyone.
- Grow a Garden is a press-reported example of the pattern: layered content updates that did not complicate the core plant, grow and harvest loop (press-reported; treat the details as unverified, and do not cite player-count figures). Use it as a pattern example only.

### 3.4 Add a meta loop

A meta loop spans sessions. The Cook model describes it as a loop built on top of the session loop. Koster's model explains why it is needed: when a pattern is mastered and nothing new attaches to it, boredom follows. A meta loop gives the player a new pattern to master over days or weeks. Examples (general game-design knowledge): a season track that pays out across weeks; a collection that completes with new items; prestige or rebirth that resets progress and adds a permanent bonus.

- Check the play days metric (section 5.1). A game with low D8–28 play days and no meta loop is a candidate.
- Make the meta loop's reward enter the existing loop. A collection that only sits in a menu is an orphan. A collection that changes power or access is a META feeder.
- Be careful with prestige or rebirth. It resets progress and can inflate the economy if the reset grants a bonus that is too large. Calibrate with the idle math in section 6.4.

### 3.5 Add a social layer

A social layer changes how the loop is played with others. The Quantic Foundry model lists social motivations as Competition and Community (Social cluster). The MDA model lists Fellowship as an aesthetic. Rules:

- Add social features to a stage the players already visit, not to a separate screen. Teleporting to friends, group objectives, and shared goals change the explore or act stage. A separate social menu is an orphan until it changes a stage.
- Check co-play metrics before and after. The research notes list intentional co-play days per user as an important Home recommendation signal (June 2026 discovery docs). Use this as a target only if the developer's discovery plan depends on it.
- Watch for competition that hurts newcomers. A leaderboard that new players cannot reach can make the loop feel pointless. Use a separate board or a range that includes newcomers, and say why.

### 3.6 Add an event

An event is a time-limited change. Rules are in section 6.2 (event currency) and 6.3 (limited-time modes). Use an event when you need a spike or a re-engagement, not a permanent change to the core loop. Do not use an event to fix a loop that is broken; a broken loop needs a permanent change, and an event hides the problem.

---

## 4. Choosing between the five kinds: decision table

| Symptom in the data | First kind to consider | Second kind | Do not start with |
|---|---|---|---|
| Players leave in the first session (bounce, low first-play rate) | Fix the first stage (not a live change; see the first-minute reference) | Deepen a stage on the first act | Meta loop, season |
| Players finish the ladder and stop | Add a tier | Add a meta loop | Event (it only delays the stop) |
| Players return for a few days, then stop; play days fall after week one | Add a meta loop | Add a tier | Deepen a stage on the same act alone |
| Players play but the same act feels repetitive (high play time, low progression) | Deepen a stage | Add an event with a new goal | Tier (it makes the repetition longer) |
| Playtime is low among players who would co-play | Add a social layer | Deepen a stage with a group goal | Event alone |
| Lapsed players do not come back; a spike is needed | Add an event | Add a tier with a launch hook | Permanent loop change |
| Revenue depends on a single shop with declining purchases | Check the economy first (section 6.1); add a sink or a tier | Event shop with its own currency | Raising prices live without a test |

Rules:

- Do not choose a kind until the data shows a metric problem. A change without a metric problem is guessing.
- When two symptoms appear, fix the earliest stage in the player's path first. A late-stage fix does not help a player who never reached it.
- Do not add a tier to a loop whose act is weak. The tier multiplies the weak act. Deepen the act first (Anti-patterns, section 8 of 05-systems-must-tie-back.md).

---

## 5. Metrics that decide the change

### 5.1 The metrics from the research notes

These come from the Roblox documentation as recorded in the research notes. Check the current docs before quoting any detail to the developer, since these figures and definitions change.

- **Home recommendation signals.** The most important signals are play-through rate, first-play bounce rate (which counts negatively), play days per user (split into day one, days 2 to 7, and days 8 to 28), and playtime per user (the docs cap this at 60 minutes per user per day). The important signals are intentional co-play days per user and qualified play sessions per user. The window is 28 days, and only organic Home recommendation users count. The point for loop design: core loop quality drives play days, playtime and co-play, which feed recommendations.
- **D7 retention.** The Roblox retention docs define D7 as the percentage of new users who return on day 8 (day seven after joining). To improve D7, focus on the progression system. If users level too fast or too slow, adjust task difficulty. Keep enough content upfront so new users can have fun in their first session.
- **Economy dashboard.** Shows top sinks, top sources and average wallet balance (Roblox economy docs).

### 5.2 Mapping metrics to stages

| Metric | Stage it reads | Cheapest kind of change that moves it |
|---|---|---|
| First-play bounce | First stage a new player reaches | Fix the first act; not a live change |
| Play-through rate | The full loop from first act to first reward | Deepen the act; tune the first reward |
| Play days D1, D2–7, D8–28 | Meta stage and retention hooks | Meta loop, seasons, collections |
| Playtime per user | Act and explore stages | Deepen the act; add a stage option |
| Co-play days | Social layer | Social feature inside an explore or act stage |
| D7 retention | Progression pacing | Tier or pacing change; difficulty tuning |
| Average wallet balance growing | Sources versus sinks | Add a sink; do not add a source |
| Top sinks and sources | Economy stages | Rebalance the largest source or sink first |

### 5.3 Which metrics to ask the developer for

If the developer has not provided the metrics, ask for them before recommending a live change. The minimum set is: first-session completion of the act, D1 and D7 retention, playtime per user per day, the economy dashboard's top sinks and sources, and the event logs for the progression ladder. If the data is missing, say so, and recommend a change that is cheap to measure (for example, an Experiment, section 7.4) rather than a large one.

---

## 6. Live content types and their rules

### 6.1 Protecting the main economy

The main economy is the currency and sink system that every player uses. Changing it affects everyone. Rules:

- Measure before you change. Read the economy dashboard. If the average balance is growing, add a sink. If it is shrinking, check whether players can still reach the spend stage. The health rule: total sources minus total sinks should stay close to zero (Roblox economy docs).
- Add sources and sinks together. A new reward with no sink inflates. A new spend option with no source starves.
- Do not change the price of an existing item without a test. Use Experiments (section 7.4) or a Config with a gradual rollout (section 7.3).
- Check existing players before launch. A new tier or season that pays more per action raises the power curve for everyone, including players who are already at the top. Decide whether old players get the new rewards, and say so in the plan.
- Remember the soft versus hard sink distinction. Hard sinks destroy currency. Soft sinks, such as transfers between players, move it around and do not fight inflation (general MMO economy knowledge).

The Roblox economy events API as recorded in the research notes logs each source and sink with a flow type, a currency type, a positive amount, an ending balance, and a transaction type (for example gameplay, shop, IAP, timed reward or onboarding). It is server-only, and it is called after a successful transaction. Batch high-frequency events such as coin pickups, because limits reset daily. Verify the current method names and limits in the docs before writing code that calls them.

### 6.2 Event currency

The safest way to run a limited-time event is to give it its own event currency and its own event shop. The main economy is untouched. The research notes recommend this pattern. Rules:

- Decide the event currency's lifecycle before the event starts. Define when it is earned, where it is spent, whether it converts into anything, and what happens to unspent balances when the event ends (expire, convert once, or keep as a cosmetic). Write this in the plan.
- Do not allow an event currency to convert into the main currency at an open rate. That turns the event into a second economy of the main one and undermines the sinks.
- Log the event currency with the same economy calls, with its own currency type, so the dashboard shows it separately. Check the event currency's sources and sinks during the event, as you would the main one.
- Make the event shop's items mostly cosmetic or temporary if the main economy is fragile. Permanent power from an event currency needs the same calibration as a tier (section 6.1).
- End the event on time in the code. Timed logic that depends on the client clock can be manipulated, so the server decides the end. Use server time (`os.time` on the server or the Roblox `DateTime` API, with the server's clock as the authority), and check every time-gated path.

### 6.3 Limited-time modes

A limited-time mode changes the rules of one stage for a period. Rules:

- Use the existing stage with a new rule or a new target. A mode that replaces the loop is an event with a parallel loop, and the economy must be planned like a new game.
- Make its rewards land in the event currency (6.2) unless the team has decided otherwise.
- Plan the end state: the mode is removed from the menu, its entry points are disabled, and any rewards still unclaimed are handled. A mode whose entry prompt remains in the world after it ends becomes an orphan (05-systems-must-tie-back.md, 4.1).
- Test the mode's time window with a server clock that the developer can set, so the start and end behavior is checked before launch.

### 6.4 New content tiers on the progression ladder

Tiers extend the progression ladder. The idle-game math from Anthony Pecorella's "The Math of Idle Games" series gives a useful model for the cost and output curve. The research notes record it as follows:

- Cost of the nth item: base times rate to the power n (exponential).
- Production: linear in the number owned.
- Example from the source: Adventure Capitalist's Lemonade Stand uses rate 1.07 and base cost 4. Other games in the genre use roughly 1.1 to 1.15 (recorded in the research notes, not a fixed rule).
- Bulk-buy cost for k items starting from n owned: base times rate to the power n, times (rate to the power k minus 1) divided by (rate minus 1).
- Maximum affordable: the floor of log(money times (rate minus 1) divided by (base times rate to the power n), plus 1), divided by log(rate).

Rules for tiers:

- Set the new tier's cost and reward against the curve. If the new tier's reward per action is much higher than the old tier's, players will reach it and the old tier will lose value.
- Keep the verbs. A new tier with the same act and a bigger reward is a tier. A new tier with a new act is a loop change, and it needs more testing.
- Check the top players. The tier should not make the previous top players useless without a reason. If it does, say so in the plan.

The math is a tool, not a fixed answer. The rate and base for the target game come from its own data, and Claude should not assume a rate.

### 6.5 Collection additions

A collection is a set of items the player tries to complete. Collections are meta-loop tools (section 3.4). Rules:

- Make collection items feed a stage. A collection that changes power, access or cosmetic expression is a feeder. A collection that only sits in a menu is an orphan.
- Add to a collection without raising the power curve, unless the power change is the point. Cosmetic additions are safe. Power additions need the tier calibration in 6.4.
- Watch for collections that depend on random rewards. Random rewards tied to money require the disclosures in section 7.5.

### 6.6 Season passes and attendance rewards

These are augmentations: they reward engaging with the loop (the transcript's "class attendance rewards" and "season pass"). Rules:

- Tie the reward to the act, not to the shop. The attendance or act is the repeated thing; the pass pays for it. A pass that pays for buying things teaches players to spend, not to play.
- Keep the reward schedule readable. Players should know what the next reward is and roughly when it will come.
- Be careful with variable-ratio schedules. John Hopson's "Behavioral Game Design" (Gamasutra, 2001) describes variable-ratio reward schedules producing high steady activity, and fixed-interval schedules producing pauses after each reward. Compulsion-loop design is a real technique, and it has an ethical dimension, especially for children. Roblox has a large share of players under 13 (the research notes say roughly a third or more of DAU). Default: use fixed or predictable schedules for daily and attendance rewards. Use variable schedules only with the policy checks in 7.5 and a stated reason. Deviate only when the developer has considered the audience and accepted the risk in writing.
- Do not make a daily reward larger than the act's reward for the same time. A login bonus that pays more than playing trains players to log in and leave.
- Check that the pass has an end. A season that never ends becomes part of the main economy and is hard to remove later.

### 6.7 Other live content

- **Map updates.** Cheap, frequent, and they refresh the explore stage. They must connect to the loop: a new map with a new reason to go there (a new activity, a new resource, a new route). A new map with no reason is a decorative addition.
- **Item shops and cosmetics.** Sinks. Easy to add. Check the sink count in the economy dashboard before adding more.
- **Social events.** Group goals that use the social layer (3.5).

---

## 7. Risk management

### 7.1 Do not break existing players' economy

The most common live failure is an update that changes what an existing player's currency or progress is worth. Rules:

- Before any change to rewards, prices, drop rates, or the size of a tier, read the economy dashboard for current source and sink totals, and average wallet balance.
- Test the change on a copy of real data where possible, or model the balance before and after, using the sources and sinks totals.
- Never remove a currency or an item that players already hold without a conversion and a notice. Players who lose value stop trusting the game.
- If a reward is retroactive (for example, a season backfill), state it and calculate its total cost in the economy.

### 7.2 Migrations

Player data lives in persisted profiles. Every live content change that adds or changes stored fields must be migrated. The verbs of this section are general practice; check the `roblox-datastores` reference for the full data-safety rules.

- Add fields with defaults. A new field must be read safely by old profiles, with a default when it is missing.
- Never rename or delete a stored key in place. Add the new key, migrate the old value, and stop writing the old key. Remove it in a later version, after the migration has run for all active profiles.
- Use a schema version. Each migration step should read the version, transform, and write the new version. Make migrations idempotent, so a repeated run does nothing harmful.
- Test old-profile fixtures. Keep sample profiles from older versions and load them against the new code.
- Handle expired events in saved state. A saved event currency or an unfinished event reward must have a defined outcome after the event ends. If the code does not handle expiry, a player may keep a currency that no shop accepts.

### 7.3 Configs for live tuning

The research notes record that Configs let developers change in-game values live without a server restart (Roblox newsroom, 2026). Use Configs for values that must change often: prices, flash-sale flags, event start and end flags, durations, and reward amounts within a safe range. The notes list `ConfigService:GetConfigAsync()` for global configs, `ConfigService:GetConfigForPlayerAsync(player)` for per-player configs (used with experiments), and `snapshot:GetValue(key)` for reading values. The configs are read on the server. Verify these names in the docs before writing code.

Rules:

- Read Configs on the server. Do not trust a config value sent from the client. Configs tune the server's rules; they do not replace server authority (see the `roblox-security` reference).
- Keep a fallback default in code. If the config read fails, the game must run with a safe default, and the default must match the last known good value.
- Do not put security-critical or purely structural values in a config (for example, whether a player owns an item). Those belong in the profile and the server logic.
- Make changes gradual. Change a price or drop rate in steps, and watch the economy dashboard after each step.
- Be careful with paid random odds. Changing the odds of a paid random item is a policy-relevant change (section 7.5). Log the change and the new odds, and show them as required.

### 7.4 Experiments for A/B tests

The research notes say Experiments run from 14 to 60 days, use per-player assignment through the per-player config, and are the right tool for testing price changes and loop tuning. Rules:

- Define one primary metric before the experiment starts. A/B tests with many metrics produce false winners. Choose the metric from section 5.2 that matches the change.
- Keep a holdout group. Players who see neither version give a baseline for the whole period, which helps when other updates ship at the same time.
- Do not run two experiments that touch the same stage at once. Their effects mix, and neither result is clear.
- Do not experiment on fairness in a live economy. Showing two groups different prices for the same item is a policy and reputation risk; check the platform's rules before testing prices, and prefer testing the value of a new item over the price of an existing one.
- Check the first-play bounce metric. An experiment that improves revenue but increases bounce is a loss for the Home recommendation signals (section 5.1).
- Stop early only for harm. A large early difference can be noise. Wait for the planned duration unless the metric shows clear damage.

### 7.5 Paid random items and policy

The research notes record the Roblox policy on paid random items. The rules as recorded:

- It applies to random items bought with Robux, directly or indirectly, including items bought with in-game currency that was bought with Robux. Examples named in the policy: prize wheels, egg hatching, loot chests, enhancement items, and luck boosts.
- The actual numerical odds must be shown before purchase. The 2026 update recorded in the notes requires every outcome and its probability to be shown as a percentage before purchase, adding to 100 percent.
- `PolicyService:GetPolicyInfoForPlayerAsync(player).ArePaidRandomItemsRestricted` tells the game whether the player's region restricts these items. If it is true, players cannot interact with paid random item generators or trade their results.

Claude must not tell the developer a live random-item feature is compliant without checking the current policy text, because the notes record a 2026 change and policies move. Flag any live change to paid random items for policy review.

### 7.6 Rollout and rollback

- Ship behind a flag or a config. A live change that can be switched off is safer than one that cannot.
- Roll out in stages: a small share of players, then the whole population, watching the economy and the metric at each step.
- Write the rollback plan before the launch. Name the config to flip, the data changes that cannot be reversed (migrations, granted rewards), and who decides.
- Remember that running servers keep the code they started with until they shut down. A publish does not change running servers at once (general Roblox behavior). Keep remote signatures backward compatible during the rollout, so a new client call does not fail on an older server, and the reverse.

---

## 8. Code-aware checks for a live update

When reviewing a live update, check the following, and cite path:line.

- **Hard-coded content lists.** Find tables of maps, shop items, activities, seasons, and events. Check whether they are in code (requires a publish to change) or in a config (changes live). Recommend moving the ones that change often.
- **Time logic.** Find `os.time`, `DateTime`, and any check against a date or a season number. Check that the server decides the start and end, and that the check handles timezones and the boundary of an event.
- **Event end handling.** Find the code path that runs when an event ends. A missing end path is a live bug waiting to happen.
- **Remote contracts.** Find every remote that the client calls and the server handles. A changed argument list breaks old running servers and old client code until they restart or update. Add fields without removing them.
- **Economy calls.** Find every grant and deduct of the main currency. A new reward path must have both a source and a sink. Check the economy event calls (source or sink, transaction type) are present for the new path.
- **Migrations.** Find the profile schema and the version field. Check that the new fields have defaults and that the migration runs once and is idempotent.
- **Config reads.** Find the config reads. Check that each one has a fallback and runs on the server.
- **Random item code.** Find any code that grants random items from paid sources. Check for the odds display and the policy check.
- **Orphan checks.** Find any new system from the update and map it with 05-systems-must-tie-back.md, section 3. A new system with no stage is an orphan, and it should not ship.

Write evidence as `path/to/file.lua:line`. Do not cite a file path you did not open.

---

## 9. Update checklist

Use this checklist before any live update is approved. Each item must be answered in the plan.

- [ ] **Metric.** Which metric fails or is expected to move? Source: dashboard or research notes (section 5.1).
- [ ] **Stage.** Which loop stage does the change feed? Source: system map (05-systems-must-tie-back.md, section 3.6).
- [ ] **Kind.** Which of the five kinds is it: deepen, tier, meta, social, event? Why this one and not the cheaper one?
- [ ] **Expected direction.** What metric should move, in which direction, and by roughly how much? Written before launch.
- [ ] **Economy.** Sources and sinks added, and the effect on the total balance. Economy dashboard checked before and after.
- [ ] **Existing players.** What happens to players who already have the currency, the items, or the progress? Stated.
- [ ] **Event currency.** If an event, the currency's lifecycle (earned, spent, converted, expired) is written.
- [ ] **Migration.** Stored fields added or changed; defaults set; migration idempotent; old-profile fixtures tested.
- [ ] **Configs.** Values that must change later are in configs with fallbacks. Server reads only.
- [ ] **Experiment.** Is it an A/B test? Primary metric, holdout, duration (14 to 60 days per the notes), and no overlap with another test on the same stage.
- [ ] **Policy.** Any paid random items? Odds displayed before purchase. Policy checked against the current text.
- [ ] **Time.** Event start and end decided by the server; boundary and timezone behavior checked.
- [ ] **Remotes.** Changed signatures are backward compatible during rollout.
- [ ] **Rollback.** Flag or config to switch off; irreversible changes listed; decision owner named.
- [ ] **Orphans.** Every new system has a loop edge.
- [ ] **Monitoring.** The dashboard views and metrics to watch after launch, with the first check date.

---

## 10. The 4-week live-ops plan template

Use this template when the developer wants a plan for the next four weeks. Fill the placeholders from the game's own data. Do not invent cadence, numbers or dates. Keep one major change per week at most.

| Week | Goal | Tasks | Metrics to watch | Exit criteria |
|---|---|---|---|---|
| 1: Measure and decide | Choose the one problem to fix | Pull the metrics in section 5.1; read the economy dashboard; run the system map (05-systems-must-tie-back.md, section 3); pick one kind of change from section 3 with the decision procedure in 3.1 | Play-through rate, first-play bounce, play days by window, playtime per user, D7, top sinks and sources, average wallet balance | The problem is written as one metric and one stage; the kind of change is chosen; the expected direction is written |
| 2: Build behind a flag | Implement the smallest version of the change | Build the change; add a config flag with a fallback; add economy source and sink calls; write the migration if fields change; write the event currency lifecycle if an event; write the rollback plan | Test-server metrics, economy calls firing as expected, migration on old-profile fixtures | Change works on a test server with the flag on and off; migration passes on fixtures; checklist section 9 complete except monitoring |
| 3: Soft launch with a holdout | Test the change on part of the population | Enable the change for a share of players, with a holdout group; set up the experiment if the change is A/B; check the policy items if any random rewards | The chosen primary metric, first-play bounce, economy totals, average wallet balance, error logs | No economy break; no rise in first-play bounce; the primary metric moves in the expected direction or is flat; the holdout is healthy |
| 4: Full launch and review | Roll out to all players and review the result | Enable for everyone if the soft launch passed; monitor the dashboard daily for the first week; write the review: expected direction vs. actual; decide keep, adjust, or revert; plan the next change | The same metrics, compared with the holdout and with the week 1 baseline | Review written with the actual vs. expected direction; decision recorded; the next change's metric chosen |

Rules for using the template:

- If week 1 finds no metric problem, the plan has no live change. Say so; do not fill the weeks with changes to feel busy.
- If the change needs a new tier or a meta loop, extend the template to six to eight weeks and keep the same structure.
- Do not stack a second change into week 3 or 4 unless the first change has been reviewed.
- If an event is part of the plan, add its start and end dates as server-decided values, and put the end handling in week 2.

---

## 11. Where designers disagree

- **Frequent content versus deep content.** Some teams ship often with small changes; others ship rarely with large ones. Default: the cadence the team has shipped before (section 2.1), with each change tied to a metric. Deviate when the team's history shows that the rarer large updates performed better.
- **Events versus permanent change.** Events give a clear spike and a clear end, but they can hide a broken loop. Default: use an event for a spike or for re-engagement; use a permanent change for a broken loop. Deviate when the event is also the test for a permanent change, and the team plans the conversion.
- **Variable rewards.** Variable reward schedules drive activity (Hopson), and they raise ethical concerns, especially for children. Default: fixed or predictable schedules for daily and attendance rewards. Deviate only with policy checks (7.5), a stated reason, and written acceptance of the risk.
- **Paid shortcuts in live games.** Some teams add paid speed-ups after launch to raise revenue. Default: measure the effect on the act's frequency before and after, and report both (05-systems-must-tie-back.md, 4.3).
- **Holdouts.** Some teams skip holdouts to avoid giving a group a worse experience. Default: keep a small holdout for a measured change. Deviate when the change is a bug fix or a required policy change.

---

## 12. Common mistakes

- Treating a season pass as a loop. It augments the loop; it does not replace the act.
- Adding a tier to a weak act. The tier multiplies the weakness. Deepen the act first.
- Using an event to hide a broken loop. The event ends and the problem remains.
- Shipping a reward that pays more than the act for the same time. Players will stop doing the act.
- Changing a price or drop rate live without a test or a holdout.
- Adding a currency or item that players already hold without a conversion or a notice.
- Letting an event currency convert into the main currency at an open rate.
- Forgetting the end of an event: the timed logic, the entry prompts, the event currency, and the unclaimed rewards.
- Changing a stored key in place instead of adding a new key and migrating.
- Trusting a config value from the client.
- Calling a random-item feature compliant without checking the current policy text.
- Assuming the rate or the base of the cost curve for the target game. Read it from the game's data.
- Stacking several changes in one week, so no metric can be attributed.

---

## 13. Output Claude should produce

When applying this file to a live game, the plan must contain:

1. **Problem statement.** One metric, one stage, the evidence (path:line or dashboard figure), and the data source.
2. **Kind of change.** One of the five kinds in section 3, with the reason it is cheaper or more appropriate than the alternatives in section 4.
3. **Expected direction.** The metric, the direction, and the rough size, written before the change.
4. **Economy note.** Sources and sinks added or changed; dashboard totals before and after; the plan for existing players.
5. **Event currency lifecycle**, if an event is part of the plan.
6. **Migration plan**, if stored fields change, with the fixture test.
7. **Config and experiment plan.** Which values are in configs, which change is an experiment, the primary metric, the holdout, and the duration.
8. **Policy note**, if any paid random item or price is involved, with the current policy checked.
9. **Rollback plan.** The flag, the irreversible steps, and the decision owner.
10. **Four-week plan** in the format of section 10, filled from the game's data, with the checklist in section 9 answered.

Keep each item short and specific. Every claim about a metric or an API must come from the docs or the research notes, or be marked as an assumption to verify.
