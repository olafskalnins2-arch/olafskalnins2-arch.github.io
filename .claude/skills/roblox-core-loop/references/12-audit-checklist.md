# Core Loop Audit Checklist

When to read this: after Phase 1 (analysis) of the `roblox-core-loop` skill and before writing the critique. Run every group against the game's actual code and data. Score the game, list findings with evidence, and map each failure to the reference file that explains the fix.

## How to use this checklist

- Work through the 12 groups in order. Do not skip a group because it "does not apply" without writing down why. Mark such items N/A and exclude them from the score.
- Mark each item Pass, Partial, Fail or Unknown. Pass and Partial need evidence: a file path with line number (`path:line`), a config key, a data row, or a measured number. No evidence means Unknown.
- Unknown counts as Fail for scoring. Mark it with a "needs data" note so the developer knows which measurement or screenshot would settle it.
- Do not guess loop cycle times, economy rates or retention numbers from code alone when the code contains the formula. Compute them from the data tables (see `13-loop-design-templates.md`, the Progression Table and Economy Ledger). Report the computed numbers.
- Quote the pass criterion when you report a failure, so the developer can see exactly what would make the item pass.
- Each finding goes into the critique with: item ID, severity, evidence, why it matters for the loop, and the fix reference. Keep the critique in plain English. Do not produce a list of 70 lines when 12 findings matter; group the minor ones.

Why this structure: the Roblox core-loops guidance defines a core loop as three linked parts (minute-to-minute interaction, the most repeated set of actions, and the progression engine). The groups below test each part, then test the systems that feed it, then test the code that keeps it honest. Economy and rewards are separate groups because they fail silently: a broken sink or an unlogged grant can run for weeks before anyone sees it.

## Severity definitions

- **Blocker**: the loop cannot be trusted or shipped as-is. Examples: the client can change currency; a reward can be claimed unlimited times; a paid random item has no odds shown; a `while true` loop grants currency; the main verb cannot be performed on mobile; progress is lost on a normal leave. A Blocker caps the total score (see rubric).
- **Major**: the loop works but measurably loses players, inflates or starves the economy, or hides progress. Fix in the current cycle.
- **Minor**: polish, clarity or future-proofing. Batch these at the end of the critique.

Default severity for an item is shown in brackets. Raise it to Blocker when the failure involves exploits, policy or data loss. Lower it to Minor only when the item is cosmetic and the loop still reads clearly in the first minute.

## Scoring rubric (out of 100)

Each group has a weight. Within a group, points are awarded per applicable item:

- Pass = 1, Partial = 0.5, Fail or Unknown = 0, N/A = excluded.
- Group score = group weight × (sum of item points ÷ number of applicable items).
- Total = sum of group scores, rounded to a whole number.

| # | Group | Weight |
|---|---|---|
| 1 | Loop identity | 8 |
| 2 | Moment-to-moment feel | 10 |
| 3 | Repetition: day 1 and day 30 | 10 |
| 4 | Progression engine | 14 |
| 5 | Economy | 14 |
| 6 | Meta loop and reasons to return | 8 |
| 7 | Systems tie-back | 6 |
| 8 | Roles and social | 4 |
| 9 | Rewards, ethics and policy | 10 |
| 10 | Live loop enhancement capacity | 6 |
| 11 | Instrumentation | 4 |
| 12 | Code health for loop systems | 6 |
| | **Total** | **100** |

Caps and overrides:

- Any open Blocker caps the total at 59 and the verdict becomes "not shippable as-is". Say which Blocker caused the cap.
- Two or more Major fails in the Progression engine or Economy group cap that group at 50 percent of its weight, even if the other items pass. A curve or ledger that is wrong makes the rest of the score unreliable.
- A game with no measurable progression (no tiers, no time-to-next, no sinks) cannot score above 40. Say that the loop has not been designed yet, and send the developer to `13-loop-design-templates.md` before scoring the details.

Verdict bands (use these words exactly):

- 85–100: sound loop; polish and live tuning only.
- 70–84: loop works; fix the Majors before scaling marketing or adding systems.
- 50–69: loop exists but is leaking players or currency; fix the Blockers and the progression engine first.
- Below 50: the loop is not yet a loop. Rebuild the loop statement and progression table before writing code.

## Fix-reference map

Each item names the reference file that covers its fix. All files are in `references/`.

| Topic | File |
|---|---|
| Loop identity, the three parts, true loop, day-1 vs day-30 repetition | `01-core-loop-fundamentals.md` |
| Moment-to-moment feel, loop layers, meta loop, reasons to return, sessions | `02-loop-layers-and-structure.md` |
| Genre reference loops | `03-genre-loop-library.md` |
| Roles and social loops | `04-roles-and-social-loops.md` |
| Systems tie-back: orphans and parasites | `05-systems-must-tie-back.md` |
| Progression engine and curve math | `06-progression-engine.md` |
| Economy, sources/sinks, inflation, exploits, paid random items policy | `07-economy-sources-and-sinks.md` |
| Rewards, motivation, ethics | `08-rewards-motivation-and-ethics.md` |
| Live loop enhancement | `09-enhancing-a-live-loop.md` |
| Instrumentation and metrics | `10-measuring-the-loop.md` |
| Luau implementation | `11-luau-implementation.md` |
| Templates | `13-loop-design-templates.md` |
| Analysis and critique procedure | `14-analysis-and-critique.md` |

