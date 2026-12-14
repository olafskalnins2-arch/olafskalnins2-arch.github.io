# Genre loop library

When to read this: read this file after you have identified the game's genre or genre mix from the code (remotes, data schemas, UI names, shop items, map structure) and before you write the critique. Use the matching entry as a checklist of what a healthy loop in that genre usually contains, what its typical currencies and sinks are, and where the failures cluster. The entries are patterns, not templates. Never tell the developer their game "should" look like an entry; tell them where their code departs from the pattern and what that costs.

## How to use this library

- Identify the genre from what the code does, not from the game's title or thumbnail. Read the remotes, the reward and currency grants, the spawn and team logic, and the shop. Two or three genres usually overlap (for example, a tycoon with pet hatching, or an obby with a coin shop). Pick the loop that the most code and most player time serve, and treat the others as systems that must tie back to it.
- Write the loop in one sentence before you judge it. Use the form "The player [verb] to [get X], which lets them [verb] to [get Y]." If you cannot write that sentence from the code, that is already a finding: the loop is not legible to the player or to you.
- Real-game descriptions in this file come only from the source transcript or from the verified research notes. Those are: Jailbreak (transcript), Robloxian High School (transcript), the Roblox documentation's action RPG example (Explore, Fight, Upgrade), Grow a Garden (press and blog coverage, treat as reported), and three examples from an earlier talk on a first-minute series (Steal a Brainrot, Pet Simulator, Catch and Tame). Everything else in an entry is general genre knowledge. Do not add facts about any other live game when you write a critique.
- Each entry follows the same order: loop statement, moment-to-moment feel, progression engine, meta loop, typical currencies, typical sinks, what makes day 30 still fun, common failure, what to look for in code.
- Treat every genre default below as a starting hypothesis. The developer's stated intent and their analytics beat the default. When the developer deliberately chose a non-default (for example, a horror game with no currency), do not criticize the absence of a currency; check whether the replacement resource still has a source and a sink.

## Universal checks for every genre

These apply regardless of genre. Run them before the genre-specific checks.

- **Source and sink balance.** Find every place a currency or resource is granted (remote handlers, `AnalyticsService` economy source calls, timed rewards, rewards in `Touched` or `ProximityPrompt` handlers, stage completions) and every place it is spent. Count the sources and the sinks. The Roblox economy docs (as recorded in the research notes) say total sources minus total sinks should be close to zero over time, and that a wallet balance which keeps growing, especially for paying players, means too few sinks. Find the wallet balance logic and check whether any sink exists at the top end of the progression.
- **Loop works in a short session.** Research notes record that roughly 80% of Roblox usage is on mobile (Roblox 2024 annual report, as recorded there), with substantial time in short sessions and touch input. Check that one complete loop fits in a short session, that the player can stop at a natural point, and that the core action works with touch.
- **Every system ties back to the loop.** The transcript's rule: "For any system you introduce, ask how it interacts with your core loop." Each system (housing, pets, trading, a season pass, a daily reward) should either feed a loop input, convert a loop output into something the player wants, or add a reason to repeat the loop. A system that does none of these is decoration.
- **Speed of feedback.** Measure the delay between the player's core action and its visible reward. Check the client-side feedback path (animation, sound, number popup) against the server grant path. A reward that is granted but not shown, or shown but not granted until a later round trip, weakens the moment-to-moment feel. Treat this as a heuristic to tune by playtest, not a fixed standard.
- **Server authority for every grant.** Every currency change and every progression change must be decided on the server. Any grant triggered by a client remote must be validated on the server (range, cooldown, state, ownership). See 11-luau-implementation.md and the roblox-security skill for the detailed patterns.
- **Paid random items.** If any random outcome can be bought directly or indirectly (with Robux or with a currency that is itself bought), the official policy (as recorded in the research notes) requires that the actual numerical odds of every outcome be shown before purchase, with probabilities summing to 100%. Check the odds UI and whether it reads from the same weight table that the server uses. Check whether the game calls `PolicyService:GetPolicyInfoForPlayerAsync` and respects `ArePaidRandomItemsRestricted`. If the table and the displayed odds can drift apart, that is a critical finding.

Common mistakes in universal checks:

- Checking the number of currencies instead of the number of sources and sinks per currency.
- Assuming the server validates a reward because the client sends a request. Read the handler.
- Treating mobile support as a UI issue only. A loop that needs a keyboard-only action is a loop problem.

## 1. RPG and action RPG

**Loop statement.** The player explores the world, fights monsters with a weapon, spell, or other means, takes loot that they can sell for money or equip as gear, and uses that power to reach harder areas, which hold stronger monsters and better loot. The transcript describes this as "explore, fight, get items they can sell or equip, power up, explore new worlds, fight stronger monsters." The Roblox core loops documentation gives an action RPG example as Explore, Fight, Upgrade.

