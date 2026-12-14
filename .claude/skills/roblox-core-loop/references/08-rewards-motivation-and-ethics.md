# Rewards, Motivation and Ethics in the Core Loop

When to read this: read this file when the critique or plan touches what the player gets for acting (currency, power, drops, unlocks, timers, streaks, events, shop offers), when the game has any randomized reward or paid item, when the developer asks why players do or do not stay in the loop, or before implementing any mechanic that uses urgency, scarcity, odds, streaks or near-misses. Read it before writing any reward code. The ethics section is binding for this skill: Claude does not implement the mechanics listed in it, whatever the developer asks.

## Why rewards are the loop's closing step

A core loop is a cycle: the player acts, the game responds, the player reads the response and acts again. The reward is the part of the response that makes the player want to repeat the action. The Roblox core-loops documentation describes the loop as the minute-to-minute interaction, the most repeated set of actions, and the engine of progression. The reward is what turns the action into progression. If the reward is weak, late, invisible or unrelated to the action, the loop stalls even when every system is technically working.

Check the reward path before anything else. For each action in the loop, answer four questions:

- What does the player receive? Name it: a number, an item, a unit of power, a new place, a status change, a social beat.
- When do they receive it? Same frame, after a server round trip, or after a timer?
- Can they see the cause? A reward that appears without a visible link to the action is felt as luck, not as their doing.
- Does the next action get better or easier because of it? If not, the reward is decoration.

Find the code that grants each reward. Search for the server handler that changes a balance or grants an item (a RemoteEvent handler, a ProximityPrompt `Triggered` handler, a `Touched` handler, a function such as `grantReward`, `addCurrency`, `giveItem`). Record the path and line in the critique, for example `ServerScriptService/Rewards/Grant.luau:42`. Then measure the reward per action: how much currency, power or items does one cycle of the loop produce on average at the current tuning? That number is the baseline for every later tuning decision. Use the same units across the loop.

## Feedback and juice on every action

Feedback is the immediate response to an action that tells the player the action registered. Juice is the layer of motion, sound, particles, scale changes and number popups that makes that feedback felt. The idea is widely attributed to the "Juice It or Lose It" talk by Martin Jonasson and Petri Purho (GDC 2012). The principle holds regardless of the source: a small action with heavy feedback feels rewarding, and a large action with no feedback feels empty.

Rules:

- Every action that changes the player's state gets feedback on the client within one perceivable beat. Response-time research by Jakob Nielsen uses roughly 0.1 seconds as the threshold for feeling instantaneous and about 1 second as the limit for keeping the user's train of thought. Aim for the first to hit the client immediately and the server confirmation to follow.
- Show the client something before the server confirms. Play the hit flash, the sound and a pending indicator on the client. When the server confirms, replace the pending state with the real number. When the server rejects the action, roll back the visual and say why. Do not make the player wait for a round trip before anything moves.
- Feedback must match magnitude. A common shortfall is identical feedback for a small pickup and a rare boss kill. Scale the response: a larger reward gets a longer effect, more particles, a distinct sound, and a pause. Do not use the same burst for everything, because the player stops noticing it.
- Numbers should explain themselves. A popup showing `+12 Coins` next to the thing that produced the coins is clearer than a balance that silently changes in a corner. When the balance changes for a reason other than the action, show the reason.
- Mobile first. Per the research notes, roughly 80 percent of Roblox usage is mobile (Roblox 2024 annual report, as cited in the research notes). Touch players often cannot see small corner HUD changes while moving. Put key feedback near the action and keep it readable at phone size.

Code-aware checks:

- Find the handler that grants the main reward. Check whether it fires any client-side effect or only changes data. If only data changes, the client has to poll or listen to a replication event to show anything, and the feedback will lag.
- Check whether there is a dedicated client module for feedback (a "FeedbackController" or similar). If feedback is scattered across the code, note that and propose consolidation only if it blocks the loop fix.
- Look for `task.wait` or delays inside reward code that run before the visual. A fixed delay of several hundred milliseconds before a popup is a common cause of a loop that feels sluggish.
- Check whether reward effects are created and destroyed per action. Repeated creation is a performance issue; see the performance skill for pooling advice.

