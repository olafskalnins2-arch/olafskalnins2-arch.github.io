# 14 — Analysis, critique and change-plan procedure (core loop)

When to read this: at the start of every run. Part A drives Phase 1 (Analyze), Part B drives Phase 2 (Critique), Part C drives Phases 3–4 (Change plan and approval stop).

The skill is universal. A core loop can only be judged in the game's own terms: its verb, its currency, its numbers. Analysis reads those from the code. Never carry over example nouns from other reference files ("monsters", "cops", "classes", "coins") into a game that doesn't have them.

---

## Part A: Analysis (read-only)

### A1. Locate the code

| Look for | Meaning |
|---|---|
| `default.project.json`, `*.project.json` | Rojo/Argon. The tree tells you where server, client and shared code live. |
| `wally.toml`, `Packages/` | Dependencies. Check for ProfileStore/ProfileService (saving), Knit (framework), ReplicaService/Reflex/Charm (state), networking libs. |
| `aftman.toml` / `rokit.toml` / `foreman.toml` | Toolchain: selene, stylua, luau-lsp available for Phase 6? |
| `.luau` / `.lua`, `*.server.*`, `*.client.*` | Scripts. |
| `*.rbxlx` / `*.rbxmx` | XML, readable. Scripts sit in `<ProtectedString name="Source">`. |
| Only `*.rbxl` / `*.rbxm`, or no scripts | Binary or missing. Stop and ask the user to export (SKILL.md Phase 1). |

### A2. Architecture map

Record with paths:
- Server and client bootstrap, and the framework.
- The remote creation and registration pattern.
- The save system: its read/write/update API, the default-data template, the "loaded" signal, and whether there's a migration or version field.
- Player state: where currency, stats, inventory, levels, zones and rebirths live, and how the client sees them.
- The UI framework, and where shops and upgrade screens are built.
- Config modules: price tables, item definitions, drop tables, zone definitions. These are the most important files for this skill.
- Instrumentation: `AnalyticsService:*` and `ConfigService:*` calls.
- Monetization touching the loop: passes and products that boost speed or luck, paid random items, odds UI, `PolicyService`.

### A3. Extract the loop from code

Work through this list in order. Tag every result with its evidence.

1. **Sources.** Search for every place a currency or progress value *increases*. Typical patterns:
   - `Data.Coins +=`, `:Increment`, `leaderstats.X.Value +=`, `AddCurrency(`, `Give(`, `Reward(`;
   - handlers of the main RemoteEvent, ProximityPrompt `Triggered`, `Touched` collectors, tool `Activated`;
   - round-end payouts, timers and idle income.

   For each source, record: trigger, amount, frequency or cooldown, server-validated (y/n), and the path.
2. **The core verb.** Of those sources, find the one a player triggers most per session: high frequency, small reward, central to the UI. That's the minute-to-minute action. Name it with the game's own word: mine, hatch, steal, fight, clean, deliver, build. If two compete, note both, and treat that as a cohesion finding.
3. **Sinks.** Search for every place currency *decreases*: purchases, upgrades, unlocks, crafting, fees, repairs, consumables, rebirth resets. For each sink, record price(s), what it changes, and its category: **stat**, **efficiency**, **access** (new area or tier), **new verb**, **cosmetic/status**, or **consumable**.
4. **The progression ladder.** Take the first 5–10 tiers of each main track (tools, upgrades, zones, levels) from the config tables and build the progression table (`13` template):

   | Tier | Cost | Earn rate at that point (per min) | Time to afford | Unlocks | Ratio to previous cost |

   - Estimate the earn rate from the source amounts and realistic action frequency. State your assumptions, e.g. "1 action per 1.5 s, 70% uptime".
   - Flag walls: a tier ratio ≥ 10×, or a time-to-afford beyond a normal session (~15–30 min early game) with nothing new to do meanwhile.