**Moment-to-moment feel.** Hit feedback on the player's attack and on the enemy's reaction, a readable enemy telegraph before a dangerous attack, a damage number or hit effect, and a loot drop or pickup within a short time of the kill. The loop should be legible in a few seconds: one fight should show damage dealt, a reward, and the next thing to do.

**Progression engine.** Gear and stat tiers paired with zone difficulty. The core rule is that each new zone should ask for a meaningfully different decision, not only bigger numbers. Level-up, gear upgrades, and zone gates all sit on the same curve. The Roblox docs (research notes) say that without a progression system, a game becomes "repetitive, boring, and shallow," and that if users level too fast or too slow the fix is to adjust task difficulty.

**Meta loop.** New zones and dungeons, gear sets with set bonuses, boss rotations, prestige or ascension resets, and seasonal content. The meta loop answers "what do I do after I have the best gear in the current zone?"

**Typical currencies.** A soft gold-type currency from selling loot and quest rewards. Crafting materials that gate upgrades. Optionally a premium currency, which should not be the only way to progress.

**Typical sinks.** Repair or consumable costs, gear enhancement or upgrade fees, respecs or stat resets, fast travel, vendor purchases of better gear, and dungeon entry costs. A sink should be at a point where the player has a choice; a sink that only pulls money out with no choice is a tax.

**What makes day 30 still fun.** New zones or tiers that change tactics, not just stats. Build variety: several viable gear combinations. Dungeons or raids that need coordination. Rare drops that are visible and aspirational. Social play that lets friends compare builds.

**Common failure.** Power creep with no new decisions: enemy HP and loot numbers scale up, but the player's options stay the same, so each zone feels like the last one with bigger numbers. Other common failures are a grind with no choice in what to grind, a tutorial fight that is too long, and a sell price so low relative to repair costs that the player loses money on a normal run.

**What to look for in code.**
- The damage handler. Confirm the server validates the attack (cooldown, range, state) and does the damage. Find the path from kill to reward.
- The loot table module. Measure expected value per kill by zone. Check whether a zone's reward per minute is much higher than the previous zone's without a matching difficulty change.
- The vendor or sell remote. Check the sell price and whether it is computed on the server from the item, not sent by the client.
- The level curve. Check for a single formula or a table, and whether zone gates check the player's level on the server.
- Sinks. Search for repair, upgrade, respec, and entry-cost code. If none exist, the economy is a source-only economy.

## 2. Open-world cops-and-robbers and asymmetric roles

**Loop statement.** The transcript describes the Jailbreak loop as: explore the world, complete an objective, earn money from it, and use that money to power up so you can do better things, explore new areas, and complete objectives more efficiently. The loop is shared by two roles. Officers search the town for a criminal to detain; criminals search the town for a crime to commit. Officers detain to earn currency; criminals commit a crime and earn currency if they get away with it. Both roles spend currency on stronger weapons, faster vehicles, and, per the transcript, possibly a helicopter. Asymmetric role design is covered in full in 04-roles-and-social-loops.md. This entry covers the loop structure.

**Moment-to-moment feel.** Chases, pursuit tension, the detain or arrest action and its timer, the getaway and escape moment, and the speed difference between vehicles. The feeling depends on the pursuit being readable: the officer should see the target, and the criminal should see the pursuer.

**Progression engine.** Vehicle, weapon, and area tiers unlocked with currency earned from objectives. The transcript's point is that the loop is "explore, objective, currency, power up," so power-ups must make the next objective faster or the next area reachable.

**Meta loop.** Area unlocks, role-specific progression, seasonal crime or law events, and team identity. Players return to become better at a role and to unlock tools that change how they play that role.

**Typical currencies.** Cash from objectives. Some designs separate criminal and officer currency or give each role its own reward table. Be careful with a single shared currency where one role can farm faster than the other; see the role balance rules in file 04.

**Typical sinks.** Weapons, ammunition, vehicles, vehicle repair, helicopter-tier purchases, and sometimes a time penalty (for example, being held after an arrest) that works as a non-currency sink of time.

**What makes day 30 still fun.** New districts, new objective types, a growing set of vehicle and tactic choices, and a reason to try the other role. Rivalry and rank are often the strongest meta-loop drivers in this genre.

**Common failure.** One role dominates or one role has no objective most of the time. Objectives are too rare, so exploring becomes a wasted walk. Power purchases are reachable far faster than currency income, so the economy collapses into one purchase path. Chases with no resolution, where neither side can win, drain fun.

**What to look for in code.**
- Objective triggers. Find where the arrest or crime is completed. Check that the server decides the outcome, including the distance check.
- Currency grants per objective. Compare the reward for detaining with the reward for a crime. The transcript describes both as currency-earning; verify the amounts and the frequency.
- Team assignment. Find where the player's role is set. Check that the server assigns it and that a client cannot change its own team.
- Power-up shops. Check which tiers are available to which role and whether a helicopter-tier item changes the loop by removing the need to explore (which would be a finding).
- Idle-time measures. Look for states where a role has no possible objective, such as no active criminal to detain.

## 3. Roleplay and social (Robloxian High School per the transcript)

