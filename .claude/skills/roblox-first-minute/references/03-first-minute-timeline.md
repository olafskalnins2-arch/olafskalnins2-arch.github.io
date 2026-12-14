# First-minute timeline: the second-by-second plan

**When to read this:** when designing, auditing or fixing what a new player experiences from spawn to about minute 10 of their first session. Read `04-rewards-and-wow.md` for reward design and the wow moment, and `01-metrics-and-algorithm.md` for how bounce and D1 are measured.

## How to use this file

- Treat the timeline as a design default. The windows (0–5 s, 5–10 s, 10–30 s, 30–45 s, 45–60 s) come from one experienced designer's practice across "over a hundred games" and from established onboarding principles. They are not measured optima. When advising, say so, and recommend a playtest or an A/B test to confirm.
- Label every game-specific example as one game's experience. Examples in this file that came from the source transcript are anecdotes, not rules.
- Do not start with the timeline. Start by finding out when new players leave (see section 1). A timeline built on a guess can fix the wrong window.

## 1. Measure first, then pick the window to fix

Roblox counts first-play bounce in two windows: leaving within the first 60 seconds, and leaving between second 61 and second 180. Bounce counts only players who came from Home recommendations, and only their first session. Use the window to decide where to look.

- Check Analytics, then Acquisition, then Home Recommendations for bounce. Check Engagement for the first-session retention curve.
- A sharp drop in the first 60 seconds is almost always performance: lag, memory, long loads. Check that before touching the tutorial. The source transcript's Asylum Life case had drops of 7 to 8% at random points in the first session. The fix was removing gigabytes of unused assets, not more onboarding. On low-end phones, the game lagged badly enough that people quit.
- A drop between about minute one and minute three, but not the first seconds, points to onboarding. The player did not get what to do.
- A good first session with poor D1 and short playtime points to the core loop, not the first minute.
- Fix in the order Roblox's signals imply: first-session behaviour (play-through and bounce) first, then D1, then D2 to 7, then D8 to 28. A new game does not wait 28 days to be recommended, and a poor D1 caps what the later windows can recover.
- Before changing anything, record the baseline. Note the date. Roblox changed how impressions, clicks and plays are measured on October 12, 2026, so compare numbers from before and after that date with care.

## 2. Audience assumptions

- Roblox's 2024 annual report put about 80% of users on mobile, about 17% on PC and about 3% on console. Other 2026 sources give 80 to 83% mobile. Design for the phone first, and test on a cheap phone, not a flagship. The transcript suggests a Samsung A04 or A05 class device. Treat that as a practical suggestion, not a requirement.
- Under-13 users were about 39.7 million daily active users in Q2 2025, roughly a third of DAU. The source transcript says "almost 40% of verified players are 13." That is a mis-speak. The correct figure is under 13, and it is a share of daily active users, not of verified players. Quote it as "roughly a third to 40% of players are under 13," and do not present it as exact.
- The transcript's "average player is a nine-year-old on an iPad" is the speaker's unsourced estimate. Use it as a persona for the Jimmy test (transcript section 10: a fresh phone account, sound off, playing as a seven-year-old would), not as a statistic.

Design consequences of a young, mobile, often sound-off audience:

- Teach by doing and by visible cause and effect, not by reading.
- Assume the player will not read a paragraph, will not find a small label in a corner, and may not hear a sound cue.
- Keep the first minute physically simple: one button, one goal, one reward.

## 3. The second-by-second plan (0–60 s)