Anti-patterns:

- Rewards that arrive on a timer with no visible cause (the balance jumps every 60 seconds with no feedback about why).
- Feedback that only exists on the server (a log line, a data store write) with nothing on the client.
- Reward animations that block input for a long time. The player should be able to act again before the celebration ends, unless the moment is deliberately a cutscene.
- Identical feedback for every action, so nothing stands out.

Juice is a multiplier, not a substitute. If the reward is worthless, juice makes a worthless reward louder. Fix the reward first, then add juice to the rewards that matter.

## Reward types

Rewards fall into six types. Most healthy loops use at least three, and a loop that relies on one type saturates. A resource-only loop saturates into inflation and then into boredom; a power-only loop runs out of headroom; a collection-only loop ends when the set is complete.

| Type | What it feels like | Typical Roblox form | Main risk | How to check in code |
|---|---|---|---|---|
| Resource | "I have more to spend" | currency, materials, crafting parts | inflation; value erodes as balance grows | balance writes, economy events (see file 10) |
| Power | "I can do things I could not before" | stats, unlocked abilities, faster tools, bigger vehicles | runs out of headroom; power creep breaks challenge | stat fields, unlock gates, enemy scaling |
| Collection | "I am completing a set" | pets, cosmetics, badges, ranks in a gallery | a finished set ends the reason to play | catalog or collection tables, completion checks |
| Status | "Other people can see I am good" | titles, leaderboards, visible rank, exclusive nameplate | zero-sum; discourages newcomers | leaderboard code, visible attributes |
| Discovery | "I found something new" | new areas, secrets, story beats, hidden items | once found, the reward is gone; replay value falls | hidden triggers, one-time flags |
| Social | "My friends and I got something together" | co-op bonuses, gifting, shared goals, group rewards | exclusion when players play alone | party or group checks, gift handlers |

Rules:

- Name the reward type for each reward in the loop. If all rewards are one type, say so in the critique and propose adding a second type that the loop's own actions can produce. Do not propose a type that the actions cannot plausibly generate (a social reward on a single-player action needs a social hook).
- Pair resource with power. A resource reward without a sink or a power use is a number. A power reward without a resource cost is free and arrives too fast.
- Keep status and discovery from being the only long-term reasons. Status is zero-sum and discovery expires. Loops that depend on them need a repeatable reward underneath.
- For social rewards, check that solo players are not punished. A co-op bonus that is ignored when playing alone is fine. A reward that is only available in a group, with no solo path, excludes the audience the loop is meant to serve.

## Reward schedules

A reward schedule is the rule that decides when a reward is given. B. F. Skinner and Charles Ferster laid out the four basic schedules in their work on schedules of reinforcement (1957). John Hopson applied them to game design in "Behavioral Game Design" (Gamasutra, 2001). The four schedules are:

- Fixed ratio: a reward after every N actions. Predictable. Players learn the count and act in bursts around it.
- Variable ratio: a reward after an unpredictable number of actions, averaging N. Produces the highest and most steady rate of activity, and is the mechanism behind slot machines and loot drops.
- Fixed interval: a reward after a fixed amount of time, if the player acts at least once in that time. Players tend to pause after a reward and return near the next reward time.
- Variable interval: a reward after an unpredictable amount of time. Produces steady checking behavior.

Hopson describes the compulsion loop as anticipation, activity, reward. The compulsion loop is useful for designing engaging loops and is also the part of game design that causes the most ethical concern, especially for children. Claude should treat every use of a variable schedule as a decision that needs justification.

Default guidance by schedule:

- Fixed ratio fits teaching and clear progression: the first ten crafts, the first gear upgrade, tutorial rewards. The player needs to see that the action produces the reward. Use it early in the loop.
- Fixed interval fits timed collection and crops: the wait-and-harvest pattern where a resource accumulates while the player is away or does other things. It is honest because the timer is visible. Keep the timer shown and the accumulation capped sensibly so the player is not punished for being away.
- Variable ratio fits optional drops and rare finds when the reward is cheap to earn and not paid for. A loot drop from a monster is a classic example. Keep the drop table visible or at least documented, and do not let variable drops gate core progression for players who have not paid.
- Variable interval fits surprise world events and rare spawns, with a minimum guarantee so a player is not stuck waiting forever. Announce the event window if it matters to the player's plans.

Rules:

- Never place a variable ratio schedule on a paid random item without the odds disclosure and the platform restrictions covered in the ethics section below.
- Never make variable rewards the only route to a progression step that every player needs. If the only way to unlock the next zone is a random drop with a 2 percent chance, the loop is a lottery for the progression engine, and the critique must say so.
- Pity counters (a guaranteed reward after N failures) reduce frustration and reduce the worst cases of variable schedules. They are good design, but they do not make a paid random item acceptable, and they must be disclosed in the same way as the odds.
- When a loop uses fixed and variable schedules together, put the predictable reward on the core path and the variable reward on the optional path. The player should always be able to see the path to progression.

Code-aware checks:

- Search for `math.random`, `Random.new`, weighted tables, chance fields and loot tables in the reward code. For each, record whether the chance is visible to the player, whether it gates progression, and whether a paid path touches it.
- Check whether any random reward can be bought with Robux or with currency that is bought with Robux. This is a policy question as well as a design question. Flag it immediately.
- Look for cooldown and timer code. Check whether timers are server authoritative. A client-authoritative timer lets a player skip the wait, which breaks fixed-interval design and creates an exploit.

## Anticipation

Anticipation is the feeling that something is about to happen. It improves engagement when it reflects real progress: a progress bar that is almost full, a countdown to a timed harvest, a reveal animation that resolves to a real result. It harms players when it does not match the outcome.

Rules:

- Anticipation should be honest. The visual should predict an outcome the game will deliver. A reveal that always resolves to the same result is theater; say so in the critique if it is used for a paid reveal.
- Progress bars must show real progress. A bar that fills to 90 percent and then waits for a tap to reach 100 percent is a manipulation of perceived progress. Show the real fraction.
- Countdowns for timed content should show the real end time. Do not reset a countdown when it reaches zero. See the FOMO rules below.

## Near-misses

A near-miss is an outcome that looks like a win without being one: a reel that stops one symbol short of a jackpot, a loot reveal that shows the rare item in the slot next to the one received, a "so close" message after a failed roll. Gambling research has studied near-misses and found that they can increase motivation to continue even though they carry no informational value about the odds. Claude should treat near-misses as a dark pattern in any randomized reward.

Rules:

- Never implement a near-miss visual on a randomized reward. This includes reveal animations that show a better item in a neighboring slot, "almost" messages, and staged stops that land on a near-jackpot.
- Never use "so close" or similar text to prompt a repeat purchase. If the player failed, state the result plainly and state the next real action.
- For a non-random reward, a near-miss-like feeling is fine if it describes real progress: "two more monsters until level 4" is a true statement about a fixed ratio.
- If the developer insists on a reveal animation for a paid random item, the animation must show the real drawn result, not a manipulated one. Refuse anything that shows a different result than the one granted.

## Quantic Foundry motivations and genre mapping

Quantic Foundry's gamer motivation model describes 12 motivations grouped into 6 clusters: Action (Destruction, Excitement), Social (Competition, Community), Mastery (Challenge, Strategy), Achievement (Completion, Power), Immersion (Fantasy, Story), and Creativity (Design, Discovery). The model is useful as a checklist: a loop that serves only one or two clusters will appeal to a narrow audience, and the mismatch between the game's loop and its players is often where retention problems come from.

The mapping below is a heuristic Claude uses to reason about a game's motivations. It is not survey data from any particular game. Treat it as a starting hypothesis and check it against the game's systems and its evidence.