**Loop statement.** The transcript describes the loop as: explore the world, attend classes, earn currency, and customize your world and character to immerse yourself further in the role-play. Customization pays off through houses, furniture, cars and car styles, skateboards, character items, and new items the developers keep adding.

**Moment-to-moment feel.** Presence and small social beats: greeting other players, joining a class activity, moving between places quickly with a vehicle or skateboard, or teleporting to friends. Feel here comes from social moments and from the sense of being somewhere, not from combat. Measure the loop by how often the player does something with another player in a minute, not by enemy kills.

**Progression engine.** Attendance and activities. The transcript says showing up for class earns currency, activities earn currency, and extra credit gives currency. Progression is therefore structured around time spent in a role-play routine rather than around power.

**Meta loop.** Map updates, new activities, season passes, class attendance rewards, and housing and cosmetic collections. The transcript notes the developer added activities in classes and updates the map frequently, and that these "breathe new life" into how players interact with the loop.

**Typical currencies.** One in-world currency from attendance, activities, and extra credit. Some designs add a premium currency for cosmetics. The key check is whether the currency is earned by doing the role-play, so that play and reward match.

**Typical sinks.** Housing, furniture, cars, skateboards, clothing and character items. Sinks in this genre are mostly self-expression; they work when the player wants to be seen with them.

**What makes day 30 still fun.** A steady stream of new places and activities, collectible or seasonal items, social status tied to what a player owns or does, and friend groups that have a reason to meet at the same time (see file 04).

**Common failure.** Standing around. If the loop is "explore and role-play" with no structured activity, the player has no next step. Other failures: currency that accumulates with no compelling sink; a sink that is only a cosmetic with no social visibility; and attendance rewards that a player can farm by standing in a spot without participating (check for an activity requirement).

**What to look for in code.**
- The class or activity system. Find how attendance is detected (a timer, a zone, a prompt). Check the grant path for exploits: for example, a player who stays in a zone without doing anything, or who is AFK.
- Currency grants. Measure grants per minute of attendance and per activity, and compare them with the price of the most-wanted item.
- Housing and cosmetic save data. Check that purchased items persist through the data layer (see roblox-datastores) and that ownership is checked on the server.
- Teleport and friend-join code. Check whether teleporting to a friend is a loop input (time saved) or only a convenience.
- Map update cadence. Count map or activity additions in version control or release notes. Frequent additions are a retention lever only if the new content is reachable in the existing loop.

## 4. Pet and egg simulator

**Loop statement.** The player earns currency through a repeated action (tapping, collecting, playing for time), spends it on eggs, hatches pets that multiply income or other stats, uses the multiplied income to buy better eggs or unlock new zones, and repeats. The earlier talk (as recorded in the research notes) names Pet Simulator in the context of opening eggs and playtime rewards; treat that as an example from that talk, not as a description of any game's current design.

**Moment-to-moment feel.** The hatch reveal. The single most important frame in the genre is the rarity reveal: the egg opens, the pet appears, the rarity is shown with a clear visual and sound change. The second is the income number visibly increasing after a pet is equipped.

**Progression engine.** Egg tiers with rising cost, pet multipliers that stack, and zone gates that charge currency to unlock. The core engine is exponential cost against a multiplier that grows with the number of pets owned. For any cost curve, check whether income per minute keeps pace with the cost per next unlock. See the idle math section in file 03 (Section 5) and the math in the research notes.

**Meta loop.** Rarity hunting, collections of pets, rebirth or prestige resets that trade progress for a permanent multiplier, and sometimes trading between players. The meta loop is the reason to keep opening eggs after the first multiplier stack.

**Typical currencies.** A soft coin currency from the core action, a premium currency bought with real money, and sometimes a token or event currency. Use a separate event currency for limited events so the main economy is not disturbed (research notes: events generate a unique event currency used only in an event shop).

**Typical sinks.** Egg purchases, pet upgrades and level-ups, zone unlocks, rebirth costs, and cosmetic items. Egg purchases are the main sink in most designs; check that the sink is not only available through a premium currency.

**What makes day 30 still fun.** Rarity tiers that keep producing new reveals, rebirth or prestige that changes the economy, a collection or index with real goals, and events that bring in a time-limited pet. Trading is a major day-30 driver when the game allows it, but treat it as a separate, higher-risk system; see the trading entry.

**Common failure.** Exponential costs with income that does not keep pace, so the free player stops progressing and only the paying player moves. Paid eggs that outpace free ones with no visible reason. Odds that are not shown (a policy violation for paid random items; see the universal checks). Pets that multiply everything so that every egg is simply better, with no decision about which pet to keep.

