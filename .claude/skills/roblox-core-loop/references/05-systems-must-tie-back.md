# Systems Must Tie Back to the Core Loop

When to read this: read this file when you are mapping a Roblox game's systems (services, modules, UI screens, remotes, prompts, shops, progression), when you are judging whether a system earns its place, when a developer proposes a new feature, or when the critique needs to say which systems help the loop and which ones pull players away from it.

Source: the transcript "Core Loops" (Level Up short, presenter Dan), section "Robloxian High School loop systems", plus the Roblox core-loops documentation and the design theory named below. The transcript's key sentence is the rule of this file: "For any system you introduce, ask: how does it interact with your core loop? That should always be a question you're asking yourself."

---

## 1. The rule and why it exists

### 1.1 The rule

Every system in the game must be connected to the core loop by a specific, traceable edge. A system that cannot name the loop stage it feeds, the input it consumes from that stage, and the output it returns to that stage, is not yet justified. Treat it as a question to answer before any further work is done on it.

### 1.2 Why

- The core loop is "the central gameplay through which an entire game is built" (Roblox core-loops docs). If the systems do not reference it, the game has several games in it.
- The transcript: the core loop is "the most repeated set of actions in the game" and "the engine that enables your players to progress". Anything the player does more than a few times in a session is part of the loop, whether or not you intended it to be. Anything outside the loop is a detour that must justify itself.
- The Roblox docs say that without a progression system a game becomes "repetitive, boring, and shallow". The mirror image is also true: systems with no progression tie-in look like content but deliver no progression. Players sense the gap quickly, since new players decide whether they are interested within minutes (Roblox retention docs).
- Daniel Cook (Lostgarden, "Loops and Arcs" and skill atoms/skill chains) describes games as directed graphs of loops that feed each other. A loop with no edge into the rest of the graph is an orphan loop. Cook's model is the reason this file asks for edges, not just features.
- Raph Koster ("A Theory of Fun", 2004) argues that fun comes from learning and mastering patterns, and that boredom sets in when a pattern is mastered and nothing new is attached to it. Systems that attach new patterns to the loop (new verbs, new options, new outcomes) keep the loop alive. Systems that sit beside it do not.
- MDA (Hunicke, LeBlanc, Zubek, 2004) says designers build from mechanics, and players first experience aesthetics. Each system should be checkable against an aesthetic it serves (see section 4.3). A system that serves no aesthetic the loop already promises is suspect.

### 1.3 What "tie back" means in practice

A system ties back when all three are true:

1. It reads from or writes to a loop stage. Examples: it grants currency that the spend stage consumes; it unlocks a location the explore stage uses; it changes a stat the act stage depends on.
2. The edge is used at least as often as the system's own screen or interaction. If a player opens a screen once a week and it has no effect on the loop, the edge is too weak.
3. Removing the system would change what happens in the loop. If removing it changes nothing the loop cares about, it is an orphan (section 3.1).

---

## 2. The worked model: Robloxian High School

The transcript breaks down Robloxian High School (RHS) as a simple loop with many systems attached. Use it as the reference shape when you map another game. Do not copy its content; copy its structure.

### 2.1 The loop, in the transcript's words

"You explore the world, you attend classes, and you're able to customize your character to immerse yourself further and further in the role-play of the game."

The transcript then states the lesson: "even though the loop is simple, a lot of complexity is added by different systems that augment that same loop."

### 2.2 The stage breakdown

| Loop stage | What the player does | Systems that feed it (transcript) | Edge into the loop |
|---|---|---|---|
| Explore: where | Goes to the school, the house, or the wider world | Map updates "frequently" | Gives a reason to keep moving through the world, and new places to go |
| Explore: how | Gets around the map | Buy and decorate a car; buy a skateboard to move faster; teleport to friends or to classes; explore areas with friends | Changes travel cost and makes exploration social |
| Act: attend class | Shows up for class | Showing up earns currency; class activities; extra credit earns currency | Attendance is the act, and it pays |
| Reward | Gets currency | Attendance pay, activity pay, extra-credit pay | Converts the act into spendable value |
| Spend / customize | Buys things | House, furniture, character decoration, cars and car styles, new items added over time | Turns currency into self-expression and new options |
| Augment (engagement rewards) | Does the loop more often | Class activities (added recently), season pass, class attendance rewards | Adds more to do inside a stage, or pays for engaging with the loop |

