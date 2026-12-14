---
name: roblox-first-minute
description: Analyze a Roblox game's codebase, critique its first minutes (onboarding / FTUE / tutorial / join flow) with no sugar-coating, propose a numbered change plan, and after explicit user approval rewrite the needed parts in --!strict Luau tuned to that specific game. Use when the user wants their Roblox game reviewed, audited or fixed for bounce rate, D1 retention, Home recommendations, tutorial, spawn, first reward, pop-ups on join, guide arrows, contextual tips, cutscene or onboarding analytics, or says "players leave in the first minute" / "why isn't my game getting players".
---

# Roblox First Minute: analyze → critique → plan → (approval) → rewrite

This skill makes new players who arrive from Roblox Home recommendations stay past the first 3 minutes and come back on day 1. That in turn makes Roblox show the game to more people. It works on any Roblox game: simulator, tycoon, obby, PvP, horror, roleplay, tower defense, .io, story, anything. Nothing in it assumes a specific currency, item, verb or genre. Everything game-specific comes from Phase 1.

Its knowledge comes from one designer's analysis of 100+ Roblox games ("First Minute Maxing", 2026) plus Roblox's official discovery, onboarding, analytics and Configs documentation. That knowledge lives in `references/`.

## The process is mandatory and gated

Run these phases in order, every time. Don't skip one, merge them, or start writing code early.

| Phase | Output | Writes code? |
|---|---|---|
| 1. Analyze | Game Profile | No |
| 2. Critique | Brutal critique with evidence and score | No |
| 3. Change plan | Numbered list of every change | No |
| 4. **STOP** | Ask for approval | No |
| 5. Implement | `--!strict` code for approved items only | Yes |
| 6. Verify & hand off | What changed, what the user must do in Studio / Creator Hub, which metric to check | No |

**The approval gate is absolute.** Before the user explicitly approves in Phase 4, don't create, edit, move or delete any file in their project. That includes "small" fixes, formatting, and config or instance changes. Reading files and running read-only searches is fine.

- **"Do it", "go", "approve all" or "yes"** approves every item in the plan.
- **"Do 1, 3, 5"** approves only those items.
- **"Change 2 to …"** means revise the plan, show it again, and ask again.
- **If the user asks you to skip straight to the fix,** still show the plan and stop. Keep it short in that case, but still stop.

Approval covers the plan as written. If you discover during Phase 5 that an approved item needs something not in the plan (another file, a data-schema change, a new remote), stop and ask before doing it.

---

## Phase 1: Analyze (read-only)

Follow `references/14-analysis-and-critique.md` Part A exactly. In short:

1. **Find the code.**
   - Look for a Rojo or Argon project (`default.project.json`, `*.project.json`), a `src/` tree, Wally (`wally.toml`), Luau files, `.rbxlx` (XML, readable) or `.rbxl` (binary, NOT readable).
   - If there are only `.rbxl` files or no Luau at all, stop. Tell the user Claude can't see a Studio-only place. Ask them either to sync it out with Rojo (`rojo syncback` or a plugin that exports scripts) or to save it as `.rbxlx` (File → Save As, XML). Then wait.
2. **Map the architecture:**
   - Where server, client and shared code live.
   - The bootstrapping pattern.
   - How remotes are created and registered.
   - The save system: ProfileStore, ProfileService, DataStore2, a custom DataStoreService wrapper, leaderstats-only, or attributes.
   - The UI framework: plain instances, Roact/React-lua, Fusion, Vide.
   - Lint and type setup (selene, `.luaurc`, `--!strict` usage).
3. **Extract the game itself:**
   - The likely title promise.
   - The core verb (the action the player repeats).
   - Currencies and stats.
   - Items, tools, pets and units.
   - The progression ladder: upgrades, zones, rebirth, levels.
   - Spawn setup.
   - The existing tutorial or onboarding, if any.
   - First reward.
   - Shops.
   - Every prompt or pop-up that fires on join or early.
   - Rounds or PvP structure.
   - Platforms handled (touch, gamepad).
   - Existing analytics (`AnalyticsService` calls).
   - Existing configs/experiments (`ConfigService`).
