# Idea audit checklist

When to read this: read this file when a developer brings one or more game ideas and asks for a judgment, a critique, a score, or a shortlist. Run the audit before writing the critique and before the numbered plan. Work through every group, record a result for every item, then apply the scoring rubric and the report template. Read the referenced files only for the items that fail or stay unverified. The audit tells Claude what is wrong and what evidence is missing. The pipeline in `07-idea-validation-pipeline.md` tells Claude the order of tests that fix it.

---

## 1. How to run the audit

1. **Get the inputs first.** Note the developer's team, skills, time, budget, target audience, and any existing code or assets. Note every idea they named, with its origin. If an input is missing, record it as Unverified. Do not guess it.
2. **Audit each idea separately.** A batch of ideas gets one audit per idea and one comparison table at the end (section 6.3). Do not average several ideas into one score.
3. **Record a result for every item.** Use one of five results:
   - Pass: the criterion is met and the evidence is in hand.
   - Partial: the criterion is partly met, or the evidence is weak.
   - Fail: the criterion is not met, and the evidence shows it.
   - Unverified: the criterion cannot be checked with the evidence available. Unverified is not a pass.
   - N/A: the item does not apply to this idea. Give a reason. Do not use N/A to lift a score.
4. **Cite the evidence with a label.** Use [user] for the developer's statements, screenshots and numbers, [web] for anything Claude found with web tools, [inferred] for Claude's reasoning, [speaker anecdote] for claims from the source talks, [code path:line] for code in the developer's repository, and [heuristic] for planning thresholds that are judgments.
5. **Check the items in order.** Groups A to I run in order because later groups depend on the demand evidence in Group A. A failed Group A Blocker changes how the rest of the audit is weighed (section 4.2).
6. **Write the findings as you go.** A finding is an item that failed, is partial, or is unverified. Each finding gets a severity, a fix reference and a data request if it is unverified.

---

## 2. Severity

Severity says when the item must be resolved, not how bad it feels.

| Severity | Meaning | Must be resolved before |
|---|---|---|
| Blocker | The idea cannot be judged as buildable while this item is failed or unverified. A failed Blocker can end the idea. | The verdict can be Build. A failed Blocker in Group A with no demand evidence can end the idea. |
| Major | A real risk that changes the build size, the audience or the decision. | The Stage 7 build decision in `07-idea-validation-pipeline.md` |
| Minor | A risk that matters for quality or launch but does not change whether to build. | Launch |

Blockers do two things. They hold the verdict below Build while open, and a failed Blocker lowers the verdict further (section 4.3).

---

## 3. The checklist

Each item has a checkbox for the audit record, a pass criterion, a severity and a fix reference. Use the fix references as pointers, not as a reading list. Read only the cited section when the item fails.

Fix reference key:
- `01` to `07`, `11`, `12`, `13`, `14` are the files in this skill's `references` folder: `01-idea-sources-off-platform.md`, `02-demand-signals-and-scoring.md`, `03-core-fantasy-and-adaptation.md`, `04-trends-challenges-and-minigames.md`, `05-ip-originality-and-ethics.md`, `06-scope-feasibility-and-prototyping.md`, `07-idea-validation-pipeline.md`, `11-luau-prototype-kit.md`, `12-audit-checklist.md`, `13-idea-templates.md`, `14-analysis-and-critique.md`.
- Other skills are named in full: `roblox-market-fit` (files `01` to `18`), `roblox-core-loop`, `roblox-first-minute`, `roblox-monetization`, and the `roblox-dev` skills.

Group weights sum to 100. The weights are the skill's default judgment, not a published benchmark.

### Group A: Demand evidence (weight 18)

Demand is the first group because the rest of the audit is worth little if nobody wants the loop. Cross-reference `07-idea-validation-pipeline.md` section 4 (Stage 1) and `02-demand-signals-and-scoring.md`.