### 2.3 What the model teaches

- **Many systems can share one stage.** The spend stage has several systems (house, furniture, character, cars, new items). Each one is a different thing to buy, not a different loop. Count how many systems feed each stage. A stage with five feeders and an act stage with one is a signal to check whether the act stage is thin (section 5.2).
- **Systems can add "how" options to one stage.** Explore has a "where" and a "how". Cars, skateboards, teleporting and group exploration all change the same verb. This is how a simple loop gets depth without a second loop.
- **The act stage is where the loop's identity lives.** Attendance is the repeated act. Everything else is built to pay for it or to give it variety. Find the act stage first when you map a game.
- **Social play is a system, not a separate loop.** Teleporting to friends and exploring with friends change how the explore stage is played. This matches the Quantic Foundry "Fellowship" motivation cluster (social, community) and the MDA "Fellowship" aesthetic. It does not need its own currency to count as tied to the loop.
- **Augmentations can be part of the loop, not outside it.** Season passes and attendance rewards pay for engaging with the loop. They are tied to the loop by paying for the act itself, which is different from adding a new act.

### 2.4 The Jailbreak model: same skeleton, different roles

The transcript analyses Jailbreak as "explore the world, complete an objective, earn money with which you power up". Cops and robbers play differently but both feed the same skeleton:

- Cops search for a criminal to detain; detaining earns currency.
- Robbers search for a crime to commit; a successful crime earns currency.
- Both spend currency on weapons, vehicles, and a helicopter, which lets them explore, complete objectives and power up further.

Lesson: when two roles or two modes exist, check whether they converge on the same reward and the same spend stage. If they do, the roles are variants of one loop, and the design is healthy. If they earn into separate currencies or separate progression ladders, you have two loops, and you must justify the split (section 3.4).

### 2.5 The baseball model: find the real loop, not the spectacle

The transcript notes that people think of baseball as "stealing bases and hitting home runs", but the core loop is the pitcher throwing to the catcher, the ball being fielded and returned. The most interesting games are the ones where players interact with only the core loop.

Lesson for games: the thing players do most is the core loop, even if the spectacular moments are elsewhere. When mapping a game, do not start with the highlight features (the big boss, the spectacular event). Start with the action that repeats most often in the data and in the code paths that run most often. Spectacle is an augmentation; it does not replace the loop.

### 2.6 The RPG model: power-up as the engine

The transcript's RPG loop is explore → fight → loot (sell or equip) → power up → explore harder. The Roblox docs give the action-RPG version as Explore → Fight → Upgrade. When a game looks like this, the power-up stage is the engine, and every system that changes power (gear, stats, upgrades, pets, skills) must be checked against the question: does it make the next explore or fight stage meaningfully different?

---

## 3. Mapping method: system → loop stage

Use this method on any Roblox game. Do not assume the names of currencies, items, or verbs. Read them from the code.

### 3.1 Step 1: Write the loop in one line

Before you map systems, write the loop as a chain of stages. Use the transcript's three checks to confirm it:

1. Is this the player's minute-to-minute interaction? (It must be visible in every session.)
2. Is this the most repeated set of actions? (Check the code path that runs most often, or the event that fires most often.)
3. Does this loop move the player toward the goal of the game? (Check that the reward stage has a spend or power-up stage that unlocks more of the loop.)

Write the result as one line, for example: `Explore → Act → Reward (currency) → Spend (upgrade) → Explore harder`. The actual names come from the game. If you cannot write the line, you cannot map systems yet. Say so in the critique and list what you could not find.

### 3.2 Step 2: Inventory the systems from the code

Enumerate candidate systems from several sources, because one source alone will miss things.

