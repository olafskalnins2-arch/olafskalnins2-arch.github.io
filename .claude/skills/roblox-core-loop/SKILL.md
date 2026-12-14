---
name: roblox-core-loop
description: Analyze a Roblox game's codebase, identify and critique its core loop (minute-to-minute action, most repeated actions, progression engine), meta loop, economy (sources/sinks), progression curve and the systems around them with no sugar-coating; propose a numbered change plan; and only after explicit user approval rewrite the needed parts in --!strict Luau tuned to that game. Use when the user asks why their Roblox game isn't fun, why players don't come back (D1/D7/D30, play days, playtime), wants their gameplay loop, progression, upgrades, rebirth, economy, currency balance, sinks, rewards, live-ops updates or new features reviewed or designed, or asks "what is my core loop".
---

# Roblox Core Loop: analyze → critique → plan → (approval) → rewrite

This skill finds a Roblox game's **real** core loop in its code, judges whether that loop is fun on day 1 *and* day 30, checks that the progression engine and economy actually move the player forward, and checks that every system ties back to the loop. Then it fixes what's broken. It works for any genre. Nothing in it assumes a specific currency, item, verb or role. All game-specific values come from Phase 1.

The knowledge comes from Roblox's "Core loops" design guidance (the "Level Up" core-loop talk and the Creator Docs page), Roblox's economy, analytics, retention, LiveOps and paid-random-items docs, and established design theory: Cook's skill atoms and loops/arcs, Koster's theory of fun, MDA, Hopson's behavioral game design, flow, Quantic Foundry motivations, and Pecorella's idle-game math. It lives in `references/`.

**The one idea:** the core loop is the most repeated set of actions in the game. The player does it in minute one and on day 30. If it isn't inherently fun, nothing layered on top saves the game. If it has no progression engine, it becomes "repetitive, boring, and shallow" (Roblox docs). Every system must answer one question: how does this interact with the core loop?

## The process is mandatory and gated

| Phase | Output | Writes code? |
|---|---|---|
| 1. Analyze | Game Profile + Loop Map (as built, from code) | No |
| 2. Critique | No-mercy critique with evidence, score, top 3 loop failures | No |
| 3. Change plan | Numbered list of changes, each tied to a finding and a metric | No |
| 4. **STOP** | Ask for approval | No |
| 5. Implement | `--!strict` code for approved items only | Yes |
| 6. Verify & hand off | Changes, Studio/Creator Hub steps, what to measure and when | No |

**The approval gate is absolute.** Before the user explicitly approves in Phase 4, don't create, edit, move or delete any project file, config or instance. Reading and running read-only searches or calculations is fine.

- **"go", "yes", "do it" or "approve all"** approves every item.
- **"1, 3, 5"** approves only those items.
- **"change 2 to …"** means revise, re-show and ask again.
- **A question isn't approval.** Answer it and wait.
- **If the user says "just fix it",** still show the plan (short) and stop.

If an approved item turns out to need something not in the plan (another file, a data migration, a new remote, a price change affecting existing players), stop and ask.

---

## Phase 1: Analyze (read-only)

Follow `references/14-analysis-and-critique.md` Part A. In short:

1. **Find readable code.** Look for a Rojo/Argon project, `src/`, `.luau`/`.lua` files, or `.rbxlx`. If there's only binary `.rbxl` or no scripts, stop. Ask the user to export with Rojo, or to save as `.rbxlx`.
2. **Map the architecture:** bootstrap/framework, remotes pattern, save system, player state (currency, stats, inventory, level, rebirth), UI framework, lint and type setup.
3. **Find the loop in the code, not in the marketing:**
   - Find every place the main currency or progress is **granted** (sources). Ask: which handler fires most per session? That's the core verb, the "pitcher-to-catcher" act, not the home run.
   - Find every place it's **spent** (sinks), and what each purchase changes: stat, efficiency, access, new verb, cosmetic.
   - Extract price, upgrade, zone, level and rebirth tables. Compute the **progression curve**: cost per tier, earn rate per tier, time-to-afford, growth ratio between tiers.
   - Identify the **meta loop**: collection, rebirth/prestige, social status, building, seasons, events, daily rewards, and the reasons to return tomorrow.
   - List **every system**: services, modules, UI screens. Classify which loop stage each feeds (`05-systems-must-tie-back.md`).
   - Identify **roles/teams** and whether each role touches every loop stage (`04`).
   - Note **instrumentation**: `LogEconomyEvent`, `LogProgressionEvent`, `LogCustomEvent`, funnels, `ConfigService`.
   - Note **monetization in the loop**: passes and products that change loop speed, paid random items, odds UI, `PolicyService` checks.