| Motivation | Cluster | Typical Roblox forms | Loop signals in code |
|---|---|---|---|
| Destruction | Action | combat-heavy games, brawlers, tower defense clearing waves | damage, enemy spawn, kill counters |
| Excitement | Action | racing, obstacle courses, vehicle play, thrill rides | speed, near-miss-free stunts, time trials |
| Competition | Social | PvP, arena games, leaderboards | rankings, match results, ranked queues |
| Community | Social | roleplay hubs, social spaces, clubs, group content | chat-adjacent features, group checks, shared spaces |
| Challenge | Mastery | obbies, difficulty runs, puzzle progressions | fail counters, checkpoints, difficulty tables |
| Strategy | Mastery | tycoons, base building, planning-heavy sims | build planning, production chains, timers |
| Completion | Achievement | collection games, completionist pet and item sets | collection tables, completion percent |
| Power | Achievement | RPG leveling, rebirths, stat growth | stat fields, multipliers, rebirth resets |
| Fantasy | Immersion | RPGs, dress-up, fantasy worlds, roleplay | cosmetics, character customization, role systems |
| Story | Immersion | narrative quests, episodic games | quest flags, dialogue state, chapter gates |
| Design | Creativity | building games, furniture and decoration systems | placement code, customization inventory |
| Discovery | Creativity | exploration games, hidden areas, secrets | hidden triggers, map regions, one-time flags |

Rules:

- Identify the three clusters the loop most depends on. Check whether the game's rewards and actions feed those clusters. A loop that rewards collection and power but has no social reason to return will lose players who came for community.
- Check for mismatch. A competitive game whose rewards are purely cosmetic, or a collection game whose core action is a fast arena fight, is serving the wrong motivation.
- Do not tell the developer their players want a specific motivation based on the genre alone. Use the code and the economy and progression data, then say which motivations the data suggests.
- When a loop serves only one cluster, propose a second source of reward in a cluster the loop does not yet serve. Keep it modest: a small social hook on a solo loop often fixes a retention gap.

## MDA aesthetics as target feelings

The MDA framework (Hunicke, LeBlanc and Zubek, 2004) describes games as Mechanics, Dynamics and Aesthetics. Designers build mechanics and tune dynamics, and players experience aesthetics. MDA defines eight aesthetics: Sensation, Fantasy, Narrative, Challenge, Fellowship, Discovery, Expression and Submission.

For this skill, MDA is most useful as a target: what should the player feel at specific points in the loop?

Process:

1. Write the intended aesthetic for the first minute, the first session, day 7 and day 30. Keep it to one or two aesthetics per point. Examples: "minute 1: Sensation and Discovery; day 7: Challenge and Expression".
2. For each loop step, name the mechanic that produces the aesthetic and the dynamic it creates. Example: a crafting station (mechanic) that produces repeated, rewarding crafts (dynamic) that feels like Expression (aesthetic) when the player sees their own build.
3. Check whether the current mechanics actually produce the intended aesthetic. If the game's intended aesthetic is Fellowship and the loop has no shared action, the mismatch is a critique point.
4. Use the aesthetics list to write the plan. A change that adds a mechanic should say which aesthetic it serves.

Mismatch is common. Developers often describe the game with the aesthetic they hope for (Fantasy, Narrative) while building a loop that produces a different one (Challenge, Submission). The critique should report the gap plainly.

## Flow channel

Mihaly Csikszentmihalyi described flow as a state of deep engagement that occurs when the challenge matches the player's skill. When challenge is far below skill the player is bored; when far above, anxious. Later research has refined the model, but it remains a practical guide: a loop should keep difficulty near the player's current ability, and the progression engine should raise difficulty as skill rises.

Rules:

- Check the difficulty curve against the progression curve. If enemy health, damage, or the cost of the next upgrade rises faster than the player's power, the loop becomes frustrating. If power rises faster than challenge, it becomes boring. The critique should identify which side is happening at which progression point.
- Look for scaling tables. Search for constants that scale by level, zone or rebirth count: enemy health multipliers, drop rate tables, upgrade cost formulas, damage formulas. Read them together. The ratio between power and challenge at each step is the real curve.
- Use the economy data (file 10) to check whether players are reaching the step where challenge rises. Players who stop before a difficulty spike are a flow signal.
- Do not treat flow as a single number. A loop can be in flow for combat and bored with the economy. Name the sub-loop.