- **Server code.** Look for ModuleScripts that hold services, managers or controllers. Common Rojo layouts put these under `src/server`, `src/shared`, and `src/client`, but check the project file (`default.project.json`) and the actual tree. Each module that owns a concern is a candidate system.
- **Remotes.** Find every `RemoteEvent` and `RemoteFunction` definition and every `OnServerEvent` / `OnServerInvoke` handler. A remote is a player action, so it is an edge from the player into a system. Search for `RemoteEvent`, `RemoteFunction`, `OnServerEvent`, `OnServerInvoke`.
- **Interaction points.** Find `ProximityPrompt`, `ClickDetector`, `Touched` handlers and `CollectionService` tags. These are where the player physically enters a loop stage in the world. Search for `ProximityPrompt`, `ClickDetector`, `.Touched`, `CollectionService`.
- **UI.** Find ScreenGuis and their scripts (under `StarterGui`, or built in code). Each screen that a player opens regularly is a system surface. A screen that cannot be opened in normal play is a candidate orphan.
- **Data.** Find the persisted keys and the profile schema. Each persisted key is a piece of state some system owns. Search for `DataStoreService`, profile libraries, and the schema table.
- **Analytics.** If the game logs economy or progression events, those calls name the stages. Search for `LogEconomyEvent`, `LogProgressionEvent`, and the convenience wrappers. The `transactionType` and `flowType` arguments say what kind of source or sink each system is.
- **Config and timed logic.** Find `os.time`, `DateTime`, `ConfigService`, and any table that lists shop items, maps, events, or seasons. Timed systems are often missed in a code-only sweep.

Record each candidate with its file path and line. Merge duplicates (one system may appear in four places). Keep the list flat: one row per system, not per function.

### 3.3 Step 3: Trace each system's inputs and outputs

For each system, record:

- **Inputs.** What the system reads: currency balance, time, a remote from the player, the state of another system, a config value.
- **Outputs.** What the system writes: currency granted or taken, items granted, stats changed, unlocks, cosmetics, persisted state, analytics events, UI state.

Then assign the loop stage. Use the stage vocabulary below. A system can feed more than one stage; record the primary one and list the others.

| Stage code | Meaning | Typical signals in code |
|---|---|---|
| EXPLORE | Where and how the player moves through the world or the content | Teleport, travel, map or zone logic, unlock by location |
| ACT | The repeated action that is the core of the loop | The most-called remote or interaction, objectives, attendance, fights, hits, collections |
| REWARD | Converts an act into value | Grants of currency, XP, drops, progress points |
| SPEND | Converts value into something the player chooses | Shop purchases, crafting, upgrades, purchases with currency |
| POWER-UP | Changes what the player can do in EXPLORE or ACT | Stat or gear changes, unlocked verbs, speed, range, abilities |
| META | Persists across loops or sessions, or organizes many loops | Seasons, collections, rebirths or prestige, achievements, social status, friends |
| SOCIAL | Changes how players play together | Teleport to friends, parties, trading, co-op, leaderboards |

### 3.4 Step 4: Classify the effect on the loop

Each system gets one effect label. Use these definitions exactly.

- **Strengthens.** The system makes the existing loop action more rewarding, faster, clearer or more frequent without adding a new action. Example: a bonus that increases the reward of the act the player already does.
- **Augments.** The system adds a new variant inside a stage, or pays the player for engaging with the loop. Example: a new class activity inside the act stage, a season pass that pays for attendance, a new car style in SPEND. This is the RHS pattern.
- **Competes.** The system gives the same reward through a path that skips or reduces the loop's act. Example: buying the main currency directly for real money, a skip that removes the act, a timer that makes the act pointless. This is not automatically wrong. It is a business choice, but it must be named and its effect on the loop measured.
- **Orphan.** The system feeds no stage. Its outputs are never read, its currency has no sink, its screen is not reachable from a loop stage, or its unlocks do nothing. See 4.1.
- **Parasitic.** The system takes player time or attention from the loop and returns nothing the loop uses. See 4.2.

### 3.5 Step 5: Check edges and chains

