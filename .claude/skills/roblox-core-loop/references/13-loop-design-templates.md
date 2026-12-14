# Loop Design Templates

When to read this: when the `roblox-core-loop` skill needs to write a loop statement, diagram, spec, system map, progression table, economy ledger, role matrix, day-1 versus day-30 comparison or change proposal. Claude fills these templates from the game's real code and data. The templates are the output format for the critique and the change plan, so keep the column names and order unless the developer asks for a change.

The three worked examples at the end are illustrative. The game names (Deepcart, Ridgeline Arena, Quayside Roleplay) and every number in them are invented to show the method. Do not copy their numbers into a real game, and do not present them as data from any real game.

## General rules for filling any template

- **Fill from evidence.** Every number comes from a data table, a formula in code, a config value or a measured session. Where a value is inferred, mark it "est." and state the assumption in one line.
- **Show units everywhere.** Write "gold/min", "seconds per cycle", "matches per hour". A bare number is not a finding.
- **Write "unknown" instead of guessing.** A blank cell with the note "needs data: [what to measure]" is better than an invented value.
- **Use the game's own names.** Tiers, currencies and actions take the names used in code. Only use the generic words (tier, sink, source) in column headers.
- **Round sensibly.** Time values to the nearest minute for cycles over a minute, to the nearest second under a minute. Rates to the nearest whole unit.
- **Keep one source of truth.** If the loop statement, the Loop Spec and the Economy Ledger disagree, the table wins over the statement. Fix the statement.
- **Mark defaults.** When the developer has no target, use a default and label it "default, change per game". The defaults in this file are design conventions, not platform rules.

Why templates: the core-loop definition is three linked parts (minute-to-minute interaction, the most repeated actions and the progression engine). A template forces each part to have a row with a number. A vague loop cannot fill a row, and an unfilled row is the clearest sign that the loop is not designed yet.

---

## 1. Loop Statement

One line. It names the role, the verb, the target, the reward, the progression step it feeds and the variation that keeps the next cycle from repeating.

**Template**

> [Role] [verb] [target] [condition] to earn [reward] which [unlocks or powers up] [progression step], which lets them [next verb or target], and each cycle [variation].

**Checks**

- Every noun appears in the game's UI or code. If a noun is only in the design doc, flag it.
- The statement names one core verb. A list of three verbs means the loop is not yet one loop.
- The progression step is a real tier, zone, unlock or rank in the data, not an abstraction like "get better".
- The variation is a real source in the data (new target table, modifier list, reward tier).
- Check 1.1 in `12-audit-checklist.md` applies: if this statement cannot be written in one line, the loop has no identity yet.

**Failure pattern**

> "Players do stuff to get stronger and unlock things." (Fails: no role, no verb, no target, no variation.)

---

## 2. Loop Diagram

Draw three layers. The moment layer runs in seconds, the core layer runs in minutes (one session cycle), and the meta layer runs in days or weeks. Each layer is a text diagram and a Mermaid flowchart. Use the same node names in every layer so the developer can see the nesting.

### 2a. Text form

```
MOMENT (seconds)   input -> action -> feedback -> state change
CORE (minutes)     action x N -> reward -> spend or unlock -> new action
META (days/weeks)  progression tier -> new zone/role/collection -> return reason
```

Write each arrow with the real name of the thing in code. For example, "click on node -> server grants ore -> UI number pop".

### 2b. Mermaid form, moment layer

```mermaid
flowchart LR
  A[Player input] --> B[Client feedback: animation and sound]
  B --> C[Server validates action]
  C --> D[Server grants reward]
  D --> E[Client shows reward]
  E --> A
```

### 2c. Mermaid form, core layer

```mermaid
flowchart TD
  A[Do the core action N times] --> B[Reward added to wallet]
  B --> C{Can afford next tier?}
  C -- no --> A
  C -- yes --> D[Buy tier]
  D --> E[Higher earn rate or new target]
  E --> A
```

### 2d. Mermaid form, meta layer

```mermaid
flowchart TD
  T[Tier reached] --> Z[New zone, role or collection]
  Z --> R[Return reason: next goal]
  R --> S[Session starts again]
  S --> T
```

**Checks**

- Each arrow must map to a row in the Loop Spec (section 3). An arrow with no row is a system nobody has designed.
- The core layer must show the reward feeding back into the action. If the diagram ends at "reward", the loop is open.
- The meta layer must have a return reason node that is not "more of the same". If the only meta node is a higher number, flag a dead end (check 4.11).

---

## 3. Loop Spec table

One row per stage of one cycle. Write one table for day 1 and another for day 30 if the numbers differ (they usually do).