Common mistakes:

- Tuning difficulty by feel alone. Use the scaling tables and the progression events to compare intended and observed pace.
- Raising difficulty at the wrong place, such as the first zone, which drives new players away before the loop is understood.
- Confusing difficulty with grind. A long grind at the same difficulty is boredom, not flow.

## Intrinsic and extrinsic motivation

Intrinsic motivation is doing an activity for its own sake. Extrinsic motivation is doing it for a separate outcome. Self-determination theory (Edward Deci and Richard Ryan) holds that intrinsic motivation is supported by a sense of competence, autonomy and relatedness. Research on the overjustification effect found that rewarding an activity people already enjoyed could reduce their interest in it once the reward was removed. The principle is a warning: a reward can replace the reason the player was playing.

Rules:

- Identify the activity the player would do for fun. In the loop, this is usually the moment-to-moment action: moving, fighting, building, exploring. Protect it from being replaced by a reward-only task.
- Do not add a reward that makes a fun activity a chore. A daily login reward is fine. A required task that only exists to unlock the reward, and that players dread, is not.
- Competence and mastery rewards strengthen intrinsic motivation. Showing the player that their skill improved (a faster time, a higher combo, a cleaner clear) is a reward that supports the fun activity.
- Autonomy matters. Give players a choice in how to progress. A loop with only one route to the next step, with the route chosen by the designer, reduces the feeling of agency.
- Relatedness matters for social loops. A reward that is only available by playing with other people should be earned in an activity players enjoy with other people, not in a solo grind that happens to be shared.

Crowding out: when extrinsic rewards become the reason to play, intrinsic interest drops. Signs in a loop:

- Players stop acting once the reward is maxed, even when the activity is still fun.
- Players complain that the game is "a chore" while they keep playing for the reward.
- Players skip the fun part of the loop when a faster reward route appears.

When crowding out is present, the fix is usually to reduce the extrinsic pull on the fun activity and to add rewards for mastery and discovery within the activity.

## Pay-to-skip-fun traps

A pay-to-skip-fun trap sells a shortcut past the part of the loop that players enjoy. The purchase is attractive because the grind is painful, but the design has removed the fun and sold it back. Common forms: paying to skip the combat that makes the zone enjoyable, paying to bypass the exploration that unlocks the story, paying to instantly finish a build that is the creative part of the game.

Rules:

- A paid speed-up of a waiting timer is a different case from a paid skip of a fun activity. Speeding up a crop timer that the player would wait for anyway is a convenience. Skipping the combat or the build that the player came to do is a trap.
- Never make the only route to a fun step paid. The free path must be playable and must not be designed to be frustrating enough that players buy out of it.
- Paid power that makes the free loop impossible is a trap. If a competitive player cannot win without paying, the loop has been converted into a pay gate. Flag this as a critique finding and propose a path where paid items are cosmetic or convenience-only.
- Do not gate the core loop's moment-to-moment action behind random Robux purchases (see the ethics section).

Default: paid items may offer convenience (time savings, cosmetics, optional comfort), but they must not replace the core activity or make the free path unplayable. When unsure which category a purchase falls in, ask the developer and default to the stricter reading for any item a child can buy.

## Ethics and policy for an under-13 audience

Roblox's audience includes many children. Per the research notes, roughly a third or more of daily active users are under 13. Confirm current audience data against the platform's own figures before citing it to the developer. Because so many players are young, every mechanic in the loop must be judged against the question: would this be fair to a child who does not understand odds, compound timers or social pressure?

This section sets the rules Claude follows. Where a rule below conflicts with a developer request, Claude refuses the specific mechanic and proposes the alternative.

### Hard rules (Claude refuses to implement these)

