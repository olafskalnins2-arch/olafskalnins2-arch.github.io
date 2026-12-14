# Roles and social loops

When to read this: read this file when the game has more than one role, class, or team that players choose between; when the core loop depends on other players (co-op, competition, trading, roleplay, showing off); when a role or a team is often empty; or when the developer asks how friends, parties, or server population affect retention. The rules here apply after you have written the core loop sentence from the code (see 03-genre-loop-library.md for genre defaults).

## 1. The core idea: one loop, several roles

A role is a different way of moving through the same loop, not a different game. The source transcript makes this point with Jailbreak, and it is the anchor for the rest of this file.

The transcript describes the shared loop as: explore the world, complete an objective, earn currency, and power up so you can do better things and explore different areas. Then it shows how each role touches each stage:

| Loop stage | Police officer (cops) | Criminal (robber) |
|---|---|---|
| Explore | Search the town for a criminal to detain | Search the town for a crime to commit |
| Objective | Detain criminals | Commit a crime and get away with it |
| Earn currency | Currency from each detention | Currency from each successful crime |
| Power up | Buys weapons, faster vehicles, possibly a helicopter | Buys weapons, faster vehicles, possibly a helicopter |

The transcript's sentence, "cops and robbers actually interact with the core loop in different but still meaningful ways," is the test. Both roles have a different verb at every stage, and both feed the same currency into the same power-up path. Each role is a different input to one shared system.

Why this works, with named sources: Daniel Cook's model in "Loops and Arcs" (research notes) treats a game as a set of loops that build on each other, and each player action is an input to shared rules. Hunicke, LeBlanc and Zubek's MDA framework (2004, research notes) says designers build mechanics, which produce dynamics, which create the aesthetic players experience. Two roles with different mechanics and shared rewards create two dynamics that feed one economy. If the roles have separate economies with no shared progression, you have two games in one place, and the second one tends to be neglected.

### What to check first

- Does each role have its own objective (a verb it does that the other role does not), and does each role earn currency from it?
- Does the loop's power-up path serve both roles, or only one? The transcript's power-up list (weapons, vehicles, helicopter) is shared.
- Is the currency shared, separate, or both? Each choice has consequences for balance (see section 3).
- Does each stage have a reason for the role to be there? A stage where one role only waits is a dead stage.

Common mistake: calling the roles different because they have different skins, tools, or stat numbers. That is a costume. A real role changes the verb at a stage.

## 2. Designing multiple roles, classes, or teams

### The stage coverage test

For each role, fill in one row per loop stage. Use three labels only:

- **Meaningful**: the role's action at this stage changes what happens next (a detention changes the officer's reward; a clever escape route changes the criminal's options).
- **Token**: the role does the stage, but the action does not change the outcome (press a button to start a timer that nobody can interrupt).
- **Absent**: the role does not touch this stage at all.

A role is well designed when it has at least three stages marked meaningful and no stage marked absent that the other roles use. A role with any absent stage is a role that has to be given a reason to visit that stage, or the design is two games.

Check this table for each stage of the loop, not only the objective. The most common gap is the power-up stage: one role has purchases that change its behavior and the other role's purchases are cosmetic.

### Class and role design rules

- Give each role a distinct verb, not only a distinct stat. A class that is faster or tougher is a stat variant. A class that can hide, detain, heal, trap, or trade is a role.
- Keep at least one shared stage. The transcript's shared power-up path and shared currency are examples. Shared stages make roles comparable and let players switch.
- Do not make a role's reward depend on the other role's failure alone. If the officer can only earn when the criminal fails, the officer has no independent loop. Officers should be able to earn from their own actions.
- Make counters visible. In a rock-paper-scissors style triangle, each role should be able to tell what counters it. If the counter is hidden, players learn it from losing, which is frustrating.
- Watch for a dominant role. If one role wins by a large margin for a typical player, the design is unbalanced even if the code is correct.

### Team design rules

