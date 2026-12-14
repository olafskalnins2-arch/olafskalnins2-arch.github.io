# Readable, proven mechanics: borrow players' existing habits

When to read this: read this file when the game has several player-facing systems (HUD buttons, shop, upgrade board, inventory, base or plot locks, trading, rebirth, daily rewards, codes, teleports, combat, building, pets) and the critique must judge whether a new player can work them out without help. Also read it when the developer says players "don't get it", when first-play bounce is high, when mobile players drop out in menus, when the developer wants to borrow a mechanic from a popular game, or when a level layout is being chosen for the first time.

This file covers one question from the source talk: "Does a popular Roblox game already share a mechanic with this game?" The speaker calls this "is it readable?" [speaker anecdote]. It is the third item on the checklist the speaker attributes to Cole. Other files cover the market question (`01`, `02`), twists (`04`), packaging (`05`), clones and IP (`07`), and the audit scoring (`12`). Cross-reference them; do not repeat them here.

---

## 1. Evidence labels used in this file

Use the labels from `05-metadata-title-thumbnail-icon.md` section 1, plus one more:

- [established] A named usability or game-design principle with a known origin (for example Jakob's Law or Norman's affordances). It is general knowledge, not a claim about any specific game. Name the principle when you use it.
- [speaker anecdote] A claim from the source talk about a named game, including visit counts, player counts and the speaker's own game. Treat every number as unverified.
- [code] Something found in the repository, cited as `path:line`.
- [user] Something the developer showed or said, such as a screen recording, a phone test or a playtest note.
- [inferred] A conclusion from the labelled inputs above. State the inputs.

Never upgrade a label. Observing that many top games use a convention is evidence of convention, not proof that players are trained by it.

---

## 2. Why readability matters

### 2.1 Players arrive with habits from other games

Jakob's Law (Jakob Nielsen, usability research, 2000) [established]: users spend most of their time on other products, so they expect your product to work the way the products they already know work. The Roblox version is direct. A player who has spent hours in other experiences has learned where a shop icon usually sits, that a glowing ring on the ground is something to step on, and that a grey barrier means "locked". They bring those expectations into your game in the first minute.

Nielsen's consistency heuristic says the same thing in working terms: users should not have to wonder whether different words, situations or actions mean the same thing, and platform conventions should be followed [established]. Nielsen's recognition-over-recall heuristic says a player should be able to see the option instead of remembering how to reach it [established].

### 2.2 Mental models and learnability

A player builds a mental model of a game from the first few interactions. The model is a guess about how the system works. When the guess is right, the player learns faster and makes fewer errors. When it is wrong, every later control feels like a trap (Norman, *The Design of Everyday Things*, 1988; later editions 2002 and 2013) [established].

Learnability is the speed at which a new player can do the core action correctly without instruction. A convention improves learnability because the player's prior learning already covers part of the task. A novel control has no prior learning behind it, so the designer must teach it from zero. The cost is paid on every new player, not only the confused ones.

### 2.3 Affordances, signifiers and mappings

Norman's terms are the working vocabulary for this audit [established]:

- An **affordance** is what a thing lets the player do (a button can be pressed).
- A **signifier** is the visible sign of that affordance (a button looks raised, has a label, sits in a menu bar).
- A **mapping** is the relation between a control and its result (a buy button near the price, a close button on the top right of a panel).
- **Feedback** confirms the action happened (the coin count changes, the button depresses).
- **Constraints** stop wrong actions (a button is greyed out when the player cannot afford it).

A mechanic is readable when all five agree. A common failure in Roblox games is a clickable object with no signifier: a part that works on touch but looks like scenery, or a prompt that only appears at an odd distance. The mechanic exists, but the player cannot see it.

### 2.4 Genre conventions

Each genre has expectations that players bring with it: idle and incremental games expect a repeatable buy with a visible cost; tycoons expect droppers, collectors and a button-driven expansion; simulators expect an inventory, a sell point and a rebirth or prestige. These expectations are informal. There is no single canonical source for Roblox genre conventions. The evidence is observational: what the most-played games in the genre do, and what players tolerate when a game departs from them.

Check the convention against the current top games in the genre, not against a game that was popular long ago. A convention copied from a game whose audience has left is a convention nobody trained the current players on.

