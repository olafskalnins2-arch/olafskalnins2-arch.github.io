# Arrows, UI, pop-ups and devices in the first minute

When to read this: read when designing or auditing guidance arrows and beams, highlights, camera hints, screen dimming, UI reveal order, pop-ups, first-PvP onboarding, or platform support (mobile, console, sound off, cursor and camera control). Read it before writing any code that shows a prompt in the first five minutes of play.

## Sources and confidence

- Speaker claims in this file are one developer's experience from specific games. Label them as anecdotes when you repeat them to the user. They are not rules.
- Verified platform split (research notes, Roblox 2024 annual report): about 80% of users on mobile, about 17% on PC, about 3% on console. The speaker's "around 80% on phones" matches this, but he gave no source.
- The speaker's "about a quarter of Magic Fly for Eggs players are on console" is one game. It does not contradict the 3% platform figure; it shows that a single game can differ far from the platform average. Default to the developer's own device split, never to either number.
- The "about 7% of players lost to one overloaded daily-rewards pop-up" figure is a funnel estimate from one game. Repeat it as an estimate, not a benchmark.
- Where the speaker says to put an arrow on every goal and also to point the camera instead of using an arrow, both appear in the transcript. The default below resolves that conflict (section 1 and section 2).

## 1. Guidance arrows and beams

Arrows reduce first-session leaving when the player does not know where to go. Roblox's onboarding guidance describes persistent visual elements, such as directional trails or beams to the goal, that stay on screen until the step is done. Use that pattern as the base, and apply these rules.

- Put a guidance marker on the goal of every step in the first minutes that is not already on screen. Why: the player should never have to search for what to do next.
- Point only at goals the player can reach. In one game the arrow pointed at a table that was already taken, and the arrow broke when the player turned around. Before showing a marker, check that the target is free, walkable, unlocked and inside the play area.
- Never point through walls. A straight arrow that crosses a wall sends the player to a dead end. Use pathfinding to build the route, then draw the route (see the breadcrumb rule below).
- Show the zone, not the object. Draw a ring, a floor zone or a sign over the area the player must reach. Do not cover the object with a billboard, because the billboard hides the thing the player is trying to read.
- Point at the main action, never at a paid boost, a shop item or a gamepass. The arrow is for progress, not for sales.
- Remove the marker when the step is complete. Clear it on completion and on the next step. A marker that survives its step is the "arrow that never goes away" failure.
- Keep the marker valid when the camera turns. A world-anchored marker stays correct; a screen-only arrow can point the wrong way after a camera spin. Test by spinning the camera 180 degrees and checking that the marker still points at the goal.

### Breadcrumb path

When the route bends, draw breadcrumbs along the computed path rather than one straight beam.

- Compute the route with PathfindingService (CreatePath, ComputeAsync, GetWaypoints). Check the path status before drawing. If the status is not success, fall back to a zone marker and a camera hint instead of drawing a broken route.
- Draw the breadcrumbs with Beam instances between Attachment objects placed at the waypoints, or with small parts. Keep the beam visible from the player's position, not only at the goal.
- Recompute the route when the player leaves the drawn path by a clear margin, or when the goal moves. Do not recompute every frame.
- The route is display only. It must never decide game state. Anything that matters (step complete, reward, unlock) is checked on the server by the server, not by the path.

### Timed hints versus permanent arrows

Roblox's onboarding guidance also describes timed hints, which appear only when the player has been stuck for a set time, so skilled players are not slowed down.

- Default: show a persistent marker for the first new mechanic and its first goal. For later steps, use a timed hint that appears after the player has been idle for a set time near the goal.
- Choose the idle time by testing, not by guessing. Record how long players stand still on the step (see the funnel and timer rules in file 10).
- Deviate to a permanent marker when the step is the only thing the first minute asks for and the player has no other goal in sight.

## 2. Camera hints

Before a new object or zone appears, move the camera to it briefly.

- The order: focus the camera on the object, show it, name it. This matches the speaker's rule for Domino Incremental.
- Return control to the player right after the object has been seen. Do not hold the camera on the object while the player is trying to walk.
- Use the camera hint for a new object that is in view or close. Use an arrow for a goal that is far away or off screen. The camera covers "look at this new thing"; the arrow covers "go there".
- Never lock the camera from the first second. In one PvP game the camera was locked on join and the toggle was hidden in a corner, which the speaker calls the game's biggest problem.