**What to look for in code.**
- Egg rolling. Confirm the roll runs on the server with a server-side random source. A client that picks its own pet is a critical finding.
- The weight table. Check that the same table drives the server roll and the displayed odds. Search for hard-coded odds text that is separate from the table.
- Odds disclosure. Confirm every outcome and its probability is displayed before purchase, summing to 100%, for any paid roll (research notes, Roblox paid random items policy). Check `PolicyService:GetPolicyInfoForPlayerAsync` and the `ArePaidRandomItemsRestricted` branch.
- Playtime rewards. Find the timer. Check that time is measured on the server (the server can record when the session started and grant on elapsed time), so a client cannot grant itself rewards by changing a local timer.
- Economy events. Check that source and sink events are logged with the correct flow type, and that sinks on eggs and rebirths are logged. Without sink logs you cannot tell whether inflation is happening.

## 5. Clicker, incremental, and idle

**Loop statement.** The player takes an action (a click or tap), gains a currency, spends it on a generator or upgrade, which raises the rate of income, unlocks the next tier, and eventually prestiges to reset the progress in exchange for a permanent multiplier. The loop shortens over time: each cycle is faster than the last because each reset carries a multiplier.

**Moment-to-moment feel.** A number that visibly climbs, a click that produces feedback (a pop, a sound, a particle), and frequent small purchases. The core feeling is growth you can see. A clicker that shows no growth between clicks is dead.

**Progression engine.** Exponential cost, linear production (research notes, Pecorella, "The Math of Idle Games"). The item cost for the next unit is base × rate^n, where n is the number owned. The production from owned units grows linearly. The research notes give an example: AdVenture Capitalist's Lemonade Stand uses a rate of 1.07 and base cost 4 (as recorded there), and other games use rates from 1.1 to 1.15. These are examples, not defaults.

**Meta loop.** Prestige layers, unlocks of new mechanics at milestones, offline progress, and events. A prestige reset lets the player go further along the curve; the research notes call this the mechanism that lets players "go further along the curve."

**Typical currencies.** One primary currency and one prestige currency (or prestige points). Some designs add a special currency for an event or a mechanic that is separate from the main economy.

**Typical sinks.** Generator purchases, upgrades, and prestige resets. A prestige reset is a sink of progress, not of currency, but it still removes value from the economy in the sense that the player's accumulated income is spent on the reset.

**What makes day 30 still fun.** Prestige layers that change the rules (not only the multiplier), new mechanics unlocked at milestones, and a clear next target. Mid-core design: the player can stop after one cycle or continue; the research notes describe a dual-loop session where the player decides whether to continue.

**Common failure.** Offline progress with no cap, so the economy runs away when a player is away for a long time. Cost curves steep enough that free players stop progressing. Clicking that feels dead. Numbers that go up with no decision to make. Numeric precision or overflow at large magnitudes (check the number formatting and the arithmetic path at high values).

**What to look for in code.**
- The cost function. Find the base and rate, and check whether it is a closed form, a loop, or a table. Check the bulk-buy formula against the research notes: buying k items starting at n owned costs base × rate^n × (rate^k − 1) / (rate − 1). The maximum number affordable with money M is floor(log(M × (rate − 1) / (base × rate^n) + 1) / log(rate)). A bug in either formula is a common silent error.
- Offline progress. Find how offline earnings are computed. Check that the elapsed time comes from server timestamps, that there is a cap, and that the cap is applied on the server.
- Click handling. Check the server-side rate limit on the click remote. Without a limit, auto-clickers and exploits break the economy.
- Purchase handling. Confirm every purchase is validated on the server (affordable, owned count, not a stale client copy).
- Prestige. Check the reset logic. Verify the multiplier is applied once and persists, and that currency is not double-granted on reset.

## 6. Tycoon (income building)

**Loop statement.** The player earns income, buys buildings or upgrades that raise income, unlocks new areas, and repeats. A common shape is a production chain: a dropper creates items, a conveyor moves them, and a collector converts them to money. The player spends money to extend the chain or to speed it up.

**Moment-to-moment feel.** Watching income items move, collecting money from a visible source, and seeing a purchased building start working. The best tycoon loops make the new purchase visible in the world within seconds.

**Progression engine.** Production throughput: each building adds rate, and each area unlock opens a bigger chain. The progression is a sequence of chains that get longer. A chain that only gets longer with no new decision is a linear chain (see common failure).

**Meta loop.** Rebirth or prestige (a reset for a permanent multiplier), more areas, events that add items, and social comparison of bases.

**Typical currencies.** Cash from production. A premium currency for speedups or for areas. Sometimes a second currency that is earned from a specific building and gates upgrades.

**Typical sinks.** Building purchases, upgrades, area unlocks, and conveyor or machine upgrades. A sink at each stage keeps the player's wallet moving; a wallet that only grows is a finding.

**What makes day 30 still fun.** More branches in the chain so that the player makes layout decisions, multipliers that make old buildings matter, events that add temporary production, and visible bases worth showing off.

**Common failure.** A linear, passive chain: buy the next building, wait, repeat, with no choice in where or what. Income that is not visible, so the player cannot see the effect of the purchase. Purchases that never appear in the world. Many physical parts per player base, which causes performance problems on servers with many bases.