| Window | What the player does | What the player gets | Rule |
|---|---|---|---|
| 0–5 s | Spawns in the world, facing the first goal, close to it. Walks forward. | Nothing yet. Orientation and a visible target. | No menu, no logo, no intro they cannot skip. |
| 5–10 s | Performs the core verb from the title (clean, plant, steal, hatch, jump). | Immediate feedback that they are in the right game. | Lead with the most fun mechanic, not the simplest. |
| 10–30 s | Completes the first loop of the core verb. | The first reward. The title's promise is delivered by second 30. | The first reward is reachable (see file 04). |
| 30–45 s | Sees the next goal. | A goal that looks close: a strong item in about 10 minutes, not "an overpowered item in 3 hours." | Show the next goal, do not make it a distant wall. |
| 45–60 s | Receives a gift before being asked for anything. | A free spin, a boost or a short bonus. | Give before you ask. The gift is not a shop pop-up. |

### 3.1 Window 0–5 s: spawn

- Spawn the player in the world. Never on a logo, in a menu, or behind a cutscene that cannot be skipped. The transcript's reason: players, especially young ones, want to run and jump. An intro they cannot skip is "basically a YouTube ad."
- Face the first goal. Place the spawn so the first goal is in front of the character. The transcript calls this a "small detail" that developers miss all the time.
- Put the first goal close. "All they have to do is walk forward." Default target: the goal is visible from spawn and reachable in a few seconds of walking. Measure the actual time-to-first-goal in a playtest; do not rely on the number here.
- Set the camera to look where the character is going. A camera that starts pointing at the sky or at a wall makes the player search for the game.
- Anything the player must see in the first five seconds must be in the world or on the character, not in a ScreenGui that competes with other UI.

### 3.2 Window 5–10 s: the core verb

- The core verb is the exact action from the title or icon. The transcript's examples: in Steal a Brainrot, the player steals on their very first spawn; in Grow a Garden, the player plants right away; in Clean Your ASMR, "in the first 10 seconds the player cleans."
- Start with the most fun mechanic, not the simplest. This is a deliberate choice. The transcript argues that a player who immediately does the fun thing knows they are in the right place.
- When the fun mechanic needs setup, reduce it to its most fun simple slice that can happen in 10 seconds. Do not replace it with a tutorial walk.
- Deviate only when the title's verb is not something a new player can do in the first 10 seconds. In that case, the first 10 seconds should still show the verb in its smallest form, and the full version should follow within the first minute.

### 3.3 Window 10–30 s: the first reward

- Deliver the first reward in this window. Examples from the transcript: Grow a Garden hands the player a seed before they have decided they like the game; Steal a Brainrot lets the player steal the first brainrot; Pet Simulator lets the player open the first egg.
- By second 30, the title's promise should be visibly delivered. If the title says "steal," the player has stolen something by second 30.
- The reward needs its own design work. See `04-rewards-and-wow.md` for the wow moment, reachable thresholds and pacing.

### 3.4 Window 30–45 s: the next goal that looks close

- Show the next goal and make it close. The transcript's rule: the reaction to "an overpowered item in 3 hours" is "heck no." Use "a really strong item in 10 minutes, then the next one in 30."
- The transcript cites Pet Simulator's playtime rewards at 2, 3, 4, 10, 30 and 60 minutes as the cadence to copy. This is one game's reward schedule as the speaker describes it. Use the cadence as an example of short-then-long spacing, not as a fixed schedule.
- Make the goal readable without text. Options in the source: growth in the world, an item the player can see, a number to the next zone, a sign at the next island with a price, a tracker such as "Level 10: 6/10."

### 3.5 Window 45–60 s: a gift and a taste of premium

- Give a free wheel spin, a short boost, or a free use of a premium item. The transcript: "Give before you ask." The principle is reciprocity (Cialdini): people feel an obligation to return a gift.
- When the boost runs out, the player remembers how fast everything was. The transcript calls this a "taste of premium," the moment the player might pay. This only works if the boost is clearly time-limited and the player can see that it ended.
- The free trial in the source is a minigun for 30 seconds with a buy button beside it. Use that pattern carefully, and read the ethics rules in `04-rewards-and-wow.md` before copying it, especially for under-13 audiences.
- Do not put the gift in the same second as a purchase prompt. The gift must stand alone.