### 2.5 The friction stack

Each unfamiliar point costs a little attention. The speaker's version: "death by a thousand cuts. If your game has tons of little points of friction, they add up to an overall bad user experience" [speaker anecdote]. A single unclear button is cheap. Five unclear systems in a row make a player feel the game is a chore. Count the friction points in the audit. A game with several "Risk" or "Fail" rows in the inventory has a readability problem even if each row looks minor alone.

---

## 3. Balance: familiar systems plus one fresh element

Readability is not the same as copying. A game made entirely of conventions has no reason to be found or chosen. The rule for this skill:

- Use conventions for the systems the player must learn to operate: the menus, the shop, the upgrade board, the way to lock a base, the prompt to interact, the way to move on mobile.
- Put novelty in one place that the player can see and value: the theme, the verb, the setting, or one mechanic that changes the loop. `04-mutation-and-meaningful-twists.md` covers how to choose the twist. `18-remix-and-differentiation.md` covers remix method. That file is cross-referenced by name here; check that it exists before citing it in a deliverable.

Default: at most one or two systems are deliberately unconventional, and each one is taught (section 7). Every other system follows the convention. If the critique finds that most systems are novel, it is not a readability problem to fix with polish. It is a sign the game has many unproven bets at once, and it should cut or standardize some of them.

---

## 4. The Mechanic Inventory audit

Run this audit on the codebase. It is the mechanic-level companion to the static checks in `12-audit-checklist.md` (Sections 5 and 6) and the file discovery in `14-analysis-and-critique.md` Part A1.

### 4.1 Procedure

1. List every player-facing system. Start from the systems named in section 4.3, then add any the repository reveals that are not on the list. A system counts if a player can see it, touch it, or be changed by it.
2. For each system, record the fields in the table below. Cite `path:line` for code. Cite `[user]` when the only evidence is a playtest or screen recording.
3. Apply the convention check against section 5 and label the deviation.
4. Ask whether any deviation is intentional and taught. Check the first-minute flow for a teaching moment (see `roblox-first-minute`).
5. Mark mobile usability. Test it, do not assume it. Use a phone-sized viewport if the developer can provide a recording. Otherwise mark it `[inferred]`.
6. Assign an action (section 4.5).

### 4.2 Discovery commands

Run these from the repository root. A hit is a lead. Open the file before calling anything a system.

```
grep -rn "MouseButton1Click\|Activated" --include=*.lua* .
grep -rn "ProximityPrompt" --include=*.lua* .
grep -rn "ClickDetector\|MouseClick" --include=*.lua* .
grep -rn "Touched" --include=*.lua* .
grep -rn "UserInputService\|ContextActionService" --include=*.lua* .
grep -rn "TouchEnabled\|GamepadEnabled" --include=*.lua* .
grep -rln "ScreenGui" --include=*.lua* .
```

For systems that exist only in the place file (`.rbxlx` exports), search the export for the instance classes that players see:

```
grep -n 'class="TextButton"\|class="ImageButton"\|class="ProximityPrompt"\|class="ClickDetector"' *.rbxlx
```

Names of buttons and labels are data. Search for player-facing text too (shop, rebirth, daily, codes, trade, teleport), since the names often match the system.

### 4.3 The systems to check

Check each of these in turn. Mark "not present" when the game does not have it; that is information too.

| System | What to find in the repo |
|---|---|
| HUD buttons (menu bar) | Screen-level buttons for shop, inventory, quests, settings, codes, rebirth, teleport |
| Shop | Product list, purchase flow, currency display, preview |
| Upgrade board | Buy handler, cost curve, button for 1 and for max |
| Inventory | Storage limit, equip, sell or drop, full-state message |
| Base or plot lock | Lock state, barrier, timer, owner check, unlock |
| Plots or claimable areas | Claim, ownership, spacing, reset |
| Trading | Offer UI, confirm step, cancel path, scam guard |
| Rebirth or prestige | Requirement, reset rules, preview of what is kept and what is lost |
| Daily rewards | Calendar, claim state, timer, missed-day rule |
| Quests | Goal text, tracker, reward, completion feedback |
| Codes | Text box, redeem handler, error text, used-code memory |
| Teleport and zones | Teleport UI, zone gates, travel time, return path |
| Combat | Attack input, hit feedback, knockback, death and respawn |
| Building | Placement input, grid, rotation, delete, undo |
| Pets or companions | Equip, follow, combine, storage |
| Collection and resources | Collect by touch, collect by prompt, collect by timer, drop rate display |
| Tycoon droppers and buttons | Dropper output, purchase buttons, expansion gates |
| Proximity interactions | Every ProximityPrompt and its distance, hold time and text |
| Sprint, jump, movement | Input bindings, default controls overrides, mobile buttons |