**What to look for in code.**
- The production tick. Check whether income is computed by a fixed server-side interval or by per-frame accumulation. Per-frame accumulation on the server is a performance risk; see roblox-performance.
- Building count per player base. Count instances created per base and in total. Check for instance budgets.
- The collection path. Check the touch or prompt handler for a debounce and a server-side check that the item belongs to that player.
- Area unlocks. Confirm they are checked on the server.
- Sinks per stage. List the costs for each area and check whether each area has an upgrade or building sink.

## 7. Builder and sandbox

**Loop statement.** The player builds or designs something, shows it to others, receives a reaction (likes, visits, a contest result, or in-game currency from a showcase), spends that on more pieces, and builds bigger. The loop is creative, so progression is mostly unlocks of pieces and tools, and the social reaction is the reward.

**Moment-to-moment feel.** Placement that snaps cleanly, undo that works, and a visible effect of each placement. Feel depends on how responsive the placement tool is, which is a client concern, but every placement must be validated on the server.

**Progression engine.** Piece and tool unlocks. Sandbox games usually have low progression by design, so the progression engine is the unlock path (more pieces, more space, more tools) rather than a power curve.

**Meta loop.** Showcases, challenges and prompts, contests, collaboration tools, and seasonal themes. The meta loop is the reason to return: a new prompt, a new piece, or a new showcase.

**Typical currencies.** Often a single build currency, or none at all if pieces are unlocked by time or by participation. Some games use a currency earned from showcase reactions.

**Typical sinks.** Piece purchases, space expansion (more plot size or more instance budget), and cosmetic items. Check that the sink is tied to a creative benefit, not only to an arbitrary wall.

**What makes day 30 still fun.** Fresh pieces, challenge prompts that give direction, showcase visibility, and tools that let players work together. The player's own work is the long-term content.

**Common failure.** No reason to come back after the first build. Pieces that are too strong or too cheap, so that everything looks the same. Data loss on save, which is fatal for builders. Unchecked placement that lets players place far more instances than the server can handle. Moderation gaps that let inappropriate content be shared in showcases.

**What to look for in code.**
- Placement validation on the server. Check bounds, collision, instance count, and ownership of the piece before the instance is created.
- The save schema. Check that the saved build is versioned and that a failed save does not overwrite the last good copy (see roblox-datastores).
- Unlock checks for pieces. Confirm the server checks unlock state and does not trust the client's list of owned pieces.
- Showcase reactions. Check how reactions are counted and whether they can be farmed (self-liking, alt accounts, repeat visits).

## 8. Farming and garden

**Loop statement.** The reported Grow a Garden loop, as described in press and blog coverage (treat as reported): buy seeds, plant them, wait while they grow (reported to grow even while the player is offline), harvest, sell, and buy better seeds. Coverage reports that layered content updates were added without changing the plant, grow, and harvest loop, and that the loop was understandable within the first minute. Do not cite player counts from this coverage; the research notes say the figures are disputed across sources.

**Moment-to-moment feel.** Planting, a visible growth stage, and a harvest moment with a clear pop and reward. The wait is part of the design: the loop works because the player plans, returns, and harvests.

**Progression engine.** Seed tiers, plot count, and area unlocks. Each seed tier should change the planning decision (what to plant, when to harvest), not only the harvest value. The timer is the core pacing tool.

**Meta loop.** Collection (rare variants, a seed or plant index), events and limited seeds, mutations or variants with rare outcomes, and social visiting. The meta loop is what brings the player back after the first harvest cycle.

**Typical currencies.** A soft coin currency from selling harvest. Seeds may be used as an item currency for planting. A premium currency for speed-ups or limited items.

**Typical sinks.** Seed purchases (the main sink), plot expansion, and decorations. Check that seed purchases are the main sink and that they scale with the seed tier.

**What makes day 30 still fun.** Rare variants or mutations that are visible and aspirational, collection goals, events with limited seeds, and visiting other gardens. The timer should keep producing decisions, not only waiting.

**Common failure.** Timers with no reason to be present: the player returns to find nothing has changed because the design never asked for a decision. Time-gated progression that punishes absence without a catch-up mechanism that feels fair. Offline growth that creates inequity or an exploit (for example, an offline farming path that outruns active play). Sale prices that overflow or that a single trade can inflate.

**What to look for in code.**
- Growth timing. Check whether growth is computed from a stored planting timestamp (server time) or by per-frame accumulation. A stored timestamp is cheap and robust to offline time; per-frame accumulation is not.
- Harvest. Confirm the server computes the harvest reward from the plant's stored state, not from the client's report.
- Sell path. Check the sell price table and whether the server computes it. Check for an upper bound on sells per minute.
- Seed economy. Count seeds granted per source and seed spent per sink. Check for free infinite seed generation.
- Mutation or variant rolls. Confirm the roll is server-side and that the odds are disclosed if they are paid (see universal checks).

## 9. Obby

**Loop statement.** The player attempts a stage, fails or completes it, respawns at the last checkpoint, adjusts, and progresses to the next stage. The loop is skill plus checkpoint placement. The player's reward is the next stage and the feeling of having solved it.

