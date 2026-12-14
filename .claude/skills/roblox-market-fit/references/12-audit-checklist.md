# Market-fit audit checklist

When to read this: Read when running the full market-fit audit of a Roblox game, before writing the critique, the scored report and the numbered change plan. Work through the checklist from the top, record a result for every item, then apply the scoring rubric and the report template. Read the referenced files only for the items that fail or are unverified.

## 1. How to run the audit

- Run the sections in order. Market phase comes first because the saturation, differentiation and promise checks depend on it.
- Record one result for every item: Pass, Partial, Fail, Unverified or N/A.
- Pass means the pass criterion is met with evidence. Partial means it is met in part, and the report says which part is missing. Fail means the criterion is not met. Unverified means no evidence was available to test it. Unverified is not a pass.
- N/A requires a written reason, for example "game has no monetization, so the purchase check does not apply". N/A items leave the section denominator.
- Attach an evidence label to every result: [code] for what the repository shows, [user] for what the developer stated or supplied, [inferred] for conclusions, and [speaker anecdote] for claims from the source video. Results with no label are not accepted.
- Do not mark an item Pass because the developer says it is true. Ask for the screenshot, the name, the date or the export that proves it, and mark the item Unverified until it arrives.
- Keep the audit about the market. Code is in scope only where the market check depends on it: a title or thumbnail string in a file, a genre or age-rating setting, a first-minute flow that breaks a promise, or a place that copies another experience.

### 1.1 Severity levels

| Severity | Meaning | When to fix |
|---|---|---|
| Blocker | Prevents discovery, creates a policy or rights risk, or makes the market position fail regardless of polish | Before any other change. A game with an open Blocker cannot be marked ready. |
| Major | Materially lowers discovery, click-through, first-session play or retention | In the first change batch after approval |
| Minor | Polish or secondary effect, useful but not decisive | When convenient, or after the first measurement window |

Severity is assigned from the pass criterion, not from the developer's view of how important it is. If the developer disagrees with a severity, record their objection in the report and keep the severity unless the evidence supports a change.

### 1.2 Fix references

Fix references use the full filenames of the reference files in this skill. The map is in section 12. Where a fix belongs to a separate skill, the reference names that skill.

## 2. Checklist

Each item has a checkbox, a pass criterion, a severity and a fix reference. Mark the checkbox when the item is Pass. Mark Partial, Fail, Unverified or N/A in the result column of the report, not by changing the criteria.

### Section 1: Market phase identification (weight 5)

| Done | ID | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| [ ] | 1.1 | The phase of the fantasy is named | One of three labels is given: first to market (phase one), saturated (phase two), or in between (purple ocean). The label cites the comparable experiences that justify it. | Major | 01-supply-demand-and-market-phases.md, 02-blue-red-purple-oceans.md |
| [ ] | 1.2 | The fantasy is defined at the level players search | The core fantasy is written as the words a player types, for example the noun of the genre, not an internal system name. | Major | 02-blue-red-purple-oceans.md |
| [ ] | 1.3 | The trend lifecycle stage is checked | The developer states when the trend began and gives the dates of the newest copies. The stage is one of rising, peaked or declining. | Major | 01-supply-demand-and-market-phases.md, 07-templates-clones-and-trends.md |
| [ ] | 1.4 | The strategy matches the phase | If the phase is saturated, the plan includes a twist that changes the fantasy. A plan that says only "make it better" fails. | Blocker | 04-mutation-and-meaningful-twists.md, 02-blue-red-purple-oceans.md |

### Section 2: Demand evidence (weight 15)