---|---|
| 01 | Loop identity and the loop statement |
| 02 | Moment-to-moment feel, feedback and input |
| 03 | Repetition on day 1 and day 30 |
| 04 | Progression engine and curve math |
| 05 | Economy: sources, sinks, inflation and exploits |
| 06 | Meta loop and reasons to return |
| 07 | Systems tie-back: orphans and parasites |
| 08 | Roles and social loops |
| 09 | Rewards, paid random items, ethics and policy |
| 10 | Live loop enhancement and instrumentation |
| 11 | Luau implementation (server authority, `--!strict`, `task.*`, saving) |
| 12 | This file (audit checklist) |
| 13 | Loop design templates |
| 14 | Analysis and critique procedure |

---

## Group 1: Loop identity (weight 8)

- [ ] **1.1** The loop statement fits on one line using the game's own nouns and verbs. Pass: you can write "Player [verb] [target] to earn [reward] to unlock [progression]" and every noun appears in UI text or code names. [Major] Fix: `01-core-loop-fundamentals.md`
- [ ] **1.2** The three parts of the loop are identifiable in code: a moment-to-moment action, a repeated set of actions, and a progression engine. Pass: each has at least one file or data table. [Major] Fix: `01-core-loop-fundamentals.md`
- [ ] **1.3** The core verb is reachable within the first minute of a new player's session. Pass: the code path from spawn to first execution of the verb is short and has no required detour through menus. [Major] Fix: `14-analysis-and-critique.md`
- [ ] **1.4** The loop is driven by the core verb, not by a secondary system such as a shop, pet menu or codex doing the main work. Pass: removing the secondary system leaves the verb still earning and progressing. [Major] Fix: `01-core-loop-fundamentals.md`
- [ ] **1.5** The core verb has one name across UI strings, remote names, module names and config keys. Pass: no more than one term per action. [Minor] Fix: `01-core-loop-fundamentals.md`
- [ ] **1.6** The loop can be completed once without spending Robux. Pass: a free player can reach the first progression tier through the core verb alone. [Major] Fix: `08-rewards-motivation-and-ethics.md (+ 07 for paid random items)`
- [ ] **1.7** The title and thumbnail promise matches the verb the code delivers. Pass: the promise names an action that appears in the loop statement. Fail example: a "build a city" title where the only verb is clicking a reward chest. [Major] Fix: `01-core-loop-fundamentals.md`
- [ ] **1.8** One full cycle of the loop takes 60 to 90 seconds or less in the earliest tier, so a player on a phone sees a complete reward in one short session. Pass: a measured or computed cycle time (from the Loop Spec table). [Major] Fix: `02-loop-layers-and-structure.md`

## Group 2: Moment-to-moment feel (weight 10)

- [ ] **2.1** Feedback for the core action appears on the client immediately, and the server confirmation follows without a visible freeze. Pass: the client plays a response (animation, sound, number pop) before awaiting the remote result. [Major] Fix: `02-loop-layers-and-structure.md`
- [ ] **2.2** Every successful core action gives visible feedback scaled to the size of its reward. Pass: a small reward has a small effect, a large reward has a larger one, and both are visible. [Minor] Fix: `02-loop-layers-and-structure.md`
- [ ] **2.3** A failed or blocked action says why and returns the player to a state where they can retry in seconds. Pass: a failure message or visual cue exists for each failure branch in the handler. [Major] Fix: `02-loop-layers-and-structure.md`
- [ ] **2.4** The player makes a decision that changes the outcome. Pass: at least one input (aim, timing, target choice, route, loadout) changes the result of the core action. Fail example: the action completes automatically after a timer with no choice. [Major] Fix: `02-loop-layers-and-structure.md`
- [ ] **2.5** Early challenge is beatable with the starting kit. Pass: the first target can be defeated or completed with the starting items within a stated number of attempts. Write the number you assume and why. [Major] Fix: `06-progression-engine.md`
- [ ] **2.6** There is no dead air. Pass: the gap between player actions is under about 5 seconds in the first session, except for deliberate story beats. [Minor] Fix: `02-loop-layers-and-structure.md`
- [ ] **2.7** The core verb works on touch input, not only keyboard or mouse. Pass: a touch path (tap, touch prompt or on-screen button) exists for the core action. Roblox audiences are mostly mobile, so a PC-only verb is a Major issue. [Major] Fix: `02-loop-layers-and-structure.md`
- [ ] **2.8** Interaction triggers (ProximityPrompt, Touched, click detectors) have cooldowns or debounce so rapid input cannot corrupt state. Pass: a per-player cooldown or in-flight flag exists on the server path. [Major] Fix: `11-luau-implementation.md`
- [ ] **2.9** Audio and visual cues use a consistent language for "good", "bad" and "rare". Pass: the same colour or sound means the same thing across at least three reward types. [Minor] Fix: `02-loop-layers-and-structure.md`

