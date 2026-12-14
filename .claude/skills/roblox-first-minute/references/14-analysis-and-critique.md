# 14 — Analysis, critique and change-plan procedure

When to read this: always, at the start of every run of this skill. Part A drives Phase 1 (Analyze), Part B drives Phase 2 (Critique) and Part C drives Phases 3–4 (Change plan and approval stop).

The skill is universal. A first minute only works if it fits this specific game: its verb, its currency, its items, its world. Analysis is how Claude learns those things from the code instead of assuming them. Never carry assumptions from the examples in other reference files ("1,000 coins", "eggs", "lasso", "swipe to clean") into a game that doesn't have them. Those are illustrations.

---

## Part A: Analysis (read-only)

### A1. Locate the game

Run read-only searches from the repo root. Typical signals:

| Look for | Meaning |
|---|---|
| `default.project.json`, `*.project.json` | Rojo (or Argon) project. The `tree` maps folders to services, which tells you where server, client and shared code live. |
| `wally.toml`, `Packages/`, `ServerPackages/` | Wally dependencies. Check for ProfileStore, ProfileService, Knit, Promise, Signal, Trove/Janitor/Maid, Fusion, React/Roact, Vide, ByteNet, Red, BridgeNet. |
| `aftman.toml`, `rokit.toml`, `foreman.toml` | Toolchain. Tells you whether selene, stylua and luau-lsp are available for Phase 6. |
| `selene.toml`, `.luaurc`, `stylua.toml` | Lint, type and style rules the new code must respect. |
| `*.server.luau` / `*.client.luau` / `*.luau` (or `.lua`) | Script types by Rojo naming convention. |
| `*.rbxlx` / `*.rbxmx` | XML place or model. Readable: scripts sit inside `<ProtectedString name="Source">`, and you can see UI and instances. |
| `*.rbxl` / `*.rbxm` only | Binary. Claude can't read it reliably. Stop and ask the user to export (see SKILL.md Phase 1). |

If the repo contains several places (lobby + game), analyze the one a new player lands in first, then the one they reach next.

### A2. Map the architecture

Record, with paths:

1. **Entry points.** The server bootstrap, the client bootstrap, and whether a framework is used (Knit services and controllers, a custom loader, plain Scripts).
2. **Remotes.** How remotes are created, named and registered: a folder of RemoteEvents, a networking library, Knit's `Client` table. New code must use the same pattern.
3. **Save system.** Identify exactly one of these:
   - ProfileStore
   - ProfileService
   - DataStore2
   - a custom `DataStoreService` wrapper
   - leaderstats or attributes only (no persistence, which is itself a finding)

   Find the read, write and update functions, the default-data template, and how the "profile loaded" moment is signalled. Tutorial state must be added through this layer. If there's no safe save layer, adding one is its own plan item, and it must follow `roblox-dev:roblox-datastores` if installed.
4. **Player state.** Where currency, stats, inventory, level, zone and rebirth live (profile data, leaderstats, attributes, a replica/state library). Record how the client sees them: replication method and change events.
5. **UI.** The framework (plain instances in StarterGui, Roact/React, Fusion, Vide), where the HUD is built, how screens open and close, and whether `ResetOnSpawn` is used.
6. **Spawn.** `SpawnLocation`s and their orientation, `Players.CharacterAutoLoads`, custom spawn code, teams, lobby → game teleports, and the loading screen in `ReplicatedFirst`.
7. **Existing onboarding.** Any tutorial module, step lists, arrows or beams, NPC dialogue, quest system, "new player" checks.
8. **Monetization and social prompts.** Every `MarketplaceService:Prompt*`, `GroupService:PromptJoinAsync`, `SocialService:Prompt*`, daily-reward, starter-pack and update-log screen. Note *when* each one fires: on join, on character spawn, on a timer, or on player action.
9. **Analytics & configs.** Every `AnalyticsService:*` and `ConfigService:*` call.
10. **Platform handling.** `UserInputService.TouchEnabled`, gamepad bindings, `ContextActionService`, `GuiService.SelectedObject`, `ScreenInsets`, and any device checks.
11. **Code health relevant to the first minute.**
    - `wait(`, `spawn(` or `delay(`.
    - Unbounded loops on join.
    - Large `require` chains that yield before spawn.
    - Heavy `WaitForChild` chains.
    - `--!strict` coverage.