| Done | ID | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| [ ] | 2.1 | Search results for the core terms are captured | Screenshots or a dated list exist for the first page of results for at least the three most important search terms. | Major | 03-validating-demand-and-execution.md |
| [ ] | 2.2 | Comparable experiences are listed with their facts | Each comparable has its active players or visits, favourites where visible, and its created or updated date. Figures are [user] or labelled third-party. | Major | 03-validating-demand-and-execution.md, 13-worksheets-and-templates.md |
| [ ] | 2.3 | Players already play the fantasy | At least one comparable has meaningful, dated player activity, showing that the demand exists. Without this, the fantasy is a new market and the risk is high. | Blocker | 03-validating-demand-and-execution.md, 02-blue-red-purple-oceans.md |
| [ ] | 2.4 | The demand trend is known | At least two dated snapshots, or a trend source labelled third-party, show whether demand is rising, flat or falling. | Major | 01-supply-demand-and-market-phases.md |
| [ ] | 2.5 | Demand is measured for the fantasy, not the title | The demand reading uses the broad fantasy term, not only the developer's own title or a single competitor. | Major | 03-validating-demand-and-execution.md |
| [ ] | 2.6 | Third-party data is labelled and checked | Any third-party tracker figure is labelled as third-party and is confirmed by the developer or marked Unverified. | Minor | 13-worksheets-and-templates.md |

### Section 3: Saturation and supply (weight 10)

| Done | ID | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| [ ] | 3.1 | Title stems on the first results page are counted | The number of visible results that share the game's title stem, or a near-identical stem, is recorded. A majority sharing a stem is a saturation signal. | Major | 02-blue-red-purple-oceans.md, 05-metadata-title-thumbnail-icon.md |
| [ ] | 3.2 | Thumbnail style clusters are identified | The visible thumbnails of the top results are grouped by style. If one style dominates the results, it is named. | Major | 05-metadata-title-thumbnail-icon.md, 07-templates-clones-and-trends.md |
| [ ] | 3.3 | Clone lineage is stated | The developer states whether the game belongs to a family of copies of one original. If yes, the family and its origin are named. | Major | 07-templates-clones-and-trends.md |
| [ ] | 3.4 | The age of the leaders is known | The top results' created or updated dates are recorded. A market led by old experiences with no recent update is a different case from one led by new arrivals. | Minor | 01-supply-demand-and-market-phases.md |
| [ ] | 3.5 | Recent supply growth is documented | Dated examples of new similar experiences from the last few months are listed, if the market is rising. | Minor | 01-supply-demand-and-market-phases.md |

### Section 4: Execution gap (weight 10)

| Done | ID | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| [ ] | 4.1 | Weaknesses in the leaders are named | At least two specific, observable weaknesses in the top comparables are listed, for example a dated thumbnail, a slow first minute, a missing feature or stale updates. Each has evidence. | Major | 02-blue-red-purple-oceans.md, 03-validating-demand-and-execution.md |
| [ ] | 4.2 | The game beats the leaders on one weakness | The developer can point to at least one feature or quality where the game is clearly better than the leaders. | Major | 03-validating-demand-and-execution.md |
| [ ] | 4.3 | The "ten times better" test is answered | The developer states what they would change to be far better on one axis. This follows the speaker's test in the source video. The result is [speaker anecdote] as a method. | Minor | 04-mutation-and-meaningful-twists.md |
| [ ] | 4.4 | The first session is not broken | No bug, blank screen, or failed join appears in the first session. A broken first session loses any execution advantage. | Blocker | roblox-first-minute skill, 03-validating-demand-and-execution.md |

### Section 5: Differentiation and twist strength (weight 15)

| Done | ID | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| [ ] | 5.1 | A twist exists that changes the fantasy | The twist is stated in one phrase attached to the fantasy noun, in the pattern of the source video's examples ("ice fishing", "cage fishing"). A twist that only changes a skin or a name fails. In a saturated market this is a Blocker. | Blocker | 04-mutation-and-meaningful-twists.md |
| [ ] | 5.2 | The twist shows in the promise | The twist appears in the title, the thumbnail and the first 10 seconds of play, not only in a description. | Major | 04-mutation-and-meaningful-twists.md, 05-metadata-title-thumbnail-icon.md |
| [ ] | 5.3 | The twist changes how a player plays | At least one rule, goal, mechanic or decision differs from the comparables. A twist that changes only the setting fails. | Major | 04-mutation-and-meaningful-twists.md, roblox-core-loop skill |
| [ ] | 5.4 | A value curve shows the difference | A table of four to six competing factors compares the game with its top two comparables. The game differs from both on at least two factors. | Minor | 02-blue-red-purple-oceans.md |
| [ ] | 5.5 | A strategy action is identified | At least one of Eliminate, Reduce, Raise or Create is named, with the factor it changes. | Minor | 02-blue-red-purple-oceans.md |
| [ ] | 5.6 | The twist is not only an audience relabel | Changing the audience label, for example "for kids" or "for adults", is not counted as a twist unless the play changes too. | Major | 06-audiences-and-underserved-markets.md |
| [ ] | 5.7 | The twist is pitchable in one sentence | The developer can describe the game and its twist in one sentence that a new player would understand. | Minor | 04-mutation-and-meaningful-twists.md |