## Group 3: Repetition, day 1 and day 30 (weight 10)

Repetition is fun only when each repeat teaches or delivers something new. Check the loop on both day 1 and day 30 as separate scenarios.

- [ ] **3.1** On day 1, a new player completes at least three full loop cycles in the first 10 minutes. Pass: computed from the Day-1 column of the Loop Spec, or measured. [Major] Fix: `01-core-loop-fundamentals.md + 06-progression-engine.md`
- [ ] **3.2** On day 1, the first full cycle completes early in the first session. Pass: first completion is in the first few minutes, with the reward visible. [Major] Fix: `01-core-loop-fundamentals.md + 06-progression-engine.md`
- [ ] **3.3** Each cycle has at least one variation: a new target, modifier, reward tier, location or enemy type. Pass: a list of variation sources exists in the data. Fail example: the same target with the same reward forever. [Major] Fix: `01-core-loop-fundamentals.md + 06-progression-engine.md`
- [ ] **3.4** On day 30, new content adds to the loop rather than replacing it. Pass: new tiers or areas use the same verb and reward structure as earlier ones. [Major] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **3.5** On day 30, a cycle still gives a meaningful reward relative to the player's owned power. Pass: the reward per cycle at the top owned tier is within a stated band of the reward at the top of the current progression table. Fail example: rewards stay flat while costs rise. [Major] Fix: `06-progression-engine.md`
- [ ] **3.6** At one or more decision points the player chooses between at least two paths. Pass: the loop offers an explicit choice, such as which zone, which target, or which upgrade to buy next. [Minor] Fix: `01-core-loop-fundamentals.md + 06-progression-engine.md`
- [ ] **3.7** Any automation (auto-collect, auto-fight, idle earnings) does not remove the player's reason to act. Pass: manual play still earns meaningfully more, or automation is paid for with a stated trade-off. [Major] Fix: `07-economy-sources-and-sinks.md`
- [ ] **3.8** The player sees evidence of mastery: a rank, stat, streak or best-time value. Pass: a value persists and is displayed. [Minor] Fix: `01-core-loop-fundamentals.md + 06-progression-engine.md`
- [ ] **3.9** A session can end after one full cycle with no loss of progress and no sense of wasted time. Pass: progress saves at cycle boundaries, and the end-of-session state is clear. This is the mid-core dual-loop test. [Major] Fix: `02-loop-layers-and-structure.md`
- [ ] **3.10** The loop does not require the player to repeat a tutorial or first-session reward to recover from a restart. Pass: state survives rejoin without a second onboarding trigger. [Minor] Fix: `01-core-loop-fundamentals.md + 06-progression-engine.md`

## Group 4: Progression engine (weight 14)

The progression engine is the third part of the core-loop definition. This group is the heaviest weight because the most common failure in Roblox simulators and tycoons is a curve that is either too flat (boredom) or too steep (a wall).

- [ ] **4.1** The tier table lives in one data module, not in scattered scripts. Pass: one table or data file holds cost, rate and unlock for each tier. Fail example: magic numbers in three handlers. [Major] Fix: `06-progression-engine.md`
- [ ] **4.2** The cost curve is stated as a formula or table, with its growth factor. Pass: a sentence exists such as "cost_n = base × rate^n, rate 1.15," or a table with every tier listed. [Major] Fix: `06-progression-engine.md`
- [ ] **4.3** Time-to-next-tier is computed for every early tier (cost ÷ earn rate at the previous tier). Pass: a time value is written for each tier in the Progression Table. Blocker if there is no earn-rate data at all. [Major] Fix: `06-progression-engine.md`
- [ ] **4.4** Price jumps between consecutive tiers are under 10 times, unless the jump is a labelled gate that the loop statement explains. Pass: every ratio is either under 10 or annotated. A jump of 10 times or more is a wall. [Major] Fix: `06-progression-engine.md`
- [ ] **4.5** No tier takes more than 3 times longer to reach than the tier before it without a stated reason. Pass: the ratio of time-to-next between consecutive tiers is under 3, or annotated. [Major] Fix: `06-progression-engine.md`
- [ ] **4.6** Earn rate rises at every tier, so each purchase makes the next purchase faster. Fail: a tier whose cost rises but whose earn rate does not. This is a cliff, where the player stops progressing. [Major] Fix: `06-progression-engine.md`
- [ ] **4.7** The player gets their first meaningful upgrade within the first session. Pass: first upgrade is reachable inside the day-1 session estimate. [Major] Fix: `01-core-loop-fundamentals.md + 06-progression-engine.md`
- [ ] **4.8** The time-to-next value is visible to the player. Pass: a progress bar, countdown or "x more to unlock" text exists. [Minor] Fix: `06-progression-engine.md`
- [ ] **4.9** Progression axes are not all gated on the same currency. Pass: at least two independent gates exist (for example, a zone key earned by a different action), or the single-gate design is stated and justified. [Minor] Fix: `06-progression-engine.md`
- [ ] **4.10** Progression state is authoritative on the server, and the client only displays it. Pass: no client write path to tier, level or unlock fields. Blocker if the client can set these. [Blocker] Fix: `11-luau-implementation.md`
- [ ] **4.11** After the maximum tier, the player has another goal. Pass: a next layer (prestige, rebirth, new zone, collection) is defined. Fail example: "you have everything" screen with no next step. [Major] Fix: `02-loop-layers-and-structure.md`
- [ ] **4.12** Level and tier formulas are integer-safe, clamped at the maximum, and do not produce NaN or negative values on edge inputs. Pass: the code clamps the index and rejects non-finite numbers. [Major] Fix: `11-luau-implementation.md`
- [ ] **4.13** If a prestige or reset exists, the reset grants a reason and a documented retained value. Pass: the bonus formula and the reset rules are written down and tested with one example. [Minor] Fix: `06-progression-engine.md`
- [ ] **4.14** The progression ladder has at least one tier the player can reach in the first session and at least one they reach only after several sessions. Pass: both exist in the table. [Minor] Fix: `06-progression-engine.md`

