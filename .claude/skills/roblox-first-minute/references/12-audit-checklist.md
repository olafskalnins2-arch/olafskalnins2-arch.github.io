# First-Minute Audit Checklist

When to read this: when the user asks for an audit, review, "why do players leave", a bounce-rate or D1 diagnosis, or a pre-launch check of a game's first minute. Run the checklist in order. Do not skip the Promise and Performance groups to get to the interesting design questions, because they explain most early bounce.

## How to run the audit

Claude builds the audit from three inputs. Collect all three before scoring anything.

1. **Codebase.** Read the scripts, GUI setup and config. Run the grep checks in the last section of this file. Note every result as a fact with a file path.
2. **Developer answers.** Ask the developer the questions in the intake list below. Record answers as claims, not facts. A claim such as "the first thing players do is plant a seed" must be checked against the code or a playtest.
3. **Playtest.** Some items cannot be read from code: how the game feels on a cheap phone, whether a child can tell what to do, whether the promise is clear from the icon. Mark those items "needs playtest" and do not score them as passed from code alone.

### Intake questions for the developer

- What is the title promise, in one sentence, as the player would read it on Home?
- What is the core verb (the action the title describes)?
- What does a new player do at second 0, 10, 30, 60?
- What is the first reward and when does it arrive?
- Which pop-ups, prompts or shops appear on join or in the first 60 seconds?
- Is there a cutscene or intro? Can it be skipped?
- Which platforms are supported? What share of traffic comes from each?
- Which analytics events or funnels are already logged? Where?
- What are the current bounce rate, PTR and D1, and what date range? Note whether the range straddles October 12, 2026 (see Analytics section).
- What is the current first-session curve (30 s, 1 min, 5 min) if the developer has it?

### Severity

| Severity | Meaning | Action |
|---|---|---|
| Blocker | A new player probably cannot reach the core loop, or the game fails the promise, performance or completion test on the baseline device or platform. | Fix before any experiment or promotion. Do not test other changes on top of it. |
| Major | Likely costs a measurable share of players in the first 3 minutes, or blocks clean measurement. | Fix in the next iteration. |
| Minor | Polish, clarity, or a risk that matters only at scale. | Batch these and fix when convenient. |

Rule: a Blocker is a Blocker even if the rest of the game is strong. The speaker's own cases show this: Asylum Life's onboarding was redone many times with no effect until a lag source was removed (see the Performance group).

### Reference keys used in this file

Each item ends with a fix reference in brackets. Resolve each key to a file in the same `references/` folder before you cite it to the developer.

| Key | Covers | File |
|---|---|---|
| `metrics` | Bounce, PTR, D1 signals, measurement dates, economy pacing | [01-metrics-and-algorithm.md](01-metrics-and-algorithm.md) |
| `diagnosis` | Reading the drop-off window to find lag, onboarding or core-loop causes | [02-diagnosis-why-players-leave.md](02-diagnosis-why-players-leave.md) |
| `onboarding` | Second-by-second plan, spawn, join flow, progress bar | [03-first-minute-timeline.md](03-first-minute-timeline.md) |
| `rewards` | First reward, wow moment, early wins, pacing of first upgrade | [04-rewards-and-wow.md](04-rewards-and-wow.md) |
| `teaching` | Teaching without text, funnels for tutorial steps | [05-teaching-without-text.md](05-teaching-without-text.md) |
| `pacing` | One mechanic at a time, contextual tips | [06-one-mechanic-at-a-time.md](06-one-mechanic-at-a-time.md) |
| `goals` | Why and goals, visible goals, mystery | [07-why-and-goals.md](07-why-and-goals.md) |
| `cutscene` | Opening cutscenes and their A/B tests | [08-cutscenes.md](08-cutscenes.md) |
| `camera-ui` | Arrows, camera, highlights, UI, pop-ups, mobile and console | [09-arrows-ui-popups-devices.md](09-arrows-ui-popups-devices.md) |
| `measurement` | Analytics funnels, Jimmy test, iteration | [10-measurement-and-jimmy-test.md](10-measurement-and-jimmy-test.md) |
| `genre` | Genre-specific first-minute design | [13-genre-playbooks.md](13-genre-playbooks.md) |
| `performance` | Frame rate, draw calls, memory and asset bloat | `02-diagnosis-why-players-leave.md` (performance triage) plus the static checks in `11-luau-implementation.md` section 12. For deeper code fixes use the `roblox-dev:roblox-performance` skill if installed. |
| `ui-vfx`, `security` | Effects and server-side checks | Use `04-rewards-and-wow.md` for effects and `11-luau-implementation.md` for server-authoritative patterns. For remote validation use the `roblox-dev:roblox-security` skill if installed. |
| `luau` | Code changes in Luau | `11-luau-implementation.md` (funnels, tips, beams, pop-up queue, cutscene, experiments, re-equip, HUD reveal, static checks). |