**Moment-to-moment feel.** Landing a jump, a respawn that is fast and predictable, and clear feedback on the checkpoint. The feel is the tight loop of attempt, fail, respawn, retry. Respawn lag is the most damaging single defect.

**Progression engine.** Stage order, checkpoints, and the difficulty curve. The curve should teach a mechanic in an easy stage, combine it in a harder one, then test it. A spike without a teaching stage is a common failure.

**Meta loop.** Leaderboards, time trials, secret stages, cosmetic rewards for completion, and rotating or seasonal stages. The meta loop is the reason to return after completing all stages.

**Typical currencies.** Often none, or a stage coin that buys cosmetics or a title. Sometimes a currency earned from time trials.

**Typical sinks.** Cosmetic purchases, and sometimes paid skips. A paid skip is a monetization choice that changes the difficulty curve; treat it as a design decision with its own risks.

**What makes day 30 still fun.** Time trials, a hard stage set, secret routes, leaderboards, and rotating stage sets. Completing the obby once is a short arc; the loop lives in the leaderboard and in mastery.

**Common failure.** Checkpoints that are too far apart, or too few, both of which break the tight retry loop. Respawn that is slow or inconsistent. Stages with unfair kills that the player cannot read. No reason to continue after the last stage. Difficulty spikes with no teaching step.

**What to look for in code.**
- Checkpoint save. Check that the server records checkpoint progress. A client-side "I reached stage N" flag is a finding.
- Stage completion trigger. Confirm the completion is detected by a server-side touch or position check, not a client claim.
- Respawn path. Check how the respawn is done and how long it takes.
- Time trials. Check that timing is measured on the server, so a client cannot fake a time.
- Progress storage. Check the data layer (see roblox-datastores) for stage progress, and whether stage order is stored or inferred.

## 10. Tower defense

**Loop statement.** The player prepares (places or upgrades towers with currency), a wave of enemies arrives, the towers defeat the enemies and earn currency, the player spends that currency to improve the defense, and the next wave is harder. The core decision is where to spend the in-run currency before each wave.

**Moment-to-moment feel.** The start of a wave (tension), the sound and visual of a tower firing, enemy reaction, and the number of leaks or lives remaining. The best towers have a readable targeting rule that the player can predict.

**Progression engine.** Wave count, difficulty tiers, and tower unlocks. A harder wave should require a different defense shape, not only more enemies.

**Meta loop.** Persistent unlocks between runs, leaderboards for best wave, harder modes or modifiers, and seasonal maps.

**Typical currencies.** An in-run currency that resets every game, and a persistent currency or unlock currency that carries between runs. The separation is important: an in-run currency that is too generous breaks the placement decision.

**Typical sinks.** Tower placement, tower upgrades, and sell refunds (a partial sink). A sell refund below the purchase price is a sink; a full refund removes it.

**What makes day 30 still fun.** New towers that change the shape of a defense, modifiers, harder modes, and leaderboards. Design that has an optimal build is a problem; design with several viable builds is a game.

**Common failure.** A single dominant build that is found once and repeated. In-run currency too generous, so placement is not a decision. Placement exploits that let towers block the enemy path entirely. Too many enemies on the server, which causes performance problems.

**What to look for in code.**
- Wave spawner. Confirm waves are spawned and moved on the server.
- Targeting. Check the targeting function for per-frame cost; with many towers and enemies this is the usual performance bottleneck. See roblox-performance.
- Placement validation. Check that the server validates the placement (cost, plot ownership, path-blocking rule).
- Sell refund. Find the refund fraction and confirm it is applied on the server.
- Persistent unlocks. Check whether unlocks are granted once per run on the server and not twice on a retry.

## 11. Round-based PvP and fighting

**Loop statement.** The player queues, joins a round, fights, receives an outcome, earns rewards, and returns to the lobby. The lobby loop is a sub-loop. The core loop is the fight itself, and the meta loop is rank and cosmetics.

**Moment-to-moment feel.** Hit response (hit stop, knockback, sound), input latency, and fairness of the fight. A fighting game feels good when the player's input and the result are immediate and readable. Latency is partly a network problem; the design must tolerate it without giving one side a clear advantage.

**Progression engine.** Rank (an Elo-style or similar rating), unlocks of characters or weapons, and cosmetic progression. The progression should be about skill and mastery; if stats are bought, the balance changes.

**Meta loop.** Ranked seasons, leaderboards, rotating characters and maps, balance patches, and cosmetics.

**Typical currencies.** Match rewards in a soft currency, and a cosmetic currency. Some games use rank points as a currency-like progression resource.

**Typical sinks.** Cosmetics, boosts, rerolls, and sometimes rank-reset costs. Boosts are a sink only if they are purchased; check for free boosts that inflate the economy.

**What makes day 30 still fun.** Ranked play, seasons, new characters or moves, competitive balance patches, and a community around the meta. Good PvP games keep the fight the center and use cosmetics and rank to create status.