## Group 5: Economy (weight 14)

The economy is the second most common hidden failure. Sources and sinks drift apart silently. Check the data and the code, then check the logging.

- [ ] **5.1** Every currency has a documented list of sources and sinks. Pass: a row for each exists in the Economy Ledger. A currency with no sink is a Blocker in practice, because it will inflate without limit. [Major] Fix: `07-economy-sources-and-sinks.md`
- [ ] **5.2** Currency changes happen only on the server. Pass: no client code writes to a currency value, and no remote takes a client-supplied amount and applies it. Blocker if it fails. [Blocker] Fix: `11-luau-implementation.md`
- [ ] **5.3** Every server-side currency grant and spend calls `AnalyticsService:LogEconomyEvent` with a positive amount and the correct flow type. Pass: the call exists at each write site. Grep check in the static section. [Major] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **5.4** Total sources minus total sinks per hour, at the stage the developer cares about, is near zero or explained. Pass: the Economy Ledger shows the numbers and a stated trend. [Major] Fix: `07-economy-sources-and-sinks.md`
- [ ] **5.5** Average wallet balance growth is explained by the ledger. Pass: the developer can say what sinks absorb the surplus. Fail example: wallets rise every session and no sink scales with them. [Major] Fix: `07-economy-sources-and-sinks.md`
- [ ] **5.6** Earning actions that could be repeated for profit have a cap, a cooldown or diminishing returns. Pass: each farmable action names its limit. [Major] Fix: `07-economy-sources-and-sinks.md`
- [ ] **5.7** Reward claims are idempotent. Pass: double-clicking, lag-spiking a remote or firing two requests at once cannot grant the same reward twice. Blocker if it can. [Blocker] Fix: `11-luau-implementation.md`
- [ ] **5.8** Negative, zero, NaN and oversized amounts from any remote are rejected. Pass: the handler validates `typeof`, finiteness and range. Blocker if not. [Blocker] Fix: `11-luau-implementation.md`
- [ ] **5.9** Player-to-player transfers, if any, have a fee, a cap or a daily limit. Pass: one of the three exists. Note that soft sinks (transfers) do not remove currency from the economy; they only move it. [Minor] Fix: `07-economy-sources-and-sinks.md`
- [ ] **5.10** Paid (Robux-linked) currency or items do not outpace the free progression curve. Pass: a paid item does not skip more than one tier of the free ladder without a stated reason. [Major] Fix: `08-rewards-motivation-and-ethics.md (+ 07 for paid random items)`
- [ ] **5.11** If events exist, event currency is separate from the main currency. Pass: a separate currency or item id is used for event rewards. [Minor] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **5.12** Prices and reward rates can be changed live without a code edit. Pass: they read from a Config value or data table. [Minor] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **5.13** Sinks scale with progression, so late-game players still have things to spend on. Pass: at least one sink exists at each tier of the progression table. [Major] Fix: `07-economy-sources-and-sinks.md`
- [ ] **5.14** Idle or offline earnings have a cap. Pass: a maximum offline duration or maximum offline amount is defined. Fail: uncapped offline growth. [Major] Fix: `07-economy-sources-and-sinks.md`

## Group 6: Meta loop and reasons to return (weight 8)