| Stage | Player action | System/module | Reward | Time per cycle | Metric |
|---|---|---|---|---|---|
| Trigger | What starts the cycle (touch, prompt, timer, queue) | `path/to/module` | None | seconds | Trigger rate per session |
| Action | Core verb the player performs | `path/to/module` | Raw reward (currency or item) | seconds | Actions per minute |
| Feedback | What the player sees and hears | `path/to/module` | None | seconds | Action-to-feedback latency |
| Reward | Reward granted by server | `path/to/module` | Amount and currency | seconds | Reward per cycle |
| Spend or unlock | Player turns reward into power | `path/to/module` | Unlock or stat | seconds | Time to next unlock |
| Variation | What changes next cycle | `path/to/module` | Different target or tier | seconds | Distinct targets seen per session |
| Meta hook | What the reward does beyond the cycle | `path/to/module` | Collection, rank or social | days | Return rate at day 1 and day 7 |

**Checks**

- The Action row's time per cycle plus the Reward and Spend rows should add up to the total cycle time. Write the total at the bottom.
- The cycle time must fit the session the developer targets. Check 1.8 in the audit checklist sets a default of 60 to 90 seconds or less per cycle for the earliest tier in mobile-first games.
- The Metric column must name something measurable. If the metric cannot be read from the event data, say so and link it to a logging step (see group 11 in the audit checklist).

---

## 4. System Map table

One row per module or feature. This table answers the question from the Robloxian High School example: how does every system tie back to the core loop? Fill it for every module in the codebase, including the ones that look unrelated.

| System or module | Loop stage(s) | Reads | Writes | Feeds into | Status |
|---|---|---|---|---|---|
| `src/server/Rewards.luau` (example) | Reward | Tier table, action event | Currency, reward log | Spend or unlock | Core |
| Daily gift (example) | Meta hook | Last-claim time | Currency | Spend or unlock | Meta, not a parasite if paid below core rate |
| Pet menu (example) | Spend or unlock | Pet data | Stat multiplier | Action rate | Core, check 7.3 |
| Codex (example) | None found | Discoveries | Nothing that affects loop | Nothing | Orphan candidate (7.2) |

**Status values**

- **Core**: directly drives a loop stage.
- **Meta**: drives a return reason beyond a single cycle.
- **Support**: needed for the loop (save, UI) but not a stage itself.
- **Orphan**: no loop stage reads or writes it. Either link it or remove it.
- **Parasite**: reduces the value of the core action (for example, a passive reward that beats the active one). Give the rate comparison in the notes column.
- **Duplicate**: serves the same purpose as another system. Name the other one.

**Checks**

- Every row needs a stage. A blank stage column means the system is an orphan until proven otherwise.
- A parasite needs a rate comparison: "passive income 25 gold/min vs active 20 gold/min at tier 1" is a finding. A parasite needs a fix in `07` (systems tie-back).
- Count orphans and parasites at the bottom of the table. Report the count in the critique.

---

## 5. Progression Table

One row per tier. The columns answer three questions: what does the player need to pay, how fast do they earn it, and how long does it take.