1. No deceptive odds. Never implement a randomized reward whose displayed odds differ from the real odds, never hide the odds for a paid random item, and never imply a higher chance than the real one.
2. Paid random items follow the platform policy. The research notes state the Roblox paid random items policy as follows: it applies to random items bought with Robux directly or indirectly, including paid in-game currency, such as prize wheels, egg hatching, loot chests, enhancement items and luck boosts. Actual numerical odds must be shown before purchase. The notes record a 2026 update, applied worldwide, requiring every outcome and its probability to be shown as a percentage before purchase, summing to 100 percent. Verify the current wording in the Roblox creator documentation before implementing, because policy text changes.
3. Respect the policy check. Before offering any paid random item, check `PolicyService:GetPolicyInfoForPlayerAsync(player).ArePaidRandomItemsRestricted` on the server for that player. If the result is true, the player cannot interact with paid random item generators and cannot trade their results. Do not offer those generators to that player, and do not allow trades of their results. Treat this as a server check, never a client flag.
4. No gambling-like mechanics with Robux. Refuse spin-to-win, scratch cards, loot boxes or any random reward that takes Robux or Robux-derived currency and can produce a prize the player can keep, trade or convert into value. This includes mechanics that pay out in tradable items. This is a refusal, not a warning.
5. No pay-to-skip-fun traps. Do not implement the paid skip of a core fun activity, a paid route that makes the free path unplayable, or a paid advantage that makes free competitive play impossible.
6. No manufactured scarcity or urgency. Do not implement fake countdowns that reset, "only N left" messages on unlimited stock, or timers that expire and restart to pressure a purchase.
7. No near-miss staging on randomized rewards. See the near-miss section.
8. No pressure messages aimed at children. Refuse guilt, shame, fear of loss, or social comparison designed to pull a child into spending ("everyone else has the rare pet", "you will lose your streak forever", "your friends are ahead of you").

### Soft rules (Claude flags, proposes an alternative, and implements only with explicit approval and a stated reason)

1. Limited-time events. These are acceptable when they run on a predictable schedule, have a reasonable duration, end at a real time, and do not punish absence with permanent loss. Roblox's LiveOps documentation describes Live Events as large, time-limited events used to attract new players and re-engage lapsed ones. Use them for that purpose. Do not make the event the only route to a permanent progression element that cannot be earned later.
2. Streaks. Daily streaks that reset to zero reward consistency but punish a missed day harshly. Prefer a grace day or a streak freeze that the player earns in play. Do not wipe earned progress on a single missed day.
3. Notifications. Re-engagement notifications for lapsed players are a platform and policy question. Do not add notifications designed to pull back a player who has stopped playing without checking the platform's current rules. Notifications about a real event the player opted into are a different category.
4. Paid speed-ups of timers. Acceptable in moderation when the timer is visible and the free path still progresses at a reasonable rate. Not acceptable when the timer is set to make waiting unbearable.
5. Rewarded ads, if the game uses them. Keep them optional, never gated behind a core progression step that has no free path, and never placed where a child would tap them by accident.

### Dark-pattern list with safer alternatives

| Dark pattern | Why it is harmful | Safer alternative |
|---|---|---|
| Hidden or misstated odds on a random reward | Players cannot make an informed choice | Show the real drop table or odds before any purchase, summing to 100 percent |
| Near-miss reveal on a random item | Creates a false sense of almost winning | Show the real result; use neutral wording |
| Countdown that resets when it hits zero | Fake urgency to buy | Real end time, shown plainly; event ends when it says it ends |
| "Only N left" on unlimited stock | Fake scarcity | Show the real supply, or no supply message |
| Paid skip of the fun activity | Sells away the reason to play | Paid convenience on waiting timers, or cosmetic-only paid items |
| Paid power that blocks free competitive play | Converts competition into a pay gate | Cosmetic or convenience-only paid items; competitive power earned in play |
| Streak wipe on one missed day | Punishes absence, drives spending to protect the streak | Grace day, streak freeze earned in play |
| Guilt or shame messages | Pressures children | Neutral progress messages that state real facts |
| Social comparison to pull spending | Exploits peer pressure | Show the player's own progress and goals |
| Spin-to-win or loot box with Robux | Gambling-like mechanic; policy risk | Fixed-price items with visible contents; earned randomized rewards with no paid path |
| Unlimited autoplay that keeps the player in the loop | Removes natural stopping points | Clear end-of-cycle moments and a visible reason to stop |
| Hidden price in a currency conversion (a bundle that makes the real Robux price unclear) | Obscures the real cost | Show the Robux price for the item on the purchase screen |
| Engagement notifications to lapsed players without checking policy | Pulls children back on a schedule they did not choose | Event notifications the player opted into; policy check first |