Note on packaging-only mutation: the source video describes one game in a collapsed template family that kept its core loop and changed only its title and thumbnail, and then survived [speaker anecdote]. That is one case, and the video's own argument favours a twist plus new packaging. When a game can only change its packaging, record it as a Minor finding with the reason, and point to 04-mutation-and-meaningful-twists.md for the weaker option and its limits.

### Section 6: Promise consistency (weight 15)

| Done | ID | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| [ ] | 6.1 | The title matches the thumbnail | A new player who reads the title and sees the thumbnail predicts the same activity. | Blocker | 05-metadata-title-thumbnail-icon.md |
| [ ] | 6.2 | The thumbnail matches the first 10 seconds | The first 10 seconds of play show what the thumbnail promised. | Major | 05-metadata-title-thumbnail-icon.md, roblox-first-minute skill |
| [ ] | 6.3 | The promised action happens in the first session | The verb or activity the title and thumbnail promise happens within the first session. | Major | roblox-core-loop skill, 03-validating-demand-and-execution.md |
| [ ] | 6.4 | Nothing in the packaging is absent from the game | Every element shown in the thumbnail, icon or title exists in the game. A misleading element is a Blocker because the discovery rules prohibit misleading metadata used to drive engagement. | Blocker | 05-metadata-title-thumbnail-icon.md |
| [ ] | 6.5 | Every thumbnail in a personalization set is accurate | Each thumbnail the game uses, including test variants, accurately reflects the experience. Official discovery guidance requires this when thumbnail personalization is used. | Blocker | 05-metadata-title-thumbnail-icon.md, 08-measuring-market-fit.md |
| [ ] | 6.6 | The description opens with the promise | The first 160 characters carry the title's core words, the genre and the most unique feature. | Minor | 05-metadata-title-thumbnail-icon.md |

### Section 7: Metadata compliance (weight 15)

| Done | ID | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| [ ] | 7.1 | The title is not an exact copy of an existing experience | No other experience has the same title. If one does, the title must change before any other fix. | Blocker | 05-metadata-title-thumbnail-icon.md, 07-templates-clones-and-trends.md |
| [ ] | 7.2 | The title does not copy a template pattern | The title does not reuse a family pattern verbatim with only one word swapped. | Major | 07-templates-clones-and-trends.md |
| [ ] | 7.3 | The title has no version or update text | "Update", version numbers and similar text are absent. Discovery documentation says such text can hurt discovery and recognition. | Major | 05-metadata-title-thumbnail-icon.md |
| [ ] | 7.4 | The title has no keyword stuffing | The title is a name with a core genre word, not a string of search terms. | Major | 05-metadata-title-thumbnail-icon.md |
| [ ] | 7.5 | At least one custom thumbnail exists | The experience has at least one custom thumbnail. Default-only thumbnails are not featured in Home recommendations, per the 2026 DevForum announcement. | Blocker | 05-metadata-title-thumbnail-icon.md |
| [ ] | 7.6 | Thumbnails are 16:9 | Thumbnails use a 16:9 frame, ideally 1920 by 1080. | Major | 05-metadata-title-thumbnail-icon.md |
| [ ] | 7.7 | Thumbnail imagery is original | Imagery is original to the team, not reused from another experience or a template pack. | Major | 07-templates-clones-and-trends.md, 05-metadata-title-thumbnail-icon.md |
| [ ] | 7.8 | No clickbait | The thumbnail does not use sensational composition that the game does not deliver. Staff warn that clickbait can trigger low-quality warnings. | Major | 05-metadata-title-thumbnail-icon.md |
| [ ] | 7.9 | The genre is set and accurate | The genre setting matches the fantasy and the content. Genre changes take a few days to show in discovery. | Major | 05-metadata-title-thumbnail-icon.md |
| [ ] | 7.10 | The age rating is accurate | The age rating matches the content shown. Discovery guidance says a mismatch in age rating can lower recommendations. | Major | 05-metadata-title-thumbnail-icon.md, 06-audiences-and-underserved-markets.md |
| [ ] | 7.11 | The description has no irrelevant keywords | The description repeats no term for search effect and adds no unrelated keyword. Discovery guidance warns that this can cause demotion. | Major | 05-metadata-title-thumbnail-icon.md |
| [ ] | 7.12 | The icon is original and consistent | The icon is original and reads as the same game as the thumbnail. There is no official icon test, so consistency is checked by eye. | Minor | 05-metadata-title-thumbnail-icon.md |
| [ ] | 7.13 | The place is not a close copy of another experience | The place file and metadata do not closely resemble an existing experience. Official guidance says such experiences are no longer prioritized for recommendations. | Blocker | 07-templates-clones-and-trends.md |

