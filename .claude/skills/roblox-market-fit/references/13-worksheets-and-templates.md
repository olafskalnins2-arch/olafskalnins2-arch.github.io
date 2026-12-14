# Worksheets and templates for market-fit work

When to read this: read this before writing any market artifact in the critique or the approved deliverables: the market snapshot, scorecard, strategy canvas, ERRC grid, positioning statement, twist options, title options, description hook, thumbnail brief, icon brief, promise check, audience persona, relaunch plan, or measurement plan. Each section below is a fill-in template with the rules that govern each field. Section 15 holds three fully worked examples with invented game names.

Other reference files hold the reasoning. Read them when a template field needs more depth: `05-metadata-title-thumbnail-icon.md` covers title, thumbnail, icon, and description rules in detail, and `11-deliverables-and-code.md` covers code deliverables. This file gives the forms, the scoring, and the decision rules that connect them.

---

## 0. How to use these templates

- Fill every field from evidence, and label each non-trivial entry (see the label set below). A field with no evidence is written as `UNKNOWN - ask [user]`, never as a guess. Why: a worksheet with guessed cells looks complete and then drives real decisions, which is the failure this skill exists to prevent.
- Treat each template as a minimum. Add rows when the market has more competitors or twists. Never delete a row because its result is inconvenient. Why: the rows that disconfirm the developer's plan are the most valuable ones.
- Keep the critique and the approved deliverables separate. The critique uses the snapshot, scorecard, canvas, and diagnosis. The deliverables use the positioning, twist, title, description, briefs, persona, relaunch plan, and measurement plan. Never present a deliverable as evidence for the critique.
- Scores are inputs to a conversation with the developer, not verdicts. Say what would change a score.

### 0.1 Evidence labels

Use these labels on every entry that is not self-evident:

- `[code]` - read from the developer's repository: place name, README, scripts, asset names, theme strings, marketing files.
- `[user]` - stated by the developer or pasted by the developer (screenshots, numbers, Discord comments, their own dashboard values).
- `[inferred]` - Claude's reasoning from other labeled evidence. State the inputs.
- `[research]` - verified external facts from the research notes (Roblox official documentation and staff statements, shareholder letters, named business frameworks). Name the source.
- `[speaker anecdote]` - claims from the source transcript (the video's speaker). These are unverified and must never be presented as data.
- `[heuristic]` - a working threshold in this file. It is a decision aid, not a platform fact.
- `[illustrative]` - appears only in Section 15 examples. Never copy an illustrative number or name into a real critique.

### 0.2 Data to request before filling the snapshot

Claude usually cannot see the Roblox discovery surfaces from the repository. Ask the developer for the following, one request at a time, and say why each is needed:

- Search screenshots for each fantasy keyword the developer would type, both as a loose search and as an exact-match quoted search. Ask for the sort order shown. Why: the discovery ranking is dynamic and relevance-plus-engagement, so only what a player sees matters.
- At least ten competitor game pages for each keyword, with: game name, active players at capture time, visits, created date, last-updated date, title, and the thumbnails in use. Ask for the capture time, because active players change through the day.
- The developer's own Home, search, and play metrics from their creator dashboard: PTR, first-play bounce rate, play days, playtime per user, impressions if shown. Ask which metric names their dashboard actually uses (see Section 14 on the QPTR to PTR change).
- Any audience evidence: Discord or community size and composition, a survey, comments that name the player's job or situation.

Read from the repository without asking: place name, README, the game's theme strings and asset names (these reveal the fantasy the developer built), any existing marketing text or thumbnail files, and the current title and description if they live in a config file. Label each as `[code]`.

---

## 1. Market Snapshot

Purpose: a dated record of what a player sees when they search the fantasy. Every later field (saturation, execution gap, phase, twist, positioning) is derived from this table. Why: the speaker's core claim is that the market, not the developer's game alone, decides discovery [speaker anecdote]. The snapshot is the only way to see the market.

### 1.1 Header fields

- Fantasy (one phrase): ____________________
- Search terms used, exact and loose: ____________________
- Capture date and time, and sort order shown: ____________________
- Number of results captured (minimum 10 per query): ____
- Phase guess (Section 1.3): ____________________
- Evidence label: ____

### 1.2 Table

| name | active players | visits | created | last updated | title pattern | thumbnail pattern | twist | execution notes |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

Column rules:

- **name**: as displayed. Do not correct spelling. Duplicated names are a finding, so keep them.
- **active players**: the value at capture time. Record the time. Why: this number moves through the day and across weeks.
- **visits**: as displayed. Visits are cumulative, so they show past reach, not current demand. Never use visits alone as proof that a fantasy is currently in demand.
- **created** and **last updated**: as displayed. Note that a game last updated many months ago is not necessarily dead, but a recent update plus a high player count suggests active upkeep. Use the heuristic in Section 2.3 for execution scoring.
- **title pattern**: the template the title follows, written as a pattern with a placeholder (for example, `[Verb] the [noun]` or `[Fantasy] Tycoon`). Why: the speaker's core observation is that clones reuse one title template [speaker anecdote]. Counting how many results share a pattern is the saturation input.
- **thumbnail pattern**: a short description of the composition (for example, `character with a creature, bright background, text across the top`). Count matching patterns the same way.
- **twist**: the one thing that differs from the plain fantasy, or `none`. Write the twist type in brackets: `[setting]`, `[mechanic]`, `[audience]`, `[format]`, or `[constraint]`.
- **execution notes**: observed quality signals only, with a short note each. Examples: thumbnail looks default or low-polish; title has a typo; the page has no visible update history; the game page description is a single line. Do not write opinions about the game's worth.

### 1.3 Phase guess

Classify the fantasy's phase using the speaker's framework, labeled `[speaker anecdote]`, and check it against the table:

- **Phase 1, first to market**: one or two games own the fantasy, few look-alike titles, and the leader's title is distinctive. Why: the transcript describes this as the blue-ocean window [speaker anecdote].
- **Phase 2, saturated**: many results share the leader's title pattern or thumbnail pattern, and several are new. Survivors are the ones that changed title or packaging, not the ones that copied.
- **Phase 3, mutated survivors**: most clones have fallen off, and the remaining high-count games have a visible twist. Why: the transcript describes survivors that changed title, thumbnail, or added a twist [speaker anecdote].

Write the phase as a guess with the two observations that support it. A guess from one snapshot is `[inferred]` and must be re-checked after the next capture.

### 1.4 Common snapshot mistakes

- Capturing only the top three results. Ten is the minimum, because the decision depends on the crowd.
- Mixing capture times without recording them. A game at 1,200 players at night and 300 in the morning is the same game.
- Reading visits as demand.
- Counting a game as a clone by name alone without checking its title pattern, thumbnail, and twist.
- Ignoring the developer's own game in the table. Add it as the last row, labeled `[code]` or `[user]`, so the comparison is explicit.

---

## 2. Market Scorecard

Purpose: turn the snapshot into three scores, then place the fantasy in a market type. The three axes come from the speaker's framework (demand, saturation, execution gap) and from the purple-ocean idea that the target is high demand with poor execution [speaker anecdote]. The axes are named in the Blue Ocean Strategy vocabulary (red ocean = saturated, blue ocean = uncontested) [research: Kim and Mauborgne, 2005].

All thresholds below are `[heuristic]`. They are working numbers for a first pass. They are not Roblox thresholds, and Roblox does not publish a similarity or demand cutoff [research]. In the first session, ask the developer to check each threshold against what they see in their own snapshot, and change the threshold if it does not fit the platform's current scale. Record every change.

### 2.1 Demand (D), score 1 to 5

Count the snapshot games with active players at or above 1,000 at capture time `[heuristic]`.

| Count | Base score |
|---|---|
| 0 | 1 |
| 1 | 2 |
| 2 to 3 | 3 |
| 4 to 6 | 4 |
| 7 or more | 5 |

Override: add 1 if there is evidence of demand off the platform (video views, social posts about the fantasy, community size) that the developer or the repository supports, labeled `[user]` or `[code]`. Maximum 5. Why: the speaker recommends checking the fantasy in video and social content as well as in-game [speaker anecdote; research notes on search and third-party trackers].

### 2.2 Saturation (S), score 1 to 5

Share of the snapshot games whose title follows the leader's title pattern or the most common keyword `[heuristic]`.

| Share of results | Base score |
|---|---|
| under 20% | 1 |
| 20% to 39% | 2 |
| 40% to 59% | 3 |
| 60% to 79% | 4 |
| 80% or more | 5 |

Add 1 if three or more results share one thumbnail pattern. Maximum 5. Why: the transcript's clone story is about title and thumbnail copying, and the official guidance warns against repetitive titles and images [research: Roblox discovery docs, as quoted in the transcript].

### 2.3 Execution gap (E), score 1 to 5

Count the top 10 results that show at least two of the following weak-execution signs `[heuristic]`. Each sign is observed on the game page, not inferred from genre.

- Last updated six or more months ago while the game is still listed among active results.
- Thumbnail is default, unedited, or visibly low-polish.
- Title has a typo, stray punctuation, or a version tag.
- Description is missing, one line, or does not say what the game is.
- The visible twist, if any, is not stated anywhere on the page.

Then score by the count of weak results:

| Weak results out of 10 | Score |
|---|---|
| 0 to 2 | 1 |
| 3 to 4 | 2 |
| 5 to 6 | 3 |
| 7 to 8 | 4 |
| 9 to 10 | 5 |

Why: the transcript's purple-ocean target is "high demand but poor execution" [speaker anecdote]. A higher execution gap means more room for a better game to win, but it is a claim to test with play, not a certainty.

### 2.4 Reading the scores

Use the first matching rule:

1. **Red ocean**: S is 4 or 5, and E is 3 or lower. Demand exists and the market is crowded, and the existing games are good enough that quality alone will not win. Entry requires a distinctive twist and at least equal execution. Why: Kim and Mauborgne describe red oceans as competition inside existing market boundaries [research].
2. **Purple ocean**: D is 3 or higher, S is 3 or higher, and E is 4 or 5. This is the speaker's target: demand that the market is not serving well [speaker anecdote].
3. **Blue candidate**: S is 2 or lower, and D is 3 or higher. Few games serve a demand that exists. Still check phase, because a blue window can close quickly, and first-mover advantage is contingent, not guaranteed [research: Lieberman and Montgomery].
4. **Weak demand**: D is 2 or lower. Do not recommend entry on this fantasy alone. The only exception is a labeled underserved-audience case with `[user]` evidence (Section 12).
5. **Mixed**: any other combination. State the scores and the tradeoff, and ask the developer which tradeoff they accept.

Always state what evidence would move a score by one point. Why: an unfalsifiable score can be used to justify anything.

### 2.5 Disagreement and default

Some practitioners argue the first mover should always be copied quickly, and others argue that original packaging matters more than the market type. The research supports neither extreme: pioneers face higher uncertainty, and followers can learn from them, but the advantage is contingent [research: Lieberman and Montgomery; fast-follower discussion]. Default: classify the market, then enter with a twist and original packaging. Deviate when the developer has a proven audience channel or an established brand that makes a faithful entry viable `[inferred]`.

---

## 3. Strategy Canvas

Purpose: show where the developer's game sits relative to the games a player compares it with. The canvas is the Blue Ocean Strategy tool for plotting factors against offerings [research: Kim and Mauborgne, 2005].

### 3.1 Choosing factors

Pick six to ten factors. Each factor must be something a player can perceive on the game page, the thumbnail, the first minute, or the loop. Good factors are: theme specificity, time to first reward, session length, social play, progression depth, visual fidelity, onboarding length, pace of the core loop, and audience fit. Bad factors are internal engineering metrics, which players cannot compare.

Why: players choose by what they can see and feel, and the canvas only helps if its factors match the choice [inferred].

### 3.2 Scoring

Score each factor 0 to 5 for each competitor and for the developer's game. A 5 means the factor is strong or prominent, a 0 means absent. Score from the snapshot and from playing each competitor for at least 10 minutes. Label each score `[user]` (developer played it), `[code]` (visible in the repo), or `[inferred]` (guessed from page signals).

### 3.3 Text table

| Factor | Competitor A | Competitor B | Competitor C | Industry median | You (developer's game) | Gap vs median |
|---|---|---|---|---|---|---|
| Factor 1 | | | | | | |
| Factor 2 | | | | | | |
| Factor 3 | | | | | | |

Columns for three competitors are the minimum. Add more if the snapshot has more clear leaders. The industry median is the median of the competitor columns, computed by Claude.

### 3.4 How to read the value curve

Read the table as a line for each offering across the factors, from left to right:

- **Where your line overlaps a competitor's**, you are in the same space on that factor. Several overlapping factors mean a red ocean.
- **Where your line sits well above every competitor**, you have a differentiation point. Check that the point is visible in the thumbnail or first minute. A differentiator a player never sees does not affect discovery.
- **Where your line sits well below the median on a factor the market treats as essential**, you have a risk. Either raise it or justify why the twist makes it unnecessary.
- **Where all competitors score high and you score low on a factor that does not support your twist**, that is an elimination or reduction candidate in the ERRC grid (Section 4).

Why: Blue Ocean Strategy aims for value innovation, which pursues differentiation and low cost at once. The canvas exposes both moves in one table [research].

### 3.5 Common canvas mistakes

- Choosing factors that flatter the developer's game. Use the players' comparison, not the developer's favorite features.
- Scoring from memory of a game the developer has not played recently.
- Treating a canvas as proof of a blue ocean. It only shows where the game sits in a sample of named competitors.

---

## 4. ERRC Grid

Purpose: decide what to Eliminate, Reduce, Raise, and Create relative to the market. This is the Four Actions Framework from Blue Ocean Strategy [research: Kim and Mauborgne, 2005].

### 4.1 Rules for each quadrant

- **Eliminate**: a factor the market takes for granted that does not serve the twist. Eliminating it lowers cost and removes a comparison players would otherwise make. Only eliminate factors that the twist does not need.
- **Reduce**: a factor the market over-invests in relative to what players use. Reduce it below the industry median.
- **Raise**: a factor the market under-invests in that the twist needs. Raise it above the median, and make it visible in the thumbnail or first minute.
- **Create**: a factor nobody in the snapshot offers. Create entries are the twist itself, or part of it.

Every entry must name a factor from the canvas. If an entry names no factor, it is a wish, not a move. Why: the canvas is the evidence that the move matters.

### 4.2 Grid

| Eliminate | Reduce | Raise | Create |
|---|---|---|---|
| (factor, reason it does not serve the twist) | (factor, from / to) | (factor, from / to, where it shows) | (new factor, the twist element) |
| | | | |

### 4.3 Checks

- Does the Create column contain the twist? If not, the twist is not yet defined.
- Does the Raise column include anything visible to the player before they click? If not, the raise will not affect discovery, only retention.
- Does the Eliminate column remove anything a competitor's most loyal players value? If yes, check the audience persona (Section 12) before removing it.
- Are the entries achievable in the developer's time? A grid with fifteen entries and one person is a plan that will not ship. Limit each quadrant to the entries that support one twist.

---

## 5. Positioning Statement

Purpose: a single sentence that names the audience, the job, the category, the twist, and the alternatives. It is the internal anchor for title, thumbnail, description, and icon. Why: the title, thumbnail, and description each answer one part of the positioning, and if the positioning is vague, the packaging will be vague.

### 5.1 Template

> For [audience] who want [fantasy or job], [game] is the [category] that [twist or benefit], unlike [alternatives].

Fill rules:

- **Audience**: concrete and checkable. "Players who like short rounds" is checkable; "gamers" is not.
- **Fantasy or job**: the thing the player wants to do, in their words. Use search terms from the snapshot where possible.
- **Game**: the working title, not a placeholder.
- **Category**: a phrase players actually type or browse, such as the genre name in the Roblox genre setting. Check it against the snapshot.
- **Twist or benefit**: the visible difference, stated in a way the player can verify in the first 10 seconds.
- **Alternatives**: the games the player sees next to yours in the snapshot. Name the type, not the copyrighted game name, if the statement is internal and may be reused publicly. Why: the alternatives are what a Home recommendation puts beside the game, so the positioning must name them.

### 5.2 Test

Swap the name of a competitor into the statement. If it still reads true, the statement is not positioning, it is a description of the category. Rewrite until the statement is true only for the developer's game.

### 5.3 Rules

- One positioning statement per approved twist. If the critique offers three twists, write three statements and let the developer choose.
- Do not paste the statement into the description verbatim. The statement is for internal alignment. The description hook (Section 8) is the public text.

---

## 6. Twist Options

Purpose: list candidate twists, score each one, and pick one (or refine). A twist is the meaningful change to the fantasy that moves the game out of the crowd. The speaker's examples are about adding a specific qualifier to a generic fantasy, such as ice fishing or cage fishing [speaker anecdote]. The twist does not need to be a new genre.

### 6.1 Twist types

- `[setting]`: where or when the fantasy happens (for example, a specific location or time of day).
- `[mechanic]`: what the player does differently.
- `[audience]`: who the fantasy is for, or the job it serves.
- `[format]`: how the play is structured (solo, co-op, rounds, session length).
- `[constraint]`: a rule that limits the player in an interesting way (a timer, a limited resource).

### 6.2 Table

| # | Twist | Type | Fantasy kept | Code change needed? | Demand evidence | Distinct (0-3) | Fit (0-3) | Feasible (0-3) | Evidence (0-3) | Promise (0-3) | Total (0-15) | Decision |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | | | | | |
| 2 | | | | | | | | | | | | |
| 3 | | | | | | | | | | | | |

"Code change needed?" is a yes or no. If yes, the code deliverable follows the rules in `11-deliverables-and-code.md` and only after the developer approves the twist.

### 6.3 Scoring rubric

Each criterion is scored 0 to 3 `[heuristic]`.

- **Distinct**: how absent the twist is from the snapshot. 3 means no snapshot result has it. 2 means one or two do. 1 means three or more. 0 means it is common.
- **Fit**: whether the twist makes the fantasy more specific without breaking it. 3 means the twist sits inside the fantasy. 0 means the fantasy is abandoned.
- **Feasible**: whether the developer can build it in the time they have. 3 means packaging or setting only. 2 means one small mechanic. 1 means a new system. 0 means not feasible now.
- **Evidence**: how well the demand for the twist is supported. 3 means `[user]` or `[research]` evidence and a snapshot signal. 2 means one of the two. 1 means `[inferred]` only. 0 means none.
- **Promise**: whether the twist can be shown in the thumbnail and the first 10 seconds. 3 means yes. 2 means partly. 1 means only after a minute. 0 means no.

Decision thresholds `[heuristic]`:

- 12 to 15: proceed to packaging.
- 9 to 11: refine the twist, then re-score. Name the weakest criterion and what would raise it.
- 8 or lower: discard, unless the developer has strong `[user]` evidence the twist will work for an audience the scores do not capture.

### 6.4 Rules

- Never recommend a twist that is only a new title or a new thumbnail. The transcript's examples show survivors changed the title and thumbnail and also kept a core loop that worked [speaker anecdote], but a twist must change what a player experiences, or the promise check will fail (Section 11).
- Prefer a twist that can be shown in the thumbnail. A twist that appears only after ten minutes of play cannot change click-through.
- Keep the twist to one primary change. Two equal twists dilute the title and thumbnail.
- Where designers disagree on whether a new mechanic is worth the build cost, state the default: prefer the cheapest twist that passes Promise and Distinct at 2 or higher. Deviate when the developer's evidence shows the mechanic is the reason players will stay `[inferred]`.

---

## 7. Title Options

Purpose: list candidate titles that carry the fantasy and the twist, check each for uniqueness, and pick one. Detailed title rules are in `05-metadata-title-thumbnail-icon.md`, section 6. This worksheet is the working form.

### 7.1 Table

| Title | Fantasy word | Twist word | Length (characters) | Uniqueness check | Notes |
|---|---|---|---|---|---|
| | | | | | |

### 7.2 Field rules

- **Fantasy word**: the word a player types to find the fantasy. Use the most common term from the snapshot, not the developer's preferred term.
- **Twist word**: the word that carries the twist. A title with only a fantasy word is a clone risk. A title with only a twist word is hard to find.
- **Length**: the character count, including spaces. Prefer the shortest title that carries both words. Check the current publishing limit in the Roblox UI `[user]`, since this file does not record it.
- **Uniqueness check**: run the procedure in Section 7.3 and record the result.
- **Notes**: the reason to keep or drop the option.

### 7.3 Uniqueness procedure

1. Search the exact title in quotes. Record every result.
2. Search the fantasy word alone. Record the top ten titles.
3. Mark the option as:
   - `EXACT MATCH`: an existing game has the same title. Reject. Why: the transcript's My Fishing Tycoon example is the case where another game had the same title and the developer's game still struggled [speaker anecdote].
   - `PATTERN CLASH`: an existing game follows the same title template (for example, `Don't [verb] the [noun]`). Revise to break the pattern.
   - `CLEAR`: no exact match and no shared pattern in the top ten.
4. Repeat the check when the snapshot is refreshed, because new games can appear. Why: search ranking is dynamic and new relevant experiences can surface for new keywords [research].

### 7.4 Rules

- Do not add version tags, "UPDATE", or unrelated words to the title. Why: the publishing docs say unrelated text can hurt discovery and recognition [research].
- Do not add keywords that do not describe the game. Why: irrelevant keywords can cause demotion [research: discovery docs].
- Do not use a title that is accurate only as a claim the game does not deliver. Why: misleading metadata falls under the Roblox Rules of Conduct spam section, as described in the research notes [research].

---

## 8. Description Hook (160 characters or fewer)

Purpose: the first sentence players see in search snippets and on the game page. The research notes say the first 160 characters are the most critical part of the description, and the hook should contain the title, the core genre, and the most unique feature [research: game descriptions guide, marked experimental].

### 8.1 Template

> [Title]: a [core genre] where [unique feature]. [Primary search term].

Count the characters of the whole hook, including spaces and punctuation. The count must be 160 or fewer. Record the count.

### 8.2 Checks

- The title appears in the first 60 characters.
- The core genre appears once. Do not repeat keywords; repeated keywords can be treated as spam [research].
- The unique feature is the twist, stated plainly.
- The hook is true for the current game. Do not promise a feature that is not in the build.
- The hook does not include version text or "UPDATE".

### 8.3 Worked form

Use the template to write three options, then score them against the checks. Do not write a hook that only sells. The hook is an accurate summary the player can verify on the first screen.

---

## 9. Thumbnail Brief (up to 5)

Purpose: a brief for one thumbnail. Repeat the block for each thumbnail, up to five. Personalization can test up to about five thumbnails, so a brief set of five is the maximum for one game [research]. For the fuller thumbnail requirements, see `05-metadata-title-thumbnail-icon.md`, section 4.

### 9.1 Thumbnail brief block

```text
Slot: [1-5]
Segment or intent: [which audience and which promise this slot targets]
One-second read: [what the viewer understands from the thumbnail in one second]
Subject: [the single main subject]
Twist visible: [yes / partly / no, and how]
Text overlay: [at most four words, or none]
Palette: [two or three colors, with contrast note]
Composition: [layout, focal point, safe area for text]
Must not: [competitor composition copied, misleading content, clickbait, default art]
Promise: [the one thing the thumbnail promises]
Check: [what the promise check (Section 11) compares this against]
Evidence label: [code / user / inferred / research]
```

### 9.2 Rules

- Each thumbnail must be original in imagery and composition. Why: the Roblox discovery best-practice guidance says to use original imagery [research: quoted in the transcript]. The speaker's Hack of Business example is a case where the thumbnail inspired by another game performed worse than the fully original one [speaker anecdote].
- At least one thumbnail must be custom. Why: Home recommendation eligibility requires a custom thumbnail, and default-only thumbnails are not featured on Home recommendations [research: DevForum announcement, 2026].
- Thumbnails must accurately reflect the experience. Why: the discovery docs say thumbnail personalization requires accuracy, and staff advise against clickbait [research].
- Aspect ratio 16:9, ideally 1920 by 1080 `[research]`.
- Start a personalization test with the best existing thumbnail included. Why: staff advise including the best existing thumbnail when starting a new test [research].
- Wait at least seven days, or until the next content update, before changing thumbnails. Frequent restarts stop the system from identifying winners [research].
- Read the text safe zone: keep text out of the corners, where it is cropped in list layouts `[inferred]`.

### 9.3 Mutation rule

When the snapshot shows that most results share one thumbnail pattern, the brief must differ in subject, composition, and palette from that pattern. Do not copy the pattern with a different word. Why: the speaker's survivor example changed the thumbnail and title and kept the core loop, and the clones that copied the thumbnail were the ones that died [speaker anecdote].

---

## 10. Icon Brief

Purpose: the game icon, which players see in lists and in search results. Research found no official icon A/B test feature, so icon choices rely on judgment and on viewing the icon next to competitors [research]. Label every icon decision `[inferred]` unless the developer has tested it.

### 10.1 Icon brief block

```text
Focal subject: [one object or character]
Twist symbol: [the visual element that carries the twist, or none]
Silhouette test: [does it read as the fantasy when reduced to black?]
Small-size test: [readable at list size; no text or text under four letters]
Palette and contrast: [works on light and dark backgrounds]
Competitor check: [compared against the snapshot's icons; list the closest one and the difference]
Consistency: [matches the title, thumbnail, and positioning]
Must not: [copied competitor icon, unreadable detail, misleading art]
Evidence label: [...]
```

### 10.2 Rules

- Use one focal subject. Why: at list size, a busy icon becomes a colored blur `[inferred]`.
- Show the icon next to the closest three competitors' icons, at list size, before finalizing. Why: the comparison is what the player sees.
- The icon must be consistent with the thumbnail and title. Why: the Promise check treats the icon as one of the packaging elements (Section 11).

---

## 11. Promise Consistency Check

Purpose: confirm that every element the player sees before and during the first session makes the same promise. The check runs title, genre, description, thumbnails, icon, first 10 seconds, and loop. Why: discovery and retention both depend on the promise being kept. Roblox's discovery documentation says title, thumbnail, genre, and description must accurately match the experience, and the research notes record that mismatches reduce recommendation and search exposure [research].

### 11.1 Table

| Element | The promise it makes | Evidence it matches the next element | Verdict | Fix |
|---|---|---|---|---|
| Title | | | Match / Partial / Conflict | |
| Genre setting | | | Match / Partial / Conflict | |
| Description hook | | | Match / Partial / Conflict | |
| Thumbnail(s) | | | Match / Partial / Conflict | |
| Icon | | | Match / Partial / Conflict | |
| First 10 seconds | | | Match / Partial / Conflict | |
| Loop (the repeated action, 30 to 60 seconds) | | | Match / Partial / Conflict | |

### 11.2 Checks

- Each row is compared with the row above it and with the twist. The chain is title to thumbnail, thumbnail to first 10 seconds, first 10 seconds to loop.
- The loop must deliver the twist, not just the fantasy. A game whose twist appears in the thumbnail but not in the loop has a broken promise.
- Any Conflict in a row blocks publication or relaunch until fixed `[heuristic]`. Why: a mismatched promise produces a recommendation risk and a retention risk at once.
- Mark each verdict with the label of the evidence used. A verdict based on Claude's reading of the page is `[inferred]`. A verdict based on the developer's play session is `[user]`.

### 11.3 Common promise failures

- Thumbnail shows a twist the first 10 seconds never show. The player clicks for a thing they do not get.
- Title names the fantasy, but the genre setting names a different category.
- Description promises a feature that is not in the build.
- First 10 seconds are a long tutorial, and the twist starts at minute five. The twist is not in the first session, so it cannot change play days.

---

## 12. Audience Persona

Purpose: a short, evidence-based description of who the twist is for. The persona drives the positioning audience, the thumbnail segment, and the onboarding. Why: the speaker's audience example is that a game's players can differ from what its genre suggests. The Emergency Roleplay anecdote, told secondhand, describes adults playing a first-responder roleplay game, a group the speaker says is underserved [speaker anecdote].

### 12.1 Template

```text
Persona label: [a plain label, not a real person's name]
Segment: [a description of the players the game is for]
Age band: [only if evidence exists; otherwise UNKNOWN]
Job to be done: [the job the player hires the game for, in their words]
Current alternatives: [the games they play now, taken from the snapshot]
What they play in the same session: [if known]
Trigger moment: [what makes them open the game]
Search words they use: [from the snapshot or the developer's evidence]
Frustration with alternatives: [the specific complaint]
What they try in the first 10 seconds: [their first action]
Evidence label: [user / inferred / speaker anecdote]
```

### 12.2 Rules

- Build the persona from evidence. Do not infer age from genre. Why: a genre does not identify its players, and the Emergency Roleplay anecdote shows the audience can differ from the assumed one [speaker anecdote].
- Use the job-to-be-done framing: the persona is the job, not the demographic. Why: Christensen's jobs-to-be-done approach describes the product a person hires for a job, which is the frame that exposes underserved audiences [research].
- Platform-wide age figures are context, not persona evidence. Roblox shareholder letters report the following shares of age-checked users: in Q1 2026, 36% under 13, 38% aged 13 to 17, and 26% 18 and over; in Q3 2026, 18-plus users were 29% of global and 37% of US age-checked daily active users, and Roblox describes the 18-plus cohort as its fastest-growing [research]. These figures cover only users who completed age checks and do not describe any single game. Do not apply them to a game's audience without game-level evidence.
- Mark a persona as underserved only when the snapshot shows few games serving the job, and the developer has `[user]` evidence that the audience exists. Why: an underserved audience with no evidence is a guess.
- Do not stereotype the audience. Describe the job, the trigger, and the alternatives. Avoid language about the player's identity beyond what the evidence supports.

---

## 13. Relaunch Plan

Purpose: a sequenced plan for changing a live game's discovery packaging and, if needed, its twist. The plan prevents the most common failure: changing many things at once and learning nothing. Why: thumbnail personalization needs time and stable inputs to find winners [research].

### 13.1 Diagnose first

Classify the problem before changing anything. Use the measurement plan (Section 14) to find which stage is broken:

- **Packaging problem**: the game is not clicked. Signals: low impressions-to-click on search or Home where the metric is available, while first-play bounce and play days are acceptable. Fix: title, thumbnail, icon, description.
- **Market-fit problem**: players click but do not play, or do not return, and the snapshot shows many alternatives doing a better job for the same job. Fix: twist, positioning, audience.
- **Execution problem**: players play, but leave in the first minute, or do not reach the loop. Fix: onboarding, first 10 seconds, loop pace.

Why: the speaker's core claim is that the market often decides discovery, while the speaker's own advice on thumbnails and titles is a packaging fix [speaker anecdote]. Diagnosing first separates the two.

### 13.2 Decision: mutate or keep

- If the game is in Phase 2 and its packaging clones the leader, mutate: change title, thumbnail, and add a visible twist.
- If the game is in Phase 1 or early Phase 2, has a good twist, and poor packaging, repackage. Do not rebuild.
- If the game has no twist and the market is saturated, do not relaunch the packaging alone. Return to Section 6.
- Document the decision and the evidence labels.

### 13.3 Steps

1. Record the baseline window: at least seven days, or until the next content update, whichever is longer. Why: staff advise waiting at least seven days or until the next content update before changing thumbnails [research].
2. Change one packaging element at a time, except when the twist change is approved and requires changing title, thumbnail, and description together.
3. Log every change with date, time, and the element changed.
4. Wait the window again. Compare against the baseline, not against the last day.
5. Read the measurement table (Section 14) with the rules in that section.
6. Decide: keep, roll back, or go to the next element.

### 13.4 Rules

- Do not change the title, thumbnail, genre, and core loop in the same window unless the developer has approved a full mutation. Why: a combined change makes the cause unknowable.
- Do not restart the game repeatedly while testing. Why: staff say frequent restarts prevent the system from identifying winners [research].
- Expect a genre change to take days to reflect in discovery. Why: genre changes take a few days to show in Discovery systems [research].
- Updating a game whose text or media resembles existing games can trigger a re-review. The research notes say staff advise updating an experience to trigger re-review if it has been flagged as non-unique, and that no similarity threshold is published [research]. Do not assume re-review will help; treat it as a possibility to check with the developer's own observations.
- State expectations. Do not promise recovery to a developer. A plan can change inputs, not outcomes.

### 13.5 Rollback criteria

Write the rollback criteria before the relaunch starts `[heuristic]`:

- A metric falls by a pre-agreed amount in the window, and the change is the most likely cause.
- A Promise check Conflict appears after the change.
- A policy or accuracy concern is raised about the new packaging.

---

## 14. Measurement Plan

Purpose: define the metrics, the baseline, the read rules, and the controls before any relaunch. Why: without a pre-set plan, any change looks like a win or a loss after the fact.

### 14.1 Metric definitions and sources

The transcript uses the older metric names QPTR and CTR. The research notes say QPTR was removed in June 2026 and PTR (play-through rate) replaced it, and that PTR is the play rate for users who play after seeing the game in Home Recommended for You [research]. Use PTR. Ask the developer to confirm which metric names their dashboard shows. Flag the naming difference in the critique if the developer's notes use the older names.

| Metric | What it measures | Source | Baseline window | Read rule |
|---|---|---|---|---|
| PTR | Organic Home RFY users who play after seeing the game | Creator dashboard `[user]` | At least 7 days | Compare like for like. PTR tends to dip when impressions grow, and the research notes say measurement changes on October 12, 2026 make PTR read slightly lower. Do not compare across that date without adjustment. |
| First-play bounce rate | Players who leave in the first session without a meaningful action | Creator dashboard `[user]` | At least 7 days | Read with PTR. A high PTR with high bounce points to execution, not packaging. |
| Play days per user (D1, D2 to 7, D8 to 28) | Return behaviour | Creator dashboard `[user]` | At least 14 days | The research notes describe play days as the most important signals `[research]`. Read these before any packaging decision. |
| Playtime per user | Total engagement | Creator dashboard `[user]` | At least 14 days | Use for trend. A rise with flat PTR suggests the audience is right but the packaging is not reaching it. |
| Search impressions and clicks | Discovery through search | Creator dashboard `[user]`, if shown | At least 7 days | Use for the title and description tests. |
| Favorites | Explicit interest | Game page `[user]` | At least 7 days | Context only. Do not rely on favorites alone. |
| Charts position | Discovery through Charts | Roblox Charts `[user]` | At least 7 days | Genre changes can take days to reflect `[research]`. |
| Thumbnail segment performance | Which thumbnail wins for which segment | Personalization data `[user]`, if shown | 7 days minimum | Read after the staff-advised waiting period. |

### 14.2 Rules

- Pre-register the threshold for each metric before the change, labeled `[heuristic]` unless the developer has a historical baseline.
- Use the same window length for baseline and after-change periods.
- Log every change with the date, element changed, and reason.
- Control for updates, events, and seasonal shifts that are visible in the calendar. Note them in the log.
- Do not use a single day to judge a change. Use the full window.
- Use the speaker's framing as a hypothesis, not as the metric. The speaker's CTR and QPTR observations are anecdotes and must be re-measured with the developer's own data.
- Small samples produce noisy rates. If a game has few impressions, say that the rate is not reliable, and do not draw a conclusion.

---

## 15. Worked examples (illustrative, invented)

All names, numbers, and games in this section are invented for illustration. They are not real games. If a real game has a similar name, the match is coincidental and must not be used as evidence. Every number is `[illustrative]`. Do not copy an illustrative number into a real critique.

The three examples cover the three market shapes the skill has to handle: a red ocean with a crowded fantasy, a purple ocean with a weakly executed fantasy, and an underserved-audience case.

### 15.1 Example A: red ocean fishing tycoon

Developer game (`[code]`, illustrative): a fishing tycoon titled "Bait Shack Tycoon". The repository shows a dock, a shop, and a rod upgrade system.

**Snapshot (`[illustrative]`, capture time recorded as 18:00):**

| name | active players | visits | created | last updated | title pattern | thumbnail pattern | twist | execution notes |
|---|---|---|---|---|---|---|---|---|
| Tidal Rod Idle | 2,400 | 3.1M | 2024 | 3 months ago | `[Noun] Idle` | angler on dock, blue water | none | default-looking thumbnail; single-line description |
| Dock Hook Tycoon | 1,600 | 1.2M | 2024 | 8 months ago | `[Noun] Tycoon` | fish on hook, orange background | none | description missing; no visible twist |
| Catch Me Pier | 1,100 | 0.4M | 2025 | 2 months ago | `Catch Me [noun]` | smiling character, pier | none | title has stray punctuation |
| Fish Pier Arcade | 1,050 | 0.3M | 2025 | 11 months ago | `[Noun] Arcade` | fish icons, white background | none | thumbnail default |
| Gone Fishin Tycoon | 1,020 | 0.2M | 2025 | 6 months ago | `[Noun] Tycoon` | cartoon fish, bright border | none | template-like |
| Bait Shack Tycoon (developer) | 180 | 0.01M | 2026 | 1 week ago | `[Noun] Tycoon` | dock at dusk, text across the top | none | [code] thumbnail is accurate but close to the pattern |

The table shows six of the ten captured rows, chosen to show the leaders and the developer's game. The other four rows are smaller games; eight of the ten captured rows share the dominant `[Noun] Tycoon` or `[Noun] Idle` pattern, and five of the ten are weak on execution.

Phase guess: Phase 2 (`[inferred]`). The leader's title is a common template, and most of the captured results copy it.

**Scorecard:**

- Demand: five results at or above 1,000 active players, so base score 4. No override. D = 4.
- Saturation: eight of ten titles share the dominant pattern, so 80% and base score 5. Thumbnail-pattern add-on applies, capped at 5. S = 5.
- Execution gap: weak results count (default thumbnail, missing description, stale update, no visible twist) is five of ten, so E = 3.
- Classification: S is 4 or 5 and E is 3 or lower, so **red ocean**.

**Canvas (abbreviated, `[illustrative]`, scores 0 to 5):**

| Factor | Tidal Rod Idle | Dock Hook Tycoon | Catch Me Pier | Median | Bait Shack Tycoon | Gap vs median |
|---|---|---|---|---|---|---|
| Theme specificity | 2 | 2 | 3 | 2 | 2 | 0 |
| Time to first reward | 4 | 3 | 4 | 4 | 3 | -1 |
| Session length | 3 | 3 | 2 | 3 | 3 | 0 |
| Visual fidelity | 3 | 3 | 2 | 3 | 3 | 0 |
| Twist visible in first 10 s | 0 | 0 | 0 | 0 | 0 | 0 |

The canvas shows that the developer's game overlaps every competitor on every factor. The only open space is the twist row, which the market leaves empty.

**ERRC grid (`[illustrative]`):**

| Eliminate | Reduce | Raise | Create |
|---|---|---|---|
| Idle-style offline earnings (players already expect it; does not serve the twist) | Time to first reward, from 3 to 2 minutes, to meet the faster competitors | Session timing clarity on the first screen | "Tide Clock": fishing is possible only during short timed tides |

**Twist options:**

| # | Twist | Type | Fantasy kept | Code change needed? | Demand evidence | Distinct | Fit | Feasible | Evidence | Promise | Total | Decision |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Tide Clock: fish only in 90-second tide windows | `[constraint]` | dock fishing | yes (timer system) | `[inferred]` | 3 | 3 | 2 | 1 | 3 | 12 | proceed |
| 2 | Glassbottom Diver: fish from an underwater view | `[setting]` | dock fishing | yes (camera, view) | `[inferred]` | 2 | 3 | 2 | 1 | 2 | 10 | refine |
| 3 | Pier Auction: sell catches to other players in a live market | `[format]` | dock fishing | yes (trading system, economy risk) | `[inferred]` | 2 | 2 | 1 | 1 | 2 | 8 | discard |

**Positioning (`[illustrative]`):** For players who want a short, paced fishing session with a clear reason to come back, Bait Shack Tycoon is the fishing game that makes the catch depend on a timed tide, unlike idle and tycoon fishing games where the wait is always open.

**Title options:**

| Title | Fantasy word | Twist word | Length | Uniqueness check | Notes |
|---|---|---|---|---|---|
| Tide Clock Angler | Angler | Tide Clock | 17 | `[to verify]`: exact search and fantasy search not run | short; carries the twist |
| Bait Shack Tide Clock | Bait Shack | Tide Clock | 21 | `[to verify]` | keeps the developer's name; longer |

**Description hook:**

> Tide Clock Angler: a fishing game where you only reel in during 90-second tides.

Count: 80 characters (under the 160 limit). The title and genre appear in the first 60 characters, and the twist is the unique feature. The hook is kept to one sentence; a second sentence that repeats the genre would add a keyword repetition without adding meaning (Section 8.2).

**Thumbnail brief, slot 1 (`[illustrative]`):**

```text
Slot: 1
Segment or intent: players who want a timed, short session
One-second read: a clock face over water at dusk
Subject: clock face half-submerged above the dock
Twist visible: yes, the clock is the main element
Text overlay: TIDE CLOCK
Palette: deep blue and amber, high contrast on the clock
Composition: clock in the upper third; dock below; text clear of corners
Must not: copy the angler-on-dock composition of the leader
Promise: fishing happens on the tide's schedule
Check: first 10 seconds must show the tide timer
Evidence label: inferred
```

**Promise check (`[illustrative]`):**

| Element | Promise | Evidence | Verdict | Fix |
|---|---|---|---|---|
| Title | timed fishing | the name includes the clock | Match | none |
| Genre | fishing | genre set to fishing | Match | none |
| Description | timed windows | hook names the 90-second tide | Match | none |
| Thumbnail | clock over water | clock is the subject | Match | none |
| First 10 s | tide timer and first cast | must show timer on first screen | Partial until tested | place the timer in the first screen |
| Loop | wait for tide, cast, reel in window, sell | verify in play | Partial until tested | test a full loop with the developer |

**Persona (`[illustrative]`):** short-session players who already play idle fishing games and want a reason to return at fixed times. Evidence: `[inferred]` from the snapshot's idle games and `[user]` if the developer's own players say so.

**Measurement:** baseline seven days; read PTR and first-play bounce first, then play days. Pre-set the threshold before the change.

### 15.2 Example B: hide-and-seek in a purple ocean

Developer game (`[code]`, illustrative): a hide-and-seek game titled "Quiet Attic", with an attic map and a seeker model. The repository has sound effect assets for footsteps.

**Snapshot (`[illustrative]`, capture time recorded as 20:30):** ten results for "hide and seek". Five games have 1,000 or more active players. Four share the `Hide ...` title pattern. Seven of ten show weak-execution signs: default thumbnails, missing descriptions, or no visible twist.

**Scorecard:**

- Demand: five results at or above 1,000 active players, base score 4. D = 4.
- Saturation: four of ten share the `Hide ...` pattern, which is 40%, so S = 3.
- Execution gap: seven of ten weak, so E = 4.
- Classification: D is 3 or higher, S is 3 or higher, and E is 4 or higher, so **purple ocean**. This matches the speaker's hide-and-seek example, where a creator found heavy demand with poor execution [speaker anecdote].

**Twist options:**

| # | Twist | Type | Fantasy kept | Code change needed? | Demand evidence | Distinct | Fit | Feasible | Evidence | Promise | Total | Decision |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Sleepwalker seeker: the seeker is asleep and hunts by sound | `[mechanic]` | hiding and finding | yes (sound-based seeker logic) | `[inferred]` from E and S | 3 | 3 | 2 | 2 | 3 | 13 | proceed |
| 2 | Attic at night: the lights are off in every room | `[setting]` | hiding | no (lighting) | `[inferred]` | 1 | 3 | 3 | 1 | 2 | 10 | refine; common setting |
| 3 | Two hiders, one seeker, round timer | `[format]` | hiding | no | `[inferred]` | 1 | 2 | 3 | 1 | 1 | 8 | discard |

**Title options:**

| Title | Fantasy word | Twist word | Length | Uniqueness check | Notes |
|---|---|---|---|---|---|
| Quiet Attic: Sleepwalker Seek | Seek | Sleepwalker | 29 | `[to verify]` | carries the twist; avoids the `Hide ...` pattern |
| Sleepwalker Attic | Attic | Sleepwalker | 17 | `[to verify]` | shorter; the word "hide" is missing, so search may miss it |

Note: the second title is shorter but drops the fantasy word "hide" from the title. Keep the word that players type, unless the description carries it in the first 60 characters.

**Description hook:**

> Quiet Attic: hide-and-seek where the seeker is a sleepwalker who hunts by sound.

Count: 80 characters. Check: the title appears in the first 60 characters; "hide-and-seek" is the core genre and appears once; the unique feature is the sleepwalker, stated plainly.

**Thumbnail brief, slot 1 (`[illustrative]`):** a seeker with eyes closed, sound waves drawn in the air, a player hiding behind a blanket; text: QUIET ATTIC. Must not copy the `Hide ...` composition with a character behind a large object.

**Promise check (`[illustrative]`):**

| Element | Promise | Evidence | Verdict | Fix |
|---|---|---|---|---|
| Title | a quiet seeker hunts | "Sleepwalker" in title | Match | none |
| Genre | hide-and-seek | genre set | Match | none |
| Thumbnail | sound-based hunt | sound waves visible | Match | none |
| First 10 s | player hears the seeker's footsteps within 10 s | `[code]` sound asset exists; first-minute flow to verify | Partial until tested | ensure the first footstep plays in the first 10 s |
| Loop | hide, listen, move quietly, get found or escape | verify in play | Partial until tested | test with a second player |

**Persona (`[illustrative]`):** friend groups who want short rounds where the game rewards quiet play. Evidence: `[inferred]` from the snapshot's weak-execution games and `[user]` if the developer's Discord says so.

### 15.3 Example C: underserved-audience roleplay

Developer game (`[code]`, illustrative): a roleplay titled "Night Shift Depot", with a warehouse map, a pick-and-pack station, and a shift clock. The developer's community (`[user]`, illustrative) includes a Discord server where several members describe working overnight warehouse shifts.

**Snapshot (`[illustrative]`, capture time recorded as 09:15):** ten results for "warehouse" and five for "night shift". Two results have 1,000 or more active players, both general roleplay games. Only one result, a general warehouse job game, follows the `[Noun] Job` pattern. Few results describe an overnight warehouse shift as the fantasy.

**Scorecard:**

- Demand (off-platform override): two results at or above 1,000 players gives base score 2. Add 1 for `[user]` evidence from the developer's community that the audience exists. D = 3.
- Saturation: one of ten share the leader's pattern, which is 10%, so S = 1.
- Execution gap: seven of ten weak (generic thumbnails, no shift-specific features described), so E = 4.
- Classification: S is 2 or lower and D is 3 or higher, so **blue candidate**. Check the phase and the evidence before acting. The blue window is narrow evidence from one snapshot and one community; it is not proof of demand at scale.

**Twist options:**

| # | Twist | Type | Fantasy kept | Code change needed? | Demand evidence | Distinct | Fit | Feasible | Evidence | Promise | Total | Decision |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Realistic pick-rate: the shift clock sets the pace of picks, and the player meets quotas | `[mechanic]` | warehouse shift | yes (quota and pace system) | `[user]` community evidence | 3 | 3 | 2 | 2 | 3 | 13 | proceed |
| 2 | Break-room social: between-shift chat and shared rota | `[format]` | warehouse shift | yes (social area) | `[user]` | 2 | 2 | 2 | 2 | 1 | 9 | refine |
| 3 | Night lighting: a dim depot at 3 a.m. | `[setting]` | warehouse | no | `[inferred]` | 1 | 2 | 3 | 1 | 2 | 9 | refine |

**Positioning (`[illustrative]`):** For adults who work overnight shifts and want to play through a shift at the pace they know, Night Shift Depot is the roleplay that runs a realistic pick-and-pack shift with quotas, unlike general roleplay games where the job is only a backdrop.

**Audience check, applied before any title work:** this persona is a claim the developer must verify with their own players. The age and occupation of the players in the persona must come from the developer's evidence, not from the fantasy. Do not assume who the players are from the theme. Why: the transcript's underserved-audience example shows that the real audience can be a group the market is not serving, but the claim needs player evidence [speaker anecdote, secondhand].

**Title options:**

| Title | Fantasy word | Twist word | Length | Uniqueness check | Notes |
|---|---|---|---|---|---|
| Night Shift Depot | Depot | Night Shift | 17 | `[to verify]` | carries the audience cue; "Night Shift" is also a search term |
| Pick Rate Depot | Depot | Pick Rate | 15 | `[to verify]` | names the mechanic; less familiar to a general audience |

**Description hook:**

> Night Shift Depot: a warehouse roleplay where you run a real overnight pick-and-pack shift.

Count: 91 characters. The title and genre are in the first 60 characters, and the twist is the feature. The second sentence of the template (the search term) is omitted because "warehouse" already names the genre; adding "night shift warehouse game" would repeat keywords, which Section 8.2 says to avoid.

**Thumbnail brief, slot 1 (`[illustrative]`):** a pick station under low light with a shift clock visible on the wall; text: NIGHT SHIFT. Must not copy the generic warehouse-job thumbnail.

**Promise check (`[illustrative]`):**

| Element | Promise | Evidence | Verdict | Fix |
|---|---|---|---|---|
| Title | a night shift at a depot | title carries both words | Match | none |
| Thumbnail | the shift clock and the pick station | visible in brief | Match | none |
| First 10 s | the clock starts and the first pick is assigned | `[code]` shift clock exists; first-minute flow to verify | Partial until tested | start the shift clock on spawn |
| Loop | pick, pack, meet quota, break | verify in play | Partial until tested | test quota pace with the developer's players |

**Measurement note (`[illustrative]`):** the snapshot is small and the community is small. PTR will be noisy with few impressions. Use play days and the developer's own player comments as the primary evidence, and say that PTR is not reliable until the impression count is high enough to read.

---

## 16. Common mistakes across all worksheets

- Filling the scorecard before capturing the snapshot. The scores are derived from the snapshot and have no meaning without it.
- Choosing a twist before classifying the market. A twist that is fine in a blue window can be a copy in a red one.
- Writing the positioning around the developer's favorite feature instead of the player's job.
- Treating a single snapshot as stable. Refresh it before the relaunch decision and log the capture time.
- Writing a description hook that is over 160 characters and assuming the rest will be read. Check the count.
- Copying an illustrative example's name or number into a real critique.
- Using the speaker's anecdotes as evidence. Label them `[speaker anecdote]` and measure them.
- Changing title, thumbnail, description, genre, and core loop in one window, then attributing the result to one of them.
- Promising recovery. The plan changes inputs, and the outcome depends on the market, the audience, and the execution.
- Using the old metric names QPTR and CTR without noting that the research notes describe QPTR as removed in June 2026 and PTR as its replacement.

---

## 17. Output Claude should produce

When applying these worksheets in the critique and plan, Claude produces the following, in this order:

1. The data request: the list in Section 0.2 with what is already known from the repository (`[code]`) and what is still missing (`UNKNOWN - ask [user]`).
2. The market snapshot (Section 1), filled from the developer's evidence, with capture time and sort order.
3. The market scorecard (Section 2) with the three scores, the base-score rule used for each, the classification, and the score that would change the classification.
4. The strategy canvas and ERRC grid (Sections 3 and 4), limited to the factors that support the chosen twist.
5. The positioning statement (Section 5) for each candidate twist.
6. The twist options table (Section 6) with scores and decisions, and the default chosen with the reason.
7. The title options (Section 7) with uniqueness results, or `[to verify]` where the check has not been run.
8. The description hook (Section 8) with its character count, for each title option.
9. The thumbnail briefs (Section 9), up to five, and the icon brief (Section 10).
10. The promise consistency check (Section 11) with a verdict for each row and the fix.
11. The audience persona (Section 12) with the evidence label.
12. The relaunch plan (Section 13): diagnosis, mutate-or-keep decision, steps, and rollback criteria.
13. The measurement plan (Section 14): metrics, baseline window, pre-set thresholds, and controls.
14. A short list of the decisions the developer must make before any deliverable is written, and the evidence each one needs.

Each item carries its evidence label. Each threshold is marked `[heuristic]`. Each example number is removed from the critique before it is delivered.

---

## Summary of heuristics in this file

- Demand base score: count of games at or above 1,000 active players (Section 2.1).
- Saturation base score: share of results on the leader's title pattern (Section 2.2).
- Execution gap: count of weak results out of ten (Section 2.3).
- Twist decision: total of five 0-to-3 criteria, with 12 or more to proceed (Section 6.3).
- Promise verdict: any Conflict blocks publication (Section 11.2).
- Measurement baseline: at least seven days, and the same window length for the after-change period (Section 14.2).

All of these are working heuristics. The developer's own snapshot, once captured, is the source of truth for their calibration.