### 4.4 Table template

Use this table for every audit. One row per system.

```
| ID | System | What it does (one line) | Input | Where (path:line) | Known convention? | Match | Deviation intentional and taught? | Mobile usability | Action |
|----|--------|-------------------------|-------|-------------------|-------------------|-------|----------------------------------|------------------|--------|
| M1 | Shop | Opens product list, buys with currency | Touch / mouse | `StarterGui/...:n` | Menu-bar icon, grid list | Match / Partial / Novel | Yes (how) / No / N/A | Pass / Risk / Fail (reason) | Keep / Standardize / Keep as twist / Investigate |
```

Field rules:

- **ID**: `M1`, `M2`, and so on. The plan refers to these IDs.
- **Input**: one of `Touch`, `Mouse`, `Keyboard`, `Gamepad`, `Proximity`, `Automatic`, or a combination. A system that is `Proximity` only is hard to find on mobile unless there is a visible sign.
- **Known convention?**: name the convention from section 5, or write `None` when no convention applies. Do not write "standard" without naming it.
- **Match**: `Match` means it works the way the convention works. `Partial` means the same kind of thing with a different placement or label. `Novel` means the interaction is new.
- **Deviation intentional and taught?**: `Yes (how)` requires a specific teaching moment, named in the first-minute flow or a tooltip. "We think it is obvious" is `No`.
- **Mobile usability**: `Pass` requires a touch target at or above the platform minimum (section 5.12), a visible sign, and no conflict with the thumb zones. `Risk` means one of those is uncertain. `Fail` means a player cannot reliably use it on a phone. Give the reason in brackets.

### 4.5 Action rules

| Condition | Action |
|---|---|
| Convention exists, Match or Partial, mobile Pass | Keep |
| Convention exists, Novel, no taught reason | Standardize to the convention |
| Convention exists, Novel, taught, and part of the one fresh element | Keep as twist (cross-check with `04`) |
| No convention, simple, mobile Pass | Keep. Note that no convention is needed. |
| Any mobile Fail | Fix before anything else, regardless of convention |
| Any "Risk" with a player-facing cost (missed purchase, lost base) | Investigate with a phone test |

### 4.6 Worked example of a row (illustrative, placeholder paths)

```
| M4 | Base lock | Owner toggles a barrier that blocks other players | Touch / Proximity | `ServerScriptService/Bases/Lock.lua:22` (illustrative) | Lock barrier with visible timer | Partial | No | Risk (no on-screen timer; prompt sits at distance 4 studs) | Standardize |
```

Rule: a row cannot say "Pass" without a reason in the mobile column. "Looks fine in Studio" is not a reason. Studio's default camera and touch emulation are not a phone.

---

## 5. Common Roblox conventions (generic catalog)

These are patterns that appear across many popular experiences. Players have seen them many times, so they are usually the cheapest systems to make readable. No single game invented any of them, and this file does not attribute any of them to one. Where the speaker names a game as an example, the label is `[speaker anecdote]`.

Each entry lists what the player learns, what to check in the code, and what a deviation costs.

### 5.1 Left or side HUD menu buttons

- Player learns: a column or row of icon buttons on one edge of the screen opens the game's systems (shop, inventory, quests, settings).
- Check: the screen-level button set, their labels, and whether they open panels that close with the same button.
- Deviation cost: buttons placed in the centre of the screen block the view, and hidden menus need a long search. The speaker cites the HUD buttons in Hack of Business and Grow a Garden as a proven pattern [speaker anecdote].
- Mobile: keep icons at least at the platform minimum touch size, and keep them away from the thumb-reach zone used for movement and jump.

### 5.2 Shop and inventory icons