| ID | [ ] | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| A1 | [ ] | Off-platform or Roblox demand exists for the core loop | At least one dated, quantified signal (rating count, play count, creator views, store reviews, or sustained metric) for the same loop, not only the theme | Blocker | `07` section 4.1; `02`; `roblox-market-fit` `15-off-platform-demand-signals.md` |
| A2 | [ ] | The demand signal is verified | Source link or screenshot, with a date, supplied by the developer or found by Claude [web]. A remembered number is Partial at best | Major | `07` section 4.1 step 3; `roblox-market-fit` `15-off-platform-demand-signals.md` section 10 |
| A3 | [ ] | Failures of the same loop were searched for | At least one failed or low-performing game with the same loop was examined, with its reason, or the search count is recorded | Major | `07` section 14.1 |
| A4 | [ ] | The demand is current or explained | The signal is dated recently enough to say it is alive, or an old signal has a stated reason it still applies (for example, no modern version exists and newer games are checked) | Major | `07` section 4.1 step 6; `roblox-market-fit` `15-off-platform-demand-signals.md` section 7 |
| A5 | [ ] | Players or viewers ask for this | At least three verbatim requests or comments from players or viewers of similar games, with source and date | Minor | `07` section 4.2 sub-test C |
| A6 | [ ] | The developer's own audience is checked | Followers, Discord members, or past players who would try this are named with a number, or the item is N/A with a reason (for example, a first game) | Minor | `02`; `07` section 4.2 |

### Group B: Roblox supply and fit (weight 14)

Cross-reference `07-idea-validation-pipeline.md` section 5 (Stage 2) and the market-fit method in `roblox-market-fit`.

| ID | [ ] | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| B1 | [ ] | The fantasy was searched on Roblox | Plain and exact phrasings searched, with result counts and first-page titles recorded | Major | `07` section 5.1 step 1; `roblox-market-fit` `03-validating-demand-and-execution.md` sections 3 and 4 |
| B2 | [ ] | The ocean is assigned | Blue, red or purple verdict from the market scorecard, with its evidence | Major | `roblox-market-fit` `02-blue-red-purple-oceans.md`, `03-validating-demand-and-execution.md` section 4.4 |
| B3 | [ ] | Competitors deliver the fantasy | Top close competitors were played critically, and the player's role (the fantasy) is checked in each, not only the genre | Major | `roblox-market-fit` `03-validating-demand-and-execution.md` section 5; `03` |
| B4 | [ ] | A differentiator is named | One sentence naming a change to the loop, audience or fantasy. A skin, a new title or a new thumbnail does not count | Blocker when the ocean is red; Major otherwise | `roblox-market-fit` `04-mutation-and-meaningful-twists.md`; `07` section 5.2 |
| B5 | [ ] | The packaging will not look like a clone | The planned title, thumbnail and description do not closely resemble an existing experience | Major | `roblox-market-fit` `05-metadata-title-thumbnail-icon.md` section 3; `roblox-market-fit` `07-templates-clones-and-trends.md` |
| B6 | [ ] | Trend timing is checked | The fantasy is not peaking in a way the team cannot reach before it fades, or the trend risk is named | Minor | `roblox-market-fit` `15-off-platform-demand-signals.md` section 7 |
| B7 | [ ] | The genre matches the fantasy | The genre setting describes the loop and the fantasy, and the closest competitors use the same genre | Minor | `roblox-market-fit` `05-metadata-title-thumbnail-icon.md` section 7 |

### Group C: Core fantasy clarity (weight 14)

Cross-reference `03-core-fantasy-and-adaptation.md` for the fantasy statement and `roblox-core-loop` `01` and `02` for the loop.

| ID | [ ] | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| C1 | [ ] | The core fantasy is stated | One sentence in the form "the player gets to be [role] who [does what] in [setting]" | Blocker | `03-core-fantasy-and-adaptation.md` |
| C2 | [ ] | The fantasy is specific | The role and setting are specific enough that a competitor could be judged against them. "Fun", "chill" and "epic" fail | Major | `03` |
| C3 | [ ] | The core action is identified | One repeated action is named, with the outcome it produces | Blocker | `roblox-core-loop` `01-core-loop-fundamentals.md`; `07` section 4.3 |
| C4 | [ ] | The loop performs the fantasy | The repeated action is the thing the role does. A loop that only supports the setting, not the role, is Partial | Major | `03`; `roblox-core-loop` `03-genre-loop-library.md` |
| C5 | [ ] | A clippable moment exists | At least one moment a stranger would tell someone about, either designed or plausibly emergent | Minor | `04-trends-challenges-and-minigames.md`; `07` section 8.3 |
| C6 | [ ] | The fantasy can be explained without jargon | A stranger can repeat the fantasy in their own words from a one-line description | Minor | `07` section 4.3; `03` |

