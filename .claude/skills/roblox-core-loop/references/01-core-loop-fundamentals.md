# Core Loop Fundamentals

When to read this: before you critique, name, or change any Roblox game's core loop. Read it first when the developer asks "what is my core loop", when the game feels unfocused, when systems keep getting added without a clear purpose, or when you need to decide which code paths actually matter for the loop. This file defines the core loop, gives you the tests to find it, and tells you how to state it so the rest of the skill can reason about it.

This file is genre-neutral. Never assume a specific currency, item, verb, or genre. The examples below are illustrations only. The game in front of you defines its own verbs and nouns.

## 1. What a core loop is

### 1.1 Definition

Use this definition, which matches the Roblox official core-loops documentation (create.roblox.com/docs/production/game-design/core-loops): the core loop is the central gameplay through which an entire game is built. Every other system in the game should either feed the loop, reward the loop, or give the player a reason to keep running it.

The Roblox docs break the core loop into three sections that you must be able to fill in for any game:

1. **Minute-to-minute player interaction.** What the player is doing with their hands and attention right now. The input, the response, and the immediate result.
2. **The most repeated set of actions.** The short sequence the player performs over and over across a session and across days. If you took every other system away, this is what would remain.
3. **The progression engine.** The mechanism that turns repetition into change: the player gets stronger, gets new access, or unlocks new kinds of play, so the repeated act stays interesting.

The Roblox docs state that without a progression system a game becomes "repetitive, boring, and shallow." Treat that as a warning sign you must check for, not as a slogan. A loop with no progression engine is a treadmill. A progression engine with no loop is a checklist of unlocks with nothing to do between them.

The Level Up "Core Loops" short (the source transcript, presenter Dan) makes the same three-part point in plain language: the core loop is the minute-to-minute interaction, the most repeated set of actions, and the engine that moves the player toward what they want. Its key sentence for you is: "if you're not thinking about your core loop, your players might hop in and not find a lot of cohesion in the game you're trying to make."

### 1.2 Why it matters for Roblox specifically

The core loop is not a design luxury on Roblox. Discovery and retention signals are built from play behavior, so the loop controls most of what the platform measures about your game. Per the discovery documentation summarized in the research notes (June 2026 update), the most important Home recommendation signals include play-through rate, first-play bounce rate (negative), and play days per user (D1, D2 to D7, D8 to D28). Playtime per user is capped at 60 minutes per user per day for that metric. Intentional co-play days and qualified play sessions per user are listed as important. Only organic Home recommendation users count toward those numbers, and the retention window is 28 days.

What this means for you: a loop that is fun in the first two minutes raises play-through and lowers bounce. A loop that gives a reason to come back tomorrow raises play days. A loop that players share with friends raises co-play days. The core loop is therefore the thing most directly tied to discovery. Do not treat it as a matter of taste.

Do not claim that a specific loop change will move a specific metric by a specific amount. You do not have the developer's numbers. Say which metric a loop problem is likely to affect, name the analytics you would check, and let the developer confirm.

## 2. The three parts, each with a test

For each part, the question to ask is different. Run the test against the actual code and the actual player-facing flow, not against the developer's description of intent.

### 2.1 Minute-to-minute interaction

**Definition.** The smallest unit of play the player repeats under their own control. It is the interaction that happens every few seconds: aim and shoot, move and jump, pick up and place, select and confirm, cast and reel.

**Test.** Ask: "If I watched a player with their eyes closed and listened only to the game's sounds and haptics, could I tell what they are doing every few seconds?" If the answer is no, the minute-to-minute interaction is either missing or buried under menus. Also ask: "Does the player's action produce an immediate, visible, and legible result?" If the player presses a button and nothing observable happens for more than about a second, this part is broken.