- Player learns: a bag icon means storage, a cart or coin icon means purchase, and the same icon always means the same thing.
- Check: icon meaning is the same across the HUD, the notification and the panel title. A shop icon that opens an inventory confuses players.
- Deviation cost: a novel icon with no label costs a tap to discover.

### 5.3 Base or plot lock with visible barrier and timer

- Player learns: a locked base has a visible barrier (a laser grid, a door, a wall), a state that says whether it is locked, and sometimes a timer.
- Check: the barrier must be visible from the approach, not only from the inside; the lock state must show on the approach; the timer, if any, must be visible on a phone.
- Speaker's example: the base lock with a laser door in Steal a Brainrot, which the speaker says trained players on this mechanic, with a visit count of 70 billion [speaker anecdote, unverified].
- Deviation cost: a lock players cannot see is a lock that does not protect anything and creates arguments.

### 5.4 Upgrade boards with buy 1 and buy max

- Player learns: an upgrade costs a visible amount, one tap buys one level, and a second control buys as many as the balance allows.
- Check: whether the board has a single buy control or a pair; whether the max control states its quantity before the tap (for example "buy 100" or "max").
- Speaker's example: the team's own game, Build or Get Robbed, first had only buy-one. In a live playtest, players asked to max out a stat instead of tapping buy-one repeatedly. The team added a second column with buy 100, buy 99 and buy 249 [speaker anecdote, own game, unverified]. The speaker also cites Cut Grass as having both buy-one and max buttons [speaker anecdote].
- Deviation cost: a board with one buy control makes the player spend minutes on a stat they already understand. Playtest feedback is the strongest evidence for this rule [user, when collected].

### 5.5 Rebirth or prestige button with a preview

- Player learns: a rebirth resets some progress in exchange for a permanent or multiplicative benefit.
- Check: the preview. The panel must state what is kept, what is lost, and what the new benefit is, before the player confirms.
- Deviation cost: a rebirth that resets without a preview produces refund requests and abandonment. Keep the confirm step short but explicit.

### 5.6 Daily reward calendar

- Player learns: a grid of days or a row of boxes, the next claimable day is highlighted, and missed days are visibly different.
- Check: claim state, timer text, and what happens after a missed day.
- Deviation cost: a reward calendar with no highlight for "claim now" is ignored. A calendar that looks finished when it is not is a rules complaint.

### 5.7 Codes box

- Player learns: a text box in a settings or rewards menu accepts a code and shows a confirmation or an error.
- Check: the redeem handler validates on the server; the error text is specific ("code expired" and "already used" are different messages); a used code cannot be redeemed twice.
- Deviation cost: a codes box that shows nothing on failure reads as broken. Codes are also a common trust issue for the developer's own reward economy; see the server-authoritative rules in the roblox-security skill.

### 5.8 Sprint and jump on mobile thumb zones

- Player learns: movement is on the left side of the screen and the jump control is on the right. Sprint, when present, sits near the jump control.
- Check: the default controls are used unless there is a reason to change them. If a custom control replaces a default, check it is in the same zone and has a visible label.
- Deviation cost: a sprint button placed where the player's thumb rests while moving gets pressed by accident, and a jump moved to the centre of the screen is hard to reach on a tall phone. The platform defaults exist because of this; replace them only with a test.

### 5.9 Proximity prompts for interactions

- Player learns: walking near a thing shows a prompt with a key or touch label and a short action word. The prompt disappears when the player walks away.
- Check: each ProximityPrompt has a readable action text, a sensible activation distance, and a hold time only where the action is costly. Check that touch players can trigger it, and that its text names the result ("Buy", "Collect 12 coins"), not the mechanism.
- Deviation cost: a prompt that is too small or too far away is invisible on phones. A prompt where the action is not stated makes players guess.

### 5.10 Tycoon droppers and buttons

- Player learns: a dropper creates an item; a collector gathers it; a purchase button, placed on the floor, expands the area or unlocks a dropper. Purchase buttons show their cost and turn grey when unaffordable.
- Check: the button shows the price, the expansion is visible after purchase, and the collector shows that items are arriving.
- Deviation cost: a purchase button without a price forces players to learn by failing. A dropper whose output is not visible is a dropper nobody trusts.

### 5.11 Collect by touch

