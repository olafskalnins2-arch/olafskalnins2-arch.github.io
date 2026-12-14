# Diagnosis: why new players leave, and how to find the cause

When to read this: read it when a developer's first-session bounce is high, when a first-minute drop shows up in Engagement or funnels, when a game's first impression needs an audit, or when a developer asks "why do players leave my game in the first minute?". Also read it before recommending any fix to the start of a game, so the fix matches the actual leave reason.

Read `01-metrics-and-algorithm.md` first for the metric definitions. This file assumes you know what the two bounce windows mean.

## 1. The working model

Players leave a game in the first minutes for one of a small set of reasons. The reasons are different in kind:

- Some are technical: lag, slow joining, memory crashes.
- Some are about trust: the game does not match its title, icon or thumbnail.
- Some are about the first screen: pop-ups, clutter, a startling moment.
- Some are about teaching: text walls, too much at once, a tutorial that asks for the impossible, a missing "why" or "what".
- Some are about pacing: a long walk to the first reward, a first upgrade that is far away.
- Some are about other players: new players beaten at once by veterans.

Rule for Claude: never recommend a general "improve the tutorial" fix before you have identified which reason applies. A tutorial rewrite does not fix lag, and a performance fix does not fix a broken promise. Match the fix to the reason.

## 2. The twelve leave reasons

The transcript lists twelve reasons. Each entry below gives the symptom, how to detect it (an analytics signal and a manual test), the fix, and the example from the transcript. Examples are the speaker's, from games he cites, and are not verified.

### Reason 1: The game breaks its promise

- Symptom: the player clicks because of the thumbnail, icon or title, then leaves within seconds. The speaker describes it as "crab-flavored chips and the bag has plain croutons".
- How to detect:
  - Analytics: a high PTR together with a high under-60-second bounce is the signature to check first. The research notes do not state this as a Roblox rule. It is the reasoning the transcript implies, and it is a good first check.
  - Manual: run the promise-match audit (section 5 of this file). Compare the icon and title with the first ten seconds of play on a fresh account.
- Fix: make the packaging match the game, or make the start match the packaging. Do not keep both mismatched. If the game is genuinely not what the title says, change the title. Do not promise a feature the game does not deliver on the first screen.
- Examples from the transcript:
  - Heat Incremental: the icon is about heat, but the player joins into the same grassy field as every other simulator.
  - Goblin Farm: the title says farm, and the game is not a farm.
  - A "mysterious game" title with a clone of another game inside.

### Reason 2: The game lags

- Symptom: the phone heats up, joining takes 10 to 15 seconds, the screen runs at about 15 frames per second. The speaker's position: the player will not stay, whatever the tutorial says.
- How to detect:
  - Analytics: under-60-second bounce concentrated on low-end devices when funnels or bounce are split by platform and device.
  - Manual: join on the cheapest Android phone the team can get (section 4). Time the join and watch the frame rate.
- Fix: run the performance triage procedure (section 4). Fix the largest cost first, then re-measure on the same device.
- Example: Asylum Life, which had a long lag problem on low-end phones that onboarding changes could not fix (section 6).

### Reason 3: Pop-ups at the door

- Symptom: the player joins and is met by several panels: daily reward, starter pack, join the group. The speaker counted about 20 UI elements on screen in one game at join.
- How to detect:
  - Analytics: a funnel step for "first pop-up closed", then a drop at the next pop-up. The transcript's estimate is that one overloaded daily-rewards pop-up costs about 7% of players, from a funnel estimate. Treat this as a single game's estimate.
  - Manual: join on a fresh account and count every element that appears in the first 30 seconds.
- Fix: no pop-ups on join. One pop-up at most, and it must be the most important one. Move offers, daily rewards and group prompts to after the onboarding.
- Examples: the transcript's kid who joins and gets daily reward, starter pack, then join group, and leaves on the second pop-up. The speaker's comment: people close pop-ups on autopilot because they have learned that pop-ups are ads.

### Reason 4: Walls of text

- Symptom: a tutorial of many paragraphs, often with a developer avatar popping up in a corner. The speaker's example is a tutorial that runs to about 15 paragraphs.
- How to detect:
  - Analytics: a low tutorial completion rate, with a drop at the first text-heavy step. Use small funnel steps (step 8 of the procedure in section 9 explains how).
  - Manual: the text-off test. Remove the text from the tutorial, have someone who has not seen the game play through it, and ask them afterward what they were supposed to do. If they cannot say, the tutorial does not work without words.