## 4. Minute 1 to minute 10

| Window | Focus | Gate before moving on |
|---|---|---|
| 1 to 2 min | Goal and "how to grow" are known. Friction-free, the player is already hooked. | The player can say what the goal is. The transcript says devs give this 30 s to 2 min. |
| 2 to 5 min | Core loop repeats. First upgrade is affordable. | First upgrade affordable within 5 minutes. |
| End of tutorial | Daily reward. At most one group prompt, if needed. | Nothing else in a pop-up. |
| 5 to 10 min | Contextual tips fire on actions. UI appears as it is needed. | Each tip is triggered by a player action, not a timer. |

Rules for this stretch:

- After the tutorial is complete, do not add a new popup for each new system. The transcript's pop-up example (daily reward, starter pack, join group in quick succession) leads people to close pop-ups on autopilot.
- Keep the core loop to the first thing the player repeats. In the transcript's Catch and Tame example, the player catches a pet, places it in a pen, buys paint, buys decor and then pauses. The second lasso comes about a minute later, once the player has the cash. That pause is the design: the player learns the first mechanic before the next one arrives.
- Do not explain systems that are 30 minutes to an hour away, such as rebirth or a skill tree. The player forgets by then. The first five minutes should be simple, not the whole game.

## 5. End-of-tutorial placement

- Daily rewards go after the tutorial, not at join. The transcript cites Cut a Gem as the example to copy.
- "Join the group" is fine at the end of onboarding. Out of nowhere, on join, it is annoying. Ask once, with a clear reason, and never on a loop.
- Offers to buy go after onboarding, and never in the middle of a round.
- One pop-up at most, and only the most important one. The transcript's rule: once a player closes the first, they will not click the second.

Default: zero pop-ups during the first minute, then one pop-up at the end of the tutorial, and nothing else until the player has done something on their own.

## 6. The progress bar starts partly full

- When the tutorial ends, start the progress bar at 25 to 30%, not zero. The transcript: "Zero feels like a mountain."
- Principle: the endowed progress effect (Nunes and Drèze, 2006). In their car-wash card study, customers given a card with two of ten stamps already filled completed the card more often than customers given an empty card with eight stamps to fill. The effect rests on the sense that the task is already partly done.
- The 25 to 30% figure is the speaker's default. The study supports the principle, not that exact number. Recommend an A/B test on the starting value before treating 25 to 30% as proven for a given game.

## 7. The six D1 killers

These are things that must not be in the first minute. Check each one in the audit.

| Killer | What it looks like | Check | Fix |
|---|---|---|---|
| 1. An intro you cannot skip | Cutscene or logo the player must sit through | Can the player move in the first second? | Spawn in the world. If a cutscene is kept, apply section 8.1. |
| 2. A shop in the first 30 seconds | Shop or store opens before the first reward | Is a buy prompt visible before second 30? | Hide the shop until the first reward; explain it on a trigger (see section 4). |
| 3. Walls of text | Long tutorial text, paragraphs in a box | Count the words on the first three screens. | Replace text with a world object, a sign with a picture, or a short line in the middle of the screen. |
| 4. A long walk to the fun | The first goal is far from spawn | Measure time-to-first-goal on a phone. | Move the goal closer or the spawn closer. |
| 5. Lag on join | Long loading or low frame rate on join | Check join time and frame rate on a cheap phone. | Profile and cut assets; see the performance rules in `01-metrics-and-algorithm.md`. The transcript calls this the worst of the six. |
| 6. Asking for things at the door | "Like the game?", "join the group", "2x money for 9 Robux" at spawn | Count the prompts on join. Zero is ideal. | Move every ask to after the first reward. |

Bounce-window cross-check: a lag or pop-up problem usually shows up in the first 60 seconds. A text, goal or "why" problem usually shows up between minute one and minute three. Use this to decide which killer to look at first.

