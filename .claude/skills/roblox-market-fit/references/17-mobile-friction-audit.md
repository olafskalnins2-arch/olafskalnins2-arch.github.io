# Mobile friction audit: finding the small costs that add up

When to read this: read when auditing a Roblox game's controls, menus, shop or upgrade screens, inventory, travel, or repeated actions for phone and tablet players; when a developer says "it feels like a chore" or "people quit in the middle"; when a game's average session is short but its core loop is fine; or before any metadata or thumbnail work promises a smooth experience on phones. This file covers friction in the play itself. For the first five minutes specifically, read `/home/user/olafskalnins2-arch.github.io/.claude/skills/roblox-first-minute/references/09-arrows-ui-popups-devices.md` (mobile checklist in section 9, device data in section 8, automatable friction in section 12) and `10-measurement-and-jimmy-test.md` (the silent-observation protocol). Do not repeat those checks in your critique; cite them by filename and section.

## Sources and confidence

- The core idea, "death by a thousand cuts", comes from the speaker in `source-transcript-2.md` (section 4). It is a general claim from one producer's experience. Label it [speaker] when you repeat it.
- The speaker's figure that about 80% of Roblox players are on mobile is an anecdote in the transcript. It is consistent with the platform split in the research notes (about 80% mobile, 17% PC, 3% console, from the Roblox 2024 annual report, as cited in first-minute file 09 section 8). Use it as a prior for a new game. Always replace it with the developer's own device split from analytics before making a decision.
- The speaker says many developers have never played their own game on a phone or tablet. That is an anecdote. It is still a useful check: ask the developer when they last played a full session on a phone, and label the answer [user].
- Interaction-cost models (the Keystroke-Level Model of Card, Moran and Newell, 1980) and Fitts's law (time to hit a target grows with distance and shrinks with target size) are established human-computer interaction work. Use them to reason about taps and seconds. Do not treat the numbers they produce as measurements of a specific game.
- Touch target sizes (44 points in Apple's Human Interface Guidelines, 48 density-independent pixels in Material guidance) are common platform guidelines. They are not Roblox rules. Use them as the default floor and say so in your critique.
- Think-aloud testing and the "five users" heuristic (Nielsen and Landauer, 1993) are standard usability practice. The five-user figure assumes problems are roughly equally findable by each user, which is often not true. Use five as a practical minimum per device class, not as a guarantee.

## 1. Death by a thousand cuts

### 1.1 What friction is

Define friction as any tap, wait, walk, read, or decision that does not serve the fun. Sort every cost the player pays into one of these eight types:

| Type | Example in a Roblox game |
|---|---|
| Tap | Each press needed to complete one action |
| Wait | Loading, cooldown, travel time, a timer with nothing to do |
| Walk | Distance between the places the core loop requires |
| Read | Text the player must parse before they can act |
| Decide | A choice that has no meaning to the player (which of 12 near-identical items, which of 3 identical buttons) |
| Search | Finding an item, a button, a menu, or the next step |
| Confirm | A dialog asking for permission on an action that is cheap and reversible |
| Recover | Fixing a state the game broke or hid (a tool gone after death, a purchase that did nothing visible) |

Rule: when you find a cost, name its type. A "Walk" cost is fixed by a map or travel change. A "Read" cost is fixed by a label or a layout change. A "Confirm" cost is fixed by removing the dialog. Naming the type keeps the fix specific.

### 1.2 Why small costs compound

- One friction is not enough to make a player leave. Ten frictions on the same loop make every session feel like work. The speaker's example is a single removed friction (a buy-max button) that he says improved the experience; ten frictions in a row is his picture of a game that becomes "a chore and isn't fun" [speaker].
- Frictions multiply with frequency. A one-second cost paid once per session is trivial. The same cost paid 200 times in a session is over three minutes of pure waiting or tapping. Always multiply cost by how often the action happens.
- Mobile makes each cost larger. Smaller screens, thumb reach, and the lack of a keyboard or mouse turn a click that takes a fraction of a second on PC into a multi-step reach on a phone. Fitts's law explains the mechanism: smaller and farther targets take longer and produce more mis-taps.
- Friction is hard to see from inside the team. The developer knows where every button is, so the second tap feels fast. Use a new player, not the developer, to find cost. Section 5 covers the protocol.

### 1.3 The phone-first principle

- Design and test the core loop on the phone first. Scale up for PC and tablet, not the other way round. A design that works on a phone almost always works on larger screens, but the reverse is not true.
- Treat a phone failure in the core loop as a severity-high finding even if PC analytics look healthy. A game's PC players can hide a phone problem in the averages.
- When the device split is unknown, assume the phone is the main device and ask for the split. Do not tell the developer that "most players are on phones" without evidence from their own data.

## 2. The Friction Log method

Build a Friction Log before proposing any fix. Do not propose UI changes from intuition alone.

### 2.1 Step 1: list the frequent actions

List every action the player repeats. Start with the categories below and fill in the game's own names.

- Upgrade or buy (one unit, many units)
- Equip, unequip, swap item
- Sell (one item, many items, all items)
- Collect (pickup, harvest, claim, reward)
- Travel (walk to a shop, a plot, a zone, a boss, a teleport)
- Claim (daily reward, timed reward, quest reward)
- Recover after death or reset (respawn, re-equip, rejoin)
- Open, close, or navigate a menu (inventory, shop, map, settings)
- Rebirth, prestige, or reset
- Read a status (what do I have, what do I need, when can I do this again)

For each action, record frequency: how many times one average session performs it. Use the developer's analytics or telemetry if they exist. If they do not, estimate from the code's loops and from a timed phone session, and label the number [inferred].

### 2.2 Step 2: measure the cost of each action on a phone

Measure on a real phone, not in the Studio emulator. Record the session on video if possible and count from the recording. For each action, record:

- Taps: every press required from the start of the action to the visible result.
- Seconds: time from the first tap to the state the player wants (the item bought, the item equipped, the next screen ready).
- Screens: how many menus, panels, or dialogs must open and close.
- Reads: how many lines of text the player must parse to decide.
- Decisions: each point where the player must choose, and whether the choice matters.
- Confirms: each extra "are you sure" step.

If you cannot measure on a device, count from the code and mark the entries [inferred].

Working unit conversions (these are assumptions to replace with measurements, label them [assumption]): treat one tap as about one second, a dialog confirm as about one second, and a screen change as about one second. Replace these with the measured times as soon as a real phone session exists.

### 2.3 Step 3: score each action

Use this score. It is a ranking tool, not a precise metric.

- Score = frequency per session × seconds per instance.
- Multiply the score by 2 if the friction sits inside the core loop (it interrupts the action the game is built around).
- Multiply the score by 3 if the player cannot complete the action on the phone at all, or only with a workaround. A blocker outranks any amount of tapping.

Keep the multipliers simple and state them in the report. They are defaults. Change them when the developer's own evidence shows a different weight.

### 2.4 Example Friction Log (illustrative numbers, replace with measured values)

| Action | Freq per session | Taps | Seconds | Screens | Interrupts core loop? | Score | Severity |
|---|---|---|---|---|---|---|---|
| Buy one upgrade (single-buy only) | 40 | 1 | 1.5 | 0 | Yes (×2) | 120 | High |
| Max out one stat (single-buy, 10 levels) | 3 | 10 | 12 | 0 | Yes (×2) | 72 | High |
| Sell 12 items one at a time | 4 | 12 | 14 | 1 | No | 56 | Medium |
| Equip best item (no auto-equip, manual compare) | 6 | 4 | 8 | 2 | Yes (×2) | 96 | High |
| Walk to the sell point from far plot | 10 | 0 | 25 | 0 | Yes (×2) | 500 | Blocker-risk, review |
| Read a cooldown with no timer shown | 8 | 0 | 6 (wasted waits) | 0 | No | 48 | Medium |
| Confirm a cheap, reversible buy | 15 | 2 | 2 | 1 | No | 30 | Low |

How to read this table: the walk row scores highest because it repeats often and costs a lot of time, not because it is a blocker. Before you call it a blocker, confirm whether the walk is the game (a travel-based loop may be intended, see section 6). The single-buy and max-stat rows show the cost of one-at-a-time purchasing; both point to the bulk-buy fix in section 4.

### 2.5 Step 4: order the fixes

Fix in this order:

1. Blockers: anything a phone player cannot finish. Fix these before anything else, even if the score is low.
2. High-score items inside the core loop: fix the repeated, interrupting costs first.
3. Quick wins: high-score items with a small change (a button size, a label, a sort option, a sell-all). Ship these in the same batch.
4. Structural changes: map layout, travel, currency redesign. Plan these, but do not block quick wins on them.
5. Low-score items: batch them into a polish pass.

Rule: never claim a fix "improved the game" without re-running the Friction Log for the changed action. Record before and after on the same device.

## 3. Code-detectable friction patterns

Claude can find many of these friction sources in the repository without a device. Mark every finding [code] and state what a device test must confirm. Describe each pattern below in the code you read. Do not copy or write code from this file into the critique. The patterns are the scan targets.

### 3.1 Single-unit purchase only (repeat-tap spam)

- Scan for: a purchase or upgrade handler that takes no quantity, and a UI that offers one button per upgrade with no bulk option. Look for a loop that is the only way to buy many units, where the player must press the same button repeatedly.
- Why it matters: repeated pressing is pure Tap friction. A player who wants to reach a target stat pays one tap per level, many times over.
- Anecdote [speaker]: in the speaker's game Build or Get Robbed, the upgrade board originally allowed only one purchase per press. Players in live playtesting asked to max a stat ("I don't want to sit here tapping buy one, buy one"). The team added a second column with bulk options. The speaker reports that a player could spend about ten minutes on one stat before the change. Treat the ten minutes as an anecdote.
- Corroborating pattern [speaker]: the speaker points to Cut Grass, an incremental game with both a buy-one and a max button. The observation is the speaker's. Verify it yourself before quoting it.
- Recommendation: offer buy one, a fixed bulk amount, and buy max. Section 4 gives the rules.

### 3.2 Confirm dialogs on cheap actions

- Scan for: any modal, popup, or "are you sure" step that appears before an action with low cost, a reversible result, or a frequent repetition.
- Rule: confirm only when the action is irreversible, expensive relative to the player's balance, or involves real money. Confirming a cheap item sale, an equip, or a small upgrade is pure Confirm friction.
- Alternative: use an undo, a visible result that can be reversed, or a short "last action" toast with an undo option.
- Default: do not add confirmations to repeated core actions. If a confirm exists, check whether it appears on every use or only the first. A confirm that repeats for every purchase is a high-severity finding.

### 3.3 Tiny tap targets

- Scan for: every interactive UI element (buttons, text buttons, image buttons, close icons, tabs) and its size. Check whether size is set by fixed pixel offsets or by scale. A small offset on a large phone may look fine in the emulator and tiny on a small phone. A scale that is small on a large tablet is also a risk.
- Scan for close buttons pinned to the corners, icon-only buttons with no padding, and adjacent buttons with no gap (mis-tap risk).
- Rule: the minimum touch target is 44 points (Apple guidance) or 48 density-independent pixels (Material guidance). Use the larger value when in doubt. These are general platform guidelines, not Roblox rules.
- Finding: list each control below the minimum and its screen. Check the smallest supported device, not only the developer's.
- Confirm on device: tap every control with a thumb on a phone. A miss is a finding even if the size passes the code check.

### 3.4 UI over the default mobile controls

- Scan for: ScreenGui elements that sit in the lower corners of the screen, where Roblox's default touch controls are placed (the movement control in the lower-left and the jump control in the lower-right are the default layout). Also scan for bottom-center buttons that can overlap them on narrow screens.
- Verify placement before claiming an overlap. The default touch control positions and their sizes can change with platform and version. Check the current documentation for the default mobile controls and test on a device. Do not state the exact positions from memory.
- Rule: keep the primary action and the most-tapped buttons out of the lower corners. Keep the thumbstick and jump zones clear, with a margin.
- Finding: list each overlapping control, its screen size where the overlap occurs, and a device test result.

### 3.5 Text too small

- Scan for: fixed small text sizes on labels that the player must read to act, labels that are truncated or cut off, and text that uses scaling with no minimum constraint (which can shrink to unreadable).
- Verify the names of the text scaling and size-constraint properties in the current API reference before use. Do not assume a property name.
- Rule: every label the player must read to decide must be legible at phone size without zooming. Test at the smallest supported screen. Check the longest possible label (a long item name, a large number) for truncation.
- Pair this with the Read friction type from section 1.1: text that is too small forces the player to read more, slower.

### 3.6 Hover-only information

- Scan for: handlers that show information when the mouse enters a control (the hover event on GUI objects) and have no equivalent when the screen is tapped. Also scan for tooltips that appear only on hover, and for stats shown only in a hover panel.
- Rule: every piece of information shown on hover must have a touch path: a tap that opens the same information, or the information displayed on the control itself.
- Why it matters: a tooltip that never appears on a phone is a silent gap. The player does not know it exists.
- Cross-reference: first-minute file 09 section 9 covers the mobile rule. This scan finds the code that breaks it.

### 3.7 Keybind-only actions

- Scan for: input handling that uses only keyboard key codes for an action (a key that does a thing) with no on-screen button, no touch path, and no bound action that provides a touch button.
- Rule: every action a player can take with a key must also be available by a visible on-screen control on touch. The usual route is to bind the action through the input-binding service so that it also shows a button on touch. Verify the exact call and the button behavior in the API reference before recommending it.
- Finding: list each key-only action and state whether a phone player can reach it. A key-only action that is part of the core loop is a blocker.

### 3.8 Long walks between core-loop points

- Scan for: the positions of the points the core loop returns to (the sell point, the shop, the collection point, the spawn, the plot, the boss arena) and the distances between them. Compute the walk time from the distance and the character's walking speed setting in the code. Mark each result [code] with the distance and speed used.
- Rule: a walk between two points the player visits every cycle is Walk friction repeated per cycle. Multiply by cycle count.
- Fixes: move the frequent points closer, put a second shop or sell point near the player's plot, or unlock a travel shortcut as a progression reward. Do not hand out every teleport at the start; a travel unlock is a reward and should stay one.
- Exception: if the walk is part of the game (an exploration game, a delivery loop, a race), check section 6 before cutting it.

### 3.9 Full-screen popups on join

- Scan for: UI that opens automatically on join, opens on top of the play screen, or blocks interaction until dismissed. Count the number of separate popups that can fire in the first session.
- Cross-reference: first-minute file 09 section 7 has the pop-up queue policy and the first-minute reasoning. Do not repeat it. Cite it in the finding.
- The relevant mobile point: a popup that covers the whole phone screen and has a tiny close button is a double finding (Tap plus tap-target size).

### 3.10 Multiple currencies that need conversion

- Scan for: the number of currencies the code defines, the places each is earned and spent, and any UI that shows a price in one currency while the reward comes in another. Look for conversions and exchange rates the player must do in their head.
- Rule: keep one primary currency players spend on the core loop. Add a second currency only when it has its own clear sink and its own reason to exist. Every currency the player must convert is Decide and Read friction.
- Cross-reference: roblox-core-loop file 07 (economy sources and sinks) covers the economy design. This file covers the friction, not the balance.

### 3.11 Inventory without sort or auto-equip-best

- Scan for: an inventory list with no sort options (by rarity, by power, by recency), no filter, and no "equip best" action. Check whether equipping always requires choosing from a long list.
- Rule: a player with many items should be able to find the best one without comparing them by hand. Provide a sort, a filter, and an equip-best action. Keep manual equip for the player who wants control.
- Finding: count the taps to find and equip the best item from a list of, for example, 40 items. Use the Friction Log to measure it on a phone.

### 3.12 Manual collect that could be automatic

- Scan for: pickups, harvests, or claim actions that require a tap or interaction for every instance, where the reward is always the same and there is no skill or choice involved.
- Rule: if the reward is guaranteed and the action has no skill or decision in it, it is a candidate for automation (an auto-collect, or collection that happens within a radius). Offer automation as an upgrade or an option if the developer wants a sense of progression from it.
- Caution: a manual collect may be the core loop itself (a mining or catching game). Check section 6 before automating. The test is whether the player makes a decision or uses a skill during the collect.

### 3.13 No "sell all"

- Scan for: sell handlers that accept a single item. Check whether any sell-all, sell-by-rarity, or sell-by-filter action exists.
- Rule: any action that can be repeated many times in a session needs a bulk form. The same rules as bulk-buy in section 4 apply: show what will be sold, show the total, and show the result.
- Keep a single-sell option for players who want to keep particular items.

### 3.14 Cooldown timers with no feedback

- Scan for: cooldowns, timed rewards, and locked abilities whose state is enforced in the code but not shown in the UI, or shown only as a disabled button with no reason. Check whether a ready indicator or a remaining-time display exists.
- Rule: every cooldown the player can see must show the remaining time, and every cooldown the player cannot see must be made visible. A disabled button with no reason reads as a broken button, which is the Recover type of friction.
- Anecdote [speaker, from the first-minute file]: a player who taps a control after death and sees nothing decides the game is broken. The same reasoning applies to any silent wait.

### 3.15 Teleport and loading waits

- Scan for: teleport calls, loading screens, and long yields before the first interactive UI appears. Check whether the loading state shows progress, and whether the game shows any interactive content while it loads.
- Rule: a wait longer than a moment must show progress or give the player something useful to do. A blank screen for several seconds on a cheap phone is a high-severity Wait finding.
- Fixes: reduce the work done before the first screen, load in the background, and show a progress indicator. Verify the loading and teleport behavior on a low-end device.

### 3.16 Scan output

For each finding, record:

- Pattern (from 3.1 to 3.15).
- Location: file and the function or UI element name.
- Evidence label: [code] for what the code shows, [inferred] for what you conclude, [user] for what the developer tells you, [speaker anecdote] for anything from the transcript.
- Severity (section 7).
- What a device test must confirm.

Do not report a pattern as a confirmed problem until a device check or a player observation confirms it. A code scan finds candidates, not verified friction.

## 4. Bulk-buy design rules

Bulk buying is the most common fix for single-unit spam (section 3.1). Use these rules whenever you propose it. The math and the server-side code are covered elsewhere (section 4.7).

### 4.1 Why bulk buy works

- It removes repeated Tap friction for players who already know what they want.
- It keeps the single-buy option for players who want to spend one unit at a time and watch the cost change. Removing single-buy removes the decision and the pacing.
- The speaker's example is a player who wants to reach a target value and does not want to press one button many times. The design goal is to let the player reach the target in one action without taking away the per-unit choice.

### 4.2 Required behavior

1. Show the total cost before the buy happens. The player must see "buy 22 for 4,803" before pressing. A bulk button with no preview of the cost is a hidden spend.
2. Cap the quantity to what the player can afford. The button should buy the largest affordable amount, not fail because the player is short by one unit.
3. Keep a single-buy option next to the bulk options. Do not replace it.
4. The server computes the quantity and the cost. The client may request a bulk action ("buy as many as I can"), but the server decides the number and the charge. Never accept a quantity from the client as the amount to charge. This is the same rule as the rest of the economy; see `roblox-security` in the developer's `roblox-dev` skills for the validation pattern.
5. Show the result of a bulk action: how many units were bought, the total spent, and the leftover balance. A player who presses "buy max" and sees no change cannot tell whether it worked.
6. When the player can afford zero units, disable the bulk button and show why: the cost of the next unit and how far short the player is. A disabled button with no reason is the Recover type of friction (section 3.14).
7. Update the preview as the balance changes, so the number on the button matches what happens.

### 4.3 Label rules

- Label bulk buttons with the real quantity the player will get, not a fixed number. The speaker's labels were "buy 100, buy 99, buy 249" [speaker]. A fixed "buy 100" on a player who can afford 3 is a misleading label. Use a dynamic label such as "Buy max (22)".
- Label the single-buy button clearly as one unit, and show its cost.
- Avoid labels the player must interpret. "Max" followed by a number is clearer than "Max" alone. A label that shows the cost is clearer still.

### 4.4 Options to offer

- Buy one. Always present.
- Buy a fixed bulk amount (for example, 10). Useful for players who want a predictable batch. The number is a design choice; pick it from the cost curve, not from the speaker's example.
- Buy max. The largest affordable quantity under the server's rules.
- Optional: a bulk option up to a target (buy until a stat reaches a set value). Consider this only when the target is the player's real goal. It adds a decision and a comparison, so test it on a phone before shipping.

Do not offer every option at once on a small screen. Two or three buttons with clear labels are the default; more increases Decide friction (Hick's law: more choices take longer to decide).

### 4.5 Rules for caps and edge cases

- Cap bulk buys at the maximum level or tier of the item. The button should not offer units the game does not have.
- If the game has a linear cost (no growth between units), the bulk rule is simpler, but the bulk button still has to show the total.
- Test the rounding of the total at the affordability edge. A small floating-point error can make the cap one unit too high or too low. Verify with a test value that sits exactly at the boundary.
- If the cost grows each unit, the total cost is not the price times the count. Show the total from the server, not a client-side estimate that can drift.

### 4.6 When bulk buy is the wrong fix

- If the choice of which item to buy is the game (picking one upgrade out of several is the skill), bulk buy can remove the decision. Keep per-item choices and add bulk only for repeated purchases of the same item.
- If the repeated purchase is a pacing device (the player is meant to wait between upgrades), bulk buy can break the pace. Check the progression curve in roblox-core-loop before removing it. Section 6 covers this.
- If the game has no repeated purchase at all, the fix is elsewhere.

### 4.7 Math and code references

- The formulas for total cost of a bulk buy and the maximum affordable quantity are in `/home/user/olafskalnins2-arch.github.io/.claude/skills/roblox-core-loop/references/06-progression-engine.md`, section 5.3 (bulk buying) and section 5.4 (maximum affordable). Use the worked-number checks there before trusting any formula.
- The server-side code for the same formulas, including the bulk-cost and max-affordable functions, is in `/home/user/olafskalnins2-arch.github.io/.claude/skills/roblox-core-loop/references/11-luau-implementation.md`, section 5 (Curve). Use it for implementation. Do not copy its code into a critique.
- Server-authoritative bulk-buy code (buy 1 / buy N / buy max, with rate limiting and an atomic wallet commit) is in `11-deliverables-and-code.md` §2.6 `BulkBuy`. If the project already uses the roblox-core-loop `Curve` module, reuse its math instead of duplicating it.
- If the approved twist itself adds a bulk-buy mechanic, put the twist code under Part 2 of `11-deliverables-and-code.md` (the twist-code section), and take the bulk-cost math from the two files above.

## 5. Device testing protocol

Use this protocol to confirm any finding from section 3 and to score the Friction Log. Studio's emulator is a starting point, not a sign-off device.

### 5.1 Devices

- One real phone of a common, mid-range model. This is the baseline for most of the Friction Log.
- One real tablet. Tablets change screen proportions and reach. A layout that is fine on a phone can look sparse or stretched.
- One low-end device, such as an older Android phone with limited memory. Performance affects how long a screen takes to appear, and a slow screen is a Wait cost. Choose the low-end device by specification, not by brand.
- Use the Studio Device Emulator for quick layout checks at several screen sizes, including a small phone and a notch-shaped screen. Do not record a pass on the emulator alone for touch feel, performance, or input.

If the developer has none of these devices, say so in the report and mark each device-dependent item [not tested]. Do not mark it passed.

### 5.2 Orientation

- Check which orientations the game supports. If the game is portrait-only or landscape-only, test that one. If it supports both, test both.
- Rotate during play on a real device and check that the UI reflows and no control is lost. A control that is clipped in landscape is a finding.

### 5.3 Notches and safe areas

- Test on a device with a notch or a rounded corner. Check that no control sits under the notch, the top bar, or the screen edge where a finger can accidentally hit the system gesture area.
- The GUI-level safe-area setting controls how the interface avoids these areas. The exact property name and its default must be verified in the current API reference before the developer changes it. Do not assume a name. First-minute file 09 section 9 has the general rule.
- Record the result per device: which controls were clipped or hidden, and where.

### 5.4 Screen sizes and text

- Test the smallest supported screen, the largest, and one in between.
- Check each label at the smallest size: is it legible, is it cut off, and does the longest label fit?
- Confirm that the tap targets pass the minimum size on the smallest screen.

### 5.5 The little cousin test

The speaker calls this "the biggest UX hack of all time": have a young player you do not know play the game, do not teach them, and watch what they do on their phone in real time [speaker].

Rules:

- Get a parent's permission first. Do not record a child's face or voice without it. First-minute file 10 section (the Jimmy protocol, step 3) has the consent and recording rules. Follow them.
- Give the player the phone with no instructions. Do not say "tap here" or explain the goal.
- Stay quiet while the player plays. Do not answer questions during the session. Note the question instead and answer it after.
- Record where the player hesitates, looks around, taps the wrong thing, or stops. Use a threshold for hesitation (for example, three seconds without a visible next action). This threshold is a convention for the test, not a standard.
- Count the taps for each core action the player attempts. Compare with the Friction Log.
- Afterwards, ask neutral questions only: "What did you expect to happen when you tapped that?" and "What were you trying to do there?" Do not ask leading questions.
- Repeat with at least five players per device class where possible (see the five-user heuristic in Sources and confidence). Five is a practical minimum, not a guarantee.

This is think-aloud observation in its simplest form. Ask players to talk while they play only if the parent and the player are comfortable with it. Silent observation is the default for children.

### 5.6 Recording the results

For each device and each Friction Log action, record:

- The device and orientation.
- Taps and seconds measured (not estimated).
- Mis-taps and where they happened.
- Hesitations with the screen and the time.
- Pass, fail, or not tested, with the reason for not testing.

A fail on any blocker is a stop. Fix it before any other test.

### 5.7 Re-testing

- Re-run the protocol after each fix batch, on the same devices, for the same actions. Compare before and after numbers.
- Do not claim a fix worked from a single session. A change that helps one player may not help the group.

## 6. Friction that is the game

Removing friction is not always the right move. Some friction is the thing the player came to do.

### 6.1 The test

Ask: does this cost produce a choice, a skill, or anticipation? If yes, keep it. If it produces only waiting or repeated mechanical input with no decision, it is friction to remove.

| Keep it (it is the game) | Remove it (it is chore) |
|---|---|
| Timing a jump, a swing, or a catch | Tapping the same buy button 20 times |
| Choosing which upgrade to buy first | Re-equipping after every death with no reason |
| Risk of losing items on a bad run | Walking the same long path to a shop every cycle |
| A tense wait for a result the player is watching | A blank loading screen with nothing to see |
| Deciding how far to push before cashing out | Comparing 40 items by hand to find the best one |

### 6.2 Common mistakes

- Automating the core action. Auto-collect in a game where the player's skill is the collection removes the game. Automate the chores around the core action (selling, equipping, buying in bulk, walking back), not the skill itself.
- Removing a pacing device. A wait between upgrades can be the design's pacing. Check roblox-core-loop file 06 (the progression engine) and file 08 (rewards and motivation) before removing a wait that is part of the curve.
- Removing every decision. Bulk buy that always buys the maximum removes the choice of how much to spend. Keep the per-unit option.
- Treating every walk as friction. Some games are about travel. Check whether the walk is the content before shortening it.

### 6.3 Default

When you are unsure whether a cost is the game or a chore, do not remove it in your plan. Propose a test instead: run the core loop with the cost removed for a limited group and compare the session data. Label it [inferred] until the test is done.

### 6.4 Cross-reference

- roblox-core-loop file 01 (core loop fundamentals) and file 05 (systems that must tie back) explain what the core action is.
- roblox-core-loop file 06 (progression engine) covers the pacing curve and the flow channel.
- roblox-core-loop file 08 (rewards and motivation) covers what makes a reward feel earned, which is relevant when you replace a chore with an automatic reward.

## 7. Severity scale and plan items

### 7.1 Severity

| Severity | Definition |
|---|---|
| Blocker | A phone player cannot finish a core action, or cannot finish it without a workaround they would not find on their own |
| High | A repeated, interrupting cost in the core loop, or a Recover friction that makes the game look broken |
| Medium | A repeated cost outside the core loop, or a cost that appears only on some devices |
| Low | A one-time or rare cost, or a polish item with little effect on the Friction Log |

Check the severity against the device test before finalizing it. A code-only finding is capped at High until a device test confirms it, unless the code shows a missing feature (no touch path at all), which can be Blocker from code alone.

### 7.2 Plan items

Write each plan item with:

- A number.
- The pattern from section 3 and the file and location.
- The Friction Log action it improves, with the before score.
- The proposed change, one sentence.
- The device test that will confirm it, with pass criteria (for example, "buy max completes in one tap on the smallest phone, with the total shown before the buy").
- The estimated effort: small (a UI or config change), medium (a server change with a test), or large (a layout or economy change).
- The owner (the developer, or Claude once the developer approves).

Order plan items by the fix order in section 2.5. Do not put a large change ahead of a quick win that clears a blocker.

## Common mistakes

- Proposing UI changes from intuition, without a Friction Log.
- Scoring on PC or the emulator and calling the phone experience fixed.
- Reporting a code-scan candidate as a confirmed friction.
- Quoting the speaker's numbers (ten minutes, 80% mobile, the Cut Grass comparison) as facts. They are anecdotes.
- Removing the friction that is the game (section 6).
- Adding a confirm dialog to fix a misclick on a cheap, repeated action.
- Proposing bulk buy that the server does not validate.
- A bulk button with a fixed label ("Buy 100") that does not match what the player can afford.
- Recommending a travel shortcut at the start of the game, which removes a reward the player should earn.
- Stating exact default touch control positions, safe-area property names, or text-constraint names from memory. Verify them in the current docs.
- Writing new bulk-buy math when `11-deliverables-and-code.md` §2.6 or the roblox-core-loop `Curve` module already covers it.
- Repeating first-minute file 09 or 10 in full. Cite the section and add only what this file adds.
- Recording a child's face, voice, or identity during the little cousin test without a parent's permission.
- Marking device checks "passed" when no real device was tested.

## Output Claude should produce

When this file is applied, produce three parts in the critique or the plan. Keep them in this order.

### A. Friction Log

A table with one row per frequent action. Columns: action, frequency per session (with evidence label), taps, seconds, screens, interrupts core loop (yes or no), score, severity, and evidence label for each measured value. Mark each unmeasured value [inferred] or [not tested].

### B. Findings

Each finding has:

- Title, in one line.
- Pattern (section 3 number) and location (file and element).
- Evidence labels.
- Severity (section 7.1).
- What the device test must confirm, or the result if the test was done.
- One sentence on why it matters for the player.

Group findings by severity, highest first. Put blockers at the top, even if they are few.

### C. Plan items

A numbered list in fix order (section 2.5), each with the fields in section 7.2. End with:

- The list of devices that were not tested, and what each means for the confidence of the plan.
- The list of checks Claude could not complete without the developer (device access, analytics, the device split).
- One line on what the developer should measure again after the first batch of fixes, and when.

Do not include code in the output. Name the code locations only. When the fix needs bulk-buy code, point to roblox-core-loop file 11, section 5.