- [ ] **6.1** The meta loop is named and works on a timescale of days or weeks. Pass: the Loop Spec has a meta row with a time per cycle in days. [Major] Fix: `02-loop-layers-and-structure.md`
- [ ] **6.2** At least three distinct reasons to return exist, and each maps to code. Examples: collection completion, status ranking, cosmetic goal, social goal, timed reward. Pass: three reasons with file references. [Major] Fix: `02-loop-layers-and-structure.md`
- [ ] **6.3** A daily or timed reward exists, and missing a day does not destroy progress. Pass: the reset rule is documented and forgiving. [Minor] Fix: `02-loop-layers-and-structure.md`
- [ ] **6.4** Timed content (events, seasons, limited items) is defined in config with a documented cadence. Pass: a cadence sentence exists, for example "one new area every two weeks". [Minor] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **6.5** Rewards for returning players are tied to core-loop actions, not to unrelated menus. Pass: the return reward pays out in the same currency the core loop produces. [Major] Fix: `05-systems-must-tie-back.md`
- [ ] **6.6** Offline progress shows the player what happened when they return. Pass: a summary screen or notification exists. [Minor] Fix: `02-loop-layers-and-structure.md`
- [ ] **6.7** Day-1 and day-7 retention are measurable from the event data. Pass: a session start or first-cycle event exists, and the developer knows where to read the values. [Major] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **6.8** Seasonal or limited content ends softly. Pass: progress earned during a season is kept or converted, not deleted. [Minor] Fix: `02-loop-layers-and-structure.md`

## Group 7: Systems tie-back (weight 6)

This group checks the question the Robloxian High School example teaches: for every system, how does it tie to the core loop?

- [ ] **7.1** Every system module maps to at least one loop stage: action, reward, progression or meta. Pass: the System Map table is filled in with a stage for each module. [Major] Fix: `05-systems-must-tie-back.md`
- [ ] **7.2** No orphan systems exist. An orphan is a module or feature that no loop stage reads from or writes to, or that nothing in the game triggers. Pass: each orphan is either linked or removed. Use the grep method in the static section. [Major] Fix: `05-systems-must-tie-back.md`
- [ ] **7.3** No parasite systems exist. A parasite is a system that reduces the value of the core action. Example: a menu that pays more per minute than the core verb, or a passive income that makes the core verb pointless. Pass: each reward source has a stated rate comparison with the core verb. [Major] Fix: `05-systems-must-tie-back.md`
- [ ] **7.4** No duplicate currencies or progression tracks serve the same purpose. Pass: each currency has a unique role in the Economy Ledger. [Minor] Fix: `05-systems-must-tie-back.md`
- [ ] **7.5** Each planned feature has a documented loop hook before it is built. Pass: a Change Proposal exists for it with a loop stage. [Minor] Fix: `13-loop-design-templates.md`
- [ ] **7.6** Systems that need teaching appear inside the first session or are deliberately deferred. Pass: a deferred system has a documented unlock time or condition. [Minor] Fix: `05-systems-must-tie-back.md`

## Group 8: Roles and social (weight 4)

Skip this group only for single-player-style games with no roles and no social systems. Otherwise score it.

- [ ] **8.1** Each role has its own loop statement, and the roles interact at at least one loop stage. Example: in a police-and-robber game, officers search for suspects and robbers search for crimes, and both earn the same currency that buys upgrades. Pass: one line per role, and one shared stage. [Major] Fix: `04-roles-and-social-loops.md`
- [ ] **8.2** No role is strictly dominated. Pass: each role has its own reward path and a comparable reward rate, or the difference is stated and intended. [Major] Fix: `04-roles-and-social-loops.md`
- [ ] **8.3** The solo loop is viable. Pass: a solo player can complete the core loop without a second player present. [Major] Fix: `04-roles-and-social-loops.md`
- [ ] **8.4** Shared rewards (team bonuses, co-op payouts) cannot be farmed with alternate accounts or by idling together. Pass: a cap or a participation check exists. [Minor] Fix: `08-rewards-motivation-and-ethics.md (+ 07 for paid random items)`

## Group 9: Rewards, ethics and policy (weight 10)

This group carries the policy checks. Any failure in items 9.1 to 9.5 is a Blocker. Policy language here reflects the research notes; the developer must confirm current rules in the Roblox Creator documentation before launch.