### Section 8: Audience fit (weight 5)

| Done | ID | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| [ ] | 8.1 | The primary audience and age segment are named | The developer names who the game is for and the age segment, and the content and age rating fit that segment. | Major | 06-audiences-and-underserved-markets.md |
| [ ] | 8.2 | The reason the audience plays this game is stated | The developer names who plays the fantasy and why they would choose this game over the alternatives. The source video's example of adults role-playing a job is [speaker anecdote] and one case. | Minor | 06-audiences-and-underserved-markets.md |
| [ ] | 8.3 | Audience claims cite a source | Any claim about platform-wide audience cites its source and date. Shareholder-letter age shares are platform-wide and cover only users who completed age checks, so they are context, not evidence for one game. | Minor | 06-audiences-and-underserved-markets.md, 14-analysis-and-critique.md |
| [ ] | 8.4 | The audience can find the game on the surfaces they use | The developer knows which surfaces the audience uses (Home, search, charts) and has checked that the game appears there. | Minor | 06-audiences-and-underserved-markets.md, 08-measuring-market-fit.md |

### Section 9: Template, clone and IP risk (weight 5)

| Done | ID | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| [ ] | 9.1 | Template status is known | The developer states whether the game was built from a template or a clone base. Unknown status is Unverified. | Major | 07-templates-clones-and-trends.md |
| [ ] | 9.2 | A template-based game has enough original content and a twist | If built from a template, the game has original content and a twist beyond the template. A template with no twist fails. | Major | 07-templates-clones-and-trends.md, 04-mutation-and-meaningful-twists.md |
| [ ] | 9.3 | No title, thumbnail or place content is copied | No title, thumbnail or place content is copied from another experience. | Blocker | 07-templates-clones-and-trends.md |
| [ ] | 9.4 | Licensed names, characters and brands are cleared | The developer confirms the rights to any third-party name, character or brand used in the title, thumbnail or game. Claude cannot verify rights, so an unconfirmed use is Unverified and is flagged as a Blocker until confirmed. | Blocker | 05-metadata-title-thumbnail-icon.md, 14-analysis-and-critique.md |
| [ ] | 9.5 | Packaging-only mutation is recorded with its limits | If the plan relies on a new title and thumbnail over an unchanged loop, the plan says so and records the limits from section 5. | Minor | 04-mutation-and-meaningful-twists.md, 07-templates-clones-and-trends.md |

### Section 10: Measurement readiness (weight 5)