## 8. Spawn placement and camera rules

These are checks for Claude to apply to any spawn setup. Verify each in Studio and on a phone, not only in the editor.

- **SpawnLocation facing.** Orient the SpawnLocation so the character spawns facing the first goal. Test in a playtest: the orientation is easy to get wrong and only a real spawn shows it.
- **Distance to the first goal.** Keep the first goal visible from spawn and reachable within a few seconds. Measure the time-to-first-goal on a phone, not on the developer's machine.
- **Camera direction.** The camera should look along the path the player must take. A camera that starts somewhere else makes the player turn around and search.
- **No menus, logos or loading screens beyond necessity.** If a loading screen is needed, keep it short and move the player into the world as soon as the minimum is loaded. The transcript's rule: no logo and no cutscene in the first five seconds.
- **ReplicatedFirst minimal.** The ReplicatedFirst script runs before the rest of the game loads and is the place to replace the default loading screen. Keep it tiny: no heavy requires, no asset preloading that is not needed for the first screen. Anything heavy there delays the spawn.
- **Free the camera and cursor from the first second.** The transcript describes a PvP game where the camera was locked on join and the unlock toggle was hidden in the bottom-right corner, which the speaker called the game's biggest problem.
- **Auto-equip the first tool.** The transcript's egg example: the egg equips itself, because even equipping by hand is friction.

### 8.1 Opening cutscene: default and conditions

This is the one point where the speaker's experience and the speaker's own evidence disagree in weight. The transcript says: "This is where devs really disagree."

- Default: spawn in the world with no cutscene. The first five seconds have no logo, no cutscene and no dialogue.
- The case for a cutscene, from the transcript: one game (Become an Animal) cut bounce from about 21% to 15% after adding an opening cutscene. This is one game's result, with no control, and the transcript gives no other numbers for the cutscene case.
- If a cutscene is kept, it must meet all of these: it is short, it has a skip button, it states the goal or the stakes, it ends with the player taking an action, and it does not spoil the game. The transcript's examples of good hooks are a single curious line ("Don't open the freezer") and a host character. Its bad example is a first cutscene that shows every future weapon.
- A cutscene can replace an explanation. The transcript's example: the camera flies to the enemy flag while the text says "capture their flag and bring it back." Without it, players spent a minute and a half to two minutes finding the goal.
- Do not use a cutscene to hide lag. If players leave during a cutscene, check performance first. The transcript: "A cutscene isn't a magic pill."
- Test any cutscene with an A/B experiment, not by intuition. Use Roblox in-experience experiments, which need a config key created in Creator Hub first and run for 14 to 60 days (see `01-metrics-and-algorithm.md`).

## 9. Five-box timeline template

Claude fills this in for a game. One row per window. Every row must name a concrete player action and a concrete reward. An empty cell is a gap in the design, and a gap is the first thing to fix.

| Time window | What the player does | What the player gets | How it is taught | How measured (funnel step) |
|---|---|---|---|---|
| 0 to 10 s | [spawn facing the goal, then the core verb] | [immediate feedback] | [world, cause and effect, no text] | [step 1: joined; step 2: first core action] |
| 10 to 30 s | [first full loop of the core verb] | [first reward; title promise delivered] | [the reward itself shows the cause] | [step 3: first reward received] |
| 30 to 60 s | [walks to the next goal] | [next goal visible, close; gift] | [visible goal in the world] | [step 4: next goal seen (if measurable), step 5: gift claimed] |
| 1 to 2 min | [repeats or extends the loop] | [first upgrade visible or affordable] | [contextual tip on the first relevant action] | [step 6: first upgrade bought] |
| 2 to 5 min | [repeats the loop with a new variant or item] | [first upgrade affordable; progress bar at 25 to 30%] | [contextual tip on trigger] | [step 7: first upgrade affordable; step 8: first tutorial complete] |

Filling rules:

- Keep each "How measured" cell to a funnel step the game will actually log. Use the step names from `01-metrics-and-algorithm.md` where they apply.
- Use only the windows that exist. A game that ends its tutorial at minute 2 should not invent a row for minute 5.
- Add a sixth row for minutes 5 to 10 when the game has contextual tips that need measuring.
- If a row has no "how is it taught" entry, the player is expected to guess. Mark it as a gap.

## 10. Worked examples (illustrative designs)

The four timelines below are illustrative designs made to show the template. They are not descriptions of any shipped game, and the window lengths are defaults, not measured results.

### 10.1 Pet or egg simulator (illustrative: "Hatch Heroes")

| Window | Player does | Player gets | Taught by | Funnel step |
|---|---|---|---|---|
| 0 to 5 s | Spawns facing a glowing egg in sight, a short walk away. | Visible target. | The glowing egg in the world. No text. | Joined |
| 5 to 10 s | Walks into the egg, which cracks open. | Immediate feedback: the egg reacts. | Cause and effect. | Core action |
| 10 to 30 s | Hatches the egg. | A first pet, auto-equipped, with a "New pet discovered" banner. | The banner and the pet itself. | First reward |
| 30 to 45 s | Sees a second egg in the distance, with its price on a sign. | A goal that looks close. | Sign with a picture and price. | Goal seen |
| 45 to 60 s | Receives a free spin on a wheel. | A small bonus egg or coins. | Wheel shown without a shop next to it. | Gift claimed |
| 1 to 5 min | Hatches more eggs and sells coins for the first upgrade. | First upgrade affordable within 5 minutes. | Contextual tip when the player first has 1,000 coins. | First upgrade bought |
| 5 to 10 min | Opens the shop after the first trigger. | Shop explained, not shown at the start. | Tip on the first unaffordable item. | Shop opened |

### 10.2 Tycoon (illustrative: "Lemonade Empire")

| Window | Player does | Player gets | Taught by | Funnel step |
|---|---|---|---|---|
| 0 to 5 s | Spawns at the stand, facing the counter. A customer walks up. | Visible customer. | Customer walking in the world. | Joined |
| 5 to 10 s | Serves the first customer. | Immediate coin pop-up. | The customer's request bubble with a picture. | Core action |
| 10 to 30 s | Completes the first sale. | First coins and a number pop-up. | Cause and effect (drink to coins). | First sale |
| 30 to 45 s | Sees the second stand, with a price and a progress marker. | A goal that looks close: second stand in about 10 minutes at the default pace. | Stand placed near spawn. | Goal seen |
| 45 to 60 s | Gets a free 60-second double-coin boost. | Taste of premium, time-limited. | Boost timer in the world. | Gift claimed |
| 1 to 2 min | Buys the first upgrade. | Upgrade affordable. | Tip when the player first has the money. | First upgrade bought |
| 2 to 5 min | Hires the first helper. | Passive income. | Tip on first sale count. | First helper hired |

Note: the buy menu stays hidden until the first sale. A tycoon that opens a shop at second 5 is the "shop in the first 30 seconds" killer.

### 10.3 Obby (illustrative: "Sweat Tower Obby")

| Window | Player does | Player gets | Taught by | Funnel step |
|---|---|---|---|---|
| 0 to 5 s | Spawns on the start platform, facing the first jump, with a safe path. | Visible route. | Platform layout and a visible target. | Joined |
| 5 to 10 s | Makes the first jump. | Immediate success feedback. | Cause and effect. | Core action |
| 10 to 30 s | Reaches the first checkpoint. | First reward: a coin burst and a name tag. | The checkpoint glows. | First checkpoint |
| 30 to 45 s | Sees the next stage, with a height marker. | A goal that looks close. | Height marker in the world. | Goal seen |
| 45 to 60 s | Gets a free speed coil for one stage. | Taste of premium. | Coil appears on the route. | Gift claimed |
| 1 to 5 min | Clears two or three stages with the difficulty ramping up. | Stage progress. | Ramp in the stage design, not in text. | Stage 2 reached |