Rule: never cite a file name you have not confirmed exists in `references/`. Re-check this table when the reference folder changes.

## Grading and output

Each item is scored:

- **Pass** = 2 points
- **Partial** = 1 point
- **Fail** = 0 points
- **Needs playtest** = not scored, listed separately
- **N/A** = not scored, with the reason

Score = points earned / (2 × number of scored items) × 100.

Bands:

| Score | Band | Meaning |
|---|---|---|
| 90 and up, no Blockers | Ready to test | Run a controlled experiment. |
| 70 to 89, no Blockers | Fix Majors first | Fix the Major items, then test. |
| Below 70, or any Blocker failed | Not ready | Fix Blockers first. The score is shown but does not override the Blocker rule. |

Rule: if more than 20 percent of items are "needs playtest", say the score is provisional. These thresholds are audit defaults chosen for this skill, not published Roblox figures.

## 1. Promise match

Players who see a title and icon, then join and see something else, leave. The transcript's example: an icon about heat that opens onto a grassy field, and a "farm" game with no farming. With bounce defined as a share of players who leave in the first 60 or 180 seconds, a broken promise is a direct bounce cause.

- [ ] **P1. The title's core verb happens in the world.** Pass: a player who follows the first prompt performs the core verb within 10 seconds of spawn. Severity: Blocker. Fix: [REF: genre] for the genre's first-minute playbook, then [REF: onboarding].
- [ ] **P2. Icon and thumbnail show what the game plays.** Pass: the developer names the same core verb as the thumbnail. Severity: Major. Fix: packaging, outside the scope of this skill; say so and point the developer to the metrics file, [01-metrics-and-algorithm.md](01-metrics-and-algorithm.md), for how PTR relates to packaging.
- [ ] **P3. The genre in the title matches the first 30 seconds.** Pass: a neutral reader of the first screenshot can name the genre. Severity: Major. Fix: genre playbook for that genre.
- [ ] **P4. No "mystery" title hiding a clone or a different game.** Pass: the first 60 seconds show the game that the title describes. Severity: Blocker if false, Minor if vague. Fix: the playbook that matches the real genre.

## 2. Performance and join

The transcript's clearest rule: a sharp drop in the first 60 seconds is almost always performance (lag, memory, loading). Check this group before any onboarding work.