- Player learns: stepping on or touching a glowing or bouncing object collects it, and a number or sound confirms it.
- Check: the touch handler is server-side; there is feedback in the same frame or the next; the object's visual state changes on collection.
- Deviation cost: a collect with no feedback looks like a bug. Touch-collect objects that are small or the same colour as the ground fail on mobile.

### 5.12 Mobile touch target minimums

Platform guidance on touch targets is consistent: Apple's Human Interface Guidelines recommend at least 44 points, and Google's Material Design recommends at least 48 density-independent pixels, for interactive controls [established]. Use these as the minimum target size. Roblox's own UI text sizes and padding are a separate question; check the actual size on a phone-sized screen, not in Studio's default viewport.

### 5.13 Note on the platform's own UI

Some conventions come from Roblox itself: the default mobile controls, the default backpack and hotbar behaviour where used, and the default chat. A game that replaces a platform control has to justify the replacement. The platform default is the strongest convention a player has, because every Roblox player already uses it.

---

## 6. Borrow the function, not the expression

Copy the interaction pattern. Do not copy the art, icons, layout, names, colours or text. Differences in look are necessary and healthy. A two-button upgrade board with a different label, colour and position still works the same way for the player, and it is also not a copy in the sense that matters for discovery (see `05` and `07`).

### 6.1 What to copy and what to change

| Copy (function) | Change (expression) |
|---|---|
| Number and placement logic: the buy-one and buy-max pair | Button art, colours, label wording |
| Menu structure: one bar, one panel per system, same button closes | Icon shapes and the exact icon set |
| Interaction rule: the prompt appears near the object, shows the action | Prompt text wording and font |
| Lock meaning: a visible barrier and a state | The barrier's shape, colour, sound and name |
| Feedback timing: confirm within the same moment | Sound effects, particles, names of currency |
| Placement of movement and jump on mobile | Theme and visual identity of the controls |

Never copy another game's logo, title lettering, name, branding, characters, models, audio, UI screenshots, or distinctive layout. These are hard limits (`07` section 6.1). A convention is a rule of use. Expression is a brand. Borrow the rule.

### 6.2 Rules for Claude

- When the developer proposes a copied mechanic, write the function down in one sentence first (for example: "a button pair buys one or the maximum affordable quantity, and the max label shows the number"). Then check that the sentence does not describe any protected expression.
- Do not reproduce another game's scripts, modules or UI code. Reimplement the rule from the description. If the developer wants to reuse a licensed kit, check the license first (`07` section 6.3).
- Do not write "like Game X" in the title, description, or a public thumbnail to signal the mechanic. That is impersonation-adjacent and misleading (`05` section 3.5).
- Do not claim the mechanic is original if it is a convention. The accuracy requirement applies to the description (`05` section 3.6).

### 6.3 The speaker's remix heuristic

The speaker calls "take a proven loop and change about 20 percent of it" the Pareto principle [speaker anecdote]. It is not the Pareto principle. Pareto describes an uneven distribution of causes and effects (roughly 80 percent of effects from 20 percent of causes). The speaker's rule is a remix heuristic, and it has no measured basis in the source. Use it as a starting point, not a number. The useful part is the instruction to change the expression and keep the function.

### 6.4 Speaker's caution about cousins and phones

The speaker tells developers to "have your little cousin play the game" and watch what they do on the phone [speaker anecdote]. Treat this as a playtest method. A new player who was not taught the game is the best readability test. Ask the developer for a recording of exactly that (section 11).

---

## 7. When to break convention on purpose

Breaking a convention is sometimes the twist. It is never free. Break it only when all of these hold:

1. The novelty is the game's fresh element, named in the twist card (`04`).
2. The novel system is the one the core verb depends on. A novel menu is rarely worth it.
3. You can teach it in the first minute with a visible, forced moment, not a text popup.
4. The alternative convention would make the game look like the crowded fantasy. (If the convention is the source of sameness, break it.)
5. You can test it on a phone with a first-time player before launch.

If any of these fail, keep the convention.

### 7.1 How to teach the break

Teaching is part of the design, not an afterthought. Hand the teaching to the `roblox-first-minute` skill, which covers onboarding, guide arrows and the first prompt. For a broken convention, the first-minute plan must include:

- one place where the player is forced to perform the new action (not a text instruction only);
- feedback that confirms the result immediately;
- a way to see the rule again later (a help icon, a re-prompt after a pause, or a tooltip the first time it is used);
- no more than one novel rule active in the first minute.

Common anti-pattern: a novel control taught by a wall of text in a pop-up on join. Players skip pop-ups. Teach with the world, not with text.

### 7.2 Where designers disagree

Designers disagree on whether unusual controls create memorable identity or only friction. Both positions are reasonable, and the evidence in this file is observational. Default for Claude: standardize the systems the player must operate repeatedly (menus, purchase, lock, prompt), and allow one memorable novelty where it sits in the core verb. Deviate from the default when the developer's own playtests show the novelty is picked up quickly and not abandoned, and when the twist card names it.

---

## 8. Level design readability

The speaker describes a level redesign that used proven layouts from two games [speaker anecdote]. The lesson is not the specific layouts. It is that a player brings spatial expectations to a new map, and the map should match them where they help.

### 8.1 Proven layout patterns (generic)

| Pattern | What it is | Readability strength | Readability risk |
|---|---|---|---|
| Hub and spoke | A central area with paths to zones or plots | Players always know the way back; the centre is the landmark | Spokes that are very long make the hub feel empty |
| Plot rows | Claimable plots in a line or grid, each with an owner marker, a shared path between | Easy to find your plot; comparable across players | Identical plots with no landmark are hard to find again |
| Islands with bridges | Separate platforms connected by short paths | Each island is a clear zone; bridges are clear routes | Long bridges slow travel; gaps need visible fall edges |
| Sky plots | Plots floating in the air or over a void, separated by small paths | Strong separation, distinctive silhouette | Falls and edges need clear cues; mobile camera can hide the edge |
| Water-separated plots with boats | Plots across water, reached by vehicle | Strong theme | Travel time, vehicle control, and loss of the core action |

Designers use these layouts in many games. None of them is owned by a specific game. The speaker names two as references for a sky-plot design [speaker anecdote]: Grow a Garden 2 for plot spacing, and the floating-island layout in BedWars, which he cites at 11.3 billion visits [speaker anecdote, unverified].

### 8.2 The speaker's own case: water, boats and sky plots

The speaker's team first built a large map where plots were separated by water and players used a boat to reach other players' plots. He describes it as "an interesting, innovative idea" that he judged harder to play than a proven layout, and the team replaced it with a sky-based layout using small bridges between plots [speaker anecdote]. The redesign drew on two sources: the plot spacing of one game and the floating-island and knock-off feel of another.

The speaker also says the sky layout lets players knock others off into the void, which is more satisfying than a knock that sends them to a stop [speaker anecdote]. Treat the claim about satisfaction as untested unless the developer has playtest data.

The lesson for Claude: a layout that is innovative but adds travel between plots delays the core action (visiting, trading, stealing or building). Before accepting a layout, measure or estimate the time from spawn to the first core action, and the time between core actions. If travel dominates the loop, the layout is a readability problem even if it looks distinctive.

### 8.3 Readability checks for any layout

Run these checks on the map in the repo and, if possible, on a phone:

- **Sightline from spawn.** From the spawn point, can a new player see at least one objective, one landmark and one route? If the first screen is empty sky or empty grass, the player has no reason to move.
- **Landmarks.** Each zone or plot cluster needs one unique landmark that is visible from a distance. Identical plots need a marker (a sign, a colour band, a number) that is visible on a phone.
- **Travel time to the core action.** Time the path from spawn to the first core action and between repeated core actions. Compare it to the time the player spends in the core action. If travel dominates, shorten the route, move the core action closer, or add a fast travel.
- **Edges and falls.** Every edge that can drop the player must look like an edge. Add a visible rim, a colour change, or a warning zone. Players who fall without warning think the game is broken, and mobile cameras often do not show the edge clearly.
- **Mobile camera.** Test the default camera on a tall phone screen in landscape. Check whether the core objects and the next objective remain on screen when the player is moving and when they are near an edge. Check that the camera does not clip through walls at plot borders.
- **Contrast of objectives.** Objectives must contrast with the ground and sky. A pale object on a pale background fails the glance test on a small screen (`05` section 4.4).
- **Fast return.** After a fall, a teleport or a long walk, the player must be able to return to the hub or spawn in a few steps or with one control.