| Done | ID | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| [ ] | 10.1 | A baseline window is recorded | The baseline has an explicit date range, the metrics, and the source of each figure. | Major | 08-measuring-market-fit.md |
| [ ] | 10.2 | The full metric set is available | Impressions by source, PTR, first-play bounce buckets, D1, play days, playtime, acquisition sources and search traffic are available, or the missing ones are listed. | Major | 08-measuring-market-fit.md |
| [ ] | 10.3 | The October 12, 2026 measurement change is handled | PTR history is split at October 12, 2026, and the comparison notes the split. | Minor | 08-measuring-market-fit.md |
| [ ] | 10.4 | Thumbnail personalization state is known | The number of active thumbnails, the date each last changed, and the restart and update frequency are known. | Minor | 08-measuring-market-fit.md |
| [ ] | 10.5 | No planned disruption ruins the measurement window | No content update, restart or launch is planned during the measurement window, or the window is moved. | Minor | 08-measuring-market-fit.md, 09-pivot-reposition-relaunch.md |
| [ ] | 10.6 | Decision rules are written before the change | The decision rules for keep, revert and extend are written and agreed before the change is made. | Major | 08-measuring-market-fit.md |

### Section 11: Readability, friction and remix (supplementary score)

This section scores separately out of 100 (each item counts equally; Blockers cap it at 40). Report it next to the main score as "Readability & friction: N/100". Its Blockers and Majors still go in the main findings list. It is supplementary so the main score's weights stay comparable across audits.

| Done | ID | Check | Pass criterion | Severity | Fix reference |
|---|---|---|---|---|---|
| [ ] | 11.1 | Demand checked off-platform as well as on Roblox | For a new or pre-launch idea, Steam, web-game portals and video signals were checked, or the developer was asked for them. Transferability (mobile, short sessions, age mix) is assessed. | Major (pre-build), Minor (live game) | 15-off-platform-demand-signals.md |
| [ ] | 11.2 | Fantasy × genre grid done | The genres the fantasy already exists in on Roblox are listed, and the chosen cell is either empty or the game out-executes the occupant. | Major | 15-off-platform-demand-signals.md, 02-blue-red-purple-oceans.md |
| [ ] | 11.3 | No unlicensed port | The game does not reproduce another studio's game name, art, characters, levels or distinctive UI without rights. General mechanics and genres are fine. | Blocker | 15-off-platform-demand-signals.md, 07-templates-clones-and-trends.md |
| [ ] | 11.4 | Mechanic Inventory complete | Every player-facing system is listed with path:line, its Roblox convention, and any deviation. | Major | 16-readable-proven-mechanics.md |
| [ ] | 11.5 | Deviations are intentional and taught | Each system that works differently from the common Roblox convention is either the twist (and taught in the first session) or is standardized. | Major | 16-readable-proven-mechanics.md |
| [ ] | 11.6 | Function borrowed, not expression | Borrowed systems copy the interaction pattern only, not another game's art, icons, layout or names. | Blocker if copied, otherwise pass | 16-readable-proven-mechanics.md, 05-metadata-title-thumbnail-icon.md |
| [ ] | 11.7 | Level layout is readable | Travel from spawn or plot to the core action is short; landmarks and sightlines are clear; mobile camera works. | Major | 16-readable-proven-mechanics.md |
| [ ] | 11.8 | Friction Log done for frequent actions | Taps, seconds and screens are counted for each frequent action and ranked by frequency × cost. | Major | 17-mobile-friction-audit.md |
| [ ] | 11.9 | No repeated single-tap purchase for frequent upgrades | Frequent upgrade or purchase flows offer buy N / buy max (server-computed) next to buy 1. | Major | 17-mobile-friction-audit.md, 11-deliverables-and-code.md |
| [ ] | 11.10 | Every action works by touch | No keyboard-only or hover-only actions; touch targets are phone-sized; UI avoids the thumbstick and jump zones and safe areas. | Major | 17-mobile-friction-audit.md |
| [ ] | 11.11 | Tested on a real phone with an uncoached new player | The developer has watched at least one new player use a phone without help, and the hesitation points are recorded. | Major | 17-mobile-friction-audit.md |
| [ ] | 11.12 | Remix identity passes | The game is not "just X": base loop, borrowed systems and one visible fresh element are named, and the fresh element shows in the packaging. | Major | 18-remix-and-differentiation.md, 04-mutation-and-meaningful-twists.md |
| [ ] | 11.13 | Polish is not mistaken for differentiation | The plan does not rely on polish alone to win the click in a saturated genre. | Major | 18-remix-and-differentiation.md |

## 3. Scoring rubric (out of 100)

### 3.1 Section weights