- [ ] **F1. Join is fast on the baseline device.** Pass: the developer or the playtester reaches the first playable frame in under 10 seconds on a cheap phone (the transcript suggests a Samsung A04 or A05 class device) with a real network. The 10-second number is an audit default, drawn from the transcript's "joining takes 10 to 15 seconds" as a failure example. Severity: Blocker if over 15 seconds, Major if 10 to 15. Fix: [REF: performance].
- [ ] **F2. Draw calls and triangles in the spawn area are within the official targets.** Pass: under 1,000 draw calls and under 1,000,000 triangles on the baseline device in the most cluttered spawn-area view (Roblox's "Design for performance" guidance). Severity: Blocker if both are exceeded, Major if one is. Fix: [REF: performance]. Measure with the Ctrl+Shift+F2 overlay on desktop, or MicroProfiler on mobile (see the Mobile group).
- [ ] **F3. Frame rate is stable on the baseline phone.** Pass: no sustained drop below the target during the first 60 seconds in a playtest. The transcript cites 15 FPS as a player-leaving case. Severity: Blocker if the game is unplayable (around 15 FPS or lower sustained), Major if noticeable. Fix: [REF: performance].
- [ ] **F4. No unused assets are loaded at join.** Pass: no cosmetic, event or unused asset folders are replicated or loaded for a new player who has none of them. The Asylum Life case: gigabytes of unneeded skins, cosmetics and event assets made low-end phones lag enough that players quit, and D1 went from 7 to 11 percent after cleanup. Severity: Major, Blocker if the baseline phone runs out of memory. Fix: [REF: performance].
- [ ] **F5. No fixed-delay loading screen in the first seconds.** Pass: any loading screen waits on the actual readiness signal, not a fixed `task.wait` number. Severity: Major. Fix: [REF: performance].
- [ ] **F6. Character auto-load behaves as designed.** Pass: if `Players.CharacterAutoLoads` is true, nothing in the first seconds stalls the spawn. If it is false, a script calls `LoadCharacter` on the join path and handles failure. Severity: Blocker if a new player can spawn into nothing. Fix: [REF: onboarding] for the spawn flow.
- [ ] **F7. Memory and connections do not climb during the first minute.** Pass: no per-frame allocation or leaking event connections in the onboarding code path (check with the MicroProfiler or Developer Console memory view during a playtest). Severity: Major. Fix: [REF: performance].

## 3. Spawn and first 10 seconds

The transcript's plan: spawn in the world, facing the first goal, close to it. No intro. The core verb should be the first action, in the first 10 seconds.

- [ ] **S1. Spawn is in the world, not in a menu or on a logo.** Pass: the first frame after join is the playable world. Logos or splash screens last under 2 seconds, or the default loading screen is used. Severity: Major. Fix: [REF: onboarding].
- [ ] **S2. The first goal is visible or one short walk away.** Pass: the first objective is within a few seconds of walking and faces the player's spawn direction. Severity: Major. Fix: [REF: onboarding].
- [ ] **S3. The core verb is the first available action by second 10.** Pass: the playtester performs the title's core verb by second 10 without reading anything. Severity: Blocker if no core verb by second 20. Fix: genre playbook for the genre.
- [ ] **S4. The first action is the most fun mechanic, not the simplest.** Pass: the developer can name why the first action is chosen, and it is the action the title promises. The speaker's rule: "start with your most fun mechanic, not your simplest one." This is a rule of thumb from one dev, so mark it Partial rather than Fail when the chosen action is simple but clear. Severity: Minor.
- [ ] **S5. No intro the player cannot skip before second 5.** Pass: no unskippable cutscene in the first 5 seconds. Severity: Blocker if an unskippable intro blocks the first 5 seconds. Fix: [REF: cutscene].

## 4. Reward and wow moment

- [ ] **R1. A reward arrives before second 30.** Pass: the player receives a visible reward (item, currency, pet, plant) before second 30 in a playtest. Severity: Blocker if none by second 60, Major if it arrives between 30 and 60. Fix: [REF: onboarding].
- [ ] **R2. The title promise is delivered by second 30.** Pass: the first reward is the one the title describes (the speaker's examples: the first sale in Grow a Garden, the first stolen item in Steal a Brainrot, the first egg in Pet Simulator). Severity: Major.
- [ ] **R3. The first reward is reachable with the first attempts.** Pass: a new player gets the first reward within the first one or two attempts of the core action. The transcript's example: a first weapon that cost five knockouts, where most new players never reach five. Severity: Major if more than two attempts, Blocker if the first reward needs more than five. Fix: [REF: onboarding].
- [ ] **R4. The first action has a wow beat.** Pass: the first core action produces a visible, exaggerated effect (the speaker's example: a first clean that removes far more dirt than normal, a giant donut falling from the sky). Severity: Minor. Fix: [REF: ui-vfx].
- [ ] **R5. A second wow item arrives early when the game has one.** Pass: where the design has a stronger tool or effect, it appears within the first 30 seconds (the speaker's example: a second spinning pickaxe given in the first 30 seconds). Severity: Minor.
- [ ] **R6. The first upgrade is affordable within 5 minutes.** Pass: the cost of the first upgrade is reachable by the core loop within 5 minutes of play in a playtest, or by the earnings rate in the code. Severity: Major if over 5 minutes, Blocker if the first upgrade is out of reach in the first session (the transcript's 12,000 example). Fix: [REF: metrics] for economy pacing or the genre playbook.
- [ ] **R7. Early wins are not blocked by veterans.** Pass: a new player can win the first encounter in a PvP or sweaty game (see the PvP group). Severity: Major.
- [ ] **R8. Progress bar on the end of tutorial starts at 25 to 30 percent.** Pass: the first visible progress meter is not at zero when the tutorial ends. Severity: Minor. Rule source: the speaker's rule, supported by the endowed-progress effect in the research notes (Nunes and Dreze, 2006). This is a design default, not a proven rule for every game.

## 5. Teaching without text

The rule: build it, do not write it. Cause and effect beats instructions.

- [ ] **T1. No paragraph of text in the first 60 seconds.** Pass: no text block longer than one sentence shown during the first 60 seconds. Severity: Blocker if a 15-paragraph style tutorial exists (the transcript's example), Major if more than one sentence per step. Fix: [REF: onboarding].
- [ ] **T2. Each tutorial step is cause and effect.** Pass: each step asks the player to do one action and shows its result on screen. Severity: Major.
- [ ] **T3. Text, if any, is in the middle of the screen near the action.** Pass: tutorial text sits near the action, not in a small corner. Severity: Minor. Fix: [REF: camera-ui].
- [ ] **T4. Pictures or world signs explain new gadgets.** Pass: each new gadget has a visual cue or sign. Severity: Minor.
- [ ] **T5. The Jimmy text-off test passes.** Pass: a playtester who never saw the game, with the tutorial text removed, can say what they were supposed to do. Severity: Blocker if the playtester cannot. Mark "needs playtest".
- [ ] **T6. Familiar mechanics are reused.** Pass: where the genre has a common system (buttons along the top, egg hatching), the game uses the same pattern. Severity: Minor.
- [ ] **T7. No long guide greeting.** Pass: no NPC or guide speaks for more than about 15 seconds before the first action (the speaker's counter-example: "give me two minutes" in Spawn a Sword). The 15-second figure is an audit default. Severity: Major.

Grep for text volume in this group in the code check section below.

## 6. Mechanic pacing

- [ ] **M1. One mechanic is introduced at a time.** Pass: no more than one new button or system is introduced per tutorial step. Severity: Major.
- [ ] **M2. The player gets to use a new mechanic before the next is taught.** Pass: after each new mechanic, there is at least one action where the player uses it with a visible effect before the next step. Severity: Major.
- [ ] **M3. Context switches are avoided.** Pass: a new mechanic does not interrupt the mechanic just taught (the speaker's example: a glowing egg pushed right after a new gauntlet power). Severity: Minor.
- [ ] **M4. Second lessons come on a trigger.** Pass: the tutorial teaches the second lasso, shop or upgrade when the player can afford or needs it, not at a fixed time (the speaker's example: a nudge when the player has a thousand coins). Severity: Minor to Major depending on how many lessons are fixed at the start.
- [ ] **M5. Nothing 30 to 60 minutes away is taught in the first 5.** Pass: no rebirth, skill tree or late-game system is explained in the first 5 minutes. Severity: Minor.
- [ ] **M6. Triggers exist for tips.** Pass: contextual tips fire on a game event (first pickup, first zone entered) rather than a timer alone. The Roblox guidance names just-in-time tutorials triggered by the first interaction with a feature or zone. Severity: Minor.
- [ ] **M7. Timed hints only appear when the player is stuck.** Pass: a timed hint waits a set number of seconds of inactivity before showing (the research notes describe this as the Roblox pattern), so skilled players are not slowed. Severity: Minor.
- [ ] **M8. No forced stand-still in a core step.** Pass: no tutorial step forces the player to stand still for a long timed action. The Be a Termite case: a forced stand-still step left 26 percent of players completing the tutorial. Severity: Blocker if the step is forced and longer than about 10 seconds. The 10-second figure is an audit default.

## 7. Why and goals

- [ ] **W1. The player can finish "The player does this because ___" in the first 90 seconds.** Pass: the developer and a playtester give the same answer, and the answer is shown on screen in the first 90 seconds. Severity: Major if no answer exists. Fix: [REF: onboarding].
- [ ] **W2. A goal is visible by 30 to 60 seconds.** Pass: the player can name the next goal within 60 seconds of join. Severity: Major if no goal by 60 seconds.
- [ ] **W3. The goal is shown as a number, a place or a visible growth.** Pass: at least one of the transcript's forms is used: a tracker ("6/10"), a sign to the next zone, a visible growth, or a named target to save for. Severity: Minor.
- [ ] **W4. Not everything is revealed.** Pass: at least one system is left as a hook (the speaker's examples: an unexplained ascend button, a wave-10 question mark). Severity: Minor. Note: the full-reveal failure is also a Major risk, see W5.
- [ ] **W5. No full-game reveal in 30 seconds.** Pass: the first minute does not show every late-game system. Severity: Major.
- [ ] **W6. There is a reason beyond the mechanic.** Pass: a story, villain, stake or purpose is visible in the first 90 seconds (the speaker's examples: a row of NPC bases with health bars leading to a villain base; a reason to rescue an animal). Severity: Major for games that are not a trend clone, Minor for games where the trend itself provides the reason.

## 8. Cutscene

This group is contested. The speaker and the research notes both say the evidence is limited. Use the default below and say so in the report.

- [ ] **C1. A cutscene exists only if it adds something.** Pass: the developer can name the stakes or the reason to play that the cutscene adds. Severity: Minor.
- [ ] **C2. Skip is available from the first frame.** Pass: skip is available at all times and works on every platform. Severity: Blocker if skip is missing on any platform. Fix: [REF: cutscene].
- [ ] **C3. Cutscene is short.** Pass: under about 15 seconds. The speaker's example for a similar game is about 15 seconds, and a one-second cutscene is said to do nothing. Severity: Major if over 15 seconds, Minor if under 3.
- [ ] **C4. Cutscene ends with a player action.** Pass: the cutscene hands off to a clear first action. Severity: Major.
- [ ] **C5. Cutscene does not spoil the game.** Pass: no future systems or unlocks are shown in the cutscene. Severity: Minor.
- [ ] **C6. Cutscene is not frightening on join.** Pass: no sudden monster, loud jumpscare or scary surprise in the first 10 seconds. Severity: Blocker (the transcript cites a jumpscare on join as a leave cause).
- [ ] **C7. If the game is already fast and clear, the cutscene is removed.** Pass: the developer can say why it exists, and an A/B test is planned or run. Severity: Minor.
- [ ] **C8. A cutscene is tested, not assumed.** Pass: a cutscene is either A/B tested with a config flag (see the Iteration group) or the developer accepts a provisional result. Severity: Minor.

## 9. Arrows, camera and highlights

- [ ] **A1. Every goal has an arrow or a camera cue.** Pass: each new objective has either an arrow or a camera focus. Severity: Major for the first objective, Minor after.
- [ ] **A2. Arrows lead to reachable goals.** Pass: the arrow ends at a reachable object, does not point through walls, and does not point at an occupied object. Severity: Major.
- [ ] **A3. Arrows show a zone, not the object.** Pass: the arrow indicates an area the player can enter, not the exact object that may move. Severity: Minor.
- [ ] **A4. Arrows point to core actions, not paid boosts.** Pass: no arrow points at a purchase during the first minute. Severity: Major.
- [ ] **A5. Arrows disappear when the step is done.** Pass: arrows clear on completion. Severity: Minor.
- [ ] **A6. Camera is used to show new things.** Pass: a new object is shown with a camera focus, not only an arrow pointing off screen (the speaker's rule). Severity: Minor.
- [ ] **A7. Highlights match the loop.** Pass: only the buttons the player should press glow. Severity: Minor.
- [ ] **A8. Threats pause during reading.** Pass: where a step is paused for reading, enemies or timers stop. The speaker's example: zombies should wait while the tech tree is read. Severity: Major if a threat can kill the player during a tutorial read. Major is the default for this item in games with enemies.

## 10. UI and pop-ups

- [ ] **U1. Zero UI at join, or three buttons or fewer.** Pass: at join, the HUD has zero pop-ups, and at most three persistent buttons (the transcript's Grow a Garden example shows three). The "20 UI elements" case in the transcript is a Blocker example. Severity: Blocker over 10 elements, Major 4 to 10, Minor 0 to 3 above zero.
- [ ] **U2. Pop-ups at join: zero is ideal, one is the maximum.** Pass: at most one pop-up in the first 60 seconds. Severity: Blocker if three or more, Major if two. The speaker's funnel estimate: one overloaded daily-rewards pop-up cost about 7 percent of players. This is one game's funnel, not a rule.
- [ ] **U3. Daily rewards come after the tutorial.** Pass: the daily reward UI does not fire until the first tutorial step is complete. Severity: Major. Check with grep (see below).
- [ ] **U4. Group join and purchase prompts do not fire on join.** Pass: no `PromptGroupJoin`-style or purchase prompt is triggered from `PlayerAdded`, `CharacterAdded`, or any call that fires within the first 60 seconds. Severity: Blocker. Note: the speaker says "join the group" at the end of onboarding is fine. Fix: [REF: onboarding].
- [ ] **U5. No offers in the middle of a round.** Pass: offers appear after onboarding and not during an active round or fight. Severity: Major.
- [ ] **U6. Shop is not shown in the first 30 seconds.** Pass: no shop pop-up or store UI opens in the first 30 seconds unless the player asked. The speaker: "a shop in the first 30 seconds" is one of six D1 killers. Severity: Major.
- [ ] **U7. UI appears step by step.** Pass: new UI elements are revealed when the step that uses them starts (the speaker's Animal Farm example: roll, then hatch, then upgrades). Severity: Minor.
- [ ] **U8. Text on screen is short.** Pass: no tutorial string longer than about 60 characters in one label (see the grep check). Severity: Minor per string, Major if a whole step is a wall of text.
- [ ] **U9. Pop-ups are not ads.** Pass: the first pop-up is the most important one (tutorial or reward), not a product. Severity: Minor.

## 11. Mobile

The research notes say about 80 percent of Roblox users play on mobile (Roblox 2024 annual report). Treat mobile as the default platform. Do not check only PC.

- [ ] **MB1. Tutorial is completable with touch only.** Pass: every required step can be done by touch, with no hover-only or keyboard-only action. Severity: Blocker. Grep check: `TouchEnabled` branches and any `MouseEnter` or `MouseMoved` used as a required step.
- [ ] **MB2. Controls are shown on screen.** Pass: the first action shows what to tap or drag. The speaker's example: flying on a phone was too clunky until controls were clearer. Severity: Major.
- [ ] **MB3. Tap targets are large enough.** Pass: tutorial buttons are big enough to tap with a thumb on a phone at the lowest supported resolution. Severity: Major. Fix: [REF: camera-ui]. No numeric target is set in this file; check against the platform's UI guidance when available.
- [ ] **MB4. Playable on the baseline phone.** Pass: the first 60 seconds play at a stable frame rate on the baseline phone (see F3). Severity: Blocker.
- [ ] **MB5. Phone playtest is done by a non-developer.** Pass: a playtester who is not the developer completes the first minute on a phone. Severity: Blocker if it has not been done. Mark "needs playtest" until done.
- [ ] **MB6. Performance is measured on the phone, not only in Studio.** Pass: a measurement exists from a device. The speaker says Ctrl+Shift+F2 works in-game without a phone. The research notes say the overlay is limited on mobile, so use MicroProfiler on mobile (Settings, MicroProfiler On, view from a browser on the same network at the device IP and port). Severity: Major if no device measurement exists.

## 12. Console

The speaker's Clean Your ASMR example: 76 percent tutorial completion on average, but about 30 percent on console, traced to one device filter. Console is a small share of players but the speaker says console players play long. Use the research figure: about 3 percent of users on console (Roblox 2024 annual report). Treat console as a failure mode to check, not as a small-audience footnote.

- [ ] **CN1. Tutorial is completable with a gamepad.** Pass: every step can be done with a gamepad. Severity: Blocker if a step cannot be completed. Grep check: `GamepadEnabled`, `GuiService.SelectedObject`, `IsTenFootInterface`.
- [ ] **CN2. Selection is set on tutorial buttons.** Pass: the tutorial UI sets `GuiService.SelectedObject` when a step opens a button, so a gamepad user can reach it. Severity: Major.
- [ ] **CN3. Console completion is checked against PC and mobile.** Pass: tutorial completion on console is within about 10 points of the best platform, using the funnel split by platform. The 10-point figure is an audit default. Severity: Blocker if the gap is above 20 points, Major if 10 to 20.
- [ ] **CN4. Input prompts match the platform.** Pass: the prompt text shows the correct button for the platform. Severity: Major.
- [ ] **CN5. A console playtest is done.** Pass: a console playtest has been run, or the developer accepts a provisional result. Severity: Major. Mark "needs playtest".

## 13. Audio off

- [ ] **AU1. Every audio cue has a visual equivalent.** Pass: a new player with sound off can see the same cue (the speaker's example: a hint that is only a sound will not reach players who play with sound off). Severity: Major. Grep check: find `Sound` uses in the onboarding code path, then check for a matching visual.
- [ ] **AU2. Audio does not carry a required instruction.** Pass: no required step depends on hearing a sound. Severity: Major.
- [ ] **AU3. A jump scare or loud sound on join is absent.** Pass: no loud sound in the first 10 seconds that startles the player (the speaker's example: a loud sound that makes a player die in the first 5 seconds). Severity: Blocker. This overlaps with C6.

## 14. PvP and new players

- [ ] **PV1. The first match is against bots.** Pass: the first match is against bots or a low-skill setup. The speaker: in one game every opponent in the first match is a bot, and in another the first fight is one-on-one against a giant bot. Severity: Major for PvP games.
- [ ] **PV2. New players are separated from veterans.** Pass: a new-player queue or server exists, or matchmaking groups by experience. Severity: Major for PvP games with no separation.
- [ ] **PV3. The lobby is not a veteran arena.** Pass: new players are not thrown into a space where they are immediately eliminated. The speaker's reason number 12. Severity: Major.
- [ ] **PV4. .io games start with bots.** Pass: a .io game starts with bots that are replaced by real players over time (the speaker says about 50 bots). The 50 number is one speaker's figure, so treat it as a starting point and tune by playtest. Severity: Blocker if the server empties out at launch.
- [ ] **PV5. A cheap item follows the first win.** Pass: after the first win, a cheap purchase is available (the speaker suggests at least one cheaper skin). Severity: Minor.
- [ ] **PV6. Camera and cursor are free from the first second.** Pass: the camera is not locked on join, and the toggle is visible. The speaker's example: a PvP game locked the camera and hid the toggle in the bottom-right corner. Severity: Blocker. Grep check: `CameraType` and `MouseBehavior` (see the code section).

## 15. Analytics instrumentation

The research notes give the instrumentation tools. Without them, the audit cannot say which step loses players. This group is where Claude has the most to add.

- [ ] **AN1. Bounce is tracked in the dashboard.** Pass: the developer can read first-play bounce rate for the 60-second and 61-to-180-second windows in Creator Analytics (Analytics, then Acquisition, then Home Recommendations). Severity: Major if no one reads it. Note: only players from Home Recommendations count toward the bounce signal (see the metrics file).
- [ ] **AN2. Funnel exists for the tutorial.** Pass: each tutorial step is logged with `AnalyticsService:LogOnboardingFunnelStepEvent`, numbered from 1, with stable names. The first step is "joined." Severity: Blocker if the game has no funnel at all. The speaker: "the first step is always just joined."
- [ ] **AN3. Steps are small.** Pass: a shop open, a purchase and a shop close are three steps, not one (the speaker's example). Severity: Minor.
- [ ] **AN4. Steps are logged after completion.** Pass: each step is logged once the step completes, not when it starts. The research notes say `LogOnboardingFunnelStepEvent` logs once per step per user. Severity: Major if logged before completion.
- [ ] **AN5. Recurring funnels use session ids.** Pass: non-onboarding flows (shop, trading) use `AnalyticsService:LogFunnelStepEvent` with a session id from `HttpService:GenerateGUID()`. Severity: Minor.
- [ ] **AN6. Custom fields are bounded.** Pass: no user ids, timestamps or unbounded strings in custom fields. The research notes say cardinality limits apply and are computed daily. Severity: Major if the field is unbounded.
- [ ] **AN7. Funnel is broken down by platform and device.** Pass: the developer can view the funnel split by platform. The speaker found the console bug this way. Severity: Major.
- [ ] **AN8. Events are logged on the server.** Pass: analytics calls are made on the server, not trusted from the client. Severity: Major. Fix: out of scope for this skill. Hand off to the `roblox-dev:roblox-security` skill.
- [ ] **AN9. First-session retention is charted.** Pass: the Engagement new-user first-session retention chart is read at 30 seconds, 1 minute and 5 minutes. The speaker's reference numbers are one game (96, 93, 68 percent). These are a reference point, not a target. Severity: Minor.
- [ ] **AN10. Experiment hooks exist.** Pass: a `ConfigService` key exists for each planned variant (see the Iteration group). Severity: Minor.

## 16. Iteration process

- [ ] **IT1. One hypothesis per change.** Pass: each proposed change names one metric and one expected effect. Severity: Major.
- [ ] **IT2. Changes are rolled back if they fail.** Pass: the developer has a rollback path for the change. Severity: Minor.
- [ ] **IT3. A variant is tested with an experiment, not a single day's numbers.** Pass: the plan uses an in-experience experiment (ConfigService with `GetConfigForPlayerAsync`, then Experiments, then In-experience). The research notes say in-experience experiments run 14 to 60 days. The transcript's "check the funnel a day later" is a quick check, not a decision. Severity: Major if a change is decided on a one-day read.
- [ ] **IT4. Date ranges are split at October 12, 2026.** Pass: any comparison that spans October 12, 2026 notes the measurement change, and compares like-for-like periods. Severity: Major for a decision made across that date.
- [ ] **IT5. Fix the first-minute issue first.** Pass: work is ordered as bounce first, then D1, then D2 to 7, then D8 to 28, following the signal order in the research notes. Severity: Minor.
- [ ] **IT6. One metric at a time.** Pass: the developer focuses on bounce until it moves, then on the next metric. The speaker's rule. Severity: Minor.

## Things Claude can check by reading code

Run these checks with grep or by reading the files. Search the source folder the project uses (Rojo or Studio export). Note that text set in Studio is not in source files, so the TextLabel check only sees text written in scripts. Name lists below are not exhaustive. Verify API names against current Roblox documentation before reporting a finding.

| Check | Pattern (ripgrep) | What a hit means |
|---|---|---|
| Purchase or group prompt on join | `rg -n "PromptGroupJoin\|PromptJoinAsync\|SocialService\|PromptProductPurchase\|PromptGamePassPurchase"` | Read the enclosing function. Blocker if it runs from `PlayerAdded`, `CharacterAdded`, or within the first seconds (look for a `task.delay` or `task.wait` with a small number). |
| Character auto-load | `rg -n "CharacterAutoLoads"` | `false` means the spawn path must call `LoadCharacter`. Check that path. |
| Old wait | `rg -n "(^\|[^.\w:])wait\s*\("` | Legacy `wait` used. Replace with `task.wait` (not a function call on the global). |
| Fixed-delay loading | `rg -n "ReplicatedFirst\|RemoveDefaultLoadingScreen\|task\.wait\(\s*[0-9]"` | A fixed delay in loading is a Major performance finding. |
| Analytics funnel | `rg -n "AnalyticsService"` then `rg -n "LogOnboardingFunnelStepEvent\|LogFunnelStepEvent\|LogCustomEvent"` | No hits means the game has no funnel. Blocker for the Analytics group. |
| Reset on spawn | `rg -n "ResetOnSpawn"` | ScreenGuis default to resetting on spawn. Check that onboarding GUI state is not lost on respawn, and that ScreenGuis that must persist set `ResetOnSpawn = false`. |
| Tool re-equip | `rg -n "CharacterAdded" ` near `rg -n "EquipTool\|Backpack"` | Tools may need re-equip after respawn. Check for an auto-equip step or an "equip best" action. |
| Camera locked | `rg -n "CameraType\s*=\s*Enum\.CameraType\.(Scriptable\|Fixed)"` | A lock at join needs a reset path. |
| Mouse locked at join | `rg -n "MouseBehavior\s*=\s*Enum\.MouseBehavior\.LockCenter"` | Check that it is not set before the first action and that a toggle is visible. |
| Long tutorial text | `rg -n "\.Text\s*=\s*\"[^\"]{61,}\""` | A string over about 60 characters in a tutorial label. Check the step it belongs to. |
| Daily reward timing | `rg -n -i "daily"` in the onboarding or join path | A daily-reward UI that opens on join is a Major finding. |
| Shop on join | `rg -n -i "shop\|store"` in the join path | A shop that opens early is a Major finding. |
| Console and gamepad | `rg -n "GamepadEnabled\|SelectedObject\|IsTenFootInterface\|TouchEnabled"` | No hits in a UI-heavy game means console and touch are not handled. |
| Sound-only cue | `rg -n ":Play\(\)"` in the onboarding path | Check for a visual cue next to each sound. |
| Asset bloat | Count the assets in ReplicatedStorage or other replicated folders, and check which ones are referenced by any script | Unreferenced cosmetic or event assets are a Major performance finding. |

## Things that need a human playtest

Do not score these from code. Ask for a playtest and mark them "needs playtest":

- Whether the title promise is clear from the icon and the first screen (P1, P3, P4 in judgment cases).
- Whether a child or a new player can tell what to do without text (T5, the Jimmy test).
- Whether the join feels fast on a cheap phone, and whether frames stay stable (F1, F3, MB4, MB5).
- Whether a new player can win an early PvP fight (R7, PV1 to PV3).
- Whether the cutscene feels right, and whether it is skipped (C1, C7).
- Whether a controller user can finish the tutorial (CN1, CN5).
- Whether a sound-off player misses a cue (AU1).
- Whether the first reward feels like a wow moment (R4).
- Whether any step feels like a stand-still or a long walk (M8, R3).

The step-by-step Jimmy test (fresh account, phone, sound off, a child plays with no explanation, funnels per step) is in section 10 of the source transcript, [source-transcript.md](source-transcript.md). Use it as the playtest script.

## Common mistakes

- Scoring a phone item as passed because the Studio emulator looked fine. Studio is not the baseline device.
- Reading Creator Analytics bounce rate without checking its date range against October 12, 2026.
- Treating the speaker's numbers (96 percent at 30 seconds, 76 percent completion, 7 percent D1 drop) as targets. They are one game each.
- Treating the 40 percent figure as a fact about verified players. The research notes say the source likely means under-13 users (about one third of DAU in Q2 2025).
- Using the Ctrl+Shift+F2 overlay as the only performance check on mobile. The research notes say it is limited on mobile.
- Running a cutscene A/B test for a week and calling it done. Use 14 to 60 days per the research notes.
- Listing a fix without naming the reference file that covers it.
- Scoring the audit before the Blockers are fixed. The Blocker rule overrides the score.

## Output Claude should produce

When applying this checklist, Claude writes the audit report to the developer using this template. Keep it plain and direct.

```markdown
# First-minute audit: <game name>

## Summary
- Date and the date range of the analytics read
- Baseline device and platform split
- Score: <n>/100, band: <Ready to test / Fix Majors first / Not ready>
- Items passed / partial / failed / needs playtest / N/A: <counts>
- One-paragraph summary: what the game promises, what it delivers in the first 60 seconds, and the main reason players are likely leaving

## Top 3 blockers and fixes
1. <Item ID and name>. Evidence: <file path or playtest note>. Fix: <one concrete change>. Reference: <file>.
2. ...
3. ...

If there are fewer than three Blockers, list the Majors in the same format and say so.

## Full table
| ID | Item | Result | Severity | Evidence | Fix reference |
|---|---|---|---|---|---|
| P1 | ... | Pass / Partial / Fail / Needs playtest / N/A | ... | ... | ... |

## Instrumentation gaps
- Missing funnel steps: <list>
- Missing platform or device breakdown: <yes/no>
- Missing bounce reads or date-range notes: <list>

## Next experiment
- Hypothesis: <one sentence, one metric>
- Change: <one change>
- Metric: <bounce window, funnel step, or D1>
- Method: in-experience experiment, 14 to 60 days, with a ConfigService key
- Success criterion, stated before the test starts: <number>
```

Rules for the report:

- Put evidence next to every Fail. A claim without a file path or playtest note is a claim, not a finding.
- Do not invent numbers. If a threshold in this checklist is an audit default, say so in the report.
- Name every speaker anecdote as one game's example.
- Keep the next experiment to one change.