| Tier | Cost to reach (currency) | Earn rate while on this tier (per min) | Time to afford this tier (at previous tier's rate) | Unlocks |
|---|---|---|---|---|
| 1 | start | | | |
| 2 | | | cost(2) ÷ rate(1) | |
| 3 | | | cost(3) ÷ rate(2) | |

**Computations**

- **Time to afford tier n+1** = cost(n+1) ÷ rate(n). Use the rate the player has while on tier n, because that is the rate they earn at while saving.
- **Price ratio** = cost(n+1) ÷ cost(n). Flag any ratio of 10 or more as a wall unless it is a labelled gate (check 4.4).
- **Rate ratio** = rate(n+1) ÷ rate(n). A rate ratio of 1 or less is a cliff (check 4.6).
- **Time ratio** = time(n+1) ÷ time(n). Flag ratios of 3 or more (check 4.5).
- **Cumulative time** = sum of the time-to-afford values. Report it as "tier 5 reached after about N hours of active play". This is the figure the developer and the critique should discuss.

**Default targets (design conventions, not platform rules)**

- First upgrade inside the day-1 session. The default day-1 session is 10 to 20 minutes of play, so the first purchase should be affordable inside that window. Change it for the game's real session length.
- Early tiers should take roughly 5 to 30 minutes each to afford, rising gently. Adjust per genre: idle games often expect bigger steps, action games often expect shorter ones.
- Keep time ratios near 1.5 to 2.5 across the early curve. This is a convention for smooth pacing, not a measured standard.

### 5a. Exponential cost curves (idle and incremental games)

If the cost of each purchase grows by a fixed factor, the progression uses exponential math. Use the formulas below. The Pecorella "Math of Idle Games" series (Anthony Pecorella, Kongregate) gives the general form, and the research notes attribute the lemonade-stand example rate of 1.07 with base cost 4 to that series. Other games use factors in the 1.1 to 1.15 range.

- Cost of the next item when the player owns n items: `cost_n = base × rate^n`
- Cost of buying k items starting from n owned: `base × rate^n × (rate^k − 1) ÷ (rate − 1)`
- Maximum items affordable with money M from n owned: `floor( log( M × (rate − 1) ÷ (base × rate^n) + 1 ) ÷ log(rate) )`

Worked check, base 4, rate 1.07, owned n = 10 (verified by hand):

- Next item cost: 4 × 1.07^10 = 4 × 1.96715 = 7.87 (rounded).
- Buying 5 items from 10 owned: 7.87 + 8.42 + 9.01 + 9.64 + 10.31 = 45.25 (rounded), which agrees with the closed form 7.8686 × (1.07^5 − 1) ÷ 0.07 ≈ 45.25.
- Affordable with 100 money: 9 items. The 9-item cost is 94.24 and the 10-item cost is about 108.7, so 9 is the maximum.

Use this math to answer "how long until the next purchase" in idle games: the player's income is linear in owned items, but cost grows exponentially, so the time between purchases grows. Check that growth against the tier time ratio rule above. Prestige or reset systems reset n to zero, which restarts the cheap part of the curve. Check whether the reset grants a reason and a retained value (check 4.13).

---

## 6. Economy Ledger

Write one table per currency. Rows are sources and sinks. Columns say how often each fires and what it adds up to per hour at the stage you are analysing. Analyse at least three stages: early (tier 1 or 2), mid and late.

| Source or sink | Type | Amount per event | Frequency | Per hour at stage | Logged as |
|---|---|---|---|---|---|
| Action reward | Source | | per cycle | | `LogEconomyEvent` flowType Source, transactionType Gameplay |
| Purchase of tier | Sink | | once per tier | | flowType Sink, transactionType Gameplay or Shop |
| Daily gift | Source | | per day | ÷ 24 | flowType Source, transactionType TimedReward |
| Repair or fee | Sink | | per event | | flowType Sink |
| Cosmetic | Sink | | per purchase | | flowType Sink, transactionType Shop |
| **Net per hour** | | | | sources − sinks | |

**Computations**

- **Per hour at stage** = amount × events per hour at that stage. For per-cycle rewards, events per hour = 3600 ÷ cycle time in seconds.
- **Net per hour** = total sources − total sinks. Near zero, or explained, is healthy (check 5.4).
- **Wallet trend** = sign of the net per hour over a session, extended to a week. A positive net that no sink scales with means inflation.
- **Finite sinks warning.** A sink that is a one-time unlock stops firing when the player owns everything. List each sink as recurring or finite. If the late-stage sinks are only finite, the late economy will inflate.

**Logging check**

Each row needs a logging call that matches it, using `AnalyticsService:LogEconomyEvent(player, flowType, currencyType, amount, endingBalance, transactionType, itemSKU?, customFields?)`. The amount is always positive; the flow type says whether it is a source or a sink. Check that the row count in the ledger matches the number of call sites found by the static checks in `12-audit-checklist.md`.

---

## 7. Role Matrix

Use this when the game has more than one role (for example, two opposing teams, a host and guests, staff and customers). Rows are roles. Columns are loop stages. Each cell says what that role does at that stage. Empty cells are a finding: the role does not participate in that stage.

| Role | Explore / find | Core action | Reward | Progression | Meta or social |
|---|---|---|---|---|---|
| Role A | | | | | |
| Role B | | | | | |
| Role C | | | | | |

**Checks**

- Each role must have at least one non-empty cell in every stage it claims to participate in.
- Check 8.1 requires one shared stage where roles interact. Mark the shared stage with an asterisk.
- Check 8.2 requires that the roles' reward rates are comparable, or the difference is stated and intended. Add a row below the matrix: "reward per hour by role at tier N".

---

## 8. Day-1 versus Day-30 comparison

Use this table to test repetition (group 3 of the audit checklist). The same loop should feel different on day 1 and day 30 through scale, variation and decisions, not through a new loop.

| Aspect | Day 1 | Day 30 |
|---|---|---|
| Typical session length | | |
| Full cycles per session | | |
| Time to first cycle completion | | |
| Reward per cycle (currency) | | |
| Reward per cycle, relative to owned power | | |
| Decisions per cycle (choices the player makes) | | |
| Variations seen per session (distinct targets, zones or modifiers) | | |
| Active sinks the player can buy into | | |
| Visible next goal | | |
| Reason to return tomorrow | | |
| New content or systems the player meets | | |

**Checks**

- The reward per cycle row must not fall relative to owned power on day 30 (check 3.5).
- The variations row must not be empty on day 30. A loop with the same variation count on day 1 and day 30 is repetitive by design.
- The new-content row should show content that uses the same verb (check 3.4).

---

## 9. Change Proposal format

One proposal per change. Claude writes it as part of the numbered change plan in `14-analysis-and-critique.md`. Proposals are written before any code is edited. The developer approves them by number, and Claude edits code only for approved items.

```
### CP-[number]: [short imperative title]

Loop stage: [Trigger | Action | Feedback | Reward | Spend or unlock | Variation | Meta hook]
Audit items addressed: [e.g. 4.4, 5.3]
Severity: [Blocker | Major | Minor]

Problem (evidence):
- [what is wrong, with path:line or data row]
- [the measured or computed number, with units]

Hypothesis:
- [one sentence: "If we do X, metric Y should move from A to B because Z."]

Proposed change:
- Files: [paths, marked as new or edit]
- Data: [rows or keys to change, with old and new values]
- Logging: [events to add or fix]

Expected effect:
- Metric: [name], from [current value] to [target value]
- Confidence: [low | medium | high], and why

Risks and side effects:
- [what else changes, e.g. players on tier 3 keep their tier]

Rollback:
- [how to revert, e.g. restore the previous config value]

Status: Pending developer approval. Do not edit code for this item until approved.
```

**Checks**

- A proposal without evidence is a guess. Mark it low confidence or drop it.
- A proposal that changes saved data (for example, a tier index) needs a migration step, and that step is itself a proposal.
- Group proposals that touch the same file. Do not submit five proposals that each edit the same handler.

---

## Worked example A (illustrative): Deepcart, a mining simulator

**Invented game.** Players mine ore nodes with a pickaxe, sell gold at a drop-off, buy tier upgrades that raise earn rate, and unlock deeper seams and zones.

### A1. Loop Statement

> A miner digs ore nodes in a seam to earn gold, which buys the next seam tier that raises gold per minute, so each new seam holds different ore and a deeper zone, and the next cycle pays more.

### A2. Loop Diagram (core layer)

```mermaid
flowchart TD
  A[Mine a node in the current seam] --> B[Gold added to bag]
  B --> C[Sell at drop-off]
  C --> D{Gold enough for next tier?}
  D -- no --> A
  D -- yes --> E[Buy seam tier]
  E --> F[Higher gold per minute, new seam]
  F --> A
```

### A3. Loop Spec (day 1, one cycle)

| Stage | Player action | System/module | Reward | Time per cycle | Metric |
|---|---|---|---|---|---|
| Trigger | Walk to node, press mine | `src/client/MineInput` (illustrative) | None | 2 s | Mines per session |
| Action | Mining swing hits node | `src/server/MiningService` (illustrative) | 10 gold per 30 s cycle at tier 1 | 25 s | Cycles per session |
| Feedback | Number pop, sound | `src/client/MiningFx` (illustrative) | None | 1 s | Feedback latency |
| Reward | Gold added to bag | `src/server/Wallet` (illustrative) | Gold | 1 s | Gold per cycle |
| Spend or unlock | Sell at drop-off, buy seam tier | `src/server/TierShop` (illustrative) | Next seam | 2 s | Minutes to next tier |
| Variation | New node type in the seam | `src/shared/NodeTable` (illustrative) | Different ore value | 0 s | Distinct node types per session |
| Meta hook | Collect each seam and zone | `src/shared/Collection` (illustrative) | Badge | days | Day-1 and day-7 return |

Cycle total is about 30 seconds (25 s mining plus 2 s trigger, 1 s feedback, 2 s sell). Rounded to the nearest 30 seconds for the table, the day-1 cycle is 30 seconds. This matches the 10 gold per cycle at tier 1 (20 gold per minute × 0.5 minutes).

### A4. Progression Table (illustrative numbers)

| Tier | Cost to reach (gold) | Earn rate while on this tier (gold/min) | Time to afford this tier | Unlocks |
|---|---|---|---|---|
| 1 | 0 (start) | 20 | none | Starting seam |
| 2 | 300 | 40 | 300 ÷ 20 = 15 min | Iron seam |
| 3 | 1,200 | 120 | 1,200 ÷ 40 = 30 min | Steel seam, auto-sort |
| 4 | 6,000 | 300 | 6,000 ÷ 120 = 50 min | Deep shaft zone |
| 5 | 30,000 | 600 | 30,000 ÷ 300 = 100 min | Rail cart |

**Computed checks**

- Price ratios: 300 → 1,200 is 4×; 1,200 → 6,000 is 5×; 6,000 → 30,000 is 5×. All under 10, so no wall (check 4.4).
- Rate ratios: 2×, 3×, 2.5×, 2×. All above 1, so no cliff (check 4.6).
- Time ratios: 15 → 30 is 2×; 30 → 50 is about 1.7×; 50 → 100 is 2×. All under 3 (check 4.5).
- Cumulative: tier 5 is reached after 195 minutes of active play, about 3 hours 15 minutes.

Reading: the curve is sound on paper. The first upgrade lands at 15 minutes, inside the default day-1 target. Whether the early tiers feel fast depends on the real session length, which must be measured.

### A5. Economy Ledger (illustrative, gold, at tier 2)

| Source or sink | Type | Amount per event | Frequency | Per hour at stage | Logged as |
|---|---|---|---|---|---|
| Ore sales (tier 2 rate) | Source | 20 gold per 30 s cycle | 120 cycles/h | 2,400 | Source, Gameplay |
| Daily gift | Source | 500 | 1 per day | 21 (500 ÷ 24) | Source, TimedReward |
| Tool enhancement | Sink | 50 | 10 per hour | 500 | Sink, Shop |
| Cave-in repair | Sink | 30 | 4 per hour | 120 | Sink, Gameplay |
| **Net per hour** | | | | **2,421 sources − 620 sinks = +1,801** | |

**Reading.** The net is +1,801 gold per hour at tier 2. The tier purchase is a one-time sink, so it does not balance the economy in the hourly view. The ledger shows that wallets will grow every hour until the player buys the steel seam, and no recurring sink scales with progression. Propose a recurring sink, for example a repair cost that scales with the tier, and check the new net. The critique must say which number moves and by how much.

Note: the "per cycle" ore sale figure (20 gold) equals 40 gold/min × 0.5 min, which uses the tier 2 rate. Earlier cycles on tier 1 pay 10 gold, consistent with the progression table.

### A6. Role Matrix

Deepcart has one role. Use section 7 only as a pattern. If the developer later adds a shared role such as "foreman who sells upgrades to other miners", add a row and check 8.1.

### A7. Day-1 versus Day-30 (summary)

| Aspect | Day 1 | Day 30 |
|---|---|---|
| Session length (est.) | 10 to 20 min | 30 to 60 min |
| Cycles per session | about 20 to 40 | about 60 to 120, if the owned tier is high |
| Reward per cycle | 10 gold | 300 gold at tier 5 (illustrative) |
| Variations per session | low: starting seam nodes | higher: deeper zones and rare nodes |
| Visible next goal | next seam tier | next zone and rail cart |

**Finding to check on day 30.** The reward per cycle at tier 5 (300 gold) is relative to the owned power at tier 5, so 3.5 passes. Whether the late game still has variation depends on the rarity table, which must be checked in the real data.

### A8. Change Proposal (example)

```
### CP-01: Add a recurring repair sink that scales with seam tier

Loop stage: Spend or unlock
Audit items addressed: 5.13, 5.5
Severity: Major

Problem (evidence):
- Tier 2 net is +1,801 gold/h (Economy Ledger, A5).
- Only sinks are one-time tier buys and per-hour tool enhancement.

Hypothesis:
- If cave-in repair cost scales with tier (30 at tier 2, 90 at tier 3), the tier 2 net falls by about 1,000 gold/h per hour of play, and wallets stop rising at tier 2.

Proposed change:
- Files: src/shared/RepairTable.luau (new), src/server/CaveIn.luau (edit)
- Data: repair cost keyed by tier; old constant 30 kept as tier 2 value
- Logging: LogEconomyEvent flowType Sink, transactionType Gameplay, per repair

Expected effect:
- Metric: tier 2 net per hour, from +1,801 to about +800 (estimate, assumes the same cave-in rate)
- Confidence: low, until real cave-in frequency is measured

Risks: players on tier 3 see a bigger repair cost they did not expect; announce it in the change log.
Rollback: restore the constant table to the single value.

Status: Pending developer approval. Do not edit code for this item until approved.
```

---

## Worked example B (illustrative): Ridgeline Arena, a round-based PvP game

**Invented game.** Players queue for a three-round match, capture points during rounds, earn medals per round and a win bonus, spend medals on weapon unlocks, and climb a rank ladder.

### B1. Loop Statement

> A duelist queues for a match, captures points in up to three rounds to earn medals, which unlock the next weapon and loadout slot that changes how the next round is fought, and each match draws a different map and modifier.

### B2. Loop Diagram (core layer)

```mermaid
flowchart TD
  A[Queue for match] --> B[Play up to three rounds]
  B --> C[Earn medals per round and win bonus]
  C --> D{Enough medals for an unlock?}
  D -- no --> E[Rank points added]
  D -- yes --> F[Unlock weapon or slot]
  E --> A
  F --> A
```

### B3. Loop Spec (day 1, one match)

| Stage | Player action | System/module | Reward | Time per cycle | Metric |
|---|---|---|---|---|---|
| Trigger | Press queue | `src/client/QueueUI` (illustrative) | None | 5 s | Queues per session |
| Action | Capture points in rounds | `src/server/MatchService` (illustrative) | 10 medals per round won (est.) | about 6 min per match | Matches per hour |
| Feedback | Capture bar, round-end card | `src/client/RoundHud` (illustrative) | None | 1 s | Feedback latency |
| Reward | Medals and rank points | `src/server/Rewards` (illustrative) | 25 medal win bonus; 30 rank points for a win, 10 for a loss | 1 s | Medals per match |
| Spend or unlock | Buy weapon | `src/server/Unlocks` (illustrative) | Weapon | 10 s | Time to first unlock |
| Variation | Map and modifier draw | `src/shared/MapTable` (illustrative) | Different map | 0 s | Distinct maps per session |
| Meta hook | Rank ladder | `src/server/Ranks` (illustrative) | Rank badge | days | Rank progress per week |

Match total: about 6.5 minutes including queue and results. The day-1 target from the audit checklist is 60 to 90 seconds per cycle, but the match is a multi-minute cycle, so the cycle that matters for the first-minute test is the first round. Check whether round one ends inside 2 minutes. If it does not, the first reward is too far away for a mobile player.

### B4. Progression Table (rank ladder, illustrative)

Rank points are a separate track from medals. Medals buy weapons. Rank points climb the ladder.

| Rank | Points to reach from previous rank | Average points per match (50% win rate: 0.5 × 30 + 0.5 × 10) | Matches to reach from previous rank | Hours to reach from previous rank at 8 matches per hour | Cumulative points | Unlocks |
|---|---|---|---|---|---|---|
| Bronze | start | 20 | none | none | 0 | Starting loadout |
| Silver | 300 | 20 | 300 ÷ 20 = 15 | 15 ÷ 8 ≈ 1.9 | 300 | Second weapon slot |
| Gold | 600 | 20 | 600 ÷ 20 = 30 | 30 ÷ 8 ≈ 3.75 | 900 | Map set 2 |
| Platinum | 1,200 | 20 | 1,200 ÷ 20 = 60 | 60 ÷ 8 = 7.5 | 2,100 | Ranked modifiers |

**Computed checks**

- Matches-to-reach ratios between successive ranks: 15 → 30 is 2×, 30 → 60 is 2×. Under 3 (check 4.5).
- Points per match at 50% win rate is 20. A player who wins 60% earns 0.6 × 30 + 0.4 × 10 = 22 points per match, so the ladder assumes a 50% average. Measure the real win rate; the average is the value to check.
- Time to afford the next rank is in matches, which the developer can read from the event log. The table converts to hours only as a convenience.

### B5. Economy Ledger (illustrative, medals, early stage)

| Source or sink | Type | Amount per event | Frequency | Per hour at stage | Logged as |
|---|---|---|---|---|---|
| Round medals | Source | 10 per round won | about 1.5 rounds won per match | 10 × 1.5 × 8 = 120 | Source, Gameplay |
| Win bonus | Source | 25 per match won | 0.5 wins per match × 8 matches | 25 × 0.5 × 8 = 100 | Source, Gameplay |
| Daily login | Source | 100 | 1 per day | 4 (100 ÷ 24) | Source, TimedReward |
| Weapon unlock | Sink | 150 | about 1 per hour early | 150 | Sink, Shop |
| **Net per hour, early** | | | | **224 sources − 150 sinks = +74** | |

Note on the round count. Medals use 10 per round won. A match is up to three rounds, and the 1.5 rounds-won figure assumes an average of about 1.5 rounds won per match; check it against the real round data. The win bonus uses a 50% win rate.

**Late-stage reading.** Once the player owns the early unlocks, the weapon unlock sink stops firing. The late net becomes sources (224 per hour) − cosmetic sinks (about 40 per hour, illustrative) = +184 per hour. The late economy inflates because the sink is finite. The fix is a recurring medal sink, such as a seasonal cosmetic or a rank-reset cost, not a higher price on the unlock.

### B6. Role Matrix (illustrative)

Ridgeline has one role type (duelist), but the modifiers create an asymmetric role if a map favours attackers. Use the matrix to check check 8.2.

| Role | Explore / find | Core action | Reward | Progression | Meta or social |
|---|---|---|---|---|---|
| Attacker (map-dependent) | Find route to points | Capture points | Medals per round | Weapon unlocks | Rank |
| Defender (map-dependent) | Hold points | Eliminate attackers | Medals per round | Weapon unlocks | Rank |
| Solo queue player | Queue alone | Match play | Same as above | Same as above | Rank |

Reading: the reward path is the same for attacker and defender, so check 8.2 passes if the round medal rate is equal across sides. The critique should measure the win rate per side per map, because the real imbalance shows up in win rates, not in the role description.

### B7. Day-1 versus Day-30 (summary)

| Aspect | Day 1 | Day 30 |
|---|---|---|
| Session length (est.) | 15 to 25 min | 30 to 45 min |
| Matches per session (est.) | 3 to 4 | 5 to 6 |
| Time to first medal | first round won | first round won (no change) |
| Reward per match | 20 to 60 medals (est.) | same range, but the owned weapons are better |
| Variations per session | 1 or 2 maps | more maps and ranked modifiers |
| Visible next goal | next weapon unlock | next rank and the Platinum modifiers |

**Finding to check on day 30.** The variations row is covered by map rotation. The reward per match stays flat while the late-stage sink is finite, which is the economy issue from B5.

### B8. Change Proposal (example)

```
### CP-02: Add a seasonal cosmetic sink for medals

Loop stage: Spend or unlock
Audit items addressed: 5.13, 5.5
Severity: Major

Problem (evidence):
- Late-stage medal net is about +184 per hour when all early unlocks are owned (Economy Ledger, B5).
- Only finite sinks exist.

Hypothesis:
- If a seasonal cosmetic costing 200 medals is added with a season-long rotation, the late net falls to about 0 to +50 per hour in a season.

Proposed change:
- Files: src/shared/CosmeticTable.luau (new), src/server/Shop.luau (edit)
- Data: one new cosmetic set keyed by season id
- Logging: LogEconomyEvent flowType Sink, transactionType Shop, itemSKU set to the cosmetic id

Expected effect:
- Metric: late medal net per hour, from +184 to a value near zero (estimate)
- Confidence: low until real match counts are measured

Risks: the cosmetic must not be a stat boost, or it breaks check 9.7 and the PvP balance.
Rollback: remove the season id from the rotation table.

Status: Pending developer approval. Do not edit code for this item until approved.
```

---

## Worked example C (illustrative): Quayside Roleplay, a social roleplay game

**Invented game.** Players live in a small seaside town. They take shifts at jobs (ferry, cafe, harbour repair), earn coins and reputation, buy homes, outfits and furniture, and invite friends to co-op shifts and events. Districts unlock with reputation.

### C1. Loop Statement

> A resident takes a shift at a town job to earn coins and reputation, which buys homes, outfits and furniture that make the resident's town space more personal, and reputation unlocks the next district, so each shift puts a different job and visitor mix in front of them.

### C2. Loop Diagram (core layer)

```mermaid
flowchart TD
  A[Start a shift at a job] --> B[Shift pays coins and reputation]
  B --> C[Attendance reward every 30 min]
  C --> D{Enough coins for a purchase?}
  D -- no --> E[Reputation accumulates]
  D -- yes --> F[Buy home, outfit or furniture]
  E --> G{Reputation threshold met?}
  G -- yes --> H[New district opens]
  G -- no --> A
  F --> A
  H --> A
```

### C3. Loop Spec (day 1, one shift)

| Stage | Player action | System/module | Reward | Time per cycle | Metric |
|---|---|---|---|---|---|
| Trigger | Walk to job, press start shift | `src/client/JobPrompt` (illustrative) | None | 5 s | Shifts started per session |
| Action | Work the shift tasks | `src/server/ShiftService` (illustrative) | 40 coins per shift (est.) | 5 min per shift | Shifts per hour |
| Feedback | Task progress, sound | `src/client/ShiftHud` (illustrative) | None | 1 s | Feedback latency |
| Reward | Coins and reputation | `src/server/Wallet` (illustrative) | 40 coins, 2 reputation | 1 s | Coins per hour |
| Spend or unlock | Buy home item | `src/server/HomeShop` (illustrative) | Furniture | 30 s | Items bought per session |
| Variation | Different job or visitor | `src/shared/JobTable` (illustrative) | New task set | 0 s | Distinct jobs per session |
| Meta hook | District unlock by reputation | `src/server/Districts` (illustrative) | District | days | Day-7 district count |

A shift is about 5 minutes, so the loop is longer than the 60-to-90-second target in the audit checklist. Check 1.8 flags this. The shift is still a valid core cycle if the first meaningful reward arrives early in the shift (for example, a task completion pays out at the first 60 seconds). Propose a mid-shift payout if the real first payout is at the end.

### C4. Progression Table (reputation and district, illustrative)

Reputation is the progression track. Coins are the spending track. Keep them separate (check 4.9).

| Tier | Reputation needed (total) | Shifts needed (total, at 2 rep each) | Shifts to reach from previous tier | Cumulative hours at 12 shifts per hour | Unlocks |
|---|---|---|---|---|---|
| Resident | 0 | 0 | none | 0 | Starter home, starter job set |
| District 2 | 20 | 10 | 10 | 10 ÷ 12 ≈ 0.8 | Harbour district |
| District 3 | 60 | 30 | 20 | 30 ÷ 12 = 2.5 | Hill district, custom outfits |
| District 4 | 140 | 70 | 40 | 70 ÷ 12 ≈ 5.8 | Festival events |

**Computed checks**

- Step ratios between successive tiers (shifts to reach from previous tier): 10 → 20 is 2×, 20 → 40 is 2×. Under 3 (check 4.5), so the pacing passes.
- Reputation per shift is fixed at 2 in this example, so the track is linear in shifts. A linear track is simple and easy to read, but it offers no late-game acceleration. Mention that in the critique as a design trade-off, not as a defect.
- The coin track is separate. Coins are not required to unlock districts (check 4.9 passes).

### C5. Economy Ledger (illustrative, coins, early stage)

| Source or sink | Type | Amount per event | Frequency | Per hour at stage | Logged as |
|---|---|---|---|---|---|
| Shift pay | Source | 40 | 12 shifts per hour | 480 | Source, Gameplay |
| Attendance reward | Source | 25 | every 30 min (2 per hour) | 50 | Source, TimedReward |
| Home furniture | Sink | 200 | about 1 per hour early | 200 | Sink, Shop |
| Outfit | Sink | 120 | about 0.5 per hour | 60 | Sink, Shop |
| **Net per hour** | | | | **530 sources − 260 sinks = +270** | |

**Reading.** The net is positive at the early stage, which is normal for a town game where the player is still buying the first home. The ledger must show a sink that scales as the player moves up districts. Without one, late coin balances will grow. A candidate is a rent or upkeep sink per home size, which is recurring and scales with homes owned.

### C6. Role Matrix (illustrative)

| Role | Explore / find | Core action | Reward | Progression | Meta or social |
|---|---|---|---|---|---|
| Resident | Walk the town, visit jobs | Take shifts | Coins, reputation | Districts | Decorate, show homes |
| Shift worker (co-op) | Join a friend's shift | Co-op task completion | Shared bonus (capped) | Districts | Co-op events |
| Host | Build or run a town event | Host a festival or market | Host bonus (capped) | Festival tier | Visitors and social rank |

Checks: the co-op shared bonus must have a cap (check 8.4). The solo resident loop must be viable without a friend (check 8.3). Host bonuses must not outpace the shift pay for residents (check 8.2).

### C7. Day-1 versus Day-30 (summary)

| Aspect | Day 1 | Day 30 |
|---|---|---|
| Session length (est.) | 10 to 20 min | 30 to 60 min |
| Shifts per session | 2 to 3 | 6 to 10 |
| Time to first purchase | first shift (40 coins against a 120-coin outfit, so 3 shifts (est.)) | Several purchases per session |
| Reward per shift | 40 coins | same base pay, plus district bonus |
| Variations per session | 1 or 2 jobs | all jobs, plus festival events |
| Visible next goal | District 2 at 20 reputation | District 4 and festival events |

**Finding to check on day 30.** Furniture sinks scale with houses owned, so day 30 has sinks. The shift pay per shift is flat, so the reward per cycle falls relative to owned power at day 30 unless the district bonus is set high enough. Check 3.5 applies.

### C8. Change Proposal (example)

```
### CP-03: Move the first shift payout to mid-shift

Loop stage: Reward
Audit items addressed: 1.8, 2.6
Severity: Major

Problem (evidence):
- Shift length is 5 minutes (Loop Spec, C3).
- First coin payout occurs at shift end, so the first reward arrives after about 5 minutes.

Hypothesis:
- If the first task pays out at 60 seconds, the first reward is visible on day 1 inside the first minute and the day-1 first-reward time drops from 5 minutes to about 1 minute.

Proposed change:
- Files: src/server/ShiftService.luau (edit), src/shared/JobTable.luau (edit)
- Data: add a payout checkpoint at 60 seconds for the first job only
- Logging: custom event on first checkpoint, at most three custom fields

Expected effect:
- Metric: time to first reward on day 1, from about 5 minutes to about 1 minute (estimate)
- Confidence: medium, as the checkpoint logic is straightforward

Risks: the checkpoint can be farmed if the shift can be restarted; the restart must be rate-limited on the server (check 9.4).
Rollback: remove the checkpoint row from the job table.

Status: Pending developer approval. Do not edit code for this item until approved.
```

---

## Common mistakes

- **Filling the Loop Spec from the design doc instead of the code.** The design doc describes what was planned. The code shows what the loop does.
- **Leaving the Progression Table without time-to-afford values.** Without them, the curve is a list of prices, not a progression. Compute at least the first four rows.
- **Summing sources and sinks over the whole game.** The Economy Ledger is per hour at a stage. A whole-game sum hides which stage is inflating.
- **Treating a one-time sink as a recurring one.** A tier purchase or unlock stops firing once bought. Mark it finite in the ledger.
- **Using the worked examples' numbers in a real game.** The examples are invented. Only the method carries over.
- **Writing a Change Proposal with no evidence line.** Every proposal needs a number from the ledger, the table or the event log.
- **Skipping the role matrix for single-role games.** Fill it with one row. The exercise shows whether a second role exists by accident.
- **Presenting defaults as platform rules.** The 5-to-30-minute tier target and the 1.5-to-2.5 time ratio are conventions. Label them.
- **Double-counting a reward.** The per-cycle reward and the per-hour source are the same money if the cycle is the source. Pick one in the ledger.
- **Forgetting the Day-30 column.** Repetition fails most often on day 30. A table without that column cannot show it.

## Output Claude should produce

When applying these templates in the critique and change plan, Claude writes, in this order:

1. Loop Statement (section 1), one line, with any noun that is not in the code flagged.
2. Loop Diagram (section 2), text form and Mermaid form for the core layer at minimum. Add the moment and meta layers if the game has them.
3. Loop Spec (section 3) for day 1 and, if different, day 30.
4. System Map (section 4), with orphan and parasite counts at the bottom.
5. Progression Table (section 5) with computed time-to-afford, price ratio, rate ratio and time ratio columns, and the cumulative time to the top tier. Add the exponential block only if the game uses exponential costs.
6. Economy Ledger (section 6) for each currency, at at least three stages, with net per hour and the finite-sink note.
7. Role Matrix (section 7), even for a single role.
8. Day-1 versus Day-30 comparison (section 8).
9. Change Proposals (section 9), one per finding, each marked "Pending developer approval" and grouped by file.

Every number in the output carries its unit and its source (a file path, a data row or a stated assumption). Any value that cannot be computed is written as "needs data" with the measurement that would settle it.