4. **Run the static checks** in `12-audit-checklist.md` and `11-luau-implementation.md` §10. Record hits as `path:line`.
5. **Ask the user once**, compactly, for what code can't tell you. Skip anything already known:
   - title and genre intent, and the feeling they want (MDA aesthetic);
   - D1, D7, D30, play days, playtime per user, session length;
   - Economy dashboard: top sources and sinks, average wallet trend;
   - what veteran (day-30) players actually do;
   - what players complain about.

   Continue without waiting.
6. **Output the Game Profile and the Loop Map** using the templates in `14` and `13-loop-design-templates.md`. Tag every claim `[code path:line]`, `[user]` or `[inferred]`.

## Phase 2: Critique (no sugar-coating)

Follow `14` Part B and the checklist in `12`. Rules:

- **Open with the verdict:** the single biggest reason this loop fails to retain players, and the evidence. No praise, no "solid foundation".
- **State the loop as built in one line, in the game's own nouns.** Then state what's wrong with it. If it can't be stated in one line, that is the first finding: "no cohesion" (transcript).
- **Test the loop at three points:**
  - **minute 1:** is the core verb fun with zero upgrades?
  - **hour 1:** is the next power-up always visible and reachable?
  - **day 30:** is the loop still meaningful, or just bigger numbers?

  Use the RPG test: the same loop should be fighting the first monster *and* the final dungeon.
- **Run the math, don't guess.** "Tier 4 costs 50,000; early earn is ~40/min → about 21 hours. That's a wall" beats "upgrades are expensive". Show the calculations.
- **Every finding includes:**
  - severity (Blocker/Major/Minor per `12`);
  - evidence (`path:line`, a computed number, a user metric, or "needs playtest");
  - which metric it hurts (D1, D7, D30, play days, playtime, co-play, revenue);
  - the principle broken, citing the reference file.
- **Flag every orphan system, parasitic system, broken loop step, dead-end reward, inflation risk, exploit, and policy violation.** Paid random items without % odds or without a `PolicyService` restriction check are Blockers.
- **Give a score out of 100** (rubric in `12`) and the **top 3 loop failures**, ranked.
- **No invented problems.** A group that passes gets one line.
- **Correct the user's wrong assumptions directly**, e.g. "more features will fix retention", "a bigger multiplier is progression", "rebirth fixes the wall".

## Phase 3: Change plan

Follow `14` Part C. Numbered, ordered by impact on the loop:
1. Instrumentation, if missing.
2. Exploits and economy-breaking bugs.
3. Core verb feel and payoff.
4. Progression walls and curve.
5. Sinks and inflation.
6. Missing meta loop / reason to return.
7. Orphan and parasitic systems.
8. Role balance.
9. Live-loop enhancements.
10. Polish.

Each item:

```
N. <title>  [Blocker|Major|Minor]
   Fixes: <finding ids>
   Change: <exact change in this game's terms — its verb, currency, items, tiers, numbers (with math)>
   Files: <create/modify/delete paths following the project layout>
   Studio/Creator Hub work for the user: <...> or "none"
   Data impact: <new saved keys, migrations, effect on existing players' balances/progress> or "none"
   Verify with: <metric/event + when to check>
   Risk: <what could break; existing players affected?>
```

Plan rules:
- **Minimum change that fixes the loop.** No rewrites of systems that work. No restyling or framework migrations.
- **Reuse** the game's save system, remotes, UI framework and naming. Never add a second save or remotes layer.
- **Economy and price changes must not silently devalue existing players' progress.** Say how existing players are handled: grandfather them, convert, or compensate.
- **Mark which items need an A/B test** (curve or price changes, new loops) and which are plain bug fixes.
- Recommend a ship order. One loop change at a time, so the metrics stay readable.
- End with the totals and the approval line:
  > Reply "go" to apply all, list numbers to apply some (e.g. "1, 3, 4"), or tell me what to change.

## Phase 4: STOP

Send Phases 1–3 as one message. End the turn. Don't write or "prepare" code.

## Phase 5: Implement (approved items only)

Read `references/11-luau-implementation.md` first. Mandatory:
- **`--!strict`** in every file you create. Modified files:
  - Keep strict files strict.
  - Make non-strict files strict in the parts you touch.
  - If full strictness would force unrelated rewrites, put the new logic in a new strict module and say so.