**Common failure.** Pay-to-win stat advantages. Dead time in lobbies, where the wait exceeds the match length. Matchmaking imbalance that makes the same players lose repeatedly. Rewards that encourage leaving a match early.

**What to look for in code.**
- Hit detection. Confirm combat is server-authoritative: the server validates the hit (range, cooldown, line of sight, state). See roblox-security.
- Round state machine. Check the states (lobby, countdown, active, end) and whether any state can be stuck.
- Matchmaking. Check the minimum player count and what happens when it drops mid-round.
- Reward path. Confirm rewards are applied once per match on the server (idempotency), not on each client.
- Leaver handling. Check the penalty and whether it is applied on the server.

## 12. Horror and survival

**Loop statement.** The player explores a dark or hostile space, finds a resource or clue, avoids or confronts a threat, survives or escapes, uses the resource to craft or upgrade, and pushes deeper. The emotional core is tension: the loop is tuned to make the player afraid while still feeling capable.

**Moment-to-moment feel.** Audio, pacing, light, and the rhythm of tension and release. The feel depends on the threat being readable (the player can tell where it is) and the resource being scarce enough to matter.

**Progression engine.** Area depth, tools, and knowledge or lore unlocks. Progress is often the set of areas the player can survive in, not a number.

**Meta loop.** Multiple runs with unlocks, co-op survival, difficulty tiers, lore discovery, and variant threats.

**Typical currencies.** Often none; replaced by scrap, crafting materials, or ammunition. A resource that is only sourced and never consumed is a finding.

**Typical sinks.** Crafting consumption, ammunition, repairs, and consumables. A sink here is a survival cost, which is the design.

**What makes day 30 still fun.** Harder difficulty, lore that rewards repeat exploration, co-op survival, and variant threats that break the mastered pattern. Raph Koster's point in A Theory of Fun (2004), as recorded in the research notes, applies directly: once a threat pattern is mastered with nothing new, the player is bored and the fear is gone.

**Common failure.** A predictable threat that is fully learned after one loop. Resource scarcity that is unbalanced, causing rage quits rather than tension. A scare with no loop underneath, so the player has nothing to do between scares.

**What to look for in code.**
- Monster AI. Confirm the monster's movement and aggro are decided on the server (or at least that the server validates damage and kill outcomes).
- Spawn tables. Check whether spawns are randomized with a tunable table and whether the table is shared with the displayed difficulty.
- Resource spawns. Count sources per area and consumption per area.
- Per-frame raycasts. Look for raycast or distance checks that run every frame for every monster. See roblox-performance.
- Lore and unlock flags. Check that these are stored and that they cannot be reset by the client.

## 13. Steal-a-thing and base-heist

**Loop statement.** The player approaches a target, takes an item (steals it), escapes or returns to a base, deposits or sells the item, uses the money to upgrade the base or the carry tools, and steals bigger items. The examples in the earlier talk (as recorded in the research notes) include Steal a Brainrot, where stealing happens on first spawn; treat that as an example from that talk, not as the current design of any game.

**Moment-to-moment feel.** The risk of being caught mid-steal, the escape chase, and the reveal of the stolen item. The best loops make the risk visible: the target flashes, the thief is seen, and the player decides between taking more and running.

**Progression engine.** Target tiers, base upgrades, and carry capacity. A bigger target should require a larger carry, a faster escape, or a better defense, not only a bigger reward.

**Meta loop.** Leaderboards, base defenses, rivalry, and events that add rare targets.

**Typical currencies.** Cash from deposits or sales. Sometimes a rare-item currency.

**Typical sinks.** Upgrades, defense purchases, and carry upgrades. A sink that makes stealing harder is also a balance lever.

**What makes day 30 still fun.** New targets, rare items, base defenses that create rivalry, and events. Players return for the rare target and for the defense they are building.

**Common failure.** A steal loop won by the fastest clicker or the lowest-latency player. Bases with no protection, so a returning player always loses everything. Theft from offline players, which is often unfair. Item duplication, which is a critical economy failure.

**What to look for in code.**
- Steal handler. Confirm the server checks range, cooldown, target state, and carry capacity. A ProximityPrompt is triggered by the client; the server must re-check distance and state rather than trust that the prompt was used.
- Deposit path. Check that the item is removed from the target and added to the base on the server in one step, so duplication is not possible.
- Offline protection. Check whether an offline or new player's base can be stolen from, and whether that is intended.
- Carry capacity. Confirm it is enforced on the server.
- Sinks. List the defense and carry upgrades and check that each has a cost the player feels.

## 14. Story and adventure

**Loop statement.** The player explores, reaches a story beat, solves a puzzle or makes a choice, receives a story reward or key, and unlocks the next area or chapter. Cook's distinction in "Loops and Arcs" (research notes) applies: a story beat is an arc, a broken loop you pass through once. A story game needs a loop underneath the arc, or the game ends when the story ends.

