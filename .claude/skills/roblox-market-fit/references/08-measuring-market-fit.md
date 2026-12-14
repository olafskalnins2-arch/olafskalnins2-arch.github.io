# Measuring market fit

When to read this: Read before diagnosing discovery performance from developer metrics, before interpreting thumbnail personalization results, before recommending any title, icon, thumbnail, genre or description change that must be measured, and before writing the measurement plan that goes into the numbered change plan.

## 1. What this file is for

Market fit on Roblox shows up as numbers. A developer sees impressions, play-through rate, first-play bounce, retention and acquisition source on the Creator Dashboard. Claude's job is to turn those numbers into a diagnosis, connect the diagnosis to a specific fix, and define how the fix will be measured. Claude does not guess at numbers it has not been shown.

Rules for this file:

- Never invent a metric value, a benchmark or a threshold that the developer did not supply or that the official documentation does not state. Roblox has not published PTR benchmarks, bounce benchmarks or impression targets in the sources this skill relies on. Say so when the developer asks "what is a good PTR".
- Label every number you use. Use [user] for figures the developer pasted or described, [code] for anything verifiable in the repository (for example, the place name, a thumbnail asset file in the repo, or a title string in a config file), [inferred] for conclusions drawn from the numbers, and [speaker anecdote] for claims from the source video.
- Ask for the date range of every figure. A PTR value without a date range cannot be compared with anything.
- Treat third-party tracker sites as third-party. Label their numbers that way and say they are unverified until the developer confirms them against their own dashboard.

## 2. The metric set

The discovery documentation (June 2026 update) describes the signals Roblox uses to rank and recommend experiences. The skill reads the following metrics. Each one answers a different question, so read them as a set rather than one headline number.

| Metric | What it measures | Question it answers |
|---|---|---|
| Impressions, by source (Home, search, charts) | How often the game was shown to players | Is the game being shown at all, and where? |
| PTR (play-through rate) | Share of players who play after seeing the game in Home Recommended For You | Does the packaging win the click-through decision against the alternatives shown beside it? |
| First-play bounce, buckets at or under 60 seconds and 61 to 180 seconds | How quickly players leave their first session | Does the first session deliver what the game promised? |
| D1 play days | Whether new players come back the next day | Does the game hold players after the first visit? |
| Play days per user, bands D1, D2 to 7, D8 to 28 | How many days players return across the early weeks | Is there a habit forming, or a one-off visit? |
| Playtime per user | Total time per player | Is the loop deep enough to fill a session and the next one? |
| Co-play days and qualified sessions | Whether players return with others and whether sessions meet a quality bar | Is the game social and sticky? |
| Acquisition sources | Where players came from | Which surface is working and which is not? |
| Search traffic | Which queries bring players, and how they convert | Do title and keywords match what players type? |

### 2.1 Impressions

- Read impressions by source: Home, search and charts. Each source has a different cause for low numbers.
- Low Home impressions usually point to eligibility, uniqueness, thumbnail or genre problems, or weak retention signals, because Home ranking takes engagement inputs into account. See section 4.
- Low search impressions point to title, description and keyword problems. Search ranking weighs how well the query matches the experience and how players engage with it for that query. New keyword matches can take a few days to surface.
- Low charts impressions point to genre setting and to engagement levels relative to the genre. Genre changes take a few days to show in discovery systems.
- Do not judge a thumbnail or title until impressions are large enough that a change in PTR would be visible. If impressions are too thin to read, say so and collect more data before diagnosing packaging.

### 2.2 PTR (play-through rate)

- PTR is the metric that replaced QPTR in June 2026. The transcript in the source file says "QPTR / CTR". Both labels are old. Tell the developer to use PTR and ask which dashboard label they are reading when they give a figure.
- PTR counts only organic Home Recommended For You users. Traffic from other sources does not count toward it.
- PTR is mostly a packaging and market-fit metric. The player compares the thumbnail, title and icon with the other experiences shown beside it and decides whether to play this one. A low PTR therefore means the game lost that comparison, or the market offers players something they prefer more.
- Oct 12, 2026 measurement change: impressions, clicks and plays began to be measured more reliably on that date, and PTR reads slightly lower afterwards. Today is December 2026, so the change is already in effect. Rules:
  - Split any PTR history at October 12, 2026. Do not describe a drop across that date as a regression until the split has been checked.
  - Compare post-change PTR with post-change PTR only. If the developer only has pre-change figures, say the comparison is approximate.
  - Expect a small, real downward shift in PTR from the measurement change itself, separate from any packaging change.