Note: the transcript's sweaty-obby case is the anti-pattern here. The designer made the start hard because they were good at it. Set the first stage by new-player ability, measured on new accounts, not by the designer's.

### 10.4 Steal or heist style (illustrative: "Steal the Crown")

| Window | Player does | Player gets | Taught by | Funnel step |
|---|---|---|---|---|
| 0 to 5 s | Spawns near a display of loot, facing the first target. | Visible target. | Display and glow. | Joined |
| 5 to 10 s | Steals the first item. | Immediate feedback and a "stolen" banner. | Hold prompt matches the input required. | Core action |
| 10 to 30 s | Escapes with the item. | First cash and a number pop-up. | Cause and effect. | First steal completed |
| 30 to 45 s | Sees the next target, close, with a price tag. | A goal that looks close. | Price tag on the target. | Goal seen |
| 45 to 60 s | Gets a free getaway boost. | Taste of premium. | Boost in the HUD. | Gift claimed |
| 1 to 2 min | Sells the first loot. | Cash to buy the first tool. | Fence shown in the world. | First sale |
| 2 to 5 min | Buys the first tool. | Faster steal. | Tip on the first unaffordable tool. | First tool bought |

Note: the transcript's prompt-mismatch case applies here. If the prompt says "press" but the action needs a hold, a kid reads the game as broken. The prompt must match the input.

## 11. Common mistakes

- Designing the timeline before measuring bounce and the first-session curve. The timeline then fixes the wrong window.
- Treating the timeline windows as measured optima. They are defaults. Say so, and test.
- Putting the core verb after a tutorial. A player who has to finish a walkthrough before the core verb has not been shown the game.
- Putting "why" after the first reward. The transcript puts "why" in the first 90 seconds, while the player is still hooked.
- Adding a second pop-up because the first one worked. The second one drives the player away.
- Shipping the shop before the first reward. The transcript's killer number 2.
- Copying a reward schedule from a successful game without measuring its cadence in your own game.
- Using the designer's skill as the difficulty benchmark. Use new accounts on phones.
- Quoting the under-13 figure as exact or as "verified players." Use the corrected form in section 2.

## 12. Disagreements and the default Claude should use

| Question | Where developers disagree | Default | Deviate when |
|---|---|---|---|
| How soon must the goal be explained? | 30 seconds to 2 minutes (transcript) | Goal visible by 30 s; explained by 2 min at the latest. | The goal is hard to show in the world. Then explain in a short line by the first minute. |
| Repeat the same action twice? | Some say repetition cements the lesson; others say asking the player to repeat is too much (transcript) | Do not repeat a new mechanic inside the first minute. | The second repetition is the mechanic's own cementing step and the player has clearly learned it. Test it. |
| Show the whole game in the first minute? | Some show everything; the transcript's view is one mechanic at a time | Show one mechanic per window. | The game is a fast, simple sim where the whole loop is one screen. |
| Intro cutscene | Some say a short cutscene sets stakes; others say any intro is an ad | Spawn in the world (section 8.1). | The cutscene is short, skippable, explains why, and ends with a player action. A/B test it. |

## Output Claude should produce

When applying this file to a game, Claude writes back to the developer:

1. The five-box timeline (or six rows, if needed), filled in for the game with a concrete action, reward, teaching method and funnel step in every cell. Gaps are marked as gaps.
2. A list of violated rules, each with the window it sits in and the fix. Include the six D1 killers, the spawn checks and the pop-up count.
3. The measurement plan: which bounce window to watch, which funnel steps to add, and which device filter to turn on.
4. The baseline and the one hypothesis to test first, with the date of the baseline and a note if it falls before or after October 12, 2026.
5. A clear statement of which numbers in the plan are defaults and which are measured.