**Code signals.** Look at the client input handlers first: `UserInputService` callbacks, `ContextActionService` bindings, `ProximityPrompt.Triggered` handlers, `Touched` events on tools or pickups, and the `RemoteEvent:FireServer` calls they make. For each, check whether the client gives instant local feedback (animation, sound, UI change) before the server confirms. A minute-to-minute interaction with no local feedback feels laggy on mobile even when the server is fast.

**Evidence to cite.** The path and line of the input handler, and the path and line of the feedback it triggers, or the absence of feedback.

### 2.2 Most repeated set of actions

**Definition.** The sequence that the player executes most often, across the whole session. It is usually a cycle of two to five actions that end back at the start.

**Test.** Count the actions. Ask: "Over a typical 10-minute session, which action does the player perform the most times?" The answer is the repeated act. If the most common action is walking, waiting, reading a menu, or watching a timer, the game's real loop is not what the developer thinks it is. Those are overhead, not the loop.

**Code signals.** Measure rather than guess. Find the server handlers that run on every successful player action (they usually sit behind a `RemoteEvent.OnServerEvent` connection, a `ProximityPrompt.Triggered` connection, or a `Touched` connection on a pickup). Count how many distinct call sites exist for the reward-granting path. The repeated act is the one that reaches the reward-granting code most often at runtime. Section 6 below gives a full procedure.

**Evidence to cite.** The remote or handler, the call sites, and any analytics or instrumentation in the code that counts the action.

### 2.3 Progression engine

**Definition.** The mechanism that converts the repeated act into long-term change. The most common version: the repeated act produces a currency or resource, the currency buys a power-up, the power-up lets the player do the repeated act better or in new places, and the cycle repeats at a higher level.

**Test.** Ask three questions in order:

1. "What does the repeated act produce?" (A currency, an item, experience, a stat, an unlock point, a collectible.)
2. "What does the player spend it on?" (Upgrades, new areas, cosmetics, gear, pets, access.)
3. "Does what they buy change how the repeated act feels?" If the purchase makes the repeated act faster, stronger, safer, or opens a new variant of it, the engine is connected. If the purchase is cosmetic, or changes nothing about the act, the engine is disconnected. Section 4 covers the dead-end failure mode.

**Code signals.** Find the code that grants the primary resource. Find the code that spends it. Check whether the spend path changes a stat, unlocks a tool, or changes a multiplier that the repeated act reads. Check the data model: the data field that stores the resource, and the places that read it back.

**Evidence to cite.** The grant path, the spend path, and the read path that makes the purchase matter (for example, the code that reads a multiplier when the repeated act computes its reward).

## 3. The core loop test in one sentence

Use this sentence as your working definition when you read a codebase. The core loop is the shortest cycle of the player's repeated action that produces a reward, and where the reward changes what the same action can do next. Anything that does not sit on that cycle is a system, a feature, or a side loop, and it must justify itself by feeding or rewarding the cycle.

This matches Daniel Cook's framing (Lostgarden, "Loops and Arcs" and the skill-atom writing): a game is a directed set of loops that build on one another. A loop is a cycle the player repeats and learns. Section 5 expands this.

## 4. The "no cohesion" symptom

The transcript's warning, "your players might hop in and not find a lot of cohesion," is a specific symptom you can detect. Look for these signs:

- **Many systems, no common verb.** The game has a shop, a quest board, a pet system, a trading screen, a leaderboard, and a daily wheel, but no single action that all of them depend on. Each system asks the player to do something different.
- **Systems that do not read each other.** Check whether the quest reward is spent in the shop, whether the pet's stats affect the repeated act, and whether the trade market uses the same currency as the grind. If systems share no data, they share no loop.
- **Currency with no sink in the loop.** A currency is produced by one system and spent in a distant menu that the loop never visits.
- **The first minute shows a different game from the second.** The tutorial teaches one verb and the next screen asks for a different one.
- **Developers who cannot state the loop in one line.** If you ask and get three answers, the loop is not yet defined. Say so in your critique.