- [ ] **9.1** Every paid random item (loot box, egg, prize wheel, enhancement roll, luck boost bought with Robux or with paid currency) shows the actual odds before purchase, with every outcome and its probability as a percentage summing to 100. Pass: the odds UI exists and reads from the same table as the roll. [Blocker] Fix: `08-rewards-motivation-and-ethics.md (+ 07 for paid random items)`
- [ ] **9.2** Before a paid random item is rolled or its result is traded, the server checks `PolicyService:GetPolicyInfoForPlayerAsync(player)` and respects `ArePaidRandomItemsRestricted`. Pass: the check runs on the server for every affected action. [Blocker] Fix: `08-rewards-motivation-and-ethics.md (+ 07 for paid random items)`
- [ ] **9.3** Luck boosts state their effect in the same odds display. Pass: a boosted table is shown, or the boost text states the exact change. [Major] Fix: `08-rewards-motivation-and-ethics.md (+ 07 for paid random items)`
- [ ] **9.4** Reward handlers are rate-limited per player and per remote. Pass: a cooldown, token bucket or per-player timestamp exists on every claim, collect and purchase remote. Blocker if a claim can be spammed. [Blocker] Fix: `11-luau-implementation.md`
- [ ] **9.5** No `while true` loop grants currency or items. Pass: grep finds no grant inside an unbounded loop, or the loop is gated by a stop condition and a `task.wait`. Blocker if found. [Blocker] Fix: `11-luau-implementation.md`
- [ ] **9.6** Time pressure and variable-ratio rewards are not stacked on young players without a non-pressured alternative. Default stance: for an audience that includes under-13 players, do not pair an unpredictable reward with a countdown that punishes waiting. Pass: any countdown has a way to wait without penalty. [Major] Fix: `08-rewards-motivation-and-ethics.md (+ 07 for paid random items)`
- [ ] **9.7** Monetization does not gate the first loop cycle. Pass: the free player can complete the first tier. [Major] Fix: `08-rewards-motivation-and-ethics.md (+ 07 for paid random items)`
- [ ] **9.8** Limited-time offers state the terms and the end time. Pass: the terms are visible before purchase. [Minor] Fix: `08-rewards-motivation-and-ethics.md (+ 07 for paid random items)`
- [ ] **9.9** Rewards are granted by the server and displayed to the player. Pass: no hidden deduction, no silent reward reduction. [Major] Fix: `08-rewards-motivation-and-ethics.md (+ 07 for paid random items)`
- [ ] **9.10** Random outcomes are not nested inside other random outcomes without disclosure. Pass: each layer of randomness is listed in the odds display. [Minor] Fix: `08-rewards-motivation-and-ethics.md (+ 07 for paid random items)`

## Group 10: Live loop enhancement capacity (weight 6)

- [ ] **10.1** Core tuning values (costs, rates, durations, odds) live in a config or data module, not in code literals spread across files. Pass: a single source for each value. [Major] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **10.2** Adding a new tier or item requires a data entry, not a code change. Pass: the developer can add one row and the system picks it up. [Major] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **10.3** A live event can add a reward path without changing the main loop. Pass: a separate currency or item category exists, or can be added in a data row. [Minor] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **10.4** Price and tuning experiments are possible. Pass: the design allows per-player assignment through a Config value (ConfigService with per-player lookup), or the developer has a stated plan for A/B tests. Experiments run for a set duration (the research notes say 14 to 60 days). [Minor] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **10.5** A content cadence is documented. Pass: a line says how often new tiers, zones or items ship. [Minor] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **10.6** A live tuning change can be rolled back. Pass: previous config values are kept or versioned. [Major] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`

## Group 11: Instrumentation (weight 4)

- [ ] **11.1** Progression events fire at major tier start, completion and failure. Pass: `AnalyticsService:LogProgressionEvent` (or the convenience methods `LogProgressionStartEvent`, `LogProgressionCompleteEvent`, `LogProgressionFailEvent`) is called with a path name and level. Grep check in the static section. [Major] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **11.2** Economy events fire on every currency source and sink with a transaction type and, where relevant, an item SKU. Pass: `LogEconomyEvent` call sites match the Economy Ledger rows. [Major] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **11.3** A custom event exists for the core verb's cycle completion. Pass: the event has at most three custom fields, as the analytics limit allows. [Minor] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`
- [ ] **11.4** Event names and progression path names are documented in one place. Pass: one table lists each event and its meaning. [Minor] Fix: `09-enhancing-a-live-loop.md / 10-measuring-the-loop.md`

## Group 12: Code health for loop systems (weight 6)

- [ ] **12.1** Every loop system file starts with `--!strict`. Pass: grep finds the directive in each module that touches currency, progression or rewards. [Minor] Fix: `11-luau-implementation.md`
- [ ] **12.2** Every remote that affects the loop validates its arguments, checks the player's ownership or eligibility, and checks the rate. Pass: all three checks appear in each handler. Blocker if a handler trusts a client amount or a client tier. [Blocker] Fix: `11-luau-implementation.md`
- [ ] **12.3** The code uses `task.wait`, `task.spawn` and `task.delay`, not the legacy `wait`, `spawn` and `delay`. Pass: grep finds no legacy calls in loop systems. [Minor] Fix: `11-luau-implementation.md`
- [ ] **12.4** Progression and currency are persisted through a save layer with retries and backoff, and not only on `PlayerRemoving`. Pass: a save path exists that runs on a timer or on cycle boundaries. Blocker if a normal leave, crash or teleport can lose a full session of progress. [Blocker] Fix: `11-luau-implementation.md`
- [ ] **12.5** The game saves in-flight progress when the server shuts down. Pass: `game:BindToClose` (or the equivalent in the save library) saves the active profiles. [Major] Fix: `11-luau-implementation.md`
- [ ] **12.6** Connections created for loop systems are disconnected when the owning object is destroyed. Pass: each `:Connect` has a matching disconnect or a lifetime tied to the player. [Minor] Fix: `11-luau-implementation.md`