- Asymmetric teams need comparable expected reward per unit of play time, not identical win rates (see section 3).
- Team size changes the loop. A team with one player needs a loop that works alone. Check whether each team has a solo-viable path.
- Team identity must be clear on screen. Players should know their team in the first seconds of a round, and should be able to see their teammates' role.

### Disagreements in the field

Designers disagree about whether asymmetric roles should be balanced to equal win rates or equal reward rates. Default: balance reward per unit time and time to first meaningful action for each role, and let win rates differ when the design intends one role to be harder. Deviate to equal win rates when the game is a symmetric competition where both roles fight over the same objective (for example, two equal teams in a direct contest). Say explicitly in the critique which model the developer intends. If they have not decided, ask.

## 3. Role balance

### What to measure

- **Reward per minute, per role.** The total currency earned per minute of active play, per role. This is the primary economic balance signal. Compare the medians, not only the averages.
- **Time to first meaningful action, per role.** How long after spawning does each role reach its first objective? A role that waits five minutes to act will be quitting.
- **Idle time, per role.** The fraction of a role's active time when no objective is possible for that role. For a cop, that is when no criminal is active; for a criminal, when no crime is possible. Idle time is the single most reliable indicator of population imbalance.
- **Win rate, per role** (for competitive roles). Compare against the designed target (see the disagreement note above).
- **Churn per role.** Sessions ending within a short time after spawning in that role. A high number means the role is unpleasant to start, even if the average looks fine.
- **Role choice share.** The fraction of sessions or players in each role. Compare with the designed split.

### Population imbalance

When one role is more popular, the other role's loop degrades. Examples: too many officers means criminals have few targets and crimes are short or rare; too many criminals means officers have no one to detain and spend their time searching. The imbalance is a loop problem, not only a matchmaking problem, because it breaks the first stage of the loop for the starved role.

Check the code for:

- **Role assignment.** Find where the role is chosen or assigned. Confirm the server decides it. Check whether the assignment is by player choice, by balancing (assign to the smaller team), or random. A client that can select its own role without a server check is a finding.
- **Role caps or minimums.** Look for explicit caps, minimums, or fallbacks. A design with no cap will drift toward the more popular role.
- **Starved-role states.** Find what happens when a role has zero active counterparts. If the code has no state for this, the role will stand idle.
- **Balancing code.** Check whether the balancing logic runs on player join only, or also on role changes and on player leave. Assignment that runs only on join will become unbalanced over the session.

Detect imbalance in analytics. Use these event types, all from the research notes:

- Progression events (AnalyticsService:LogProgressionEvent) with progressionPathName set per role, so you can compare starts and completes per role.
- Economy events (AnalyticsService:LogEconomyEvent) with a customFields entry for role. The research notes say custom fields are limited to three per event, so reserve one for role. Log source events for each role's currency grant.
- Server-side counters (per round: players per role, active objectives per role, idle seconds per role). Log these at the end of each round, not on each tick.

Do not claim that analytics will show a specific imbalance until the developer has the data. Write "check reward per minute per role in the economy dashboard and the custom field you added" rather than inventing a number.

## 4. Role-swap incentives

Role swapping is the release valve for imbalance. Players who switch to the starved role keep the loop alive. The design question is how to make swapping a good choice rather than a chore.

### Rules

- Make swapping cheap. A swap should take a few seconds and should not reset the player's progress or cost currency unless the cost is intended as a sink.
- Reward the starved role with a server-decided bonus, not a client-decided one. A bonus that the server computes from the count of players per role is safe. A bonus the client reports is not.
- Add a cooldown on swaps. Without one, players can farm swap bonuses. The cooldown should be long enough that swapping is a deliberate decision.
- Make the starved role visible on the lobby screen. Players are more likely to switch when they can see that a role is short.
- Do not punish a player who wants to stay in their role. A bonus for the starved role is an incentive; a penalty for the popular role is a punishment, and it drives churn.

### Common failures

- Swap rewards that can be farmed by repeatedly swapping at the boundary.
- A swap that resets the round state, so a swap in the middle of a round removes the player's progress.
- Swaps that the server does not record, so the balance counters drift from the real state.