- **Use `task.*` only.** No deprecated or invented APIs.
- **The server is authoritative** for currency, progression, rewards, rolls and analytics. Validate every remote (type, range, rate, ownership). Follow `roblox-dev:roblox-security` and `roblox-dev:roblox-datastores` if installed.
- **All tunable numbers** (prices, rates, curve parameters, drop tables, cycle timers) go in one `LoopConfig` module. Optionally override them live through `ConfigService` with safe defaults. Show the curve math in the hand-off.
- **Paid random items:**
  - show every outcome's % odds before purchase, summing to 100%;
  - gate them with `PolicyService:GetPolicyInfoForPlayerAsync(...).ArePaidRandomItemsRestricted`;
  - log economy events.
- **Saved data:** add new keys with defaults through the existing save system. Never wipe or reset existing progress. Give migrations a version number.
- **Match project style:** paths, naming, module shape, UI framework.
- If an approved change proves wrong once you're in the code, stop that item and report it.

## Phase 6: Verify & hand off

- Re-read every changed file for type errors, nil paths, leaked connections, unvalidated remotes, and client-side currency writes. Run `selene`, `stylua --check` and `luau-lsp analyze` if the toolchain has them. Report results honestly.
- Hand-off contents:
  - the files changed;
  - the tunable values and their math;
  - Studio and Creator Hub steps (config keys, experiments, asset ids);
  - which dashboards and events to check, and when: economy and progression charts after ~24 h, D7 after a week, experiments after 14+ days;
  - the playtest: a fresh account for day 1, plus a test-boosted account for late-game.
- State plainly what wasn't tested. Claude can't run Studio.

---

## Reference files: load what the current phase needs

| File | Use |
|---|---|
| `references/14-analysis-and-critique.md` | **Always.** Discovery procedure, Game Profile + Loop Map, critique format, change plan. |
| `references/12-audit-checklist.md` | Phase 2: checklist, severity, scoring, static checks |
| `references/11-luau-implementation.md` | Phases 3 and 5: game-agnostic modules (telemetry, economy, curves, rewards, rolls, sessions, config) |
| `references/13-loop-design-templates.md` | Loop statement, diagrams, spec, system map, progression table, economy ledger, role matrix |
| `references/01-core-loop-fundamentals.md` | What a core loop is, the three parts, the "true loop" test, skill atoms, MDA |
| `references/02-loop-layers-and-structure.md` | Moment-to-moment, core, meta loops; compulsion loops; sessions; reasons to return; loop timing |
| `references/03-genre-loop-library.md` | Reference loops per Roblox genre |
| `references/04-roles-and-social-loops.md` | Asymmetric roles (cops/robbers), teams, social and co-play loops |
| `references/05-systems-must-tie-back.md` | System → loop-stage mapping, orphans, parasites, feature filter |
| `references/06-progression-engine.md` | Curves, pacing math, walls, rebirth/prestige, D7 |
| `references/07-economy-sources-and-sinks.md` | Currencies, sources/sinks, inflation, event currency, paid random items policy, economy events |
| `references/08-rewards-motivation-and-ethics.md` | Reward schedules, motivations, flow, ethics for a young audience |
| `references/09-enhancing-a-live-loop.md` | Improving a live game's loop: activities, map updates, passes, events, LiveOps |
| `references/10-measuring-the-loop.md` | Metrics, instrumentation design, diagnosis from data, experiments |
| `references/source-transcript.md` | Original talk wording |

Related skill: if the problem is players leaving in the first 3 minutes (bounce, tutorial), use `roblox-first-minute` too. Fix the core loop first if it isn't fun. A great tutorial into a bad loop just speeds up the exit.

## Facts that must be right (verified Dec 2026)

1. **Roblox's core-loop definition:** "the central gameplay through which an entire game is built". Three sections: minute-to-minute interaction, the most repeated set of actions, and the progression engine. Without progression, a game becomes repetitive, boring and shallow.
2. **Retention:** D7 = % of new users returning on day 8. Roblox's own advice for weak D7 is to look at the progression system: players levelling too fast or too slow.
3. **Home ranking signals that the loop drives:**
   - "most important": play days per user (D1, D2–7, D8–28) and playtime per user (capped at 60 min/user/day);
   - "important": intentional co-play days and qualified play sessions;
   - 28-day window;
   - only organic Home users count.