### 8.4 Where layout designers disagree

Some designers prefer large, open maps because players explore and feel ownership. Others prefer compact maps because players meet each other and the core verb more often. The default for Claude: compact enough that the core action is within a short walk from spawn; open enough that players have a reason to move. If the developer's game is built around a social verb (trade, steal, visit), prefer compact. If it is built around exploration, prefer open with landmarks. Deviate when the developer has playtest data that shows otherwise.

### 8.5 Layout mistakes

- Copying a layout without checking whether it fits the core verb. A plot spacing that suits a farming loop may not suit a combat loop.
- Choosing a theme-driven layout (a boat map) without a test for travel time.
- Using a sky or void layout without edge cues and a respawn that is obviously fast.
- Judging the layout in Studio with a desktop camera and default controls. The mobile test is the only test that counts for the 80 percent case the speaker cites.

---

## 9. Measuring readability

Readability is the cause, not a KPI. The signals that show it are:

- first-play bounce (a first-session signal in the discovery documentation) [official, research notes];
- the proportion of new players who use the core verb within the first session (requires instrumentation);
- how often the developer's own playtesters ask how to do something;
- how often new players open the shop, the upgrade board or the menu without prompting.

Instrumentation: the codebase may use `AnalyticsService` (see `14-analysis-and-critique.md` A1). Add funnel events for the first use of each Mechanic Inventory system (for example, the first opening of the shop, the first upgrade, the first lock). Without those events, a high first-play bounce cannot be traced to a specific system. Measurement rules are in `08-measuring-market-fit.md`.

Do not claim that a convention raised the bounce rate or the play-through rate unless the developer has a before-and-after test or a funnel that shows it. Conventions are a reason to expect improvement, not evidence of it.

---

## 10. Common mistakes

- **Treating visit counts as exposure.** The speaker reasons that a game with a very large visit count has trained "35 billion eyeballs" on its mechanic [speaker anecdote]. Visits are sessions, not unique players, and many players never reach a given system. Use the convention as a pattern of current play, not as a count of trained players.
- **Copying from a dead game.** Check that the reference game is still played now. A convention from a game whose audience has left trains nobody.
- **Copying the expression.** Same logo, same icons, same names. See section 6.
- **One-to-one copying.** The speaker says he does not want to copy a game "one for one" and calls that a cop-out [speaker anecdote]. Borrow the function, change the expression, and add one fresh element.
- **Novelty everywhere.** Every system is different, so every system needs teaching. Standardize most of them.
- **Convention for its own sake.** A convention that does not fit the core verb adds friction. If a convention causes a player to do the wrong thing, it is not helping.
- **Testing in Studio only.** Studio's default touch emulation is not a phone. Test on a real device, or ask the developer for a recording from one.
- **Teaching a break with a pop-up.** Players skip pop-ups. Teach in the world (section 7.1).
- **Ignoring the platform default.** Replacing the default mobile controls without a test is the most common self-inflicted readability cost.
- **Calling a convention "original".** The description and thumbnails must match what the game is. Claiming a convention as a unique feature is an accuracy problem (`05` section 3.6).

---

## 11. Evidence to request from the developer

Ask for one compact request, and continue without waiting:

1. A screen recording of a first-time player on a phone (a cousin, a friend, or a playtest) for the first five minutes, with no coaching. This is the most useful readability evidence and costs little.
2. The list of player-facing systems the developer thinks are most important, to compare with the repo's inventory.
3. Any playtest notes that mention confusion, missed buttons, or "how do I..." questions.
4. Phone screenshots of the HUD, the shop, the first upgrade board and the first lock state.
5. For each borrowed convention: the name of the game or convention it was taken from, and whether the developer still plays that game.
6. Funnel data for first-session use of the shop, the first upgrade, and the first interaction, if instrumented.

Label each answer `[user]`. If the developer cannot provide any of these, produce the audit with `[inferred]` on mobile usability and mark it as unverified.

---

## 12. Where to read next