**Moment-to-moment feel.** Narrative reveal, a puzzle solve with clear feedback, dialogue pacing, and environmental storytelling. Feel depends on the player's agency, not on the number of inputs per minute.

**Progression engine.** Chapters, story flags, and key items. Progress is stored as a set of flags. The question for the critique is whether the flags also gate rewards, so that the player's choices have consequences.

**Meta loop.** Replay, secrets, collectibles, multiple endings, and speedrun-style time trials. A story game without a meta loop has a short life; check whether the developer designed one.

**Typical currencies.** Rarely a currency. Story items, keys, and collectibles stand in for currency. Check whether a collectible has a sink or a reward.

**Typical sinks.** Hints, skips, cosmetics, or optional side quests with rewards. Sinks in this genre are usually minor.

**What makes day 30 still fun.** A secondary loop: collection, speedrun, social play, or creative use of the world. Story games that last beyond their first playthrough usually have one of these.

**Common failure.** A story arc with no loop underneath. Cutscene walls that the player cannot skip. Unrecoverable progression, where a bad state cannot be fixed. Puzzles without feedback, so the player does not know whether they are close.

**What to look for in code.**
- Story flag storage. Check that flags are stored and that a flag cannot be set by the client.
- Quest triggers. Confirm trigger conditions are checked on the server.
- Cutscene skip. Check whether there is a skip path and whether it grants the same state as watching.
- Idempotency. Check that rewards for beats are granted once.
- Recovery. Check whether a player in a broken state can recover (reset, return to a checkpoint).

## 15. Trading-centric

**Loop statement.** The player acquires an item (by opening, farming, hunting, or buying), evaluates its value, trades it for an item they want more, and chases rarity or completion. Value comes from the market, not from the game's stat system.

**Moment-to-moment feel.** Anticipation of a trade, the value reveal when a trade is accepted, and the status of owning a rare item. The trade interface must make both sides' offers clear before confirmation.

**Progression engine.** Collection completion and value tiers. The progression is the set of items the player owns and their value.

**Meta loop.** Limited events that bring in rare items, value discussions, seasonal item sets, and status.

**Typical currencies.** Items act as currency. Some games add a premium currency. The economy is a market, so supply and demand are the core dynamic.

**Typical sinks.** Trades are a soft sink: transfers move value between players and do not remove it from the economy. Research notes make this point explicitly, as general MMO economy knowledge: soft sinks do not fight inflation. Hard sinks destroy value (consumption, fees, upgrades that destroy an item), and only hard sinks change total supply.

**What makes day 30 still fun.** Limited items, events that change the value of items, collection goals, and a stable trade interface that people trust.

**Common failure.** Unlimited supply of valuable items, which causes inflation. Item duplication. Unvalidated trades, where a client can change an offer after the other side confirms. A trade UI that allows one-sided or confusing offers. Scams that the game does not prevent.

**What to look for in code.**
- Trade handler. Confirm the trade is server-authoritative, both sides confirm the same offer, and items are locked during the trade.
- Item ledger. Check that every item has a single owner record and that transfers are atomic.
- Supply caps. Check whether limited items have an enforced count.
- Hard sinks. List the item destruction paths. If there are none, the economy has no way to remove supply.
- Logging. Confirm trades are logged to the economy analytics (research notes: economy events, with the appropriate flow type).

## Output Claude should produce

When applying this file, Claude's critique should contain:

- The genre or genre mix, with the code evidence (path and line) that supports it. If the genre is unclear, say so and list the two most likely.
- The loop statement, written from the code in the form "The player [verb] to [get X], which lets them [verb] to [get Y]." Mark any step that is not present in the code.
- A table with one row per loop stage (action, feedback, progression, meta, currency source, currency sink) and columns for what the code does, the genre default, and the gap.
- The source and sink count for each currency, with the file and line where each is granted or spent.
- A short list of genre-specific failures from the entry that are present in the code, each with file and line evidence and the cost of the failure in terms of player experience.
- The day-30 question: what keeps a player returning after the first loop, with the evidence for it or the absence of it.
- Any paid random item finding, flagged as critical if the odds are not shown or if the displayed odds and the server table can differ.

Do not propose a rewrite in this file's output. The rewrite belongs to the numbered change plan, which waits for the developer's approval.

## Common mistakes

- Matching the game to the first genre it resembles and then judging it against that genre's full feature list. Use the genre only as a checklist.
- Treating a genre default as a requirement. Some games are deliberately sparse; the question is whether the sparseness is a choice the developer made.
- Quoting a real game's loop, numbers, or player counts as fact. Only the transcript and the research notes support real-game descriptions here, and the research notes flag CCU figures as disputed.
- Reading a client-side feedback path as the grant. Always find the server path.
- Judging a loop by its first ten minutes only. Check the sinks and day-30 engine as well.
- Recommending a higher reward rate without checking the sinks. More sources without more sinks is inflation.
- Using the idle math or cost formulas without checking the code's actual formula. Compare the code, not the spreadsheet.