---

## Static code checks (grep patterns)

Run these from the project root. They find candidates, not verdicts. Open each hit and read the surrounding code before scoring. Use `rg` if installed, otherwise `grep -rn -E`. Restrict paths to the source folders you identified in Phase 1 (for example `src/`, `server/`, `client/`).

Each check lists what it finds, the pattern, and what to do with the hits.

### Currency changed on the client or through unvalidated remotes

Find writes to currency-like values in client code. Any hit under a client folder is a Blocker candidate.

```
rg -n -E "(Coins|Currency|Gold|Gems|Cash|Money|Credits|Points)[A-Za-z]*\s*(\.Value)?\s*[+-]?=[^=]" src/client
rg -n -E "\.Value\s*[+-]?=[^=]" src/client
```

Find remotes that take an amount or price from the client. Read each handler body to check whether the amount is used without server recomputation.

```
rg -n -E "OnServerEvent|OnServerInvoke" -A 8 src/server
```

Then check the handler body for currency arithmetic that uses an argument directly. A handler that takes `amount` from the client and adds it to a balance fails 5.2 and 5.8.

### LogEconomyEvent or LogProgressionEvent missing

List files that write currency on the server, then list those without an analytics call.

```
rg -l -E "(Coins|Currency|Gold|Gems|Cash|Money|Credits)[A-Za-z]*\s*(\.Value)?\s*[+-]?=[^=]|IncrementAsync|:Increment\(|:Decrement\(" src/server
grep -L "LogEconomyEvent" $(rg -l -E "(Coins|Currency|Gold|Gems|Cash|Money|Credits)" src/server)
```

Files returned by the second command that touch currency without `LogEconomyEvent` fail 5.3 and 11.2. Repeat with progression terms for 11.1:

```
grep -L "LogProgressionEvent\|LogProgressionStartEvent\|LogProgressionCompleteEvent\|LogProgressionFailEvent" $(rg -l -E "Tier|Level|Rebirth|Prestige|Zone|Stage|Unlock" src/server)
```

Note: a file may delegate to a shared logger. If so, confirm that the shared logger is called at every write site, not just once at startup.

### Price tables with 10x or larger jumps

Locate the tables first.

```
rg -n -E "[Pp]rice|[Cc]ost|[Rr]equire|[Uu]pgrade" src/shared src/server
```

Then extract consecutive tier values and compute the ratio of each pair. Flag any ratio of 10 or more that is not annotated as a gate. Do this by hand for small tables, and with a short script for large ones (write the script to the scratchpad, not the project). Put the flagged rows in the Progression Table from `13-loop-design-templates.md`.

### Reward handlers without rate limits

Find claim, collect and reward handlers.

```
rg -n -E "OnServerEvent|OnServerInvoke|ProcessReceipt|PromptProductPurchase|PromptGamePassPurchase" src
```

For each handler that grants a reward, look for a rate limit in the same handler or in a shared helper.

```
rg -n -E "os\.clock\(\)|tick\(\)|debounce|[Cc]ooldown|RateLimit|lastClaim|lastUsed" src/server
```

A reward handler with no timestamp, cooldown, in-flight flag or token bucket fails 9.4. Note that `tick()` is legacy; a rate check that uses it still passes the rate-limit requirement, but flag the legacy call under 12.3.

### Random rolls with Robux and no odds UI or PolicyService check

Find random rolls.

```
rg -n -E "math\.random|Random\.new|:NextNumber\(|:NextInteger\(" src
```

Find purchase paths that could lead to a roll.

```
rg -n -E "ProcessReceipt|PromptProductPurchase|PromptGamePassPurchase|PromptPurchase" src
```

Find the policy check and the odds display.

```
rg -n -E "PolicyService|GetPolicyInfoForPlayerAsync|ArePaidRandomItemsRestricted" src
rg -n -i -E "odds|chance|probability|rate:|%" src/client src/shared
```

A roll reachable from a purchase path, with no matching policy check on the same path, is a Blocker (9.2). A roll with no odds table or display is a Blocker (9.1). Confirm the displayed percentages sum to 100 and read from the same table as the roll.

### While-true loops that grant currency

```
rg -n -E "while\s+true\s+do|repeat\s*$|while\s+[A-Za-z_]+\s+do" -A 10 src
```

For each loop, check whether it writes currency or items, and whether it yields. An unbounded loop that grants currency without a `task.wait` and a stop condition is a Blocker (9.5). Also check for currency grants inside `RunService.Heartbeat`, `RenderStepped` or `Stepped` handlers, which run every frame.

```
rg -n -E "Heartbeat|RenderStepped|Stepped" -A 8 src
```

### Legacy `wait(`, `spawn(` and `delay(`

The pattern excludes `task.wait`, `WaitForChild` and method calls such as `:Wait(`. It matches the global calls.