### What to look for in code

- The swap remote or interaction. Check the validation (is the role available, is the cooldown respected, is the player in a state that allows a swap).
- The bonus calculation. Check where the bonus is applied and whether it is computed on the server.
- The swap log. Confirm swaps are counted in analytics; without this you cannot tell whether swapping is happening.

## 5. Social loops

The core loop of most Roblox games is a single-player loop with social features around it. For some games, social is the core. The categories below are the common social loops. For each, identify whether the social loop is a core-loop input (it changes what the player does in the loop), an output (it rewards the loop), or only a feature (it exists beside the loop and does not change it).

### 5.1 Co-op

**What it is.** Players work together toward a shared objective: a boss, a build, a survival wave, a heist, a gathering goal. The reward is shared or split.

**How it feeds the core loop.** Co-op is an input when a player's contribution changes the group's outcome. It is an output when the group reward is distributed to each member. The core loop must make the co-op action meaningful, not only allow it.

**Common failure.** Co-op that a solo player can complete just as fast, so there is no reason to group. Or co-op that requires a group, with no solo path and no matchmaking, so solo players cannot play.

**What to look for in code.** Find the reward split. Check whether a player who joins late still earns, and whether a player who leaves the group keeps the reward. Check the minimum group size and whether the loop works below it.

### 5.2 Competition

**What it is.** Players compete on a leaderboard, in a round, for rank, or for a limited reward.

**How it feeds the core loop.** Competition is an input when it changes the player's choices (risk, speed, route). It is an output when rank rewards the loop. Competition that only affects a leaderboard with no reward is a feature.

**Common failure.** Competition with no visible rank, so the player does not know whether they are winning. Competition that rewards the same thing for everyone, so there is no pull. Competition that is decided by a stat the player cannot influence in the loop.

**What to look for in code.** Find the leaderboard update path and check that it is server-written. Check whether a rank has a reward. Check for ties and resets.

### 5.3 Trading

**What it is.** Players exchange items or currency with each other.

**How it feeds the core loop.** Trading is an input when the player can get an item they need faster by trading than by playing. It is an output when the player receives a trade item as a reward for progress. Research notes (general MMO economy knowledge) say that player-to-player transfers are soft sinks: they move value and do not remove it, so they do not fight inflation on their own. Trading therefore needs a hard sink somewhere to stay healthy.

**Common failure.** Trading that bypasses the loop: a player can buy the item they want from another player, and the loop no longer matters for them. Trading with no confirmation, so a one-sided change goes through. Trading that creates inflation because the supply of valuable items is unlimited.

**What to look for in code.** Find the trade handler (see 03-genre-loop-library.md, trading-centric entry). Confirm it is server-authoritative and that both sides confirm the same offer. Check whether a trade can create or duplicate items. Check whether any hard sink exists.

### 5.4 Showing off (status and cosmetics)

**What it is.** Players display their progress to others: cosmetics, rare items, a house, a build, a title, a pet, a rank. The reward is social status.

**How it feeds the core loop.** Showing off is an output of the loop: the item that signals status comes from the loop. It becomes an input when the desire for status drives the player to repeat the loop, such as chasing a rare item. The strongest version is when the status item is visible in the lobby, the round, and the shop, so other players see it every session.

**Common failure.** Status items that are not visible to others, so there is no status. Status items that are sold for real money only, which can make the loop feel pointless to free players. Status items that are too easy to get, which removes the chase.

**What to look for in code.** Check whether equipped items are replicated to other clients and visible in the lobby. Check the rarity distribution for status items against the loop's reward rate. Check whether owned items persist through the data layer.

### 5.5 Roleplay

**What it is.** Players act out a role in the world: a student, a shopkeeper, a cop, a family. The reward is the story the player builds with others.

**How it feeds the core loop.** In the transcript's Robloxian High School example, roleplay sits inside the loop: explore the world, attend classes, earn currency, customize the world and character. The roleplay is the context in which the loop's actions happen. The transcript also notes the developer added activities to classes and updated the map frequently, which the transcript says breathes new life into how players interact with the loop.