- Fix: teach by doing, not by reading. The transcript's rule: "a corridor teaches direction better than a sentence". If text is unavoidable, put it in the middle of the screen next to the action, short, and only for the one step it explains. Do not put it in a small corner the player never looks at.
- Examples: Spawn a Sword, where a guide greets the player and promises two minutes of instruction before they can do anything. The speaker's fix is to let the first step be rolling a sword.

### Reason 5: Everything at once

- Symptom: the player is shown several buttons, systems and rules in the same moment, and cannot tell which matters. The transcript's example is a player who spent five minutes not knowing what a "test" button meant.
- How to detect:
  - Analytics: long gaps between funnel steps in the first session, or a large drop at a step that introduces several things.
  - Manual: ask a tester, after the first two minutes, to name the three things they were told to do. If they name more than one or two, the start is overloaded.
- Fix: one mechanic, one button, one goal per stretch of play. The transcript's supermarket analogy: a good shop has three kinds of cereal, not fifteen, because with fifteen the shopper picks nothing. Teach the core loop first. Introduce other systems later, when the player needs them (contextual tips, triggered by the player's action).
- Example: the "test" button in one game, which was unexplained for five minutes.

### Reason 6: No idea why they are doing this

- Symptom: the player performs the tutorial steps because they are told to, and does not care about the outcome. The speaker: "the kid just presses buttons because he was told to".
- How to detect:
  - Analytics: tutorial steps completed but a low rate of the first upgrade, return or second action. This is a weak signal alone, so pair it with the manual test.
  - Manual: at about 90 seconds, ask the tester "why are you doing this?" If the answer is "because it told me to", the why is missing.
- Fix: show the reason in the first 90 seconds. The speaker's examples: a rare item visible above the player that they want, or a stake that makes the task matter. Give the player a stake or a villain. Tie the first action to a visible result the player wants.
- Examples: 99 Nights in the Forest explains in the intro that the player should explore and gather. A similar game did not, and the speaker says a player could reach day three without leaving camp because they never saw a reason to go. Run It, a game based on a TikTok trend, explained how to play but not why, so the speaker calls it "a contextless void". Even trend-based games need context.

### Reason 7: No idea what they are working towards

- Symptom: the player does not know what the next goal is or how to get closer. The transcript says this should be clear within 30 seconds to a minute.
- How to detect:
  - Analytics: a drop between the first reward and the next visible step, or no step after the first reward.
  - Manual: ask a tester at 60 seconds "what are you trying to do next?" If they cannot answer, the goal is not visible.
- Fix: make a goal visible within 30 to 60 seconds. Options from the transcript, in order of the speaker's preference:
  - Growth in the world itself, for example a character that grows as the player feeds it.
  - Something the player wants, placed in front of them, for example other players' large pets walking the map.
  - A number to the next zone, for example the speed needed to go further.
  - The next area placed close to the start, with a sign saying what it costs to unlock.
  - A goal inside the tutorial: "save up 9,000 for the collector".
  - A tracker on screen, for example "train until level 10: 6/10".
  - A long-term unlock shown as a building or a place, rather than as a multiplier.