| Section | Weight |
|---|---|
| 1. Market phase identification | 5 |
| 2. Demand evidence | 15 |
| 3. Saturation and supply | 10 |
| 4. Execution gap | 10 |
| 5. Differentiation and twist strength | 15 |
| 6. Promise consistency | 15 |
| 7. Metadata compliance | 15 |
| 8. Audience fit | 5 |
| 9. Template, clone and IP risk | 5 |
| 10. Measurement readiness | 5 |
| Total | 100 |

### 3.2 Per-section score

For each section:

- Let P be the number of Pass results, H the number of Partial results, and A the number of applicable items. Applicable items are all items minus N/A items.
- Section score = weight multiplied by (P + 0.5 × H) divided by A.
- Fail and Unverified results contribute zero.
- Round the total to the nearest whole number.

Worked example: a section of weight 15 with 7 applicable items, of which 4 Pass, 1 Partial, 1 Fail and 1 Unverified, scores 15 × (4 + 0.5) ÷ 7, which is 9.6.

### 3.3 Caps and verdict bands

- Any open Blocker caps the verdict. The verdict cannot be "Ready" while a Blocker is Fail or Unverified, whatever the total score.
- The bands below are the skill's default. They are judgments about how much change the game needs, not published benchmarks. Say so in the report.

| Score | Verdict band |
|---|---|
| 85 to 100 | Ready to proceed with the approved change plan, subject to any open Majors |
| 70 to 84 | Sound core, with Major items to fix before the plan is complete |
| 50 to 69 | Reposition needed. Use 09-pivot-reposition-relaunch.md to choose the route |
| Below 50 | Pivot or relaunch likely. Use 09-pivot-reposition-relaunch.md, and test the market with the developer before large changes |

### 3.4 Reading the score

- A high score with an open Blocker is not a ready game. Report the Blocker first.
- A low score in Section 2 (demand) with a high score elsewhere means the game may be well executed in a market with no demand. Say so.
- A high score in Section 5 (differentiation) with a low score in Section 6 (promise) means the twist exists but the packaging does not carry it. Fix the packaging first.
- Unverified results hold the score down by design. The report lists them as data requests, so the developer knows what to supply to raise the score.

## 4. Report template

Use this structure for the audit report. Keep each section short. Do not paste the whole checklist into the report.

```
# Market-fit audit: <game name>

Date of audit: <date>
Data window(s): <dated windows for every metric used>
Evidence used: <labels present in this report: [code], [user], [inferred], [speaker anecdote], third-party>

Verdict: <band from 3.3> (score <N>/100)
Open Blockers: <count>

## Market phase
<one paragraph: first to market, saturated or in between, with the comparables that justify it>

## Scores by section
| Section | Weight | Score | Pass | Partial | Fail | Unverified | N/A |
|---|---|---|---|---|---|---|---|
| 1. Market phase | 5 | | | | | | |
| 2. Demand evidence | 15 | | | | | | |
| ...up to 10 | | | | | | | |

## Blockers (fix first)
- <ID> <finding> [evidence label]. Fix: <reference>.

## Majors
- <ID> <finding> [evidence label]. Fix: <reference>.

## Minors
- <ID> <finding> [evidence label]. Fix: <reference>.

## Unverified items: data requested
1. <item> - needed to test <ID>.

## Numbered change plan (proposed, awaiting approval)
1. <change>. Blocks/fixes: <IDs>. Evidence: <labels>. Measured by: <metric and window>.
2. ...

## Measurement plan
- Baseline window: <dates>
- Metrics: <list>
- Decision rules: <keep, revert, extend, as in 08-measuring-market-fit.md>

## Approval
Nothing in the change plan is applied until the developer approves it. Confirm which items to proceed with.
```

## 5. Common mistakes