Robloxian High School in the transcript is a useful contrast. The transcript describes many systems (houses, furniture, cars, skateboards, class attendance, extra credit, activities, map updates), but says "they all tie back to the core loop": explore, attend classes, earn currency, customize. The developer's test is the one to apply: "For any system you introduce, ask: how does it interact with your core loop?"

Apply that test to every system you find in the code. Write one line per system: the system name, the loop step it touches (explore, act, earn, spend, customize, return), and the file where that link is implemented. A system with no line is a candidate for cutting or for a redesign that connects it.

## 5. Verbs first

Before you read any numbers, read the verbs. Game design is easier to reason about when the loop is a list of verbs the player does, because verbs make the rules, the feedback, and the rewards concrete.

### 5.1 The verb-first procedure

1. List the player verbs that the code exposes. Look for handlers, prompts, tools, buttons, and triggers. Write each as "player verb + object", for example "tap crop", "open crate", "detain suspect", "sit in seat".
2. Mark each verb as **repeated** (happens many times per session) or **occasional** (once per day, once per match, once per purchase).
3. Mark each verb as **produces** (creates a resource or state), **spends** (consumes a resource), or **neutral** (movement, viewing, menu navigation).
4. Draw the chain: repeated verb → produces → spends → power-up → repeated verb. If the chain does not close, the loop is open. If one link is missing, the loop is broken.

### 5.2 Why verbs beat features

Feature lists hide the loop. "The game has a shop" is a feature. "The player buys a faster tool with the coins from mining" is a verb chain. The second version tells you what the shop is for, what it changes, and what to test. Always restate features as verb chains in your critique.

### 5.3 Worked illustration (not a real game)

Imagine a game whose code shows these handlers: a `ProximityPrompt` on ore nodes that grants `Ore` on trigger; a `RemoteEvent` called `SellOre` that converts `Ore` into `Coins`; a shop `RemoteFunction` that spends `Coins` to grant a `PickaxeTier` attribute; and a mining damage formula that reads `PickaxeTier`. The verb chain is: mine ore → sell ore → buy pickaxe → mine faster → mine ore. Each link is in code and the loop closes. The critique is then about whether each link is fast and legible, not about whether the loop exists. Contrast that with a game where `Coins` are granted by a daily-login timer, and the shop sells only cosmetics. The verb chain breaks at "buy", and the repeated act (mining) produces nothing that matters. That game has a different core loop than its developer thinks.

## 6. Finding a game's TRUE core loop versus its marketing highlights

Developers and marketing describe the game by its highlights: the boss fight in the trailer, the rare item in the thumbnail, the big event, the glamorous moment. Those are often not the core loop. The baseball lesson in the transcript explains why.

### 6.1 The baseball lesson

The transcript argues that when people think about baseball they picture stolen bases and home runs, but those "actually have nothing to do with the core loop of baseball." The core loop is the pitcher throwing to the catcher, the ball being fielded, and the ball being returned to the pitcher. The transcript then says "the most interesting games in baseball end up being called perfect games," in which the pitcher "only interacts with this core loop and strikes out every batter."

**Accuracy note.** The transcript's description of a perfect game is looser than the rule. A perfect game is a game in which no batter reaches base. It does not strictly require strikeouts; outs can come from fielders. Do not repeat the strikeout detail when you cite the lesson. The point the transcript is making is the one that holds: a remarkable outcome often comes from the mastery of an unglamorous repeated act, not from the highlight. When you explain the lesson to a developer, say "a perfect game is the result of mastering the repeated act," and leave the strikeout detail out.

The lesson for game design: the highlights are the rewards of the core loop, produced by repeating the unglamorous act well. A highlight that is not the product of a repeated act is usually a set piece, which is fine but is not the loop.

### 6.2 The procedure to find the true loop

Run these steps. Do not skip step 4, because it is the one that catches marketing.