### Group D: Adaptation (weight 14)

Covers mobile, multiplayer, maturity and readability. Cross-reference `03-core-fantasy-and-adaptation.md`, `05-ip-originality-and-ethics.md` and `04-trends-challenges-and-minigames.md`.

| ID | [ ] | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| D1 | [ ] | The core action is readable without text | Two of three strangers state the goal and action from a sketch or greybox, with no help | Major | `07` section 4.3; `roblox-first-minute` `05-teaching-without-text.md`; `roblox-market-fit` `16-readable-proven-mechanics.md` |
| D2 | [ ] | The core action works on touch | The action can be done on a phone or tablet with touch controls, with no PC-only input. The target device mix is stated | Major | `roblox-market-fit` `17-mobile-friction-audit.md` |
| D3 | [ ] | The social structure fits the audience | The number of players the design supports matches the target, and a solo-only design says so as a choice. A multiplayer design says how players meet and what they do together | Major | `roblox-core-loop` `04-roles-and-social-loops.md`; `04-trends-challenges-and-minigames.md` |
| D4 | [ ] | The source maturity is reworked to the target label | If the source is adult-rated, the change list reaches the target label, and the rework keeps the reason the source is fun. A reskin alone is Fail | Blocker when the source is adult-rated; N/A when the source is already at the target label | `05-ip-originality-and-ethics.md`; `07` section 6.1 step 3 |
| D5 | [ ] | The target audience and label agree | Target age group, label and Roblox audience groups are consistent, with the label questionnaire answers planned | Major | `05-ip-originality-and-ethics.md`; `roblox-market-fit` `05-metadata-title-thumbnail-icon.md` section 9 |
| D6 | [ ] | The number of things to learn before first reward is small | The player reaches a first reward after learning a small, stated number of systems. More than the stated number is Partial | Major | `roblox-first-minute` `06-one-mechanic-at-a-time.md` |
| D7 | [ ] | Session shape fits short sessions | The core loop gives a meaningful result inside a short session, or the design explains how a session resumes | Minor | `roblox-core-loop` `10-measuring-the-loop.md`; `04-trends-challenges-and-minigames.md` |

### Group E: IP and originality (weight 10)

Cross-reference `05-ip-originality-and-ethics.md` and `07` section 6. This is not legal advice. Borderline cases go to a lawyer.

| ID | [ ] | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| E1 | [ ] | Only mechanics and ideas are borrowed | No copied names, art, characters, UI trade dress or audio from the source. The borrowed elements are listed | Blocker | `05-ip-originality-and-ethics.md`; `03`; `roblox-market-fit` `15-off-platform-demand-signals.md` section 8 |
| E2 | [ ] | The name is not close to a famous brand or title | Candidate names are checked on Roblox and the web. Names close to a famous brand or an existing title are flagged and changed | Blocker | `05`; `07` section 6.1 step 4 |
| E3 | [ ] | The inspiration is documented | The origin, what is borrowed, what is new and what changed are written in the adaptation statement | Major | `03` adaptation template |
| E4 | [ ] | Assets and code are owned or licensed | Every art, audio, model and code asset has a stated owner or licence. Template code is checked for its licence | Major | `05`; `roblox-market-fit` `07-templates-clones-and-trends.md` |
| E5 | [ ] | The metadata does not imitate another game | The title, thumbnail, icon and description do not reuse another game's wording, look or structure in a way that would mislead players | Blocker | `roblox-market-fit` `05-metadata-title-thumbnail-icon.md` sections 3.5 and 4 |
| E6 | [ ] | Borderline cases are flagged for a lawyer | Any case where the expression is close to the source is named, with the recommendation to consult a lawyer | Minor | `05`; `07` section 6.1 step 6 |

### Group F: Scope versus team (weight 10)

Cross-reference `06-scope-feasibility-and-prototyping.md` and `07` section 7.