### How Claude handles a request for a dark pattern

Claude does not implement a hard-rule mechanic under any framing: not as a prototype, not as a "test", not as a variant for a different audience, and not because a competitor does it. Claude states the specific rule, explains the harm in one or two sentences, and offers the safer alternative from the table. If the developer asks for a mechanic from the soft-rules list, Claude states the risk, proposes the alternative, and implements the riskier version only after explicit approval, recording the approval and the reason in the plan.

If the developer says their audience is older, Claude still applies these rules, because the platform audience includes children and the policy applies to the game. Claude may note that the developer should check the current policy for their specific case.

### Analytics ethics

Measure the loop without collecting data the loop does not need. Log game-state events (progression, economy, cycle completions) and not chat text, names or personal details. Do not log anything that would identify a child beyond what the platform requires for the analytics service. When a metric would require collecting personal data, propose a game-state proxy instead.

## Code-aware checklist for the critique

For a critique of rewards, Claude checks each of these and cites the path and line:

1. The server handler for each main reward and its client feedback path.
2. The reward value per cycle of the loop, using current tuning constants.
3. Each randomized reward: the chance source, whether it gates progression, and whether a paid path touches it.
4. Each timer: server or client authority, and whether a paid skip exists.
5. Each streak or time-limited mechanic: reset behavior and grace handling.
6. Any policy check for paid random items, present or missing.
7. Any text strings that contain urgency, fear or comparison language.
8. Each reward type present in the loop and each missing type.

## Common mistakes

- Treating juice as the fix for a weak reward. Fix the reward value first.
- Adding a variable reward because it increases engagement numbers, without checking the ethics rules.
- Reading a high play-days number as proof of healthy rewards without checking whether the reward is driven by a timer or a paid pressure.
- Using a single reward type for the whole loop.
- Letting a reward replace the fun activity, then reporting the crash in play time as a content problem.
- Implementing a reveal animation that shows a result the server did not grant.
- Making a paid option the only route to a required progression step.
- Writing pressure text that sounds like a sale ("don't miss out", "last chance") for an item aimed at children without checking whether it is a real, time-bounded event.
- Assuming the paid random items policy only applies to Robux purchases. The research notes say it also covers paid in-game currency.
- Copying a schedule or number from another game without checking the loop's own pace and audience.

## Output Claude should produce

When applying this file, Claude's critique and plan include:

- A reward inventory table for the loop: action, reward, type (resource, power, collection, status, discovery, social), schedule (fixed or variable, ratio or interval), code path with line, and client feedback path with line.
- A one-paragraph judgment on feedback: which actions feel responsive, which feel empty, and which feedback is delayed by a server round trip.
- A list of every randomized reward with its odds source, its progression role, and its paid exposure. Flag every hard-rule violation as blocking.
- A reward-type balance statement: which types the loop uses, which it lacks, and the proposed addition, if any.
- An intrinsic motivation note: the fun activity the loop depends on, and whether any reward crowds it out.
- A mapping of the loop to Quantic Foundry clusters, labeled as a heuristic, with the mismatch the critique found.
- An MDA target table with an intended aesthetic per phase (first minute, first session, day 7, day 30) and the observed gap.
- A plan item for each dark pattern found, with the safer alternative from the table and whether it needs developer approval.
- A short statement of the policy checks that exist and the ones that are missing, including the `ArePaidRandomItemsRestricted` check where paid random items exist.

Keep the output direct. Cite paths and lines. Do not present the research or the policy text as more certain than the notes allow; point to the current creator documentation for any policy wording before the developer ships.