- PTR tends to dip when impressions grow. New reach usually comes from placements and players who are less targeted, so the share of them who play is lower. Rules:
  - Never read PTR alone. Read it together with the impressions trend for the same window.
  - If impressions grew and PTR fell by a similar proportion, the drop is probably reach, not packaging. Say so, and do not rewrite the thumbnail on that evidence alone.
  - If PTR fell while impressions stayed flat or fell, the cause is more likely packaging or market fit, and the fix belongs to sections 3 to 5 of the diagnostic matrix in section 4.
- The speaker's video describes a game with poor "QPTR and CTR". That was a diagnosis from one person's experience. Treat it as [speaker anecdote], not as a benchmark.

### 2.3 First-play bounce

- The skill reads two early buckets: first plays that end at or under 60 seconds, and first plays that end between 61 and 180 seconds. Use these as working buckets for this skill. Confirm the exact definitions with the developer's dashboard tooltip before quoting them.
- A large share of first plays under 60 seconds means the player left almost at once. Typical causes are a mismatch between the promise and the start, a slow or confusing spawn, a broken first screen, or a join flow that asks for too much.
- A large share in the 61 to 180 second bucket means players tried the game and left before the first reward or first decision. That points to the first minute and the first reward. The route for that is the roblox-first-minute skill.
- Bounce is a promise test as well as an onboarding test. If PTR is high and bounce is high, the packaging worked and the game did not deliver. See the matrix row for high PTR and high bounce.

### 2.4 Retention: D1, play days, playtime

- D1 is the share of new players who return the day after their first visit. Read it from the dashboard's retention view.
- The discovery documentation lists play days per user in the bands D1, D2 to 7 and D8 to 28, and playtime per user, as the most important signals. Co-play days and qualified sessions are listed as important. The skill therefore reads the D2 to 7 band where a "D7" figure is wanted. Do not invent a D7 number the dashboard does not show.
- Retention affects discovery as well as revenue. Weak play days and playtime can reduce Home recommendations even when packaging is fine. A game with excellent PTR and weak retention is likely to lose its Home placement after the first wave of players.
- Retention diagnoses belong to the core loop. Route them to the roblox-core-loop skill and to the file 03-validating-demand-and-execution.md for the execution check.

### 2.5 Acquisition sources and search traffic

- List each source with its share of new players and of impressions. Note any source that appears suddenly, because a sudden change often follows an update, a feature, a trend or a recommendation change.
- Search traffic: ask for the top queries that brought players. Compare them with the title and description. If the top queries are not words in the title or the first 160 characters of the description, the title is not carrying the search.
- Exact-match searches (quoted terms) return experiences that contain those terms. Use them to check whether the game's name and keywords appear in results.

### 2.6 Where to find them

- The skill's reference path is: Creator Dashboard, Analytics, Acquisition, Home Recommendations. Impressions, PTR and first-play bounce are read from the Home Recommendations view. Search and charts sources sit in the same Acquisition area. Confirm each label with the developer, because dashboard menus change and the labels may differ from this path.
- Ask the developer to set the date range explicitly and to paste the date range with each figure.
- Ask the developer for a screenshot or export, not only a verbal summary. A verbal summary is [user] and cannot be checked.

## 3. Data request: what Claude asks for

When the developer's numbers are missing or incomplete, ask for the following list in this order. Do not ask for everything at once if the developer is not ready. Ask for the top items first, then request the rest after the first read.

1. Impressions by source (Home, search, charts) for the last 28 days, and for the 28 days before that, with date ranges.
2. PTR for the same windows, with a note of any update, thumbnail change or title change inside each window.
3. First-play bounce buckets (60 seconds or under, and 61 to 180 seconds) for the same windows.
4. D1, play days per user (D1, D2 to 7, D8 to 28), and playtime per user for the same windows.
5. Acquisition sources and the top search queries.
6. Thumbnail personalization state: how many thumbnails are active, when each was last changed, and how often the experience was restarted or updated.
7. Their own list of the top comparable experiences for their fantasy, with active players, visits, favourites and created or updated dates where visible.

Ask for each item with the reason. A developer who knows why a number is needed gives a more accurate one.

## 4. Reading the numbers: the diagnostic matrix

Use this matrix after the data request is answered. Start at the first row that matches, then check the others, because more than one cause can be present. Each row names the most likely cause, the first check, and the fix reference. Every diagnosis is [inferred] until the developer confirms the check.