Trace every currency and every power-up from source to sink. A currency with sources but no sinks inflates. A currency with sinks but no sources starves. A power-up with no unlock path is dead content. Use the economy health check: total sources minus total sinks should stay close to zero, and average balances should not grow unchecked (Roblox economy docs). Use the economy dashboard's top sources and top sinks to confirm your code reading.

### 3.6 The system map table template

Produce this table in the critique. One row per system. Keep the text short.

| # | System | Source (path:line) | Inputs | Outputs | Stage | Effect | Edge strength (strong / weak / none) | Problem flags | Verdict (keep / fix / cut / merge) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | (name from code) | (path:line of entry) | (what it reads) | (what it writes) | EXPLORE / ACT / REWARD / SPEND / POWER-UP / META / SOCIAL | Strengthens / Augments / Competes / Orphan / Parasitic | strong / weak / none | orphan / parasitic / duplicate / competing / none | keep / fix / cut / merge |

Follow the table with three short lists:

- **Loop summary.** The one-line loop from 3.1, and which stage has the most feeders.
- **Problem list.** Orphans, parasitic systems and duplicated loops, each with path:line evidence.
- **Gap list.** Stages with no feeders, or with feeders that only augment and never strengthen.

---

## 4. Diagnosing problems

### 4.1 Orphan systems

An orphan feeds nothing. Signs:

- An output is written and never read. Grep for the name of the written key or stat. If nothing reads it, it is an orphan output.
- A currency is granted but has no spend path. If the shop, crafting, or upgrade code does not read the currency, it is an orphan currency.
- A screen or feature cannot be reached in normal play. Trace the navigation: is there any button, prompt, or remote that opens it from a loop stage?
- A system depends on another system that was removed or never wired up.

Cut or connect orphans. Connecting means adding an edge to a loop stage. Cutting means removing the code, which is better than leaving dead systems that new developers will try to finish.

### 4.2 Parasitic systems

A parasitic system takes time or attention and returns nothing the loop uses. Measure it, do not guess:

- Time cost: how long a player must spend in it before it returns anything. Forced waiting, mandatory menus, long dialogue that cannot be skipped, grind that gives only cosmetic value when the loop is about power.
- Return: what it gives back to the loop, in currency, power, access or a new option. If the return is zero or purely cosmetic, and the time cost is non-zero, flag it.
- Frequency: how often players enter it. Use analytics if available (session and event logs). Without analytics, use the code: how often is the entry point called, and is it on the path of the most-repeated action?

Parasitic systems are not always cut. Tutorials and onboarding are parasitic by this definition, and they are necessary. The rule is that the parasitic time must be short, must be explicit, and must end with a return that enters the loop.

### 4.3 Competing systems and the aesthetics test

A competing system gives the loop's reward by a shortcut. Check:

- Is the shortcut paid? If yes, name the business model and the effect on the loop (for example, a player who skips the act never needs the act's value).
- Does the shortcut remove the act entirely, or just speed it up? Speed-ups are a tuning choice. Removal of the act is a design change the critique must call out.
- If the game's reward is random and paid, check Roblox's paid random item rules. The research notes state that these require showing outcome odds before purchase, and that PolicyService exposes an `ArePaidRandomItemsRestricted` check. Verify the current policy text before you tell the developer anything about compliance, because policy changes.

Aesthetic test (MDA): for each system, name the aesthetic it serves. The eight MDA aesthetics are Sensation, Fantasy, Narrative, Challenge, Fellowship, Discovery, Expression and Submission. A system that serves none of the aesthetics the loop already promises is suspect. The RHS model maps like this: cars and skateboards serve Discovery and Challenge, teleporting to friends serves Fellowship, decoration serves Expression and Fantasy, the attendance reward serves Submission (the player does what the game asks and gets value back). Use the same mapping for the target game.

### 4.4 Duplicated loops

A duplicated loop has the same verb and the same reward through two systems, or a full second cycle of explore-act-reward-spend inside another cycle. Signs:

- Two currencies earned by the same act. Each currency needs its own sink, or one is dead.
- Two rewards for the same action (for example, a daily quest and a login bonus that both pay for attendance). Players will optimize one and ignore the other, or they will feel cheated when the rewards disagree.
- A mini-game with its own currency, shop, and power-up that does not feed the main ladder.
- A second progression ladder that is never compared with the first.

Fix: merge the two into one edge with one currency. If the split is deliberate (an event currency, for example), document its scope and its end (09-enhancing-a-live-loop.md, section 6.2, covers event currency).

### 4.5 Fragmentation at the spend stage

Many systems in SPEND is normal (RHS has house, furniture, character, cars, and new items). The risk is when the spend options have different currencies, different unlock rules and different screens, so the player has to track several economies. Check: how many currencies can the player hold at once? How many spend destinations are visible at the same time? Fragmentation is a complexity cost, covered in section 6.

---

## 5. Gap analysis: where the loop is thin

### 5.1 Map gaps by stage

After the system map is done, count feeders per stage. The typical signs:

- **No feeder in ACT.** The loop has no real act. Usually the game is a shop or a menu with a loop wrapped around it. Critique this first.
- **Many feeders in SPEND and none in ACT.** Players have things to buy but nothing to do. This is the RHS risk if class attendance were removed: customization would still exist, but nothing would earn currency.
- **Feeders in ACT that only augment.** Every new act is a variant. Check whether any act strengthens the core verb (faster, clearer, more rewarding), or whether the act is always the same.
- **No META feeder for a long-term game.** If the game expects days or weeks of play, check for a stage that changes what the loop means over time (season, collection, prestige). Without it, the loop runs out of new patterns (Koster).

### 5.2 Variety versus new loops

When the act is thin, the correct fix is usually a variant of the act (a new activity, a new target, a new modifier), not a new loop. The RHS example did this: it added activities inside classes, which is "different activities to do and different goals to have", rather than a new loop next to attendance. The transcript's wording: "that breathes new life into the game and into how players interact with the core loop."

---

## 6. The feature-request filter

Apply this filter before you propose any new feature, system, or content type. The filter is a gate. A feature that fails it is either rejected, or it is reshaped to pass. Write the answers in the critique.

### 6.1 The seven questions

1. **Stage.** Which loop stage does this feed? Name the stage from section 3.3. If the answer is "none", stop. The feature needs a meta or social justification, or it is out of scope.
2. **Verb.** Does it add a new action the player performs, or does it reuse an existing one? A new verb is expensive (it must be taught and balanced). A reused verb is cheap.
3. **Return.** What does the player get back that the loop uses? The return must enter an existing SPEND, POWER-UP or EXPLORE path, or it must enable a new option in one.
4. **Time.** How many minutes of a typical session does it take, and does it displace the act? A feature that displaces the act must be justified by a bigger return.
5. **Economy.** Does it add a source or a sink? If yes, which currency, and how is it balanced? A new source without a sink inflates. Check the sources-minus-sinks health rule.
6. **Cheapest variant.** Can the same goal be reached by changing an existing system (a new item in an existing shop, a new activity in an existing stage) rather than building a new one?
7. **Removal.** If this feature is never shipped, what does the loop lose? If the answer is "nothing measurable", it is a candidate for cutting.

### 6.2 Decision rule

- **Propose** when the feature passes questions 1 through 5 with clear answers and question 6 finds no cheaper path.
- **Propose as a variant** when it passes 1 and 3, but the verb or economy cost is high. Recommend the cheapest variant first.
- **Reject** when question 1 fails, or when question 3 has no answer. Write the rejection with its reason and the loop it fails to feed.

### 6.3 Example applications (illustrative, not a specific game)

- A new minigame with its own currency and its own shop. Stage: none, unless the minigame returns currency into SPEND. Verb: new. Return: its own currency, which fails unless it converts into the main ladder. Verdict: reject as specified, or propose as a variant that pays the main currency through the existing REWARD stage.
- A new car style in an existing shop. Stage: SPEND. Verb: reuses purchase. Return: cosmetic, and it feeds the player's expression. Economy: a sink. Verdict: propose.
- A daily login bonus paid in the main currency. Stage: REWARD. Verb: none, it pays for presence rather than the act. Economy: a source with no sink change. Verdict: propose only if the bonus is tuned to the act, not added on top of it. Otherwise it pays players to log in while the loop is ignored.

---

## 7. Scope creep and the complexity budget

### 7.1 Scope creep

Scope creep in a core loop project looks like this: a list of systems that all make sense alone but do not share a loop edge. The transcript's point is that RHS has many systems and they all tie back. A project that has many systems and cannot name their edges has scope creep, even if each system is small.

Rules:

- Do not approve a new system without a loop stage. The feature-request filter in section 6 applies to every system, including small ones.
- Do not let a single update add more than one new system per stage. If it does, ship the most important one and hold the rest until the first one has been measured.
- When scope grows, check the system map table again. Each new system must have a row, an effect label and a verdict.

### 7.2 Complexity budget for new players

New players see the loop first. Every visible currency, verb, screen, and spend destination adds to the number of things they must learn. Count these in the first session.

Default heuristic (adjust per game, test it against first-session behavior, do not treat as a rule):

- One primary currency visible from the start. Introduce a second only after the first is understood, and give it a clear edge into the primary loop.
- A small number of core verbs in the first session, with more unlocked as the loop is repeated. The number depends on the game, so count what the code exposes on first join.
- New systems unlock on a condition tied to the loop (number of acts completed, power level reached, zone reached), not on a fixed clock alone, so the player meets them when they can use them.
- Avoid unexplained screens. Every visible UI element in the first session should either be used in the loop or be explicitly marked as later.

Why: Cook's skill atoms are learned one at a time and chained. Koster's model of fun is that players enjoy learning patterns, and the pattern must be learnable first. Roblox docs note that new users decide interest within minutes, and the audience skews heavily mobile (the research notes cite about 80% mobile in the 2024 Roblox annual report, with short sessions), so the first session must be readable on a small screen.

### 7.3 Complexity-to-value check

Each added system adds complexity: more code to maintain, more UI, more economy to balance, more things to explain. Compare the added complexity with the value the system returns to the loop (section 3.4 effect). The rule of thumb in the transcript is that RHS can be simple and still have many systems because the systems augment one loop. Adding systems to a loop that already has many feeders has diminishing value. Adding systems to a loop with no feeder in a stage has high value. Use the stage count from 5.1 to decide where value is.

---

## 8. Anti-patterns

- **Feature pile.** Many systems, each attached to nothing. Symptom: the system map has many orphans or parasitic rows, and the act stage has one feeder.
- **Shop-first design.** The game is a catalogue with a loop attached. Symptom: SPEND has many feeders and ACT has one, and the act pays very little.
- **Currency per feature.** Each system invents its own currency. Symptom: four currencies, none with a clear sink, none tied to the act. Fix: merge to one primary currency, and keep any second currency tied to a single purpose (section 4.4).
- **Parasitic gate.** A mandatory activity that takes time and returns no progression. Symptom: players leave at the gate. Check first-session analytics or the bounce signals before changing it.
- **Loop by reward, not by act.** The reward is designed first and the act is designed to earn it. Symptom: the act is a chore, and players skip it when they can. Fix: make the act the fun part and make the reward a consequence.
- **Spectacle as core.** The most advertised feature is treated as the loop, but players rarely do it (the baseball lesson in 2.5). Check the code paths and events for frequency before accepting the claim.
- **Augment without act.** Season passes, login rewards, and attendance bonuses stacked on an act that is itself weak. Augmentation of a weak core amplifies the weakness. Fix the act first.
- **Competing by default.** A paid shortcut added to a loop without measuring its effect on the act. Symptom: the act's metrics fall after the shortcut launched. Fix: measure before and after; name the trade-off to the developer.

---

## 9. Code-aware checks

When you read the code, check the following, and cite path:line for each finding.

- Find the function that grants the primary currency. Count how many call sites exist. Each call site is an edge from some system into REWARD. Multiple grant sites may be intentional (several acts) or a leak (a duplicate path). Check both.
- Find the function that deducts the primary currency. Each deduct site is a SPEND or POWER-UP edge. If the grant sites outnumber the deduct sites, there is likely an inflation risk. Use the economy health rule.
- Find every remote the client can fire. For each one, check that the server validates the request and that the system behind it has an edge into a stage. A remote that changes state but feeds nothing is an orphan candidate, and a remote that changes state without validation is a security issue (see roblox-security reference, not this file).
- Find every ProximityPrompt or ClickDetector in the world. Each one is a physical entry into a stage. Count them by stage. A world with many prompts in SPEND and few in ACT is a shop-first world.
- Find timed logic (`os.time`, `DateTime`, `task.delay`, `task.wait` loops that check a clock). Timed systems that gate content may be parasitic if they wait without a return. Timed systems that grant rewards may be competing with the act if they pay for time rather than action.
- Find analytics calls. The economy calls name the flow (source or sink) and the transaction type. A sink-less currency is visible here as sources with no matching sinks. The progression calls name the path and level. Use these as the ground truth for stage mapping when the code is ambiguous.
- Find UI roots. For each ScreenGui, find the code that opens it. A screen with no opener is an orphan. A screen opened only from a parasitic gate is a candidate to fold into the act.

Write evidence as `path/to/file.lua:line`. Do not cite a file path you did not open.

---

## 10. Where designers disagree

- **Are orphan systems always bad?** Some designers keep a system with no current feeder as a seed for a future loop or as a placeholder for a live update. Default: treat orphans as cut candidates, and require the developer to name the stage they will connect to and the date they will do it. Deviate when the developer has a concrete plan and the cost of keeping the code is low.
- **Are paid shortcuts acceptable?** Many monetized games sell time or speed. Some designers see this as a clean business choice; others see it as competing with the core act. Default: name the shortcut, measure the act's frequency before and after, and report both. Deviate when the business model requires it and the developer has accepted the trade-off in writing.
- **Should new systems be planned or discovered?** Some teams plan a full system map up front; others add systems and let the data pick winners. Default: plan the stages, not the systems. Ship the smallest version that tests the stage hypothesis, and measure before adding the next one.
- **How much complexity is too much?** The transcript's answer is that complexity is fine if the systems tie back. Default: the complexity budget in section 7.2 for first sessions, and no cap on later sessions as long as each added system passes section 6.

---

## 11. Common mistakes

- Mapping systems by their screens instead of by their loop edges. A screen is a surface. The edge is the remote, the prompt, or the grant.
- Assuming the most visible feature is the core loop. Check frequency in code paths and analytics first (baseball lesson).
- Listing systems without evidence. Each row must have a path:line.
- Calling a system "orphan" without grepping its outputs. Check readers before concluding.
- Calling a system "parasitic" because it is slow. Slow is not parasitic if it returns value into the loop. Parasitic means no return, or a return that is out of reach of the loop.
- Treating augmentations as the loop. A season pass augments an act; it does not replace one.
- Approving a new system because it is small. Size does not matter for the loop edge. A small system with no edge is still an orphan.
- Ignoring duplicated rewards across systems. Two daily systems paying for the same act is common and easy to miss.
- Using the names from this file (currency names, car names, class names) as if they exist in the target game. They are examples from the transcript, not game facts.

---

## 12. Output Claude should produce

When applying this file, the critique and plan must contain:

1. **The loop line.** One line in the form `Stage → Stage → ...` with the game's own names, and the evidence for each stage.
2. **The system map table** in the format of section 3.6, with one row per system and a path:line for each.
3. **Problem list.** Orphans, parasitic systems, competing systems, and duplicated loops, each with evidence and a one-sentence explanation.
4. **Gap list.** Stages with few feeders, and the act stage's feeder count.
5. **Feature-request verdicts.** For each proposed new feature in the plan, the answers to the seven questions in section 6.1 and the verdict from 6.2.
6. **Complexity note.** The count of visible currencies, core verbs and spend destinations in a first session, and whether it is within the budget in 7.2, with the code paths used to count them.
7. **Cuts and merges.** The specific systems to cut or merge, with the reason and the edge they would lose.

Keep the output plain and specific. A reader should be able to follow each system from its file to its stage without re-reading the code.