### A3. Extract the game design from the code

The goal is to describe the game the way a player would experience it. Derive it from code first. Ask the user only for what code can't reveal.

| Field | How to find it |
|---|---|
| Title promise | Ask (`[user]`), or infer from place name, README or the most prominent mechanic (`[inferred]`). |
| Core verb | The action the player repeats that the server rewards. Find the remote or tool/ProximityPrompt handler that grants the main currency or progress. |
| Most fun mechanic | Often not the core verb: rolls, hatches, big hits, transformations, rare drops. Look for VFX-heavy or rarity code. |
| Currencies & stats | Profile template, leaderstats, attributes. Record name, starting value, main sources and earn rate (per action, per second). |
| Items / units | Item config modules: name, price, rarity, stats. Record the cheapest useful item and its price. |
| Progression ladder | Upgrade tables, zone or area unlock prices, level curves, rebirth requirements. Record the first 3 rungs and their costs. |
| Time to first upgrade | Compute it: (first upgrade cost − starting currency) ÷ realistic early earn rate. Show the math. Over 5 minutes is a finding. |
| First reward | The first thing a new player is *given* or *earns*, and the earliest moment it can happen. |
| Goals shown | Anything that shows the player what to work toward: next-zone gates with prices, quest trackers, other players' rare items, leaderboards. |
| Session structure | Free-roam, rounds, matches, waves. Can a new player be killed by veterans or NPCs in the first minute? |
| Existing tutorial flow | Step by step: what the player is asked to do, how (text? arrows? NPC?) and in what order. Count text lines and characters. |
| Join sequence | Order and timing of everything from `PlayerAdded` to "player can act": profile load, character spawn, loading screen, cutscene, pop-ups, UI build. Estimate the seconds. |

### A4. Ask the user (once, compact)

Send this only after A1–A3, and only include what's still unknown. Example:

> To sharpen the critique, send what you have (skip what you don't):
> 1. Game title + what the thumbnail/icon shows
> 2. First-play bounce rate (≤60 s and 61–180 s), PTR, D1. Which dates? (Before/after 12 Oct 2026?)
> 3. New-user first-session retention at 30 s / 1 min / 5 min (Analytics → Engagement)
> 4. Any onboarding funnel data
> 5. Platform split (phone/tablet/PC/console)
> 6. Anything players see that isn't in code (Studio-placed UI, cutscene parts)
>
> I'm continuing with the critique now; numbers will only change the ranking, not the method.

Then continue. Don't end the turn waiting for these answers unless the code itself is unreadable.

### A5. Game Profile (template)

Output exactly this structure. Tag each line `[code path:line]`, `[user]` or `[inferred]`.

```
## Game Profile
- Title / promise: …
- Genre (closest playbook in 13-genre-playbooks.md): …
- Core verb: …            Most fun mechanic: …
- Currencies: <name> (start <n>, earns ~<n>/action or /s via <source>) …
- First items/units: <name> <price> …
- Progression: <rung 1 cost> → <rung 2 cost> → <rung 3 cost>; rebirth at …
- Time to first upgrade (computed): … s   [math]
- First reward: <what> at ~<s> s
- Visible goal in first 60 s: <what / none>
- Session type: free-roam | rounds | PvP | waves …
- Join sequence (est.): profile <s> → character <s> → loading screen <s> → cutscene <s> → pop-ups <list> → can act at ~<s> s
- Existing tutorial: <n> steps, <n> text lines (<n> chars), method: …
- Prompts/pop-ups in first 60 s: <list with trigger timing>
- Platforms handled: touch <y/n>, gamepad <y/n>, safe areas <y/n>
- Analytics: <funnels/events or none>    Configs/experiments: <… or none>
- Architecture: framework …, remotes …, save system …, UI …, strict coverage …%
- Unknowns: …
```

---

## Part B: Critique

### B1. Rules

- **Open with the verdict in one or two sentences.** The single biggest reason new players leave this game, and the evidence for it. No greeting, no praise, no "overall solid".
- **Severity is earned by evidence.** Use the Blocker/Major/Minor definitions in `12-audit-checklist.md`. If the evidence is only a guess, say "suspected" and name the number or playtest that would confirm it.
- **Be specific to this game.** "The first upgrade (`Pickaxe2`, 500 Gold) needs ~6.5 min of mining at 1.3 Gold/s [math]" beats "upgrades are too expensive".
- **Quantify where possible:** seconds to first action, clicks to first reward, words of text, pop-up count, draw calls, asset counts.
- **Cite the principle:** e.g. "breaks 'first reward ≤30 s' (03-first-minute-timeline.md)". The developer should be able to read why.
- **No invented problems.** A checklist group that passes gets one line: "Pop-ups: pass, nothing fires before the tutorial ends `[code path]`."
- **Correct the user's misconceptions directly** when they appear: "A cutscene won't fix this; your drop is in the ≤60 s window and the join takes ~14 s."

### B2. Jimmy walkthrough

Simulate the first 60–90 seconds for Jimmy: 7 years old, iPad, sound off, doesn't read English, dinner in two minutes. Base it on the join sequence and tutorial flow from the profile.

```
## Jimmy's first minute (simulated from code — verify with a real playtest)
0 s   Tapped Play. Loading screen with logo; fixed 5 s wait [ReplicatedFirst/Loading.client.luau:22]. → "boring"
5 s   Spawns facing a wall, first NPC is behind him [Workspace.SpawnLocation orientation]. → "where do I go?"
9 s   Daily reward pop-up [Client/DailyReward.client.luau:14]. Closes it without reading.
11 s  Starter pack pop-up. ← most likely bounce point (second pop-up)
…
```

Mark each "now what?" moment and the likely bounce point.

### B3. Critique output structure

```
## Verdict
<1–2 sentences: the #1 reason they leave + evidence>

## Score: <n>/100   (rubric: 12-audit-checklist.md)
Top 3 reasons new players leave, ranked:
1. …
2. …
3. …

## Jimmy's first minute
…

## Findings
| # | Severity | Area | Finding (game-specific) | Evidence | Costs | Principle |
|---|---|---|---|---|---|---|
| F1 | Blocker | Join/perf | … | path:line | ≤60 s bounce | 02 |
…

## Passing
- <group>: <one line why>

## Unknown until you send numbers / playtest
- …
```

### B4. Severity heuristics (universal)

| Situation | Default severity |
|---|---|
| Player can't act until >10 s after spawn (loading, cutscene with no skip, a blocking UI) | Blocker |
| Title promise not delivered by ~10 s (the core verb isn't reachable) | Blocker |
| A tutorial step that can't be completed (insufficient funds, unreachable or occupied target, forced stand-still with no feedback) | Blocker |
| ≥2 pop-ups or any purchase/group prompt before the tutorial ends | Blocker if on join, else Major |
| No onboarding funnel at all | Major (it blocks measurement of everything else) |
| First reward later than ~30 s or needing more than 2 actions | Major |
| First upgrade not affordable within ~5 min | Major |
| Tutorial text > ~6 words per instruction, or any paragraph | Major |
| No visible goal in the first 60 s | Major |
| Touch or gamepad can't complete the tutorial (hover-only, keyboard-only prompt, tiny targets) | Blocker for that platform |
| Tutorial repeats for returning players / resets on death | Major |
| Sound-only cue | Minor (Major if it's the only cue for a required step) |
| Camera or cursor locked at join | Major |
| New players exposed to veterans/PvP in the first minute | Major (Blocker in pure PvP games) |
| Features 30+ min away explained in onboarding | Minor |
| `wait()` / deprecated APIs in join path | Minor (Major if it measurably delays spawn) |

These are defaults. Upgrade or downgrade with evidence and say why.

---

## Part C: Change plan and approval stop

### C1. Building the plan

1. **Turn findings into changes.** One plan item can fix several findings. Every Blocker and Major gets an item or an explicit "not fixing because …".
2. **Order by expected impact on the first 3 minutes:**
   1. Instrumentation (onboarding funnel), if missing. Without it nothing else can be measured.
   2. Join performance and loading.
   3. Promise / core verb by 10 s.
   4. Impossible steps and pop-ups.
   5. First reward and the boosted first action.
   6. Goal visibility.
   7. Text → world teaching, beams, HUD reveal.
   8. Contextual tips for everything moved out of the first minute.
   9. Platform fixes (touch/console).
   10. Cutscene: only as an A/B test.
   11. Minor polish.
3. **Tune every item to the game.** Use its names from the Game Profile:
   - step names from its loop, e.g. `"MinedFirstOre"` rather than `"FirstCoreAction"`;
   - thresholds computed from its prices and earn rates;
   - beams to its tagged parts;
   - pop-ups it actually has.
4. **Choose the right toolkit module from `11-luau-implementation.md`** for each item, and say which one. Adapt it to the game's framework. Don't add the full toolkit if the game only needs two pieces.
5. **List the work only the user can do:**
   - tagging parts in Studio (CollectionService tags);
   - setting `SpawnLocation` orientation;
   - uploading beam/icon textures and pasting their ids;
   - creating config keys and experiments in Creator Hub;
   - running the phone and console playtest.
6. **Recommend a ship order.** Usually: instrumentation first, then the top Blocker alone, check the funnel next day, then continue. The user may still approve everything at once. If they do, warn once that the funnel will show the combined effect only.

### C2. Plan output

```
## Change plan (nothing has been changed yet)

1. Add onboarding funnel for <game>'s real first-minute steps  [Major]
   Fixes: F4 (no measurement)
   Change: log Joined → Spawned → <CoreVerbFirst> → <FirstRewardName> → … (8 steps) server-side, device + variant fields
   Files: create src/server/Onboarding/OnboardingFunnel.luau, src/shared/OnboardingConfig.luau; modify src/server/Services/MiningService.luau (+3 lines)
   Studio/Creator Hub: none
   Data impact: adds profile keys Onboarding = {step = 1, done = false, tips = {}} with defaults
   Verify with: Analytics → Funnels → Onboarding, next day; find biggest drop
   Risk: low — logging only

2. …

Files touched: <n> created, <n> modified, 0 deleted.
Recommended order: ship 1 + 2 first, check the funnel tomorrow, then 3–5.

Reply "go" to apply all, list numbers to apply some (e.g. "1, 3, 4"), or tell me what to change.
```

### C3. The stop

End the turn after the plan. Don't write, create or edit files. Don't stage code "to save time". The next user message decides what happens:

| User reply | Action |
|---|---|
| "go" / "yes" / "approve" / "do it" | Implement every item, in plan order. |
| A list of numbers | Implement only those. Mention any dependency, e.g. "3 needs 1's config module; I'll include just that module". Ask if the dependency wasn't in their list. |
| Changes to items | Revise the plan, show only the changed items plus the new totals, and stop again. |
| A question | Answer it and stop again. A question isn't approval. |
| "No" / silence on an item | Don't implement it. |

### C4. During implementation

- Re-read each file just before editing it. The user may have changed it since Phase 1.
- If reality differs from the plan (the function moved, the problem is already fixed, the fix needs an unplanned file or data migration), stop that item and report it. Ask before deviating.
- After the approved items, run Phase 6 from SKILL.md (verify + hand-off). Include a short diff summary per file.