```
rg -n -E "(^|[^.A-Za-z0-9_:])wait\s*\(" src
rg -n -E "(^|[^.A-Za-z0-9_:])(spawn|delay)\s*\(" src
```

Each hit fails 12.3 if it is in a loop system. Replace with `task.wait`, `task.spawn` and `task.delay`.

### Strict mode coverage

```
grep -L "^--!strict" $(rg -l -E "Coins|Currency|Gold|Gems|Tier|Level|Reward|Remote|Progression" src)
```

Files returned fail 12.1 for loop systems. Check that the directive is the first line of the file.

### Saving and shutdown

```
rg -n -E "SetAsync|UpdateAsync|GetAsync|PlayerRemoving|BindToClose" src/server
```

If `SetAsync` or `UpdateAsync` appears only in `PlayerRemoving`, fail 12.4. If `BindToClose` is absent, fail 12.5 unless the save library handles shutdown itself. Check the library's documentation before assuming.

### Orphan candidates

List modules, then count references to each module name across the project.

```
rg -l -E "return\s+[A-Za-z_]+\s*$" src
```

For each module name, search the project for a `require` of it.

```
rg -n -E "require\(.*ModuleName" src
```

A module with no `require` anywhere is an orphan candidate (7.2). A module required only by another orphan is also orphaned.

### Connection leaks in loop systems

```
rg -n -E ":Connect\(" src
rg -n -E ":Disconnect\(\)|:Destroy\(\)" src
```

Compare counts for each system file. A file with many connections and no disconnect path fails 12.6.

---

## Report template

Use this structure for the critique. Fill every section. Keep the prose plain.

```
# Core loop audit: [Game name or project folder]

Verdict: [band word] — score [N]/100 [cap note if any]

## Loop statement (as found)
[One line in the game's own nouns and verbs. If you cannot write one, say so and stop: the loop needs design first.]

## Score by group
| Group | Weight | Points | Applicable items | Notes |
|---|---|---|---|---|
| 1. Loop identity | 8 | | | |
| ... | | | | |
| Total | 100 | | | |

## Blockers (fix first)
1. [Item ID] [title]. Evidence: `path:line`. Why it matters: [one sentence]. Fix: reference NN.

## Major findings
1. [Item ID] [title]. Evidence: `path:line` or data row. Pass criterion: [quoted]. Fix: reference NN.

## Minor findings
- [Item ID] [title]. Evidence. Fix: reference NN.

## Progression and economy numbers
[The computed Progression Table and Economy Ledger rows, or a pointer to them in 13-loop-design-templates.md. Show the time-to-next values.]

## Needs data
- [Item ID]: [what measurement or screenshot would settle it]

## Unknowns that block scoring
[Items marked Unknown that change the verdict band if they passed.]
```

---

## Common mistakes

- **Scoring the UI, not the loop.** A polished shop does not make the loop sound. Score the core verb, the reward and the progression first.
- **Trusting the designer's stated loop.** Read the code. The most-touched handler is the real loop, even when the design doc says otherwise.
- **Treating every missing sink as harmless.** An unbounded currency is a finding even when the economy looks fine today, because wallets grow over weeks.
- **Counting a logging call that exists but never runs.** Check that the call is on the success path, not behind a dead branch or a `--` comment.
- **Calling a curve fine because it is smooth.** A smooth curve can still be too flat (boredom) or too steep (a wall). Check the numbers, not the shape.
- **Giving full marks for a rate limit that only exists on the client.** Client-side debounce is for feel. The server must limit the rate.
- **Assuming a random roll is compliant because it has a percentage somewhere.** Every outcome needs its probability, and the list must sum to 100.
- **Recommending monetization fixes before the free loop works.** Check 1.6 and 9.7 first.
- **Mixing up severity and score.** A Blocker caps the total even if the score is high. Report both.
- **Reporting the grep hits as findings.** Grep finds candidates. Read the code before you mark an item Fail.
- **Inventing targets.** When the developer has no time-to-next target, use the default in `13-loop-design-templates.md` and label it as a default. Do not present it as a rule of the platform.
- **Scoring Day 30 from Day 1 code.** Check how new content slots into the existing loop before scoring group 3.
- **Ignoring the mobile audience.** A loop that needs a keyboard and a long session is a Major finding even when it looks good on PC.

## Output Claude should produce

When this checklist is applied, Claude writes:

1. The loop statement as found, in one line.
2. The score, the verdict band and any cap, with the reason.
3. The group table with points and applicable item counts.
4. Blockers, then Majors, then Minors, each with item ID, `path:line` evidence, pass criterion and fix reference.
5. The computed Progression Table and Economy Ledger rows (from `13-loop-design-templates.md`), with time-to-next values.
6. A "needs data" list of items that cannot be settled from code alone.
7. A short next-steps note that points to the numbered change plan step in `14-analysis-and-critique.md`. The change plan itself is written after the critique, and the skill then stops for developer approval before editing any code.
