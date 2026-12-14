# One Mechanic at a Time

When to read this: when the user asks how many things to teach in the first minutes, how to order a tutorial, when to show a tip, or why new players are overwhelmed or stop after a single action.

## Why this file exists

The source's most common first-minute problem after text is overload: "everything at once." A new player who meets many buttons, currencies and menus in the first minute does not learn any of them. The source's supermarket analogy makes the point: a good store puts three kinds of cereal on the shelf, not fifteen, because with fifteen the shopper picks nothing.

The research notes give the formal basis. Iyengar and Lepper's jam study (2000) offered shoppers either 24 jams or 6. The 6-jam display converted about ten times better. This is the choice overload (paradox of choice) effect. The cereal example in the source is an analogy for this effect, not evidence on its own. When you cite the effect to a developer, cite the jam study, and do not claim a specific cereal count was tested.

The rest of this file turns that effect into a teaching order: one mechanic, one button, one goal at a time, with the rest offered when the player needs it.

## Rule 1: One mechanic, one button, one goal per step

Each tutorial step teaches exactly one thing.

- One mechanic: a single verb or system (plant, sell, hatch, equip, fly).
- One button or input: the step asks for one input the player must use, not a choice between several.
- One goal: the step has one visible outcome that tells the player they succeeded.

Check each step against this list. If a step needs two of any of the three, split it. The source's example: opening the gear shop, buying a bat, and closing the shop is three steps, not one. The same rule that splits funnel steps also splits teaching steps.

Do not stack goals. A step that says "collect the coin and open the shop and equip the hat" is three steps, and the player will do none of them well.

## Rule 2: Completion rate is not the win

Many developers try to speed through the tutorial to raise its completion rate. The source's warning: "a completion rate isn't a win." A player who clicked through every step and still does not care has finished the tutorial and has learned nothing they will use.