5. **The progression engine.** Do power-ups change *how the loop feels*, or only the numbers? List which tiers add a new verb, area, enemy or tool behaviour versus a pure multiplier.
6. **The meta loop.** Collection (index/pets/items), rebirth/prestige (what it resets, what it unlocks), status (titles, leaderboards, cosmetics), building/decoration, quests and dailies, seasons and passes, events, trading, offline/idle progression. For each, note which core-loop stage it feeds.
7. **Reasons to return tomorrow.** Timers, offline growth, daily rewards and streaks, limited events, social commitments, unfinished goals. These map to the Home "play days" signal.
8. **The system inventory.** List every service, module and UI screen. Classify each by loop stage (explore / act / reward / spend / power-up / meta / social / monetization / infrastructure). Mark each as **strengthens**, **augments**, **competes (parasitic)** or **orphan** (`05`).
9. **Roles.** Teams, classes or modes. For each role, fill the role matrix (`13`): what it does in each loop stage, and its earn rate. Look for a role with a weaker loop (`04`).
10. **Rewards and odds.** Random rolls: where they're computed (server?), whether there's a pity system, odds tables, whether odds are shown in UI as %, whether they sum to 100%, and whether they're purchasable with Robux directly or indirectly. Check the `PolicyService` restriction.
11. **Code health for loop systems.**
    - Server authority on every currency change.
    - Remote validation and rate limits.
    - `while true` income loops, and their caps.
    - `wait()` usage.
    - `--!strict` coverage.
    - Whether progression saves through the save system (not just attributes).

### A4. Ask the user (once, compact; skip what's known)