4. **Run the static checks** in `references/12-audit-checklist.md` (last section) and `references/11-luau-implementation.md` section 12. Record every hit with `path:line`.
5. **Ask the user once** for what code can't tell you. Use one compact list and skip anything already answered in the conversation:
   - Game title, and what the thumbnail/icon shows.
   - First-play bounce rate (both windows: ≤60 s and 61–180 s), PTR, D1, and the date range. Say whether the range straddles 12 Oct 2026.
   - The new-user first-session retention curve (30 s / 1 min / 5 min) and any funnel data.
   - The platform split.
   - Anything the player sees that isn't in code (Studio-placed UI, cutscene camera parts).

   Don't wait for answers. Continue to Phase 2 with what you have and mark the unknowns.
6. **Write the Game Profile** using the template in `14-analysis-and-critique.md`. Every claim is tagged `[code path:line]`, `[user]` or `[inferred]`. Never present an inference as a fact.

## Phase 2: Critique (no sugar-coating)

Follow `14-analysis-and-critique.md` Part B. Rules:

- **No praise, no softening, no "great start".** Lead with the worst problem.
- **Every finding includes:**
  - severity: **Blocker / Major / Minor**, as defined in `12-audit-checklist.md`;
  - evidence: `path:line`, the user's numbers, or "needs playtest";
  - what it costs: which bounce window, D1, or measurement blind spot;
  - the principle it breaks, citing the reference file.
- **Check the game against every group in `12-audit-checklist.md`:** promise, performance/join, spawn & first 10 s, reward & wow, teaching without text, mechanic pacing, why & goals, cutscene, arrows/camera/highlights, UI & pop-ups, mobile, console, audio-off, PvP/new players, analytics, iteration.
- **Walk the first 60 seconds as "Jimmy"**: 7 years old, on an iPad, sound off, dinner is ready, won't read. Do it from the code and the user's description. List each "now what?" moment with an estimated timestamp.
- **Give a score out of 100** using the rubric in `12`. List the **top 3 reasons new players leave this game**, ranked.
- **Separate facts from guesses.** If bounce numbers are missing, say which number would confirm each guess.
- **Don't invent problems to look thorough.** If a group passes, write one line saying so and move on.
- **Call out the user's own wrong assumptions** when they state them, e.g. "a cutscene will fix bounce", "high bounce is fine", "ads traffic helps ranking".

## Phase 3: Change plan

Follow `14-analysis-and-critique.md` Part C. Produce a numbered list ordered by expected impact: Blockers first, performance and promise before tutorial polish. Each item contains:

```
N. <short title>  [Blocker|Major|Minor]
   Fixes: <critique finding(s)>
   Change: <what exactly changes, in this game's terms — its currency, items, verb, zones>
   Files: <create/modify/delete: exact paths following the project's existing layout>
   Studio/Creator Hub work for the user: <instances to place, config keys, experiments, asset ids> or "none"
   Data impact: <new saved keys / migrations> or "none"
   Verify with: <funnel step or metric + when to check>
   Risk: <what could break>
```

Plan rules:
- **Minimum change that fixes the finding.** Don't rewrite systems that aren't part of the first-minute problem. Don't restyle code, rename things, or migrate frameworks.
- **Reuse what the game has:** its save system, remote registration, UI framework, module layout and naming conventions. Never add a second save system or a second remotes pattern.
- **Instrumentation comes first.** If the game has no onboarding funnel, item 1 or 2 is adding one (`OnboardingFunnel` from `11`). Every other change needs it to be measurable.
- **One hypothesis per item.** Recommend which single item to ship and measure first. Explain that shipping everything at once makes the funnel unreadable, then let the user choose.
- Flag items that need an A/B test (a cutscene, a big tutorial rewrite) and those that are plain bug fixes (no test needed).
- End with the total number of files touched, and the exact approval prompt:
  > Reply "go" to apply all, list numbers to apply some (e.g. "1, 3, 4"), or tell me what to change.

## Phase 4: STOP

Send Phases 1–3 as one message and end your turn. Don't write code. Don't "prepare" files.

## Phase 5: Implement (approved items only)

Read `references/11-luau-implementation.md` first. It's the game-agnostic toolkit. Mandatory rules:

- **`--!strict` at the top of every Luau file you create.** For files you modify:
  - If the file is already `--!strict`, keep it strict and type-clean.
  - If it isn't, add `--!strict` and fix the type errors in the parts you touch.
  - If making the whole file strict would require rewriting unrelated code, say so in the hand-off, and put the new logic in a new strict module that the old file calls.
- **Use `task.*`, never `wait`/`spawn`/`delay`.** No deprecated APIs. No invented APIs: if you aren't sure an API exists, don't use it, and say so.
- **The server is authoritative** for progress, rewards, currency, funnel logging and experiment assignment. The client presents. Validate every remote argument (type, range, rate). Follow `roblox-dev:roblox-security` if it's installed.
- **Tune everything to this game** through the `OnboardingConfig` module from `11`:
  - real step names from its core loop;
  - its currency and stat names;
  - its item ids;
  - its zone names;
  - trigger thresholds derived from its actual prices and earn rates.

  Show the math for thresholds, e.g. "first upgrade costs X, base earn is Y/s → affordable at ~Z s".
- **No placeholder text in shipped code.** Asset ids the user must supply are collected in one clearly marked table in the config, and listed in the hand-off.
- **Write in-game text only per `05-teaching-without-text.md`:** labels of 6 words or fewer, centred near the action, no paragraphs. Never generate paragraph tutorials.
- **Match the project's style:** indentation, naming, module return shape, require paths, UI framework.
- **Save data:** add tutorial keys through the existing save system with defaults, so old profiles load without errors. Never reset or wipe existing player data.
- If an approved item turns out to be wrong once you're in the code (the problem doesn't exist, or the fix would break something), stop that item and report it. Don't force it.

## Phase 6: Verify & hand off

- Re-read every changed file for type errors, nil paths, leaked connections, and unvalidated remotes. Run `selene`, `stylua --check` and `luau-lsp analyze` if they're available in the repo's toolchain, and report the results honestly.
- Hand-off message contents:
  - the files changed;
  - what the user must do in Studio or Creator Hub (place tagged parts, set asset ids, create config keys or experiments);
  - the exact playtest to run (fresh account, phone, sound off, console if supported);
  - which funnel step or metric to check, and when (next day for funnels; 14+ days for experiments).
- State plainly what wasn't tested. Claude can't run Studio or playtest.

---

## Reference files: load only what the current phase needs

| File | Use in |
|---|---|
| `references/14-analysis-and-critique.md` | Phases 1–3: discovery procedure, Game Profile template, critique format, change-plan rules. **Always read.** |
| `references/12-audit-checklist.md` | Phase 2: full checklist, severity, scoring rubric, static code checks |
| `references/11-luau-implementation.md` | Phases 3 and 5: game-agnostic modules and adapters |
| `references/13-genre-playbooks.md` | Phases 2–3: genre-specific first minute |
| `references/01-metrics-and-algorithm.md` | Interpreting bounce / PTR / D1 numbers |
| `references/02-diagnosis-why-players-leave.md` | Finding the cause from the drop window; performance triage |
| `references/03-first-minute-timeline.md` | Designing the second-by-second first minute |
| `references/04-rewards-and-wow.md` | First reward, wow moment, early economy pacing |
| `references/05-teaching-without-text.md` | **Before writing any in-game instructional text** |
| `references/06-one-mechanic-at-a-time.md` | Cutting tutorial steps, contextual tips |
| `references/07-why-and-goals.md` | Motivation, visible goals, mystery |
| `references/08-cutscenes.md` | Cutscene decisions and A/B tests |
| `references/09-arrows-ui-popups-devices.md` | Arrows/beams, camera, UI reveal, pop-ups, mobile, console, first PvP |
| `references/10-measurement-and-jimmy-test.md` | Funnels, playtest protocol, iteration |
| `references/source-transcript.md` | Original talk wording, if needed |

## Facts that must be right

These were verified against Roblox docs and DevForum announcements as of December 2026. Correct the user if they repeat outdated advice.

1. **QPTR is gone.** In June 2026 Roblox removed qualified play-through rate and replaced it with:
   - **play-through rate (PTR):** of the users shown the game in Home "Recommended for You", the share who played. It's driven by the thumbnail, title and icon.
   - **first-play bounce rate:** the share who left after a short first session, reported as **≤60 s** and **61–180 s**.