## 3. Highlights

- Highlight only the next correct control. Use a Highlight instance on the target object in the world, or a UIStroke glow on the single button in the UI.
- Show one highlight at a time in the first minute. Several glowing buttons read as noise. Research notes cite choice overload (Iyengar and Lepper's jam study: 24 options converted worse than 6) as the basis for fewer options.
- Never highlight a control the step tells the player not to press, such as a paid boost or a store button.
- Remove the highlight on press, not on a timer. A highlight that stays after the press teaches the player that the glow means nothing.

## 4. Screen darkening

Developers disagree here. The transcript reports two approaches: some games darken the screen on every step, others darken only when the player must press something in the UI.

- Default: do not darken the world for steps the player completes by walking or collecting. Darken or dim the rest of the UI only when the player must choose or press a UI control and the rest of the screen competes for attention.
- Deviate to darkening on every step only when a playtest shows players missing the highlighted control on a busy screen, and only with a test comparing the two approaches.
- For a real A/B test of darkening, use the Experiments tooling (file 10 covers the method).

## 5. Pause threats while the player reads

A threat that keeps moving while the player reads a menu punishes the reading. In Defend the Bunker, the zombies should stop while the player works out the tech tree.

- Any moment that asks the player to read or choose (a tech tree, a tutorial card, a choice) pauses the threat, the spawn timer and the enemy movement. Resume on close.
- Make the pause a server state, for example a per-player tutorial hold flag checked by the server before it moves or spawns enemies. A client-only freeze can be bypassed, and the server could still hurt the player during the pause.
- If the threat affects every player in the server, a per-player hold does not work. In that case, move new players to a separate new-player server, or delay the threat until the player closes the menu.

## 6. UI reveal order

The speaker calls Sell Lemons the best onboarding he has seen, and that game shows no UI at all during the tutorial. Grow a Garden shows three buttons at the top when the player joins and nothing else. My Animal Farm reveals UI in steps: roll the first egg, hatch the egg, then upgrades. These are three different examples, and they do not all agree. The default below fits all three.

- Default: show only the controls the first step needs. For a step that needs none, show none.
- Never show a shop item, an offer or a currency purchase at the door. The speaker's example is a "2x money for 9 Robux" button at the entrance. The transcript lists offers before onboarding among the first-minute killers; the research notes do not verify that claim, so treat it as the speaker's position.
- Reveal each control on the step that uses it. Use the table below.

| Control | When it appears | Why |
| --- | --- | --- |
| World prompt at the first goal | Immediately on spawn | The player's first action is in the world |
| Main action button (if the mechanic uses one) | At the step that uses it | Teaches by doing |
| Top bar buttons (inventory, rewards) | After the first reward | Shows the next layer only when there is something to put in it |
| Shop and offers | After onboarding is complete, between rounds | Speaker's position: offers belong after onboarding and not in the middle of a round |
| Upgrade menus | After the player can afford the first upgrade | Makes the menu relevant |

- Count the visible UI elements on join. The transcript describes one game with about 20 UI elements on screen when the player joined, which it links to leaving. Aim for the step-one set only.

## 7. Pop-ups

Pop-ups are the single most common self-inflicted loss in the first minute, according to the speaker's audit of 102 games (53 had at least one first-minutes problem, and pop-ups were one of the listed causes).

Facts to use, with their status:

- The second pop-up loses players. The speaker observed that players leave on the second pop-up. Anecdote, consistent with the audit.
- One overloaded daily-rewards pop-up cost about 7% of players. Funnel estimate, one game.
- About four pop-ups in another game were "not really helping", with a modest estimate. Anecdote.
- Players close pop-ups on autopilot because they have learned that pop-ups are ads. Even a tutorial placed in a pop-up is not read. Use this as the reason to avoid pop-up tutorials entirely.

### Rules

- Zero pop-ups on join is the target. One is the maximum. Count them on a fresh account (file 10 covers the protocol).
- Do not open any pop-up in the first 60 seconds of play. The bounce windows in file 01 cover the first 60 and the next two minutes, so the first minute is the most sensitive.
- Daily rewards come after the tutorial, not at the door. Cut a Gem does this, and the speaker says every developer should take note.
- The group prompt ("join the group") appears once, at the end of onboarding, and never on join. Out of nowhere it is annoying; at the end of onboarding it is acceptable.
- Offers (starter packs, sales, boosts) come only after onboarding is complete and never in the middle of a round.
- Never put tutorial instructions inside a pop-up. Use in-world hints or a small on-screen card next to the action.

### Pop-up queue policy

Claude should implement a queue, not individual pop-up calls scattered through the code. The queue enforces the rules above in one place. Describe it in the code as a design, and implement it in the code the developer uses (see 11-luau-implementation.md for code).

Each request carries: an id, a category, a priority, an earliest-allowed time, an expiry time, and conditions (onboarding complete, in a round, already seen).

| Category | Examples | Priority | Blocked when |
| --- | --- | --- | --- |
| System | Data failed to load, teleport failed, must reconnect | Highest | Never blocked; keep it non-blocking where possible |
| Tutorial hint | In-world hint, small card next to the action | High | Never a full modal; never during a threat pause if it would hide the threat |
| Reward | Daily reward, first-win reward | Medium | Before onboarding complete; during a round; in the first minute |
| Social | Group prompt, friend prompt | Low | Not on join; only once in the player's lifetime; only at the end of onboarding |
| Offer | Starter pack, sale, boost | Lowest | Before onboarding complete; during a round; in the first session before the first win |

Queue rules:

1. Show at most one modal at a time.
2. Enforce the join limit: no more than one non-system modal during the first session's first minute. Default to zero if the developer has no reason for one.
3. Hold every request while the player is walking to a goal, in a countdown, in combat or in a round. Expire requests after their window passes; do not show stale prompts.
4. Merge requests with the same reason. Two reward prompts for the same reward become one.
5. Never show a request the player has already dismissed in the same session.
6. Log each request as shown, closed, or expired. Track how many players leave within 60 seconds of a pop-up showing. Use the close-then-leave rate as the health check.
7. Expose the limits as named constants so the developer can tune them. The numbers above are defaults for the developer to test, not measured optima.

## 8. Devices: what the data shows

- The platform split from the 2024 annual report is about 80% mobile, 17% PC, 3% console (research notes). Use this as the default prior for a new game, but always check the developer's own split in analytics, because the split varies by game.
- The speaker's console examples are game-specific. Magic Fly for Eggs: about a quarter of players on console, and an onboarding that did not feel intuitive there. Fixing it raised D1. Clean Your ASMR: 76% finished the tutorial on average, but about 30% on console. A single device filter found the bug.
- Rule: when any platform shows a clearly lower step completion or a clear drop, treat it as a bug until proven otherwise. Check the controls, the UI layout and the input prompts on that platform before changing the design.
- Rule: check the device split before deciding what to build for. A game with 25% console players cannot ignore console. A game with 3% console players still must not be broken on console.

## 9. Mobile checklist

Check each item on a real phone, not only in Studio's emulator.

- Touch targets: make every tappable control at least 44 points (Apple Human Interface Guidelines) or 48 density-independent pixels (Material guidance). These are common platform guidelines, not Roblox rules. Use the larger value when in doubt.
- Thumb zone: keep the primary action within easy thumb reach, in the lower part of the screen. Keep critical controls away from the top corners, where Roblox's top bar buttons sit.
- Safe area: set the ScreenGui's ScreenInsets property to a value that keeps UI out of notches and the top bar. Check the current API reference for the value that fits the layout. Test on a device with a notch.
- No hover-only information. Tooltips and labels that only appear on mouse hover never appear on touch. Put the information on the control, or behind a tap.
- Controls that fly or steer: the speaker says flying on a phone was too clunky at first in Magic Fly for Eggs, and that this likely cost players. Test the control scheme with a thumb on a phone for one minute. Stop and redesign if a player cannot tell where to tap.
- Performance on a cheap phone: a first-minute drop is often performance, not onboarding (file 01 covers the diagnosis). Test the first minute on a low-end Android device, not only on the developer's phone.

## 10. Console checklist

- Gamepad focus: when a menu or a first-step prompt opens, set GuiService.SelectedObject to the default button. Without it, a gamepad player sees nothing selected.
- Navigation order: set NextSelectionLeft, NextSelectionRight, NextSelectionUp and NextSelectionDown on each navigable GuiObject so focus moves in a predictable order.
- Button glyphs: show the glyph that matches the player's current input. Use UserInputService:GetImageForKeyCode for the key image and UserInputService:GetLastInputType to pick between keyboard and controller prompts. Never hardcode "Press E" on a console-capable game.
- No mouse-only interactions. Drag-only sliders, right-click-only actions and hover-only tooltips fail on console.
- Test the first minute with a gamepad. A tutorial that only works with a mouse looks fine to a developer on PC and fails on console.
- Use the device filter in funnels (file 10) to compare console and PC completion. A gap is a bug until proven otherwise.

## 11. Sound-off players

Some players play with the sound off, and a hint that exists only as a sound never reaches them.

- Every audio cue needs a visual equivalent. A reward chime needs a visible pop or icon. A "your pet is hungry" sound needs a visible icon above the pet.
- Test the first minute with sound off. The Jimmy protocol in file 10 begins with sound off for this reason.
- Do not rely on sound alone for a warning. A sound with no visual is a bug for the sound-off player.

## 12. Friction you can automate

Automate friction whose only purpose is a required setup step.

- Re-equip the tool after death. The speaker's example: a kid taps the screen after death, nothing happens, and the kid decides the game is broken.
- Provide an "equip best" action. Do not make the player compare items to find the best one in the first minutes.
- Equip the first item automatically. In Steal an Egg, the egg equips itself. The speaker's point: even equipping by hand is friction.
- Do not automate a choice the player should learn, such as which upgrade to buy first.
- Make the prompt match the input. The speaker's example: the prompt says press, but the crate needs a hold. Fix the prompt, not only the mechanic.
- Show where a new item went. An item that quietly goes to the backpack with no message reads as a missing item. Show an animation or message to the inventory.
- Free the camera and the cursor. Do not lock them on join (see section 2).

## 13. First PvP match

- Bots first. In Draw Spells, the first match's opponents are all bots, which the speaker says is how it should be. In Grow or Get Eaten, the first fight is one-on-one against a giant bot. Anecdotes from two games.
- Then real players, through new-player servers or matchmaking. The speaker's point: without them, veterans defeat new players. A new player's first real opponent should be similar in skill.
- In .io games the speaker says players usually start with about 50 bots that get replaced by real players over time. This is a general claim from one developer, not a verified rule. The reason it matters: an empty server is a worse first minute than a bot-filled one. Default to bot backfill when the server would otherwise be almost empty, and remove bots as real players join.
- After the first win, offer one cheaper purchase, such as a cheaper skin. Do not show the offer before the win.

## Common mistakes

- Pointing an arrow at a goal the player cannot reach, or one that is already occupied.
- Drawing a straight beam through walls instead of computing a route.
- Leaving a marker up after its step is done.
- Covering the object with a billboard instead of marking the zone around it.
- Highlighting a paid boost or a shop button during onboarding.
- Locking the camera or hiding the cursor toggle on join.
- Showing a shop, offer or daily reward before the first win.
- Stacking several pop-ups on join, then calling the first one "the onboarding".
- Putting tutorial text inside a pop-up.
- Hover-only tooltips and drag-only controls on a game with console players.
- Testing mobile and console only in the emulator.
- Making a sound the only cue for an event.
- Trusting the speaker's percentages as the developer's own numbers.
- Making the threat keep moving while the player reads a menu.
- Deciding the platform split from an anecdote instead of the developer's own analytics.

## Output Claude should produce

When applying this file to a developer's game, Claude writes back:

1. A table of every first-minute prompt, with its trigger, category, priority and whether it is blocked by a round, an onboarding state or a threat pause.
2. The pop-up count on a fresh join, with a target of zero and a maximum of one, and a list of the pop-ups that break those limits.
3. An arrow and beam audit: each marker, its target, whether the target is reachable and occupied, whether the route is computed, and when it is removed.
4. A UI reveal list: which controls show at which step, and which appear before the first reward (which should be none unless the developer can justify them).
5. A device checklist result for mobile (touch sizes, thumb zones, safe area, hover-only items, control scheme) and console (gamepad focus, navigation order, glyphs, mouse-only items), marked pass, fail or not tested, with a reason for each not-tested item.
6. A sound-off check: every audio cue with its visual equivalent.
7. A list of automatable frictions and the ones to keep manual.
8. A note on the device split, taken from the developer's own analytics, with the platform gaps flagged as bugs until checked.
9. A short, prioritized fix list, one change per item, each with the step it affects and the metric to watch (file 10 covers measurement).