- `04-mutation-and-meaningful-twists.md` for choosing the one fresh element and where it must appear.
- `05-metadata-title-thumbnail-icon.md` for the thumbnail and title rules that must agree with the mechanics.
- `07-templates-clones-and-trends.md` for the hard limits on copying names, art and code.
- `08-measuring-market-fit.md` for measurement and first-play signals.
- `12-audit-checklist.md` for where the Mechanic Inventory feeds the scored audit.
- `14-analysis-and-critique.md` for the procedure order and the critique register.
- `roblox-first-minute` skill for teaching the first actions and breaking conventions.
- `18-remix-and-differentiation.md` for the remix method (confirm the file exists before citing it).

---

## 13. Output Claude should produce

When this file applies, the critique must include the sections below, in this order.

### 13.1 Mechanic Inventory

The full table from section 4.4, one row per system, with IDs (M1, M2, and so on), path:line, convention name, match, intentional-and-taught, mobile usability with reason, and action. Keep the table complete. A system missing from the table is a system the audit did not check.

Add a summary line under the table: number of systems, count of Match, Partial and Novel, count of Pass, Risk and Fail, and the number of novel systems that are taught.

### 13.2 Readability findings

Use this format for each finding. Keep findings to the systems that matter most.

```
### R1. <System name> (M<n>)
Verdict: <Standardize | Keep | Keep as twist | Fix first (mobile) | Investigate>
Convention: <name from section 5, or None>
What the player sees: <one line> [code path:line or user]
Why it matters: <the friction or the lost learning> [label]
Fix: <the specific change, not "make it clearer">
Test: <how to confirm, e.g. "phone test with a first-time player, time to first purchase">
```

Order findings by player impact: mobile Fails first, then unteached Novel systems in the first minute, then Standardize items, then Keep notes.

### 13.3 Verdict paragraph

One paragraph. Name the readability problem that most affects the first session, with evidence. Use the register from `14-analysis-and-critique.md` B1. Example register: "Three of the first five systems a player touches are novel and untaught. The lock on the base is a grey square with no timer, and on a phone the prompt sits at a distance the player cannot reach. [code: path:line] [user]". Do not write "great mechanics with room to polish".

### 13.4 Numbered plan items

Each plan item refers to an M-number and states whether it is a standardization or a kept twist. Plan items are proposals until the developer approves them.

Examples of the right form:

1. Standardize the upgrade board (M3) to a buy-one and buy-max pair, with the max label showing the number it will buy. Reason: convention in section 5.4; playtest request [user, when provided]; speaker anecdote on the team's own game [speaker anecdote]. Test: time spent on one stat in a phone playtest, before and after.
2. Keep the sky plots (M7) as the one fresh element. Teach the bridges and the edge cue in the first minute with a forced step across a bridge and a visible rim at the edge (`roblox-first-minute`). Reason: the layout is the twist and is named in the twist card (`04`). Test: time from spawn to first core action; first-session bounce with the edge cue.
3. Replace the custom sprint control (M9) with the platform default in the thumb zone, unless a phone test shows the default is worse. Reason: thumb-zone convention in section 5.8. Test: phone playtest, accidental presses counted.
4. Add a visible on-screen timer to the base lock (M4) and move its approach prompt to a distance a phone player can reach. Reason: lock convention in section 5.3; the lock is currently not visible from the approach [code path:line]. Test: the first lock state a new player sees.

Each plan item must state what it changes, why, the evidence label, and how to test it. Do not write plan items that only say "improve readability".

### 13.5 What Claude does not claim

State the limits: which conventions are inferred from observation, which numbers are speaker anecdotes, which mobile results are inferred rather than tested, and which systems could not be checked because the repo does not contain them.

---

## Common mistakes Claude must avoid in the critique

- Listing systems without checking them against the code.
- Marking mobile usability "Pass" from Studio alone.
- Calling a system "standard" without naming the convention.
- Accepting a speaker's visit count as evidence that players were trained on a mechanic.
- Recommending a copy of another game's look, names or art.
- Proposing a fresh element without a teaching step.
- Proposing many novel systems at once.
- Writing plan items that say only "make it more readable".
- Teaching a novel control with a pop-up instead of the world.
- Forgetting that the phone is the main device for most players (the speaker cites roughly 80 percent mobile use [speaker anecdote, consistent with the Roblox 2024 annual report as recorded in the research notes]). Check phone usability for every system, not only the HUD.