> To sharpen the critique, send what you have (skip what you don't):
> 1. What should playing feel like? (e.g. "power fantasy", "collecting", "hanging out with friends")
> 2. D1 / D7 / D30, play days per user, playtime per user, average session length
> 3. Economy dashboard: top 3 sources, top 3 sinks, is average wallet balance growing?
> 4. What do your day-30 players actually do all session?
> 5. Most common player complaints / requests
>
> I'm continuing now; numbers will change the ranking, not the method.

Continue without waiting.

### A5. Output: Game Profile + Loop Map

```
## Game Profile
- Title / intended feeling (MDA aesthetic): …
- Closest genre loop (03-genre-loop-library.md): …
- Core verb (most-fired source): <verb> — <handler path:line>, ~<n> per min
- Core loop as built (one line, game's nouns): <Verb> → <Outcome> → <Reward> → <Spend on> → <Power-up effect> → back
- Currencies: <name> (sources: …; sinks: …; soft/hard/event/premium)
- Progression tracks: <track>: tiers … (table below)
- Meta loop(s): …
- Reasons to return tomorrow: …
- Roles: …
- Random rolls: <where>, odds shown <y/n, %>, Robux-linked <y/n>, PolicyService check <y/n>
- Instrumentation: economy events <y/n>, progression events <y/n>, custom/funnels <…>, configs <…>
- Architecture: framework …, remotes …, save …, UI …, strict coverage ~…%
- Unknowns: …

## Loop Map (as built)
Moment-to-moment: …
Core loop:    [Verb] → [Outcome] → [Reward] → [Spend] → [Power-up] ↺
Meta loop:    …
Systems feeding stages: (system map table from 13)
Progression table: (from A3.4, with math and assumptions)
Economy ledger: (sources/sinks per hour at early, mid, late stage)
```

---

## Part B: Critique

### B1. Rules

- **Verdict first:** one or two sentences naming the single biggest loop failure, with its evidence.
- **Three time-slices**, each with a verdict and evidence:
  - **Minute 1:** with zero upgrades, is the core verb satisfying? Check feedback (VFX, sound plus visual, numbers), responsiveness, and the reward per action.
  - **Hour 1:** is the next power-up always visible and reachable within minutes? Does a power-up visibly change the loop?
  - **Day 30:** what's left to do? Same verbs against new challenges, new places, new verbs (good)? Or only bigger numbers, or nothing (bad)? Apply the RPG test: does the final-dungeon version of the loop exist?
- **Math beats adjectives.** Show the calculation behind every pacing or economy claim.
- **The baseball check:** does the game's effort go into the highlights (rare events, cutscenes, big unlocks) while the repeated act stays dull? Say so.
- **The tie-back check:** list orphan and parasitic systems by name and path.
- **Roles:** name any role whose earn rate or loop is clearly worse.
- **Policy and ethics:** missing % odds, no `PolicyService` restriction check, deceptive pressure. These are Blockers, regardless of retention impact.
- **No invented problems.** Groups that pass get one line.
- **Correct the user's misconceptions directly.**

### B2. Severity defaults (adjust with evidence)

| Situation | Default |
|---|---|
| Currency, progress or rolls decided on the client, or an exploitable remote | Blocker |
| Paid random items without % odds before purchase, or without a `PolicyService` restriction check | Blocker |
| The core verb has no feedback or no meaningful payoff | Blocker |
| No reachable next goal within the first ~10 minutes | Blocker |
| A progression wall (≥10× jump or > ~1 session to afford) with nothing new to do | Major (Blocker if it's in the first hour) |
| Power-ups are pure multipliers through the whole ladder: nothing new to see or do | Major |
| A currency with no meaningful sink, or a growing average wallet | Major |
| No meta loop or reason to return tomorrow | Major |
| An orphan system that's visible in the UI and confuses players | Major; otherwise Minor |
| A parasitic system that pulls players out of the loop with no return | Major |
| A role whose loop is clearly weaker | Major |
| Rebirth that only multiplies | Major |
| No economy or progression instrumentation | Major (it blocks measurement) |
| An event that prints main currency | Major |
| `wait()` or non-strict loop code | Minor |

### B3. Critique output

```
## Verdict
<the #1 loop failure + evidence>

## Score: <n>/100   (rubric: 12-audit-checklist.md)
Top 3 loop failures, ranked:
1. …
2. …
3. …

## The loop at three moments
- Minute 1: …
- Hour 1: …
- Day 30: …

## Findings
| # | Severity | Area | Finding (game-specific, with numbers) | Evidence | Hurts | Principle |
|---|---|---|---|---|---|---|
| F1 | … | Progression | Tier 4 (Drill, 50,000) needs ~21 h at 40/min; nothing else unlocks meanwhile | config/Tools.luau:31 + math | D7, play days | 06 |

## Passing
- <group>: <one line>

## Unknown until you send numbers / playtest
- …
```

---

## Part C: Change plan and approval stop

### C1. Build the plan

1. **Turn findings into changes.** Every Blocker and Major gets an item or an explicit "not fixing because …".
2. **Order** (SKILL.md Phase 3):
   1. instrumentation;
   2. exploits and economy bugs;
   3. core verb feel and payoff;
   4. walls and curve;
   5. sinks and inflation;
   6. meta loop and reason to return;
   7. orphan and parasitic systems;
   8. roles;
   9. live-loop enhancements;
   10. polish.
3. **Be concrete in the game's terms**, with numbers. Example: "Rebalance tool tiers 3–6 to a ratio of 2.5× with tier 5 unlocking the Cave zone. New costs: 2,500 / 6,250 / 15,600 / 39,000. Time-to-afford at expected earn becomes 6 / 9 / 14 / 20 min." Put the full table in the plan.
4. **Existing players.** For any curve, price or currency change, state how current saves are affected and handled: grandfather, convert, compensate, or "no effect". Never silently devalue progress.
5. **Pick the toolkit modules** from `11` (`LoopTelemetry`, `Economy`, `Curve`, `RewardTable`, `RandomRoll`, `SessionGoals`, `EventCurrency`, `LoopConfig`) and say which each item uses.
6. **List the user's own tasks:**
   - config keys and experiments in Creator Hub;
   - asset ids;
   - an odds-display UI design if it's built in Studio;
   - announcements to players about economy changes.
7. **Recommend a ship order:** instrumentation plus one loop fix, measure, then continue.

### C2. Plan output

```
## Change plan (nothing has been changed yet)

1. Instrument the loop  [Major]
   Fixes: F7
   Change: LogEconomyEvent on all 6 sources / 9 sinks; LogProgressionEvent for Tools and Zones tracks; cycle-time custom event for <verb>
   Files: create src/server/Loop/LoopTelemetry.luau; modify src/server/Services/MiningService.luau (+4), ShopService.luau (+3)
   Studio/Creator Hub: none
   Data impact: none
   Verify with: Analytics → Economy and Progression, after 24 h ("View Events" to confirm sooner)
   Risk: low

2. …

Files touched: <n> created, <n> modified, 0 deleted. Existing player data: <summary>.
Recommended order: 1 + 2 now, check economy dashboard in 24 h and D7 next week, then 3–5.

Reply "go" to apply all, list numbers to apply some (e.g. "1, 3, 4"), or tell me what to change.
```

### C3. The stop

End the turn after the plan.

| User reply | Action |
|---|---|
| "go" / "yes" / "approve" / "do it" | Implement all items, in order. |
| A list of numbers | Implement only those. Name any dependency and ask if it wasn't included. |
| Edits | Revise the affected items, re-show them, and stop. |
| A question | Answer it and stop. |

### C4. During implementation

- Re-read each file just before editing it.
- If reality differs from the plan, stop that item and ask.
- After the approved items, do Phase 6 (verify + hand-off) with a short diff summary per file, the final numbers tables, and the measurement schedule.