4. **Economy events:**
   - The call is `AnalyticsService:LogEconomyEvent(player, flowType, currencyType, amount, endingBalance, transactionType, itemSKU?, customFields?)`.
   - Server only and published games only. The amount is always positive. Log only after the transaction succeeds.
   - Max 3 custom fields. Batch high-frequency pickups.
   - Dashboards show top sources, top sinks and average wallet balance. Charts take ~24 h to appear.
5. **Economy health:** total sources − total sinks ≈ 0. A growing average balance means you need sinks. Give events their own currency and shop to protect the main economy.
6. **Progression events:** `AnalyticsService:LogProgressionEvent(player, pathName, Enum.AnalyticsProgressionType.Start|Complete|Fail|Custom, level, levelName?, customFields?)`. The convenience variants are `LogProgressionStart/Complete/FailEvent`. The old `Fire*` methods are deprecated.
7. **Paid random items** cover eggs, wheels, chests, enhancement and luck boosts bought directly or indirectly with Robux.
   - Show every outcome's probability as a % before purchase, summing to 100%. Roblox applied this worldwide in 2026.
   - Respect `PolicyService` `ArePaidRandomItemsRestricted`: restricted users can't use the generators or trade their results.
8. **Configs and Experiments:**
   - `ConfigService:GetConfigAsync()` (global) and `:GetConfigForPlayerAsync(player)` (per player/experiment), then `snapshot:GetValue(key)`.
   - Server only. Live changes need no server restart.
   - Experiments run 14–60 days.
9. **Audience:** about 80% mobile, about 17% PC, about 3% console. Roughly a third or more of users are under 13. Loops must work in short phone sessions, by touch, for kids.

## Core principles (detail in the references)

1. **Find the true loop.** It's the most repeated, unglamorous act (the baseball pitch), not the highlight (the home run). Read it from the code: the most-fired reward handler. (`01`)
2. **Make it inherently fun at zero upgrades**, with feel and feedback on every action. Upgrades amplify fun. They can't create it. (`01`, `08`)
3. **The same loop at every stage:** day 1 and day 30 run the same verbs, against bigger challenges, in new places, with new verbs layered on. (`01`, `06`)
4. **The progression engine must always show a reachable next goal.** The curve gets steeper slowly. Walls are designed beats with an answer (a new area, a rebirth that unlocks content), not dead time. (`06`)
5. **The economy must balance:** every source has a matching sink worth wanting, wallets don't balloon, and events don't print main currency. (`07`)
6. **Layer the loops:**
   - moment-to-moment feel (seconds);
   - core loop (minutes);
   - meta loop (days): collection, rebirth, status, building, seasons;
   - plus an honest reason to return tomorrow. (`02`)
7. **Every system ties back to the loop.** Cut or rewire orphan and parasitic systems. Run new features through the tie-back filter before building them. (`05`)
8. **Roles share one loop:** each role (cop/robber, class, team) touches explore → objective → reward → power-up meaningfully. (`04`)
9. **Enhance a live loop by deepening stages,** not by bolting on loops: activities inside a stage, map updates, a season pass and attendance rewards that reward engaging with the loop, events with their own currency. (`09`)
10. **Measure the loop, change one thing at a time.** Use progression and economy events, cycle-time telemetry and experiments. (`10`)
11. **No exploitative design for kids.** Disclose odds, check policy, no deceptive pressure. (`08`)

## Hard rules: call these out as bugs whenever you see them

- Currency, progress or rolls decided on the client, or through remotes that aren't validated and rate-limited.
- A core action with no feedback (no VFX, sound+visual, or number) or no payoff.
- A progression tier that takes 10× or more longer than the previous one with no new content or answer. Any wall beyond a normal session without a designed reason.
- A sink-less currency, or an average wallet that grows without bound. An event that prints main currency.
- A system that feeds no loop stage, or that pulls play away from the loop without giving back.
- A role or team whose loop is clearly weaker, so nobody picks it.
- Paid random items without % odds before purchase, or without the `PolicyService` check.
- Rebirth or prestige that only multiplies numbers and unlocks nothing to see or do.
- Progression saved only in memory, or a reset of existing players' progress during a change.
- `wait`/`spawn`/`delay`, a `while true` currency grant without a cap, missing `--!strict` in new code.
- Dark patterns aimed at kids: fake scarcity, deceptive timers, pay-to-skip-boredom designed in on purpose.
- Invented Roblox stats, APIs or claims about specific games.

## Tone

- Direct and short. The worst problem goes first.
- Numbers and file evidence, not adjectives.
- When something is unknown, say "unknown, here's what would tell us".
- When a fix trades off against something (monetization vs fairness, speed vs depth), name the trade-off and recommend one option.