| ID | [ ] | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| F1 | [ ] | The team sheet is written | Headcount, roles, hours per week, deadline and budget are stated. Any unknown is Unverified | Major | `06-scope-feasibility-and-prototyping.md`; `07` section 7.1 |
| F2 | [ ] | The minimum playable version is defined | One loop, one space, one mode, and the list of things cut | Blocker | `06`; `07` section 7.1 step 2 |
| F3 | [ ] | The minimum version fits the first time box | The greybox can be built inside the first time box, or the time box is extended by an explicit decision | Blocker | `06`; `07` section 8 |
| F4 | [ ] | Every system has an owner or a sourcing decision | Each system in the minimum version is assigned, hired, outsourced or sourced as an asset | Major | `06`; `07` section 7.1 step 6 |
| F5 | [ ] | Content volume matches the launch plan | The number of levels, maps, items or characters needed for launch is stated and is realistic for the team | Major | `06` |
| F6 | [ ] | The live-operations load is considered | The team states how often it can update the game, and what it will do when the loop needs new content | Minor | `roblox-core-loop` `09-enhancing-a-live-loop.md` |
| F7 | [ ] | Third-party dependencies are listed | Paid plugins, commissioned art, licensed music and external services are listed with their risk | Minor | `06`; `05` |

### Group G: Reuse of existing code (weight 5)

Cross-reference `06-scope-feasibility-and-prototyping.md` and `11-luau-prototype-kit.md`. Reuse is an advantage only when it is verified.

| ID | [ ] | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| G1 | [ ] | Existing code is inventoried | Each reusable system is listed with its location, for example `[code path:line]`. Claims that code exists are checked by reading the file | Major | `06`; `14-analysis-and-critique.md` |
| G2 | [ ] | Reuse claims are verified | The reused code was read in this audit, not only remembered. Unread code is Unverified | Minor | `14-analysis-and-critique.md` |
| G3 | [ ] | Reused systems meet the security and data bar | Reused server code validates inputs and handles saving safely. Gaps are named | Major | `roblox-dev` skills `roblox-security` and `roblox-datastores` |
| G4 | [ ] | Dead or unused code is not counted | Code that is not called from the game's entry points is excluded from the reuse count, with the reason | Minor | `06`; `11-luau-prototype-kit.md` |

### Group H: Validation readiness (weight 10)

Cross-reference `07-idea-validation-pipeline.md` sections 8 to 10 and `13-idea-templates.md`.

| ID | [ ] | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| H1 | [ ] | A playtest group of strangers is identified | Five to eight strangers, not friends or the team, with a recruitment route | Major | `07` section 8.2 |
| H2 | [ ] | A silent-observation protocol is planned | Tasks, timing and questions are written down before the test | Major | `07` section 8.2; `roblox-first-minute` `10-measurement-and-jimmy-test.md` |
| H3 | [ ] | Pass and kill criteria are written before the test | Criteria are stored with a timestamp before any playtest or search result exists | Blocker | `07` sections 11 and 14.2 |
| H4 | [ ] | The greybox scope allows placeholder art | The test needs only the core action and the feedback loop, not final art or audio | Major | `06`; `11-luau-prototype-kit.md` |
| H5 | [ ] | A packaging test is planned | A one-second test with five strangers is planned for the thumbnail and title | Minor | `07` section 9; `roblox-market-fit` `05-metadata-title-thumbnail-icon.md` section 4.4 |
| H6 | [ ] | A launch measurement plan exists | Discovery and early-play metrics are named, with the developer's baseline to be set | Minor | `roblox-market-fit` `08-measuring-market-fit.md`; `roblox-first-minute` `01-metrics-and-algorithm.md` |
| H7 | [ ] | A decision record is opened | The record from `07` section 13 exists for the idea, with the stages filled in so far | Minor | `07` section 13 |

### Group I: Monetization and retention potential (weight 5, light)

This group is supplementary. It does not decide whether to build an idea. It shows whether a good idea has an obvious problem with money or return visits. Point to the specialist skills for depth. Do not run their full audits here.

| ID | [ ] | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| I1 | [ ] | A revenue idea is stated | One or two monetization directions are named, with no pay-to-win that removes the core fantasy | Minor | `roblox-monetization` |
| I2 | [ ] | A reason to return is tied to the loop | The return hook (a daily goal, a progression step, a new challenge) comes from the core action, not from a separate system | Minor | `roblox-core-loop` `08-rewards-motivation-and-ethics.md`; `roblox-core-loop` `10-measuring-the-loop.md` |
| I3 | [ ] | Sources and sinks exist if a currency is used | Each currency has a named source and sink, or the design has no currency | Minor | `roblox-core-loop` `07-economy-sources-and-sinks.md` |
| I4 | [ ] | Monetization does not break the target label or audience | The planned products and their prompts fit the audience and the label | Minor | `roblox-monetization`; `05` |