- Marking an item Pass on the developer's word alone. Ask for the evidence, and mark Unverified until it arrives.
- Scoring demand from the developer's own game, not from the fantasy.
- Treating a saturated market as a reason to add a theme to the title instead of a twist to the game.
- Assigning a Minor severity to a title that copies another game's title. Exact copies are a Blocker.
- Calling a game ready with an open Blocker because the score is high.
- Mistaking packaging-only mutation for a full answer. It may work, but record its limits.
- Counting N/A to lift a score. Give N/A only with a reason that holds.
- Giving clickbait thumbnail advice to raise PTR. The discovery guidance warns against it, and the promise mismatch shows up in bounce.
- Quoting the score as if it were a published benchmark. The bands are defaults.
- Writing a change plan before the Blockers are settled. Blockers go first.
- Leaving the report without the data requests. The unverified list is what lets the developer raise the score.
- Rewriting Luau code during the audit. Code changes belong after approval and to 11-deliverables-and-code.md, and only where the approved twist needs gameplay or theme changes.

## 6. Quick reference: the first ten questions

When time is short, ask these first. Each maps to a section above.

1. Which phase is the fantasy in, and what comparables prove it? (Section 1)
2. Do players already play this fantasy, with dated numbers? (Section 2, item 2.3, Blocker)
3. How many visible results share the game's title stem? (Section 3)
4. Can the developer name a twist that changes how players play? (Section 5, item 5.1, Blocker in a saturated market)
5. Does every element of the thumbnail exist in the game? (Section 6, item 6.4, Blocker)
6. Is the title an exact copy of another experience? (Section 7, item 7.1, Blocker)
7. Does the game have at least one custom thumbnail? (Section 7, item 7.5, Blocker)
8. Is the game built from a template, and what is original in it? (Section 9)
9. Are the rights to every third-party name confirmed? (Section 9, item 9.4)
10. Is there a baseline window and a metric set to measure the change? (Section 10)

## 7. Output Claude should produce

- The completed checklist results for every section, with the result, evidence label and any note for each item. The results appear in the report, not as a copy of the checklist.
- The section scores, the total score, the verdict band and the open Blockers.
- The market phase paragraph.
- The Blockers, Majors and Minors, each with its ID, its finding, its evidence label and its fix reference.
- The list of unverified items, as data requests.
- A numbered change plan that addresses the Blockers first, then the Majors, then the Minors. Each change names the item IDs it addresses.
- A measurement plan for the change plan, referencing 08-measuring-market-fit.md.
- A clear request for approval. Nothing is applied, and no code is rewritten, until the developer approves the plan.

## 8. Reference map

Use these full filenames in every fix reference. The map shows what each reference file covers.

| File | Covers |
|---|---|
| 01-supply-demand-and-market-phases.md | Supply and demand, phases of a market, trend lifecycle |
| 02-blue-red-purple-oceans.md | Blue ocean and red ocean, the purple ocean, value curves, the four actions |
| 03-validating-demand-and-execution.md | Validating demand, execution gap, first-mover and fast-follower notes |
| 04-mutation-and-meaningful-twists.md | Mutation, meaningful twists, when packaging alone is not enough |
| 05-metadata-title-thumbnail-icon.md | Title, thumbnail, icon, description, genre, age rating and compliance |
| 06-audiences-and-underserved-markets.md | Audience fit, underserved audiences, age segments |
| 07-templates-clones-and-trends.md | Templates, clones, trend families, uniqueness and copying risk |
| 08-measuring-market-fit.md | Metrics, PTR, bounce, retention, diagnostic matrix, before-and-after protocol |
| 09-pivot-reposition-relaunch.md | Pivot, reposition and relaunch decisions |
| 11-deliverables-and-code.md | Deliverables after approval, and Luau code rules when a twist needs code |
| 13-worksheets-and-templates.md | Worksheets for capturing demand, comparables and audit results |
| 14-analysis-and-critique.md | How to write the critique, evidence standards, and limits of analysis |
| 15-off-platform-demand-signals.md | Steam, web portals and video demand, transferability, fantasy × genre grid, port and IP line |
| 16-readable-proven-mechanics.md | Mechanic Inventory, Roblox conventions, readable level layouts |
| 17-mobile-friction-audit.md | Friction Log, code-detectable friction, device testing, bulk buy |
| 18-remix-and-differentiation.md | Remix method, identity test, pre-build checklist, cheap validation |

Skill references for specific fixes: roblox-first-minute skill (first minute, onboarding, join flow), roblox-core-loop skill (core loop, progression, retention).