- Do not reveal everything. The transcript's rule: if the whole game is shown in 30 seconds, there is no reason to come back. Show that something exists and leave some of it unexplained. Examples given: an ascend button that is not explained in the tutorial, and a question mark on wave 10 in one game.
- Examples: My Hungry Giant (a giant that grows with feeding), Steal an Egg (other players' large pets in view), +1 Keyboard Escape (a speed number to the next zone), Cats vs Dogs (a question mark on wave 10).

### Reason 8: A small thing reads as broken

- Symptom: a small gap in the interface makes a child, or any new player, decide the game is broken. The transcript's examples:
  - After death, the player must re-equip their fists before they can punch. The player taps, nothing happens, and they decide the game is broken.
  - An item the player just rolled goes quietly into the backpack, and the game says nothing.
  - The prompt says "press", but the crate needs a hold.
- How to detect:
  - Analytics: a drop on a step that is an action the game does not confirm, such as "item rolled" followed by no "item equipped".
  - Manual: on a phone, perform each common action once: roll, die, pick up, use. Note any action that gives no visible result, and any prompt whose verb does not match the input.
- Fix: automate small friction. The transcript suggests automatically re-equipping after death, and an "equip best" button. Give visible feedback when an item is obtained. Match the prompt verb to the actual input: if the input is a hold, the prompt must say hold.
- Example: the transcript's "Where's my cool sword I just rolled?" comment, which describes a player who could not find an item they had just obtained.

### Reason 9: The tutorial asks for the impossible

- Symptom: the tutorial asks the player to buy something they cannot afford, or to stand still while a long action runs. The transcript's examples: "buy this pickaxe" with insufficient money, and a forced stand-still step.
- How to detect:
  - Analytics: a funnel drop on the purchase step, or a low tutorial completion rate. In one case cited in the transcript, Be a Termite had 26% tutorial completion because of a forced stand-still step.
  - Manual: play the tutorial with starting resources only. Note any step you cannot complete as written.
- Fix: make every tutorial step achievable with what the player has. Give the first item rather than asking for money. Remove forced waiting. If a wait is needed, make the player's action during the wait meaningful, and keep it short. The transcript's principle is to avoid removing the player's agency.
- Example: Be a Termite, where the player is made to stand still while digging something out. The speaker's comment: the player loses agency and gets impatient.

### Reason 10: The long walk to the fun

- Symptom: the first meaningful action is far away, or the first reward is expensive. The transcript's examples: a first delivery run that is too long, and a first upgrade that costs 12,000.
- How to detect:
  - Analytics: funnel steps that show a long gap before the first reward, and a drop before the first reward is claimed.
  - Manual: time how long it takes from join to the first reward on a fresh account. Use the timer method in the transcript: if there is a drop at about two and a half minutes, time the tutorial to see what happens at 2:30.
- Fix: put the first reward within the first 30 seconds where possible, shorten the first route, and make the first meaningful upgrade affordable within about five minutes. The 30-second and five-minute targets are the speaker's design rules, not Roblox guidance. Label them that way.
- Examples: a game where the first upgrade costs 12,000; a game where the first delivery is too long; a cookie game that quickly gives a new cookie and a first egg, which the speaker cites as good onboarding pacing.

### Reason 11: A shock on join

- Symptom: a jumpscare, a loud sound, or an early death in the first seconds makes the player leave. The transcript's examples: a jumpscare at the start of one game, and a player dying in the first five seconds to a loud sound in another.
- How to detect:
  - Analytics: a spike in under-60-second bounce that is not explained by device or performance.
  - Manual: join with sound on and watch the first 10 seconds, noting any startle.
- Fix: no jumpscare and no loud startle in the first minute. The first death should not come from something the player could not see coming. Keep the opening calm and readable.
- Example: the two transcript cases above. Neither is a measured result.

### Reason 12: The new player gets beaten up right away

- Symptom: new players are eliminated, killed or outclassed in the first match or lobby by experienced players. The transcript describes a lobby that becomes one more arena where veterans beat the newcomers.
- How to detect:
  - Analytics: a drop in first-session playtime or a high under-60-second bounce in a PvP game, with a split by new player versus returning. Custom events for first-match eliminations can help, but keep the custom fields bounded (no user IDs or timestamps), because cardinality limits apply.
  - Manual: create a fresh account and play the first match. Note whether the first match feels fair.
- Fix, in the order the transcript describes:
  1. First match against bots. The transcript's example: every opponent in one first match is a bot.
  2. A one-on-one first fight against a giant bot, so the player wins first.
  3. Real opponents after that.
  4. Matchmaking and new-player servers, so new players are not mixed with veterans from the start.
  5. After the first win, give the player something to buy, at least one cheaper item.
- The transcript also describes .io games starting players with about 50 bots that are replaced over time by real people. This is one developer's description of common practice, not a Roblox rule.

## 3. The 102-games audit (speaker's numbers)

The speaker says he audited 102 games. The numbers below are his. The method is not published, so treat them as a context sample, not a statistic.

- 53 of 102 games had at least one first-minutes problem (overload, text, a broken tutorial, or pop-ups).
- 69 of 102 had at least one problem once unclear goals were added. The transcript describes this as two-thirds.
- 5 of 102 games had almost no notes. The speaker calls this the exception.

How Claude should use these numbers:

- Say that one developer audited 102 games and reports that most had at least one first-minutes problem. Do not state it as a fact about Roblox games in general.
- Use the audit to set expectations. A developer's game having at least one problem is normal, not a sign of failure.
- Do not invent a percentage for a specific category of problem. The audit numbers do not break down the 53 or the 69 by reason.

## 4. Performance triage

Use this procedure when the under-60-second bounce is high, when the join is slow, when the device split shows low-end phones are much worse, or when a developer reports lag. Skip steps that do not apply, but record what you skipped.

### Step 1: Confirm the device split

- Check whether bounce or first-session retention is worse on mobile, and within mobile, on the lowest-end devices.
- Check funnels by platform and device. Creator Analytics lets you break funnels down by platform and device.
- If there is no device split, ask for it. Without one, you cannot tell whether the problem is performance.

### Step 2: Test on a cheap Android phone

- Use the cheapest Android phone the team can access. The transcript's reference class is the Samsung Galaxy A04 or A05. The transcript's reasoning is that these are closer to what most mobile players have than a new flagship or an older iPhone.
- The transcript says most of the mobile audience plays on devices like this. Treat this as a reasonable default, not a measured figure.
- If the team has no such phone, borrow one or use a device at the same price class. Record the device model in the notes.

### Step 3: Measure join time and frame rate

- Start a stopwatch when the player taps Play. Stop it when the character can move and the screen is usable.
- Note the join time in seconds on the cheap phone. The transcript's problem example is 10 to 15 seconds. Use that as a red flag, not a target. Set the target with the developer based on their game.
- Watch the frame rate by eye, and note the moments it drops, especially at join, when the first UI appears, and when the first effect plays. The transcript's example is about 15 frames per second on a cheap phone.

### Step 4: Read the Roblox performance overlay

- Press Ctrl+Shift+F2 in the Roblox client on Windows or Mac. This shows a performance stats overlay that includes draw calls and memory.
- The overlay is limited on mobile. Use it on desktop to read the numbers, and use the mobile profiler in step 5 on the device.
- Record draw calls and memory at join and after the first minute.

### Step 5: Use the MicroProfiler

- On Windows or Mac, press Ctrl+F6 (Cmd+F6 on Mac) to open the MicroProfiler.
- On mobile, turn on MicroProfiler in the settings, then view it from a browser on the same network, at the device's IP address and port as shown by the client.
- Look for long frames at join and in the first minute. Note which code or asset loads cause them.

### Step 6: Check the performance budget

- The official Roblox design guidance, as summarized in the research notes: target fewer than 1,000 draw calls and fewer than 1,000,000 triangles on the baseline device in cluttered areas.
- If the count is over budget, reduce it: reuse meshes and textures, combine meshes where it makes sense (combining reduces draw calls), and remove geometry the player cannot see.
- Use the official budget as a reference. Do not invent a stricter target and present it as official.

### Step 7: Check memory and out-of-memory crashes

- Low-end mobile devices have severe memory limits. When memory is exceeded, the client can crash. A crash on join appears as a bounce, so check it.
- Look at memory at join and after the first minute. A memory level that climbs steadily during the first minute suggests a leak or too many loaded assets.
- Check large textures and high-resolution assets in the first area a player sees.

### Step 8: Find unused assets

- Audit the place for assets that are not used in the first minutes: skins, cosmetics, event items and old content.
- The Asylum Life case in section 6 found gigabytes of unused assets. Removing them cut the lag that drove players away.
- Removing unused assets is cheap compared with rebuilding the onboarding, so do it early in a performance investigation.

### Step 9: Check StreamingEnabled

- Check whether the place uses StreamingEnabled (the setting on the Workspace). Streaming loads parts of a large map as the player moves, which lowers the memory footprint.
- Enabling it is not free. Test the join with it on. Check that the player's spawn area is loaded before the player can move, so they do not spawn into empty space or a stall.
- Test the join with streaming both on and off on the cheap phone, and keep the setting that gives the better first minute.

### Step 10: Check what blocks the join

- List everything that must load before the player can move: UI, assets, data, and effects.
- Remove or defer anything that is not needed for the first action. A join that waits on a large UI or a data call that could come later is a common source of slow joins.
- The Luau implementation details for deferring work are in `11-luau-implementation.md`.

### Step 11: Compare fixes fairly

- When comparing performance before and after a fix, set the graphics quality to a manual level in both runs. Automatic quality changes lighting, shadows and draw distance, so an automatic-quality comparison can show a difference that is not from your change.
- Test each change on the same device, with the same level, in the same network conditions.
- Re-measure first-session bounce over a window after the fix (see file 01 for how to read it).

## 5. Promise-match audit

Use this procedure whenever PTR is low, or whenever PTR is high but under-60-second bounce is also high. The audit checks whether the packaging matches the first ten seconds.

### Step 1: Write down the three packaging promises

- Title: write one sentence for what it says the player will do.
- Thumbnail: write one sentence for what it shows the player doing or seeing.
- Icon: write one sentence for what the main object or action is.

### Step 2: Record the first ten seconds

- On a fresh account, join and record the first ten seconds of the screen. Use a phone if the game is primarily mobile.
- Write one sentence for what the player actually does in those ten seconds, and one for what the player sees.

### Step 3: Check the three links

For each packaging item, mark one of three results:

- Match: the first ten seconds include the verb or object the packaging promises.
- Partial: the promise shows up but only after ten seconds, or only after a long walk.
- Mismatch: the promise does not appear in the first minute.

Specific questions:

- Does the first ten seconds include the core verb from the title? In the transcript's examples, Steal a Brainrot has the steal on the first spawn and Grow a Garden has planting right away.
- Does the main object from the icon appear within the first minute?
- Does the genre match the first screen? A game shown with a farm icon and a grassy field is a match. A game named a farm that is not one is a mismatch.

### Step 4: Decide which side to change

- If the game is good and the start matches the core loop, change the packaging to describe the start accurately.
- If the packaging describes what the game is about, change the start so the promise shows up earlier. Move the core verb into the first ten seconds.
- If the game does not do what the title says, change the title. Do not keep a title that the game does not deliver.

### Step 5: Read the result together with the numbers

- High PTR, high under-60-second bounce, and a mismatch is the strongest sign of a broken promise.
- Low PTR with a match on all three packaging items suggests the packaging is not what pulls players in. Check how the packaging looks against similar games in the Home context.

## 6. Case: Asylum Life (one developer's report)

Label this as one developer's report. Not a rule.

What happened, as the speaker reports it:

- New players dropped off at random points in the first session, in steps of seven to eight percent.
- The team redid the onboarding several times, following the usual approach. Nothing helped.
- An engineer then found gigabytes of unused assets, including skins, cosmetics and event items.
- On low-end phones, the game lagged so badly that players quit.
- After cleanup, D1 went from 7% to 11%.
- Average player counts over the following month went from about 2,000 to 8,000.
- Daily revenue more than tripled, without a new feature.

What this case teaches, as a diagnostic lesson:

- A drop at random points, not at a specific tutorial step, pointed away from onboarding. Use this as a heuristic from one case: a drop that does not line up with a tutorial step should trigger a performance check before more onboarding work.
- Check performance even when the drop looks like onboarding. The timing map in section 7 can mislead.
- Unused assets can be a larger cost than the tutorial. Check them in the first performance pass.

Do not claim that a cleanup will produce the same result for another game.

## 7. Time-of-exit diagnostic map

The transcript gives this heuristic for reading when players leave. It is the speaker's method, not a Roblox rule. It is useful for a first guess.

| Exit timing | Most likely area | Check first | Examples from the transcript |
|---|---|---|---|
| Sharp drop in the first 60 seconds | Performance, loading, a broken promise, or a shock on join | Join time and frame rate on a cheap phone; promise-match audit; the first five seconds for startling content | Lag, 10 to 15 second joins, a jumpscare, a death to a loud sound in the first five seconds |
| Drop in the first few minutes, but not the first minute (about 1 to 3 minutes) | Onboarding: the player did not know what to do | Funnels with small steps; the tutorial step where the drop is largest; the text-off test | Walls of text, everything at once, a purchase the player cannot afford, a forced stand-still, pop-ups |
| Good first session, but bad D1 and playtime | The core loop or a reason to return | Core loop pacing; first reward; the second repetition of the core action | Players who did not find the loop fun enough to return |

Rules for Claude:

- Read the two bounce windows (under 60 seconds, and 61 to 180 seconds) against this map. The map lines up with those windows, so use them directly.
- Treat the map as a starting hypothesis. The Asylum Life case shows that a drop which looks like onboarding can be performance. Always check performance on a cheap phone before deciding a drop is onboarding.
- A drop at a random point, rather than at a tutorial step, is a reason to check performance first.
- Where the exit timing and the device split disagree, believe the device split. If low-end phones leave early and high-end phones do not, the cause is technical until shown otherwise.

## 8. Disagreements between developers

- Pop-ups: the speaker says "one pop-up, the most important one, and zero is ideal". Default: zero on join, at most one in the first minutes, and the group prompt only after onboarding. Deviate only if the developer has data showing a specific pop-up helps the first session.
- Revealing the game: the speaker says not everything should be explained in the first 30 seconds. Some developers prefer to explain every mechanic early. Default: show the goal and the first action early, and hold back the depth of the systems. Deviate if a playtest shows that players are confused by a hidden system.
- Fix order: some developers rewrite the tutorial first. Default: performance and the broken-promise check come before any tutorial rewrite, because they are cheaper to test and they explain the largest sub-60-second exits. Deviate only if the device split shows no performance gap.

## 9. Procedure: diagnose a bounce problem

Follow these steps in order. Stop when you have a single well-supported hypothesis, then apply the output format.

1. Confirm the data.
   - Get PTR, both bounce windows, D1, and the date range.
   - Check whether the date range crosses October 12, 2026 and split the data if it does (file 01).
   - If numbers are missing, ask the developer for a screenshot of the relevant Analytics tab with the date range visible.
2. Match the pattern.
   - Low PTR with acceptable bounce: go to the promise-match audit (section 5).
   - High under-60-second bounce: go to the time-of-exit map (section 7) and the performance triage (section 4).
   - High 61-to-180-second bounce with acceptable under-60-second bounce: go to the onboarding checks in step 5.
   - Acceptable bounce with low D1: this is a core loop problem; the performance and onboarding checks are less likely to help.
3. Split by device.
   - Compare bounce and funnels across platforms and devices.
   - If the weakest device is much worse, run the performance triage on that device first.
4. Run the performance triage if the join is slow, the frame rate is low, the under-60-second bounce is high, or low-end devices are much worse. Record the device model, join time in seconds, draw calls, memory and the MicroProfiler findings.
5. Run the promise-match audit if PTR is low, or if PTR is high and under-60-second bounce is high.
6. Count the start. On a fresh account on a phone, count:
   - Pop-ups on join and in the first three minutes.
   - Text blocks in the tutorial and their word count.
   - UI elements visible at the first join.
   - Any step that requires money the player does not yet have.
   - Any forced stand-still step.
   - Any startling moment in the first minute.
7. Walk the first three minutes. Use a fresh account on a phone with the sound off and a stopwatch. Note every second where you are unsure what to do. Then let a young tester play without help and stay quiet. The full playtest method is covered elsewhere in this skill.
8. Build funnels with small steps. The first step is always "joined". Each later step is one action. Find the largest drop. If the developer has no funnel, help them set one up with the onboarding funnel calls described in `11-luau-implementation.md`. Those calls log one event per player per step, so step names must stay consistent.
9. Map findings to the twelve reasons (section 2). Rank them by likely impact on the drop you are chasing, and by cost. Cheap fixes come first: remove pop-ups, fix mismatched prompts, remove unused assets. Then performance. Then restructure the tutorial.
10. Choose one hypothesis and one change. Write down the metric, the window, and the expected direction. Run the change on the same device and quality level where you can.
11. Check for confounds before you conclude anything: the October 12 measurement change, an impression surge that changed the audience (PTR dips are expected), and the platform mix.
12. If the first-minute fixes are done and D1 is still poor, move to the core loop. Do not keep rewriting the first minute.

## Common mistakes

- Recommending a tutorial rewrite before checking performance, the promise, and pop-ups.
- Treating a sub-60-second exit as an onboarding problem.
- Treating a random-point drop as an onboarding problem without a performance check.
- Testing only on a high-end phone or a desktop.
- Reading the Roblox performance overlay on mobile as complete. It is limited there.
- Comparing performance before and after a change without setting a manual quality level.
- Setting a stricter performance budget and calling it official.
- Presenting the 102-game audit, the Asylum Life numbers or the Clean Your ASMR numbers as general facts.
- Asking a developer to add a tutorial step for every mechanic in the first minute.
- Telling a developer to remove all tutorial text without first running the text-off test.
- Calling a game a broken-promise case without running the first-ten-seconds check.
- Forgetting that a child, or any player on a small screen, reads a small gap as a bug.

## Output Claude should produce

When applying this file, write back to the developer in this order:

1. The data used: PTR, both bounce windows, D1, date range, and whether the range was split at October 12, 2026.
2. The pattern matched and the time-of-exit area it points to.
3. The device split, and whether the weakest device is much worse.
4. The reasons found, each tied to a numbered leave reason from section 2 and to a specific observation, such as "two pop-ups on join" or "join took about 12 seconds on the cheapest phone". Do not list reasons you did not observe.
5. The performance measurements, if run: device model, join time in seconds, draw calls, memory, and the MicroProfiler notes.
6. The promise-match result for each packaging item: match, partial or mismatch.
7. One hypothesis, one change, the metric it should move, the window to measure, and the direction expected.
8. Anything you could not check, and what the developer needs to provide.
9. Any speaker or single-game example you cite, labeled as one developer's account.