| Symptom | Most likely cause | First check | Fix reference |
|---|---|---|---|
| Low impressions, whatever the PTR | Eligibility, uniqueness, missing custom thumbnail, genre or age-rating mismatch, or weak retention signals | Count custom thumbnails (Home recommendations need at least one custom thumbnail, per the 2026 DevForum announcement). Check genre and age rating against the content. Check the D1 and play-day trend. Check that the title and place are not close copies of an existing experience. | 05-metadata-title-thumbnail-icon.md, 07-templates-clones-and-trends.md, roblox-core-loop skill |
| Impressions steady, low PTR | Packaging loses the comparison, or the market is saturated and the game looks like ten others | Put the thumbnail, title and icon beside the top five search results for the core term. Count how many share the same title pattern and thumbnail style. | 05-metadata-title-thumbnail-icon.md, 02-blue-red-purple-oceans.md, 04-mutation-and-meaningful-twists.md |
| High PTR, high first-play bounce | Promise mismatch or clickbait: the packaging promised something the first session does not deliver | Compare the thumbnail and title with the first 10 seconds of play. Check whether every element shown in the thumbnail exists in the game. | 05-metadata-title-thumbnail-icon.md, 03-validating-demand-and-execution.md, roblox-first-minute skill |
| Bounce high, PTR not the issue | First-minute problem: the start is slow, confusing or broken | Read the first-minute flow: spawn, first instruction, first reward, pop-ups on join. | roblox-first-minute skill, 03-validating-demand-and-execution.md |
| Good PTR and acceptable bounce, but weak D1 or play days | Core loop does not bring players back | Check whether the first reward leads to a second reason to play, and whether the loop's most repeated action is rewarding. | roblox-core-loop skill, 04-mutation-and-meaningful-twists.md |
| Good PTR, falling impressions over time | Home placement is shrinking because engagement signals are weakening, or the trend is dying | Check the play-day and playtime trend against the impressions trend. Check the trend lifecycle in 01-supply-demand-and-market-phases.md. | 01-supply-demand-and-market-phases.md, 09-pivot-reposition-relaunch.md |
| Search impressions low, Home impressions acceptable | Title and description do not carry the search terms players use | Compare the top queries with the title and the first 160 characters of the description. Check for version text or irrelevant keywords. | 05-metadata-title-thumbnail-icon.md |
| Impressions grew and PTR fell by a similar proportion | Expected dip from reach growth (see section 2.2) | Confirm the impressions and PTR trend windows. Do not change packaging on this alone. | 08-measuring-market-fit.md (this file) |
| Everything acceptable but impressions do not grow | Crowded genre or a fantasy with weak demand | Check the purple-ocean test: is demand high with weak execution, or is demand flat? | 02-blue-red-purple-oceans.md, 03-validating-demand-and-execution.md |

Rules for using the matrix:

- Do not skip the first check. Many diagnoses change once the first check is done. For example, a missing custom thumbnail explains low Home impressions faster than any analysis of the title.
- Write the diagnosis as a sentence with its evidence labels, for example: "Home impressions are low and a custom thumbnail count shows only the default thumbnail [user]; the Home eligibility requirement is the first fix [inferred]."
- Say when the data cannot distinguish between two causes. Name the extra data that would separate them.

## 5. Thumbnail personalization: reading the results

Thumbnail personalization is a feature that tests up to about five thumbnails and shifts traffic toward the better performers. Read it carefully, because the results are easy to misread.

### 5.1 How it works

- The official description is a multi-armed bandit, not a classic A/B test. The system finds which thumbnail works best for each audience segment and shifts traffic toward it over time.
- Historically the feature optimized for QPTR. Since June 2026 the optimization is for PTR.
- The system now remembers winning thumbnails. A new variant has to beat the remembered winners, not only the current set.

### 5.2 Rules for running and reading a test

- Wait at least seven days, or until the next content update, before changing the thumbnail set. Staff advice in the sources says this window is needed before a winner can be identified.
- Avoid frequent restarts and frequent updates during a test. Staff guidance is that frequent restarts stop the model from identifying winners.
- Include the best existing thumbnail when starting a new test. Without it, the test cannot show whether the new variant beats the current performer.
- Do not declare a winner from a thumbnail with few impressions. A high PTR on a small sample can be luck. Require enough impressions per thumbnail to see a difference before reading the result.
- Read per segment where the dashboard allows it. A thumbnail that wins overall can lose in the segment the developer is trying to reach, and the bandit may give different thumbnails to different segments.
- Every thumbnail in the set must accurately reflect the experience. The official discovery documentation says so directly. A thumbnail that shows something the game does not contain is a policy risk, and staff warn that clickbait thumbnails can trigger low-quality warnings.
- Do not test a thumbnail that copies another game's composition. The speaker's anecdote describes a game whose thumbnail, inspired by a well-known one, performed worse than a fully original thumbnail. That is one case, labelled [speaker anecdote].

### 5.3 Icon and title