---

## 4. Scoring rubric

### 4.1 Points per item

| Result | Points |
|---|---|
| Pass | 1 |
| Partial | 0.5 |
| Fail | 0 |
| Unverified | 0 |
| N/A (with reason) | Excluded from the count |

Unverified scores zero, the same as Fail, so that missing evidence holds the score down. The report lists each Unverified item as a data request, so the developer knows what to supply to raise the score. This is the same design as the market-fit audit (`roblox-market-fit` `12-audit-checklist.md`, section 3).

### 4.2 Section score

For each group:

> Group score = group weight × (sum of points for applicable items ÷ number of applicable items)

Worked example: Group C has weight 14 and six applicable items. Four Pass, one Partial and one Fail gives points 4 + 0.5 + 0 = 4.5. The score is 14 × (4.5 ÷ 6) = 10.5.

Total score = sum of the group scores, out of 100.

### 4.3 Caps and verdict bands

Apply the caps after the total score is computed. A cap can only lower the verdict. The bands are defaults.

| Score | Band before caps |
|---|---|
| 85 to 100 | Build |
| 70 to 84 | Prototype first |
| 50 to 69 | Rework |
| 0 to 49 | Kill |

Caps:

- **Open Blocker.** Any Blocker that is Fail or Unverified means the verdict cannot be Build.
- **Failed Blocker.** Any Blocker that is Fail means the verdict cannot be better than Rework. A failed Blocker in Group A (demand) with no demand evidence found after the search in `07` section 4.1 means Kill, unless the developer supplies their own audience evidence [user] that Claude can verify. Record the reason.
- **Unverified Blocker.** Any Blocker that is Unverified means the verdict cannot be better than Prototype first. The prototype is the cheapest way to resolve most Unverified Blockers, so the verdict stays open to testing.
- **Major still open.** A Major that is Fail or Unverified at the time of the report is a named item for the Stage 7 decision. It does not cap the verdict, but Build is not recommended until it is resolved or accepted in writing.

### 4.4 Reading the score

- A high score with an open Blocker is not a ready idea. Report the Blocker first.
- A high score in Group A with a low score in Group C means the demand exists but the fantasy is not yet defined. Fix C before any prototype.
- A high score in Group C with a low score in Group B means the fantasy is clear but the Roblox market is not yet checked. Run `07` Stage 2 before any build.
- A high score in Groups A to D with a low score in Group F means the idea is good for the market and too big for the team. Cut scope before anything else.
- Group G and Group I are supplementary. A high score in them does not offset a low score in demand, fit or scope.

---

## 5. Verdict bands in practice

| Verdict | Meaning | Next action |
|---|---|---|
| Build | Score 85 or more, no open Blockers, no open Majors | Propose the build plan and the launch-to-live criteria. Build only after explicit developer approval, and complete the devil's advocate step first (`07` section 14.3). |
| Prototype first | Score 70 to 84, or any Unverified Blocker | Propose the cheapest prototype that tests the open Blockers. Name the Unverified items it will resolve. Build only after approval. |
| Rework | Score 50 to 69, or any failed Blocker that is fixable | Name the item to change, the stage to re-enter (`07` section 10.1), and the evidence needed. Do not propose a build. |
| Kill | Score below 50, or a failed Group A Blocker with no demand evidence | Write the kill reason, the stage and the revisit trigger (`07` section 10.3). Offer the closest rework path that could make the idea worth another look. |

---

## 6. Report template

Use this structure for each audited idea. For a batch, repeat the per-idea block and finish with the comparison table.

### 6.1 Per-idea block