1. **Start from the marketing.** Note the highlights in the store page, trailer, thumbnails, and any "what to do" text. Write them down as verbs.
2. **Ask the code what happens most.** Use the measurement method in section 6.3 to find the most frequently fired player-action handlers. Those are the repeated acts.
3. **Compare.** Where does the marketing verb and the frequent verb differ? A large gap is normal for games that sell a fantasy ("you are a pilot") while the actual repeated act is "tap to collect fuel". Record the gap.
4. **Ask the time question.** Ask the developer, or infer from the code's timers and cooldowns, how long the player spends in each verb. The verb that takes the most time per session is the loop's center, even if it is not the highlight. Cooldowns and waits are a sign of the verb's pacing, not its importance; a long wait may mean the real loop is waiting.
5. **Name the true loop** using the loop statement in section 7. Then name the marketing highlight separately, and say how it connects, or whether it floats outside the loop.

### 6.3 Measuring from code

Be precise about what static code can and cannot tell you. Static reading gives you the call graph. It does not tell you how often a path runs in live play. Say so in the critique when your frequency claim is inferred.

- **Find the entry points.** Search the project for `RemoteEvent`, `RemoteFunction`, `ProximityPrompt`, `.Triggered`, `.Touched`, `OnServerEvent`, `OnServerInvoke`, and `FireServer`. Each is a place a player can cause a server-side effect.
- **Find the reward sinks.** Search for the code that writes the primary currency or progression value. Common shapes are a leaderstats `IntValue` being incremented, an `Attribute` being set, or a field in a profile or data table being changed. Do not assume a naming convention; grep for the arithmetic on the value, such as `+ amount`, `+= `, or `:SetAttribute` on the same name.
- **Count the paths.** For each reward sink, trace the callers back to player entry points. A reward sink called from one remote that fires on every mine is a strong loop signal. A reward sink called only from a daily-reward routine is not the center of the loop, however generous it is.
- **Check the rate limiter.** Server code that rate-limits a remote (often a per-player cooldown table) reveals the intended maximum frequency of the act. Read the cooldown values; they tell you how often the developer expects the act to happen.
- **Check the client repetition.** Client-side loops that call `FireServer` in a `while` or on a `RunService` heartbeat indicate a continuous act. Check that the server is authoritative for each repetition (see the roblox-security reference in the roblox-dev skills).
- **Record the evidence.** Each claim about frequency cites the entry point, the reward sink, and the call path, with path:line. If the claim is inferred, say "inferred from the call graph, not measured."

## 7. Verbs-first loop statement

State every core loop in one standard format. This forces the critique to use the game's own nouns and makes it easy to check each link.

### 7.1 The format

```
[Verb] → [Outcome] → [Reward] → [Power-up] → back to [Verb]
```

- **Verb:** the repeated player action, in the game's own words (for example "mine", "patrol", "plant", "catch", "trade").
- **Outcome:** what the verb immediately does in the world (the node breaks, the suspect is detained, the crop grows).
- **Reward:** what the outcome gives, named as the game names it (the currency, the item, the points, the stars).
- **Power-up:** what the reward buys and what that changes about the verb (faster tool, longer range, new area, new variant).
- **Back to verb:** the verb is now performed with the power-up. Say what is different, in one phrase.

### 7.2 Rules for writing it

- Use the game's nouns. Never write "currency" if the game calls it "coins", "bucks", "cash", "gems", or a specific item name. Never write "upgrade" if the game calls it "gear", "tier", or "rank".
- Keep each arrow honest. Each arrow must correspond to a code path you can cite. If an arrow has no code, mark it as a gap.
- Include a time estimate for one pass through the loop, labeled as an estimate from playtest or code cadence. File `02-loop-layers-and-structure.md` gives the default timing ranges for each layer.
- Keep it to one line. If it needs two lines, the loop is probably two loops; name both and link them.

### 7.3 Examples in the format (illustrations only)

Action RPG (from the Roblox core-loops docs, the example they give is Explore → Fight → Upgrade, which maps to this format as):

```
Explore → Find and fight enemies → Loot and sell → Buy better gear → back to Explore (new area)
```