**Common failure.** A roleplay world with no structured activity, so players stand around and the loop has no next step. A roleplay world that depends on a crowd, so small servers feel empty.

**What to look for in code.** Find the activity or class systems and check whether roleplay actions have any reward path. Check for activities that require several players and whether they fail gracefully when the group is small.

## 6. How social systems feed the core loop

Every social system should have a path into the core loop: an input the player can use, or an output the player receives. Use this table in the critique:

| Social system | Core-loop input | Core-loop output | Evidence to check |
|---|---|---|---|
| Co-op | Shared objective changes what a player does | Group reward split | Reward split, late join rule |
| Competition | Rank changes risk or route | Rank-based reward | Leaderboard write path, reward |
| Trading | Faster access to needed item | Trade item as progress reward | Trade handler, hard sinks |
| Showing off | Status pulls the player back into the loop | Cosmetic earned from the loop | Equip replication, rarity vs loop reward |
| Roleplay | Activities give the loop a next step | Attendance or activity currency | Activity system, reward path |
| Friends joining | Friend presence changes group decisions | Group bonus (if designed) | Join path, party rules |

A social system with neither an input nor an output is a feature beside the loop. It may still be useful, but the critique must say so and must not count it as retention work.

## 7. Co-play days as a Roblox Home signal

The research notes record that Roblox Home recommendation signals (from the discovery documentation, June 2026 update, as recorded) include:

- Most important: play-through rate, first-play bounce rate (negative), play days per user (D1, D2 to D7, D8 to D28), and playtime per user (capped at 60 minutes per user per day).
- Important: intentional co-play days per user, and qualified play sessions per user.
- The retention window is 28 days, and only organic Home recommendation-for-you users count.

Design consequence, as stated in the research notes: core loop quality drives play days, playtime, and co-play days. Confirm the current weights and definitions in the official docs before relying on them in a recommendation, because the research notes record them as a snapshot.

### What an intentional co-play day is

Intentional co-play means that players planned to play together on the same day. The signal is about intent. A design that gets friends to play together by requiring a group is not intentional; it is forced, and the signal does not reflect the player's choice.

### Design rules

- Make co-play a choice the player can plan. Scheduled co-op events, time-limited group activities, and regular social content (for example, a weekly group objective) create a reason to plan.
- Make the invitation easy and optional. A party or friend-invite path that is visible at the start of a session helps. An invite that is hidden in a menu does not.
- Reward co-play in ways that are not forced. A group bonus that is fair to solo players, and a solo path that is not a penalty, keep the signal genuine.
- Do not design manipulative friend-invite mechanics that require players to invite others to progress, or that spam invites. These damage trust and the retention they are meant to build.
- Measure intentional co-play in your own analytics (sessions where two or more friends join the same server, or party sessions) before you claim an effect. The research notes do not give a benchmark value for co-play days, so the target is relative: compare against your own baseline.

## 8. Friends joining, parties, and server population

### Loops that need N players

Some loops only work with a minimum number of players: an asymmetric round that needs an officer and a criminal, a team fight with a team on each side, a co-op boss with a group size, a trading market with buyers and sellers. For each loop that needs N players, the critique must state N and what happens below N.

Three responses, in order of preference for most games:

1. **Make the loop work solo.** Preferred when possible. A solo path keeps the loop alive and makes group play a choice.
2. **Backfill with NPCs or bots.** Useful when the loop needs a counterpart (a criminal to detain, a boss to fight). Keep the NPC clearly marked and do not let NPC outcomes count as competitive results or as economy sources that inflate rewards. Reward the player for NPC-based play at a lower rate if the design requires it.
3. **Wait with a clear message.** Acceptable for short waits. Show the wait time and the reason. A silent lobby is a churn point.

Do not backfill with bots in a way that fakes competitive rank or leaderboard results. Those outcomes must come from real players.

### Backfill and mid-round joins