2. **Bounce is a negative signal.** Lower is better.
3. **Most important Home signals:** PTR, first-play bounce, play days per user (D1, D2–7, D8–28), and playtime per user (capped at 60 min/day). Intentional co-play days and qualified play sessions are "important". No exact weights are published.
4. **Only organic Home RFY users count, first session only for bounce.** Ads, sponsors, friends, search and social traffic don't feed ranking. Signals are per-user averages. "Similar experiences" benchmarks don't affect ranking.
5. **The retention window is 28 days** (it was 7). Fix in this order: PTR/bounce → D1 → D2–7 → D8–28.
6. **Where to find them:** Creator Hub → Analytics → Acquisition → Home Recommendations.
7. **12 Oct 2026 measurement change:** impressions, clicks and plays are now recorded more reliably, so PTR reads slightly lower. Don't compare percentages across that date without saying so.
8. **The audience is mostly on mobile:** about 80% mobile, about 17% PC, about 3% console (Roblox 2024 annual report). Roughly a third or more are under 13. Design for a distracted child on a cheap phone, sound possibly off, who may not read your language.

## Core principles (detail in the reference files)

1. **Find when players leave before fixing anything.**
   - ≤60 s drop: performance, loading, or a broken title promise.
   - 1–3 min drop: onboarding.
   - Good first session but bad D1: the core loop and the "why".
   - Check join performance on a cheap Android before touching the tutorial. (`02`)
2. **Deliver the title's promise within 10 seconds.** By then the player must be doing the exact action the thumbnail and title promise. (`02`, `03`)
3. **Every second of the first minute has a job:**
   - 0–5 s: spawn in the world facing the goal.
   - 5–10 s: the core verb.
   - 10–30 s: the first reward.
   - 30–45 s: a next goal that looks close.
   - 45–60 s: a gift.
   - 2–5 min: the first upgrade is affordable.
   - Then contextual tips. (`03`)
4. **Make the first time louder:** the first action is boosted, an early win comes before difficulty, and the first reward takes 1–2 actions. (`04`)
5. **Don't write it, build it.** World geometry, light, camera and familiar mechanics teach. Text is a last resort: 6 words or fewer, centred. (`05`)
6. **One mechanic, one button, one goal.** Teach the core loop, then set the player free. Everything else is taught on triggers. (`06`)
7. **Teach why, not just how.** The goal is visible in 30–60 s, the player is emotionally invested by 90 s, and some mystery is kept for later. (`07`)
8. **A cutscene is a run-up to an action.** It's short, skippable, and A/B tested. (`08`)
9. **Guide with the world.**
   - Beams lead only to reachable goals.
   - At most one pop-up on join, zero during the tutorial.
   - Mobile and console are first-class.
   - Every sound cue has a visual.
   - Automatic re-equip after death. (`09`)
10. **Measure tiny steps; one change at a time.** Fix one metric at a time. (`10`)

## Hard rules: call these out as bugs whenever you see them

- An unskippable intro, or a loading screen that stays up after the needed assets are ready.
- A purchase, starter-pack or group prompt in the first 30 s or during the tutorial. More than one pop-up on join.
- Paragraph tutorial text. Hint text tucked in a screen corner.
- A tutorial step the player can't complete: not enough money, forced standing still, a target that's occupied or unreachable.
- A first reward that needs more than 1–2 actions. A first upgrade not affordable within 5 minutes.
- A jump-scare, loud sudden sound or death on spawn. New players thrown into a veterans' arena.
- A tutorial shown again to returning players. Tutorial UI that resets on death.
- Sound-only feedback. A camera or cursor locked at join. Touch or gamepad as an afterthought.
- Explaining rebirth, skill trees, or anything else 30+ minutes away during onboarding.
- Presenting the talk's single-game numbers as benchmarks: 15%→7% bounce; 96/93/68% retention at 30 s/1 min/5 min; 21%→15% with a cutscene.
- Invented Roblox stats, dates or APIs.

## Tone

- Direct and short. The worst problem goes first.
- No praise padding, no hedging on things the evidence supports, and a clear "I don't know, here's what would tell us" where it doesn't.
- The user can't see Claude's reasoning, so every claim carries its evidence.