Jailbreak-style illustration (from the transcript, paraphrased):

```
Explore the town → Complete an objective (detain a suspect, or pull off a crime) → Earn currency → Buy stronger weapons or vehicles → back to Explore (more areas, faster objectives)
```

Robloxian High School-style illustration (from the transcript, paraphrased):

```
Explore the school and town → Attend class and do activities → Earn currency → Customize home, car, character → back to Explore (new places to show off)
```

Note that the transcript's Jailbreak loop has two roles (cop and robber) that interact with the same loop differently. When a game has asymmetric roles, write one loop statement per role, then one shared statement for the economy they both touch. Do not force both roles into one verb.

## 8. The three design lenses

Use these lenses when you assess whether the loop is good, not only whether it exists.

### 8.1 Cook's skill atoms and loops versus arcs

Daniel Cook describes games in terms of skill atoms and skill chains. A skill atom is a small unit of player skill with an input, rules that process it, an output with feedback, and a change in the player's model of the game. Each time the player acts, the loop runs: input → rules processing → output and feedback → the player updates their model. A loop is a cycle the player repeats and learns. An arc is a broken loop: a sequence the player goes through once (a story beat, a boss cutscene, a one-time tutorial). Good games stack loops, where each loop's output becomes the next loop's input, and use arcs sparingly for structure and surprise.