- Check what happens when a player joins mid-round. A player who joins a round that is already in progress should either wait for the next round or join with a defined role. A player who joins into a broken state is a finding.
- Check what happens when a player leaves mid-round. Confirm the round continues, the loop state is consistent, and the leaver's role is reassigned or ended cleanly.
- Check the minimum player count logic. A round that starts with one player and then keeps running with zero counterparts is an idle-time failure (see section 3).

### Friends joining

Friends joining is a social loop input when it changes what the player does (they join a group activity, they share a role). It is an output when it grants a shared reward. Check the join path, whether it is teleport-based or in-server, whether a friend can join a full server, and whether the party or friend-join rules are documented for players.

Do not state specific teleport API behavior from memory. Find the join path in the code and read it.

### Server population

- Check the server's maximum player count and the intended session size. A loop designed for 20 players that runs on a server with 5 players has a population problem.
- Check whether the game uses reserved or private servers for groups and whether the loop works in them.
- Check whether the number of players per round or per team is capped. A cap that is too low causes queues; a cap that is too high causes empty teams.

## 9. Checklist

Use this checklist when reviewing any multi-role or social game.

- Each role has its own objective and earns currency from it.
- The shared stages (power-up, currency, or both) are named and the code uses them for every role.
- Every role has at least three meaningful loop stages and no stage it does not touch that other roles use.
- Counters (if any) are visible to players.
- Role assignment is server-side, and a starved role has a defined state.
- Reward per minute and idle time are measured per role, and the analytics events exist.
- Role swaps are cheap, cooldown-limited, server-validated, and logged.
- Each social system has a path into the core loop (input or output).
- Co-op and competition have solo-viable paths or clear minimum group rules.
- Trading has validation, both-side confirmation, and at least one hard sink.
- Co-play is an intentional choice, not a forced requirement.
- N-player loops state N and define the behavior below N.
- Mid-round join and leave states are defined and tested.

## 10. Red flags

- Two roles whose only difference is a stat or a skin.
- One role has no currency source, or its only currency source is another role's failure.
- A role with an idle state that the code does not handle.
- Role assignment that runs only on join and never rebalances.
- A role swap that the client can trigger without a server check.
- A reward for a role that can be farmed by swapping.
- A social feature with no path into the loop and no retention metric.
- Trading with unlimited supply and no hard sink.
- A co-play mechanic that requires invites to progress.
- A round that runs with zero counterparts for a role.
- Analytics events with no role or social dimension, which makes imbalance invisible.

## Common mistakes

- Treating a role as balanced because the win rates look even, while one role earns much less per minute or waits much longer to act.
- Designing roles with separate currencies and no shared power-up, which creates two games in one place.
- Adding a social feature and counting it as retention without checking whether it feeds the core loop.
- Using bots to fill a competitive loop, so leaderboard and rank data become meaningless.
- Reading co-play as a benchmark number. The research notes give no benchmark; compare against the developer's own baseline.
- Assuming a player will swap roles because the game offers a swap. Make the swap rewarding and visible.
- Describing a role's loop without checking the code for the server path. A role that the client can assign to itself is not a balanced role.

## Output Claude should produce

When applying this file, Claude's critique should contain:

- A list of every role, class, or team in the code, with the file and line where each is defined and assigned.
- A stage coverage table per role (meaningful, token, or absent for each loop stage), with the code evidence for each cell.
- Shared-stage analysis: which stages are shared, which are separate, and whether the currency is shared.
- Balance findings: which measures the developer has, which they do not, and the analytics events that exist or are missing (with file and line).
- Population findings: each N-player loop, the value of N, the behavior below N, and the code path that handles it.
- Role-swap findings: whether swapping exists, what it costs, whether it is server-validated, and whether it is logged.
- A social-loop table (input, output, evidence) for each social system in the game.
- A co-play and friend-join finding, with a note on what the developer can measure in their own analytics.
- A red flag list from section 10 with the evidence for each item present.

Do not propose a rewrite in this file's output. Changes to role assignment, balancing, swap, or social code belong in the numbered change plan and wait for the developer's approval.