- Measure whether the player performs the core loop unaided after the tutorial ends. Count players who do the first core action without a tip in the first few minutes.
- Treat tutorial completion as a diagnostic. A high completion rate is "nothing to flex about yet" (the source's phrase). A low completion rate is a real signal, because it means players are stuck or leaving.
- Do not add steps to a tutorial to raise its completion. Add steps only when a funnel shows a drop that the step addresses (Rule 11).

The source's Be a Termite example shows why this matters. Only 26% finished the tutorial. The cause was a step that made the player stand still while digging something out, which removed their agency. Fixing that step, not rushing players through more steps, was the solution.

## Rule 3: Teach the core loop, then set them free

The source gives a formula from a hit-game creator:

1. Get the thing (how to obtain the first item, crop, pet, or egg).
2. Make money from the thing (how to turn it into currency).
3. Work up to more things (how to spend that currency on the next upgrade or item).
4. Set them free.

This is the whole first-minute teaching job. Everything outside these four steps is either later (Rule 7) or unnecessary.

Apply the formula as follows:

- Step 1 must happen in the first 30 seconds (the first-reward timing in the first-minute timeline). The player should get the first thing before they learn anything about money.
- Step 2 should happen by about the first minute and a half. The player should see the first coin, sale, or reward.
- Step 3 should be reachable within the first five minutes. The first upgrade should be affordable by then, and the player should see it.
- Step 4 means the tutorial ends. Stop teaching, remove the step tracker, and let the player play. Do not keep a tutorial overlay open after step 3.

## Rule 4: Do not switch context; let them feel each upgrade

A new mechanic should be learned in place. Do not teach a new power while the player is still learning the last one.

The source's example is Do Not Knock. The player gets a new power, a gauntlet, and the game immediately shoves an egg at them. The new power and the next lesson arrive together, so neither lands. The source's rule: teach the first upgrade, let the player feel its effect, then teach the next thing.

Practical rules:

- After granting a new power or upgrade, pause the tutorial long enough for the effect to be seen and felt. Show the change (a visible speed trail, a bigger effect, a louder result).
- Do not start the next instruction in the same second as the reward. Let the reward finish.
- Keep the old mechanic available while teaching the new one. Do not take away the player's current tool to make room for a new lesson.
- Do not combine "use the new power" and "buy the next item" in one step.

## Rule 5: Pace new mechanics

Pace matters as much as order. The source's gold standard for pacing is Catch and Tame. The second lasso does not appear right away. It appears about a minute later, once the player has the cash to buy it. The developer's point: the player gets time to actually learn the first mechanic before a second one arrives.

The common mistake the source names is jumping to the next step before the current mechanic has sunk in.

Default pacing rule (a default, not from the source): do not introduce a new mechanic until the player has used the previous one unaided at least once. Use a gap, measured in play time or in gained currency, before the next mechanic is offered. Choose the gap from the game's own loop. The source's Catch and Tame example is about one minute with a cash condition attached, and the speaker's Pet Simulator example (playtime rewards at 2 minutes, 3, 4, 10, 30 and an hour) is about spacing rewards, not tutorial steps. Neither is a fixed number to copy.

## Rule 6: Repetition, where developers disagree

The source reports a disagreement. Some developers say repeating an action cements the lesson. Others say asking the player to do the same thing twice in a row is too much.

Default: do not gate the tutorial on the player repeating a tutorial action. A single guided use, followed by the natural loop, is the baseline. The source supports natural repetition: from about minute 2 to 5, the player repeats the core loop on their own, and the design should allow that without new prompts.

Deviate from the default when:

- The funnel shows the player failing the action on the first try (for example, a step with a large drop-off after the first attempt). Add one more guided use, with the same cues, in the same place.
- The action is short and low-stakes and the repeat happens in a different spot or context (a second sale at a different stall). The lesson then teaches a skill, not a repeat.

Do not deviate when:

- The second use would be a required step that the player must complete before progressing. That is the "asking you to sell twice in a row" the source warns against.
- The repetition is a repeat of the tutorial text for the same action. Use the world, not more text.

Record which case applies and why. Both sides of this disagreement are the developer's call; Claude's job is to name which side the funnel data supports.

## Rule 7: Use contextual tutorials

Everything that is not in the core loop belongs in a contextual tutorial. The source's analogy is GPS: it does not read out all twenty turns at the start, it says "turn right" when you reach the turn. Teach the player at the moment they need the information.

The Roblox onboarding guidance (create.roblox.com onboarding techniques) names three patterns that fit this approach:

- **Contextual (just-in-time) tutorials.** Triggered by the player's first interaction with a feature or zone.
- **Timed hints.** Shown only if the player is stuck for a set number of seconds, so skilled players are not slowed.
- **Persistent visual elements.** Stay on screen until the step is done, for example a directional trail or beam to the goal.

The design principle to name when explaining this: the tip waits for the moment of need. A tip that fires before the player has any reason to care is noise, and noise is what players tune out.

## Rule 8: Trigger design

Choose the trigger for each tip from the list below. Prefer event-based triggers.

**Event-based triggers.** Fire when the player does or achieves something.

- First 1,000 coins: teach upgrades (from the Magic Fly for Eggs change described in the source).
- Plot filled for the first time: teach plot expansion.
- Can afford an item: nudge the player to buy it (Catch and Tame's "you have enough cash now" prompt for the second lasso).
- First entry into a new zone: teach that zone's interaction.
- First pet or first item obtained: teach what it does.

**Timed hints.** Fire when the player has made no progress for N seconds. Pick N for the specific step; a starting value to test, not a number from the source, is 10 to 15 seconds for a single action, then adjust from funnel data. Do not use timed hints during the first core step in a way that interrupts a player who is already acting.

**Session-level timers.** Use only when a fixed time window matters. The source's example: a drop in the funnel at 2:30 is found by timing the tutorial and checking what happens at that second.

**Trigger rules that apply to all tips:**

- **Show-once persistence.** Each tip shows once per player. Save a flag in player data when it fires and never show it again, including on later sessions. Use the game's data layer and follow the roblox-datastores skill for safe saves; flags stored only in memory will show the tip again after a rejoin.
- **Cooldowns.** If a tip type can fire many times, set a cooldown so the player is not interrupted repeatedly in one session.
- **Never during combat or an active threat.** Do not show a tip while the player is in combat, being hit, or in a timed event. The source's Defend the Bunker advice (let the threat wait while the player reads) is the reasoning.
- **Reward and tip separation.** A tip may point to a reward. The reward itself is granted and validated on the server (see the roblox-security skill). The tip is UI only.
- **One tip at a time.** Queue tips. Do not show two at once.

## Rule 9: Apply the Magic Fly for Eggs changes

The speaker's own game changed its onboarding in three ways. Use them as a worked example of the approach.

1. **Pre-owned first item.** The new player's first item is already in their inventory. Previously the player had to visit the shop first, which was an extra step before the core loop.
2. **Shop explained later.** The shop is taught when the player actually needs it, about five minutes in, rather than at the start.
3. **Auto-equip.** The egg equips itself, as in Steal an Egg. The source's point: even equipping an item by hand is friction.

Each change removes a step from the first minute and moves the explanation to the moment of need. Ask the developer to apply the same test to each step in their tutorial: is the step needed to reach the first reward? If not, remove it from the first minute.

## Rule 10: Catch and Tame as the gold standard

The source calls Catch and Tame's contextual tutorials among the best around. Describe its flow to the developer as a model:

1. A new-player server, so the player is not matched against veterans during onboarding.
2. Equip the lasso and catch something.
3. "New pet discovered." The moment is marked on screen.
4. The pet follows the player.
5. Put the pet in the pen.
6. Paint shop, decor, and food are introduced in turn as the player needs them.
7. The tutorial ends.
8. A pause. The player plays freely.
9. When the player can afford the second lasso for 1,000 coins, a nudge appears: "Hey, you have enough cash now. You can buy this."

Notice what the flow does: one mechanic per beat, a reward at each step, a gap before the next lesson, and a trigger on affordability for the purchase. Use this sequence as the template when asked to design a tutorial for a collection or catch game.

## Rule 11: Do not teach what the player will not need for 30 to 60 minutes

Do not explain features that the player will not reach for half an hour or more, such as rebirth or a skill tree. The source's reasoning: by the time the player gets there, they will have forgotten the explanation.

- Bee Swarm Simulator is the source's example. The player starts with a flower field and a shovel. Bees with abilities come hours later. The first five minutes should be simple, not the whole game.
- Cut a Gem has many systems (gear, totems, displays, decor). Not all of them belong in the tutorial. The source's point: kids are not dumb; let them explore.
- Do not reveal the full game in the first 30 seconds. A player who knows everything has no reason to return. The source's Animal Farm example: an ascend button left unexplained, so the player knows it exists and does not need to know more yet.

Rule of thumb: if the feature is not reachable in the first five minutes, it is not in the first-minute tutorial. Surface it with a trigger when the player is close to reaching it.

## Rule 12: Funnel before tip

Do not add a tip because it seems useful. Add it when a funnel shows a drop that the tip addresses. The source's example: in a game with quests, first check how many players claimed their first quest reward. If there is a big drop, add the tip. If not, the tip is noise.

Process:

1. Define the funnel steps (one per tutorial step, one per trigger).
2. Check the drop between each step.
3. Find the largest drop in the first minutes.
4. Propose one tip for that step only.
5. Measure the change over a day, then keep or roll back.

This connects to the source's broader rule: fix one metric at a time. Until bounce improves, focus only on bounce. Use Experiments (create the config key in Creator Hub first, then run an in-experience experiment for 14 to 60 days) to compare the tip against no tip when the drop is large enough to matter.

## Tutorial step triage

Use this template for every tutorial step. Fill one row per step.

| Step | Needed in first minute? | Trigger if later | Measurement |
| --- | --- | --- | --- |
| Name the step in one line (verb and object) | Yes or no. If yes, it is core. If no, it moves to a trigger. | The event that makes the step relevant (for example, "coins reach 1,000"). Leave blank if core. | The funnel event name and the step number, or the custom event for triggers. |

Decision rules for the triage:

- A step is core only if the player cannot reach the first reward, or the next core step, without it.
- A step is a trigger if it can wait until the player is near the feature.
- A step is removed if it teaches something needed only after 30 to 60 minutes.
- A step with no measurement is not a step. Add a funnel event or remove the step.

### Worked example: a 10-step linear tutorial split into 3 core steps and 7 triggers

This example is illustrative. The game and steps are hypothetical, not from the source. The original tutorial is a sequence of text boxes, one per step, which the triage converts.

| Step | Needed in first minute? | Trigger if later | Measurement |
| --- | --- | --- | --- |
| 1. Plant a seed in the plot. | Yes. Core C1 "get the thing." Plot glows from spawn; seed visibly sprouts. | Not applicable (core). | Onboarding funnel step 1, "planted." |
| 2. Open the backpack and look at your items. | No. Opens once the first item is in the backpack. | Event: first item enters the backpack. | Custom event "trigger_backpack_first_open," once per player. |
| 3. Wait for the seed to grow. | No. The growth is visible in the world; a hint appears only if the player stands still. | Timed hint: no progress for a set number of seconds near the plot after planting. | Custom event "trigger_growth_hint," once per player; compare hint shown vs. next core step. |
| 4. Walk to the sell stand. | No. Shown only if the player is far from the stand after a harvest. | Event: harvest completed and player is far from the stand; the trigger shows a beam, not text. | Custom event "trigger_stand_beam," once per player. |
| 5. Sell the crop. | Yes. Core C2 "make money." Coin pop-up and counter change on sale. | Not applicable (core). | Onboarding funnel step 2, "first sale." |
| 6. Open the shop. | No. Opened when coins reach the cheapest shop price. | Event: coins reach the cheapest shop item's price. | Custom event "trigger_shop_affordable," once per player. |
| 7. Buy a watering can. | No. Shown on the first shop open, as a highlight on the cheapest affordable item. | Event: first shop open. | Custom event "trigger_shop_first_open," once per player. |
| 8. Find the egg pen. | No. Taught when the player first enters the pen zone. | Event: first entry into the pen zone. | Custom event "trigger_pen_zone," once per player. |
| 9. Buy the first upgrade. | Yes. Core C3 "work up." Upgrade station visible from spawn; affordable within five minutes by reward pacing. | Not applicable (core). | Onboarding funnel step 3, "first upgrade bought." |
| 10. Expand your plot. | No. Taught when the plot is full for the first time. | Event: plot full. | Custom event "trigger_plot_full," once per player. |

Result: 3 core steps (C1 plant and harvest, C2 sell, C3 buy first upgrade) and 7 triggers. Steps 2, 3, 4, 6, 7, 8 and 10 each have an event, a timed hint, or a beam as their trigger.

Measurement notes:

- Core steps use the ordered onboarding funnel (AnalyticsService:LogOnboardingFunnelStepEvent), called once the step completes. Each step is logged once per player.
- Trigger events use custom events. Keep custom field values bounded: do not put user IDs or timestamps in custom fields. The research notes flag cardinality limits.
- If a trigger fires and the player does the step within a short window, the trigger worked. If the player never does the step, the trigger is in the wrong place or too early.

## Common mistakes

- Teaching several mechanics in one step, or several buttons at once.
- Judging the tutorial by its completion rate alone.
- Showing a new power in the same second as the next lesson.
- Introducing the second use of a mechanic immediately, rather than after a gap.
- Gating progress on repeating a tutorial action twice in a row.
- Explaining the shop, rebirth, skill tree or any feature 30 to 60 minutes away.
- Adding a tip without a funnel drop to justify it.
- Showing tips in combat, during an active threat, or on every session when the flag was never saved.
- Storing show-once flags only in memory.
- Granting a tip's reward from the client without server validation.
- Treating the speaker's single-game changes (Magic Fly for Eggs, Catch and Tame, Bee Swarm) as proven rules.

## Output Claude should produce

When applying this file to a developer's tutorial, produce:

1. The triage table for the current tutorial: every step, with the needed-in-first-minute decision, the trigger for each non-core step, and the measurement for each.
2. The core loop for the game in the formula form: get the thing, make money, work up, set free. Name the first reward, the first sale, and the first upgrade, with the second at which each should appear.
3. A list of triggers grouped by type: event-based, timed hints, and any session timers. For each, the condition, the show-once flag name, and the cooldown.
4. Any step that should be removed because it teaches a feature 30 to 60 minutes away.
5. A funnel plan: which drop to check first, which tip (if any) to add in response, and the measurement window.
6. Where the developer's data does not support a change, say so and recommend no change.

Keep the output short. Name the step, the trigger and the measurement for each item. Mark which claims are from the source, which are from the research notes, and which are Claude's defaults, so the developer knows what to verify.