- There is no official icon or title A/B test in the sources this skill relies on. Developers have requested one. Do not describe icon or title testing as a built-in feature.
- Test icons and titles with a before/after window instead (section 6).

### 5.4 Reading a result

- Record the start date, the thumbnail set, the impressions per thumbnail, and the PTR per thumbnail for the test window.
- State the result as: which thumbnail led, by how much, on how many impressions, over what window, and whether the lead holds in each segment.
- If no thumbnail clearly leads, say so. Do not invent a winner. Recommend waiting for the next window or changing one variable at a time.

## 6. Before and after protocol for metadata changes

Use this protocol for any change to title, thumbnail, icon, genre, description or age rating. The aim is to separate the effect of the change from the effect of reach, seasonality and content updates.

1. Freeze the baseline. Record the date range of at least seven days before the change. Record impressions by source, PTR, bounce buckets, D1, play days and playtime. Note any content update, restart pattern or other change in that window.
2. Write the change list. Name every field that changes. If more than one field changes at once, say that attribution is limited and that the result is a package result.
3. Write the decision rules before the change. Use section 6.1 as the default.
4. Avoid other changes during the window. No content updates, no feature launches, no new thumbnails in a personalization test unless the test is the change being measured.
5. Wait before reading. Use at least seven days after a thumbnail or packaging change. Allow a few days for genre changes and for new keyword matches in search to show. Do not read the result on day one.
6. Read the after window at the same length as the baseline. Compare the same days of the week where possible, because weekday and weekend players differ.
7. Normalize by impressions. Compare PTR at similar impression levels. Check the October 12, 2026 split if either window crosses it.
8. Decide, and log the decision.
9. Log every change in a change log: date, fields changed, baseline window, result window, decision and evidence label.

### 6.1 Default decision rules

These are the skill's default rules. They are reasoning rules, not published benchmarks. Adjust them only with the developer's explicit agreement and say so.

- If impressions held or grew and PTR held or grew, keep the change.
- If impressions grew and PTR fell by a similar proportion, the change may be fine. Judge it on bounce and retention before deciding.
- If impressions fell after the change and PTR rose, the change may have narrowed reach. Report the trade-off and let the developer choose.
- If impressions held and PTR fell, revert the change or test the alternative.
- If the window is too thin to show a difference, say so and extend the window. Do not guess.
- If bounce or retention worsened after a packaging change, the packaging may have brought in players the game does not hold. Treat that as a promise mismatch and check section 4.

### 6.2 What a good measurement plan contains

- The metric set and the date range for each window.
- The changed fields, listed.
- The decision rules.
- The data the developer will provide and when.
- The planned freeze on other changes during the window.

## 7. Common mistakes

- Reading PTR without impressions. A rise or fall in PTR during a surge of new reach is often not a packaging result.
- Treating the transcript's "QPTR" and "CTR" as current metrics. They are outdated labels. Use PTR.
- Comparing pre-October 12, 2026 PTR with later PTR as if the measurement were unchanged.
- Calling a winner in a thumbnail test after two or three days, or after a restart.
- Changing the thumbnail, title, icon and genre in one week and then attributing the result to one of them.
- Judging retention on a day-one number alone, rather than on the play-day bands.
- Quoting a PTR or bounce benchmark as official. No such benchmark is in the sources.
- Recommending a clickbait thumbnail because it might raise PTR. The discovery guidance warns against it, and the promise mismatch shows up later in bounce.
- Ignoring search traffic because Home looks healthy. Search can fail quietly while Home carries the game.
- Accepting a verbal summary of metrics as evidence. Ask for the screenshot or export.
- Diagnosing packaging from a low PTR when the impressions are too thin to read.

## 8. Output Claude should produce

When this file is applied, the critique and plan contain the following parts.

- Metrics read-out table: metric, value, date range, source, evidence label, and one-line read. Include only figures the developer supplied or the repository supports.
- Data status: which items from the data request are received, which are missing, and what each missing item blocks.
- Oct 12, 2026 note: whether the windows cross the measurement change, and how the comparison is treated.
- Diagnostic matrix result: each matching row, its first check, its result (confirmed, rejected or unverified), and the fix reference.
- Thumbnail test status, if a personalization test is running: set, start date, impressions per thumbnail, lead, and whether the window is long enough to read.
- Measurement plan for each approved change: changed fields, baseline window, result window, decision rules, and the freeze on other changes.
- Requests to the developer: the specific screenshots, exports or confirmations still needed, in priority order.
- Limits: what the data cannot separate, and what would separate it.

Write the metrics read-out and the diagnosis before the change plan. The change plan depends on what the numbers show, so do not propose packaging changes until the matrix has been applied.