```
IDEA: [ID] [plain-words name]
Origin: [own | comment | off-platform (name, link) | trend | challenge | mod | app store]
Developer's stated fantasy: [text]
Core action (as found): [text, with evidence label]

VERDICT: [Build | Prototype first | Rework | Kill] (score [N]/100)
Caps applied: [none | list the cap and the item that triggered it]

SECTION SCORES
| Group | Weight | Score | Pass | Partial | Fail | Unverified | N/A |
|---|---|---|---|---|---|---|---|
| A Demand evidence | 18 | | | | | | |
| B Roblox supply and fit | 14 | | | | | | |
| C Core fantasy clarity | 14 | | | | | | |
| D Adaptation | 14 | | | | | | |
| E IP and originality | 10 | | | | | | |
| F Scope versus team | 10 | | | | | | |
| G Reuse of existing code | 5 | | | | | | |
| H Validation readiness | 10 | | | | | | |
| I Monetization and retention (light) | 5 | | | | | | |
| Total | 100 | | | | | | |

OPEN BLOCKERS (resolve these first)
1. [ID] [item]: [result, evidence label]. Fix: [file reference]. Data request: [what the developer supplies].

OPEN MAJORS (must be resolved or accepted before the build decision)
- [ID] [item]: [result]. Fix: [file reference].

MINORS (before launch)
- [ID] [item]: [result]. Fix: [file reference].

DATA REQUESTS (Unverified items, with what to supply)
- [ID]: [what to supply, from whom, in what form (screenshot, link, number with date, file path)]

DEVIL'S ADVOCATE (three to five strongest reasons this fails)
1. [reason, tied to an evidence item or named missing evidence]
2. ...

NEXT TEST (one action, with owner and time box)
[action] | owner: [developer | Claude | playtester] | time box: [heuristic]
```

### 6.2 Plan section that follows the report

After the report, Claude writes a numbered change plan. Each item names the item ID it fixes, the file to read, the change, and the evidence that will show it worked. The plan ends with a request for explicit approval before any build or prototype work starts. Claude does not start building from the plan without approval.

### 6.3 Batch comparison table

Use this table after the per-idea blocks when more than one idea was audited.

| Idea | Verdict | Score | Open Blockers | Open Majors | Unverified count | Cheapest next test |
|---|---|---|---|---|---|---|
| IDEA-001 | | | | | | |
| IDEA-002 | | | | | | |

Sort by verdict band first, then by Unverified count, which shows the cheapest ideas to resolve.

---

## 7. Common mistakes

- **Scoring the idea instead of the evidence.** The audit scores what the developer can show. Enthusiasm and ambition are not items.
- **Counting Unverified as Partial.** An item without evidence does not get half a point. Mark it Unverified and list the data request.
- **Using N/A to protect a score.** N/A needs a reason that holds. "Not relevant to my game" is not a reason if the item is about the target audience.
- **Passing Group A on the strength of a famous example.** A famous game with the same loop shows demand existed for that version. Check the loop, the date and the failures (`07` section 14.1).
- **Passing B4 with a new skin.** A title, thumbnail or colour change is not a differentiator. It must change the loop, the audience or the fantasy.
- **Passing D4 because the source is popular.** Popularity does not set the Roblox maturity label. Check the content the player sees and the consequences the player experiences.
- **Treating the speaker's visit or view numbers as facts.** They are speaker anecdotes [speaker anecdote]. Label them, date them, and do not score them as measured.
- **Letting a Blocker pass because the rest is strong.** A high score with an open Blocker is not a ready idea.
- **Running the full monetization or retention audit inside Group I.** Keep Group I light and point to the specialist skill.
- **Auditing a batch as one idea.** Averaging several ideas hides the weak one. Audit each separately.
- **Writing the verdict before the caps.** Compute the score, read the band, then apply the caps. A cap can only lower the verdict.
- **Using the audit as a benchmark.** The bands, weights and thresholds are defaults for judgment. Say so in every report.
- **Skipping the devil's advocate section for a Build verdict.** A Build verdict without the section is incomplete.

---

## 8. Output Claude should produce

When this audit is run, Claude writes:

1. The per-idea report blocks in section 6.1, one per idea, with every group's results.
2. The batch comparison table in section 6.3 when more than one idea was audited.
3. The numbered change plan in section 6.2, with each item tied to an audit item ID and a file reference.
4. The data request list, so the developer knows exactly what to supply.
5. A request for explicit approval before any build, prototype or Luau work begins.

Keep the report plain and direct. Do not soften a Blocker. Do not inflate a score to make the developer feel better. Use the evidence labels consistently: [user], [web], [inferred], [speaker anecdote], [code path:line] and [heuristic].