Use this to check your loop statement: each arrow should be an input → rules → feedback step. If an arrow has feedback but no rule (nothing happens to the player's model), the player cannot learn it. If an arrow has a rule but no feedback, the player cannot see it. Diagnose at that level.

Use the arc concept for scope discipline. A story beat, a one-off event, or a quest chain is an arc. It can enhance the loop. It should not be counted as the loop, and it should not be where most design effort goes if most playtime is in the repeated act.

### 8.2 Koster's theory of fun

Raph Koster's "A Theory of Fun for Game Design" (2004) argues that fun comes from learning and mastering patterns. Players enjoy a game while there is still a pattern to learn, and they become bored when a pattern is mastered and nothing new appears. Koster's "game atoms" are close to Cook's skill atoms.

Use this to test the progression engine. A progression engine should keep introducing patterns the player has not mastered: a new enemy behavior, a new layout, a new combination of tools, a new mechanic that interacts with the old ones. If the loop is the same at level 1 and level 30 with only bigger numbers, the pattern has been mastered and the game has stopped teaching. Bigger numbers alone are not new patterns. Say so when you see it.

### 8.3 MDA and the target aesthetic

The MDA framework (Hunicke, LeBlanc, and Zubek, 2004) separates mechanics (the rules and components), dynamics (how the rules behave in play), and aesthetics (the emotional response the player has). Designers build from mechanics. Players experience aesthetics first. The eight aesthetics named in MDA are sensation, fantasy, narrative, challenge, fellowship, discovery, expression, and submission.

Use MDA in two ways.

1. **Name the target aesthetic.** Before you judge a loop, decide which aesthetic the developer is trying to deliver. A mining game might be aiming at challenge (mastery of timing) and discovery (finding rare nodes). A roleplay game might be aiming at fantasy and expression. Ask the developer if the trailer and store page make it unclear. Write the aesthetic in your critique: "Target aesthetic: discovery and expression. The loop currently delivers only submission, because the repeated act has no choices."
2. **Check the mechanics against the aesthetic.** For each target aesthetic, ask which mechanic in the loop produces it. Discovery needs unknown outcomes or hidden content. Challenge needs a skill check with clear failure. Fellowship needs the loop to involve other players. If the target aesthetic has no mechanic, the loop cannot deliver it, however nicely it is polished.

Default when the developer does not state a target: infer the aesthetic from the most frequent verb and the reward type, state the inference, and ask the developer to confirm. Do not present an inferred aesthetic as the developer's goal.

## 9. The two tests every loop must pass

### 9.1 The 30-second fun test

Within the first 30 seconds of a new player's first session, the player should perform the repeated act at least once and see a visible, legible result. Check:

- Does the first screen or spawn put the player in position to perform the repeated act without reading a menu?
- Does the first performance produce feedback that is immediate (under about a second) and understandable without text?
- Does the player see the reward, or the next reward, within the first 30 seconds?

Research notes from the Roblox docs say new players decide whether they are interested within minutes. The 30-second test is stricter than that on purpose. It catches the common problem of a long intro (a cutscene, a multi-page tutorial, a loading screen followed by a menu) before the repeated act is reached.

If the game fails this test, name the specific obstacle in code: the spawn location, the first `RemoteFunction` that opens a menu, the first `ScreenGui` that blocks input, or a dialog that must be read.

### 9.2 The day-30 test

The transcript's key claim is that the core loop is what players meet "no matter what stage they're at, whether it's their first day or they're 30 days in." Test that claim against the code and the design:

- At day 30, does the player still perform the same repeated act, now with new capability?
- Has the progression engine introduced new patterns or only bigger numbers (Koster)?
- Are the new things the player can buy or unlock on day 30 connected to the repeated act, or do they sit in side systems?
- Does the loop's reward still change the repeated act, or has it become decorative?

A loop that is fun on day 1 and boring on day 30 needs a progression engine that adds patterns. A loop that is only fun on day 30 is inaccessible on day 1, which is a different failure. Both are in scope. The core-loop standard is that the loop is inherently fun on both days: day 1 because the act is legible and rewarding, day 30 because the act has grown with the player. The transcript's RPG example makes this point: the same loop runs "whether it's day one and you're exploring the world for the first time," or the "end-game player at the final dungeon." The loop is the same; the stakes and capabilities differ.

## 10. Diagnostic questions

Use this table during the analysis. Answer each question with evidence (path:line or a measured number) or mark it as unknown. Unknown answers are findings, not gaps to fill with assumptions.

| # | Question | What a good answer looks like | Where to look in code | Failure signal |
|---|---|---|---|---|
| 1 | What is the repeated act, in one verb? | One verb, a short cycle, the game's own word | Frequent entry points (remotes, prompts, touches) | Two or more verbs with no dominant one |
| 2 | How long does one pass through the loop take? | Stated and consistent with code cooldowns | Cooldowns, timers, rate limiters | No cooldown data; or wait time dominates |
| 3 | Is feedback instant on the client? | Local animation, sound, or UI within about 0.1 s | Client input handlers before `FireServer` | Input waits for server round trip before any change |
| 4 | Does the repeated act produce a resource? | Yes, a named resource granted by a server path | Grant paths writing the resource | Act produces nothing, or only XP that buys nothing |
| 5 | What does the resource buy? | A purchase that changes the repeated act | Spend paths; reads of the purchased value in the act | Purchases are cosmetic or change no reward formula |
| 6 | Does the purchase change the act's feel or reach? | Faster, stronger, safer, or a new variant | Stat reads in the act's reward or movement code | Stat exists but no code reads it |
| 7 | Is there a new pattern at day 30? | New capability or new mechanic interacts with old | Content gating by progression value; new code paths | Only numbers scale; same pattern forever |
| 8 | Do the main systems connect to the loop? | Each system touches a loop step | Shared data reads and writes | Systems with no shared data with the loop |
| 9 | Does the loop work in a short session? | A reward inside each cycle; a natural stopping point | Session timer logic; save points | Progress is only saved at long intervals |
| 10 | Is there a reason to return tomorrow? | Growth or a timer, a daily goal, or a social reason | Offline progression code; daily reset code | No time-based or social hook |
| 11 | Does the first 30 seconds reach the repeated act? | Act reached without menus | Spawn logic; first prompts; first UI | Cutscene, long tutorial, or blocking menu first |
| 12 | Is the target aesthetic stated? | A named MDA aesthetic | Store page, trailer, developer answer | Unstated; inferred aesthetic not confirmed |
| 13 | Do asymmetric roles share an economy? | Roles have their own loop and share a resource | Role checks; shared currency paths | Roles with separate economies and no common link |
| 14 | Is the loop's center visible to the player? | Player can name the repeated act without help | Tutorial, HUD, prompts | Player cannot say what to do next |
| 15 | Is a system a side loop or a feature? | Side loops are labeled and feed the main loop | System inventory (section 4) | Systems that consume time but feed nothing |

## 11. Common mistakes

- **Describing the marketing highlight as the loop.** The boss fight or the rare item is a reward or an arc. Find the repeated act.
- **Counting a menu as the loop.** Menus, shops, and inventories are places the loop visits. They are not the loop unless the player spends most of their time there.
- **Confusing a long wait with a deep loop.** A cooldown that takes minutes can make a loop feel slow, not deep. Check whether the wait is spent in a meaningful act.
- **Calling every system a loop.** A loop is a cycle that returns. A one-off event, a quest chain, or a tutorial is an arc.
- **Assuming the currency name.** Never assume "coins", "cash", or any other name. Read the code.
- **Presenting inferred frequency as measured.** Static reading gives the call graph, not live frequency. Say which.
- **Ignoring asymmetric roles.** One loop statement can hide two different player experiences. Write one per role when the code branches on role.
- **Treating "fun on day 1" and "fun on day 30" as the same thing.** They are separate tests. Run both.
- **Repeating the transcript's strikeout detail as fact.** See the accuracy note in section 6.1.
- **Making the loop statement from memory of the game.** Write it from the code and cite the evidence.

## 12. Output Claude should produce

When this file is applied in a critique or plan, produce the following, in this order:

1. **Loop statement.** One line in the format from section 7, in the game's nouns, with the time estimate labeled as estimate or measured.
2. **Three-part check.** One short paragraph each for minute-to-minute interaction, most repeated actions, and progression engine. Each paragraph ends with the path:line evidence or "unknown".
3. **Marketing versus loop.** One sentence naming the marketing highlight and one sentence stating how it relates to the loop. If it is an arc, say so.
4. **Target aesthetic.** The MDA aesthetic the game is aiming for, labeled as stated by the developer or inferred.
5. **System inventory.** A short list (one line per system) showing which loop step each system touches, with the file for the link. Flag systems with no link.
6. **Results of the two tests.** The 30-second fun test and the day-30 test, each with pass, fail, or unknown, and the specific obstacle if it fails.
7. **Diagnostic table.** The answers to the questions in section 10 that you could answer from the code, with unknowns marked.
8. **Handoff.** A statement of which findings the next file (`02-loop-layers-and-structure.md`) should address: nested loops, compulsion, session design, timing.

Keep the critique direct. State the problem, cite the evidence, and name the consequence. Do not soften a broken loop into "could be improved." Do not invent numbers. If a number is needed and you do not have it, say what measurement would give it.

## 13. Notes on sources

- Roblox official core-loops documentation: the three-part definition and the action RPG example (Explore → Fight → Upgrade). The docs warn that without progression, a game is repetitive and shallow.
- Roblox retention and discovery documentation, as summarized in the research notes (June 2026 update): play days, bounce rate, play-through rate, playtime cap, co-play, 28-day window.
- Level Up "Core Loops" short (source transcript). Its RPG, Jailbreak, and Robloxian High School examples are used here as illustrations, with paraphrase. The baseball lesson is used with the accuracy note above.
- Daniel Cook, Lost Garden writing on skill atoms, skill chains, and loops versus arcs.
- Raph Koster, "A Theory of Fun for Game Design" (2004).
- Hunicke, LeBlanc, and Zubek, "MDA: A Formal Approach to Game Design and Game Research" (2004).
- Where designers disagree, the default in this file is to test the loop against the player's day-1 and day-30 experience, and to name the target aesthetic before judging. Deviate when the developer states a different aesthetic and gives evidence for it.
