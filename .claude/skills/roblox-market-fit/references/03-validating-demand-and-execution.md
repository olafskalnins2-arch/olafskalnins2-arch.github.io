# Validating demand and execution quality

When to read this: when a game's market position is being judged, when Claude must decide whether a fantasy (the theme a game sells, such as a fishing, airport or firefighter fantasy) has enough player demand, whether its current competitors execute well enough to beat, or where the game sits between a crowded market and an open one.

## 1. The question this file answers

Claude uses this file to answer one question: is there demand for this fantasy that is being served badly enough to leave room for this game? The answer has three parts, and none of them is enough alone.

- Demand: how many players already play games in this fantasy, and how much attention the fantasy gets outside Roblox.
- Supply and saturation: how many games already serve the fantasy, how similar they look and sound, and how recently new entrants have arrived.
- Execution gap: how well the leading games actually play, measured by playing them.

The source transcript gives the speaker's shorthand for the combination: "a purple ocean equals high demand but poor execution" [speaker anecdote]. "Purple ocean" is the speaker's own term, not an academic framework. The framework underneath it is Blue Ocean Strategy (W. Chan Kim and Renee Mauborgne, 2005), which contrasts a red ocean (existing, crowded markets where firms fight over the same customers) with a blue ocean (uncontested market space). The speaker's point is that the best position is often between the two: demand exists, but the incumbents do not deliver it well.

Rules for Claude:

- Never conclude that demand exists from a single number, a single screenshot, or a single game. Use the scorecard in section 4.
- Keep the speaker's terms as labels only. Describe the market by its measured signals, then name the zone.
- Treat the speaker's framework as a hypothesis the developer's own data must test. The speaker's claim that surviving games in a fantasy are the ones that "mutate" is a pattern he observed, not a measured result [speaker anecdote].

### 1.1 Worked examples from the transcript

The source transcript gives four market examples. Use them to see the scorecard at work. They are speaker anecdotes [speaker anecdote] and must be labeled as such. Re-check any figure before using it.

- Airport fantasy [speaker anecdote]. The speaker searches "airport" and finds several similarly named roleplay games, which he reads as high demand with few games executing well. Under the scorecard, this is a demand-high, execution-open reading, and it needs the step 2 and step 4 captures before it counts.
- Firefighter fantasy [speaker anecdote]. The speaker searches "firefighter" and reads one game as dominating, with little else executing well. Under the scorecard, one game holding most of the demand is a concentration result (section 4.1). It is a single-game market, not a broad purple ocean, until the other captures show otherwise.
- Hide or Die [speaker anecdote, attributed to Cole]. Cole looked at the hide-and-seek genre, saw large demand with poor execution, and entered it. The transcript says this took market share. This is the purple-ocean pattern in the speaker's own words: demand first, then the execution gap.
- The fishing fantasy [speaker anecdote]. The speaker says Fisch was first to market, and separately names "Fish It" as probably one of the first. The transcript is inconsistent on which came first, so do not state a first-mover order from it. The speaker's wider point is that generic fishing titles and thumbnails are crowded (for example, "Untitled Fishing Game", "Fish Go", "Catch a Fish", "My Fishing Pier", "My Fishing Tycoon", "Hire a Fisher" in the transcript), and that games with a twist survived more often.

What the examples teach the scorecard:

- A fantasy with many similarly named games is not automatically crowded in the bad sense. Check whether the games executed well (section 4.3) before reading the crowd as a closed market.
- One dominant game in a fantasy is a concentration signal, not a broad demand signal (section 4.1, Concentration row).
- The speaker's read of "poor execution" is a judgment. Replace it with the scores from section 5 before the verdict.

## 2. Evidence labels and what Claude can check

### 2.1 Evidence labels

Put one label on every market claim in the critique:

- [code]: read from the repository (place name, script strings, asset names, README, marketing files, git history).
- [user]: stated or pasted by the developer (screenshots, numbers, descriptions of play sessions).
- [official]: from Roblox documentation or staff posts, quoted or cited. The research notes record these from the Roblox discovery docs and DevForum.
- [observed]: seen by Claude or the developer directly on Roblox, YouTube, TikTok or a similar platform, with the date and time recorded.
- [third-party]: from a public tracker or site that Roblox does not operate. Verify before use.
- [speaker anecdote]: a claim from the source transcript. Unverified; numbers are as spoken.
- [inferred]: Claude's reasoning from other labeled evidence. Name the evidence it rests on.
- [heuristic]: a threshold, weight or rule of thumb from this skill. Not a Roblox fact.

Rule: a number that comes from [speaker anecdote] or [third-party] never appears in the output without its label beside it.

### 2.2 What Claude can and cannot check

Claude often works from the developer's repository and whatever the developer pastes. It may not be able to open Roblox search, Charts or game pages.

- First, check which tools the session actually has, such as web search or a browser. If live browsing works, collect the data in section 3 yourself and label it [observed] with the capture time.
- If live browsing does not work, do not estimate market numbers. Ask the developer for the data in section 2.3 and mark every market claim [inferred] until the data arrives.
- Never present a remembered CCU figure, a remembered rank, or a remembered date for a real game as current. Market data changes daily.

### 2.3 Data to request from the developer

Ask for these in one numbered batch so the developer can answer in one pass. Explain that screenshots show what a player sees, which the developer's own tools may not show.

1. Search screenshots. For the core fantasy term, one screenshot of the plain search results and one of the exact-match search (the term in quotation marks). Show the sort and filter bar in each.
2. Competitor table. For the top 10 to 15 results, the game name, active players as shown on the game page, visits, favorites, created date, updated date, and the time the figure was captured.
3. Competitor thumbnails and titles. A grid screenshot of the top 10 thumbnails and their titles is enough.
4. Charts and genre. A screenshot of any Charts row or genre sort the game appears in or would enter.
5. The developer's own analytics, from the Creator Dashboard, for the last 28 days and for the period before the last change: Home impressions, PTR (play-through rate), first-play bounce rate, D1 retention, play days per user, playtime per user. Use the metric names the dashboard shows. The source transcript says "QPTR" and "CTR". The research notes record that QPTR was removed in June 2026 and PTR is the current metric [official]. Record the discrepancy in the critique.
6. The live title, the first 160 characters of the description, the genre setting, the thumbnails currently uploaded, and the icon.
7. Dates: launch date, and the date of every change to title, thumbnail, genre or core loop.
8. Video and social. The search results for the fantasy on YouTube, TikTok and YouTube Shorts, with view counts and upload dates for the top results.
9. Community. The size of any fan group, Discord, or following the fantasy already has outside Roblox (a show, franchise, hobby, sport or community).
10. Any third-party tracker figures the developer already has, with the tracker name and capture date.

### 2.4 What Claude can read from the repository

- [code] The place name and every title string in scripts, configuration and UI.
- [code] The theme as built: models, UI text, sounds, map layout and asset names. This is the fantasy the game is built around, which can differ from its title.
- [code] The core loop, from the scripts. If the roblox-core-loop skill is available, use its analysis rather than deriving the loop again here.
- [code] Marketing files, README, thumbnail source files and any notes about the audience.
- [code] Git history, if present. The frequency and recency of commits about content show how actively the game is updated. This is [inferred] evidence of update cadence, not of player behavior.

The repository does not show the live title, the player count or the discovery position. Do not infer them from code.

## 3. Research procedure

Run these steps in order. Record every result in the table described in section 4.1, with the capture time beside each row.

### Step 1: Define the fantasy as a search term

- Write the fantasy as the short noun phrase a player would type (for example, "fishing", "airport", "firefighter", "hide and seek"). [heuristic]
- List three to five alternate phrasings: singular and plural, the verb form, and common slang. Examples: "fish" and "fishing", "airplane" and "airport".
- Write the game's one-line promise separately: the action the player takes. The fantasy is the theme; the promise is what the player does with it.

Reason: search matches terms. A fantasy that players call something else returns different results, and the search results are what the player sees. [inferred]

### Step 2: Roblox search, plain and exact-match

- Search the plain term. Record the first page of results: game names, and the number of results if the page shows it.
- Search the exact-match version, with the term in quotation marks. Quotes return experiences whose content contains the terms, so the count shows how many games carry the word in their metadata [official, research notes]. Record the count and the names of the top results.
- Search each alternate phrasing the same way.
- Search the term together with a descriptive word for the game's twist. Record whether the developer's game appears and at what position. Do not record a precise rank when personalized results make it uncertain; write "not on the first page" instead. [heuristic]
- Note the search suggestions that appear as the term is typed. Many suggestions that repeat the term with the same template word (for example "tycoon" or "simulator") show a crowded naming pattern. [heuristic]

Caution: Roblox staff say search ranking weighs how well a title matches the query together with how users engage with that query, and that a new title match can take several days to surface for a new keyword [official, research notes]. A missing result is a finding about the current state, not a permanent verdict.

### Step 3: Charts and genre sorts

- Identify the genre the game uses, or would use, and open the matching genre sort or Charts row if one exists.
- Record the top 20 games in that sort: active players and created date for each.
- Count games created in the last six months that sit in the top 20. Recent entrants there show the category still accepts new games. [heuristic]
- Genre changes take a few days to show in discovery systems [official, research notes]. Re-check after a change before drawing a conclusion.

### Step 4: Game pages

For each competitor found in steps 2 and 3, open its game page and record:

- Active players: the current snapshot. It is a single moment, not an average. Record the capture time and, if the decision is close, capture a second time at a different time of day. [heuristic]
- Visits, as shown.
- Favorites, as shown.
- Created date and updated date.
- The first 160 characters of the description, the genre, and whether it uses a custom thumbnail set.

Derived figures, all [heuristic]:

- Favorites per visit: a rough proxy for how many players bookmarked the game after trying it. Compare only games of similar age, because older games accumulate visits. Do not use it as a ranking.
- Updated date: a game with high active players and an update within the last month shows active development. A game with no update in more than a year and strong active players shows that its content is not the only reason it holds players, which is useful evidence about the market.
- Created date: a game created in the last six months with rising active players is evidence that new entrants can still succeed in this fantasy. A game created in the last six months with few active players, sitting among many similar titles, is evidence of crowding.

### Step 5: Video and social interest

- Search YouTube for the fantasy plus "Roblox". Record the number of videos about playing a Roblox game in this fantasy uploaded in the last 90 days, and the view counts of the top results by views and by date. The 90-day window is a [heuristic].
- Search TikTok and YouTube Shorts the same way. Record the counts or hashtag totals the platform shows, with the capture date. Platforms change what they display, so record only what is visible.
- Count only videos about Roblox games in the fantasy. Exclude real-world uses of the word (a real airport, a real fishing channel, a film).
- Interpret by source spread. Many videos from many channels in the last three months indicates current interest. A few videos from one large channel indicates one creator's interest, not market demand. [heuristic]

### Step 6: Third-party public trackers

Public sites exist that track Roblox game statistics. The research notes name RoMonitor-type sites and Rolearn as examples [third-party]. Use them only to cross-check.

- Label every figure [third-party], with the site name and the capture date.
- Compare the figure with the game page captured in step 4. If they differ by more than normal snapshot variation, report the disagreement and use the game page.
- Do not use a tracker's historical chart as proof of a trend without the developer's own analytics or a matching series from the game pages.

### Step 7: The "Creator Exchange" step

The source transcript says to "type the fantasy into Creator Exchange" and look at what is there [speaker anecdote]. The research notes found no official Roblox tool by that name. The speaker most likely means Roblox search, or a third-party site [inferred].

- Do not describe Creator Exchange as a Roblox feature in the critique. Write: "The speaker's Creator Exchange step; read here as Roblox search. No official Roblox tool of that name was found."
- If the developer names a tool by that name, ask for its provider and a screenshot. Label the data [user] and [third-party] until it is verified.
- Carry on with steps 2 to 6 whatever the answer. The scorecard does not depend on the name of the tool.

### Step 8: Stop when the scorecard can be filled

Stop when each cell in section 4 can be filled with labeled data, not when every step is complete. Keep the table with the capture time on each row. Market figures go stale quickly, so a capture older than the developer's last change should be re-captured before a final verdict.

## 4. The Market Scorecard

The scorecard has three blocks: demand signals, supply and saturation, and execution gap. Fill each cell with a figure from section 3 or from developer data, label it, and then read the verdict matrix in section 4.4.

All thresholds in this section are starting heuristics [heuristic]. They are not Roblox facts. Two rules govern them:

- Compare the fantasy with other fantasies the developer checks, and with the same fantasy at a different time. The absolute number matters less than the comparison.
- If a threshold is clearly wrong for the developer's scale, for example a game with a small genuine audience measured against large titles, say so in the critique and adjust the reading.

### 4.1 Demand signals

| Signal | How to measure | Starting heuristic (weak / moderate / strong) |
|---|---|---|
| Sum of active players of the top N results | N = 10 from the plain search. Add the snapshot counts from step 4. | under 2,000 / 2,000 to 15,000 / over 15,000 |
| Games above a threshold | Count games in the top 20 of steps 2 and 3 whose active players exceed X. Use X = 1,000 as a starting point. | under 3 / 3 to 8 / over 8 |
| Concentration | Active players of the largest game divided by the sum from the row above. | Over 0.6 means one game holds most of the demand. Report it as concentrated, not as broad demand. |
| Search suggestions | Number of suggestions that contain the term, as the search box shows them. | under 3 / 3 to 6 / over 6 |
| Video interest | Roblox-specific videos in the last 90 days, from distinct channels, across YouTube and Shorts. | under 5 / 5 to 20 / over 20 |
| Outside fan base | Size of an existing franchise, community or hobby following for the fantasy, measured on its own platform. | none found / moderate / large |

Notes on this block:

- Summing active players is a crude demand measure. It counts the same player once for each game they are in, and it is dominated by the largest games. Report the sum together with the concentration figure.
- A high sum with high concentration means one game is the market. That is a sign of a single hit, not a broad fantasy.
- The speaker's examples are useful for scale only: "Don't Steal the Bobo" is cited at about 9.5K active players at recording, and the clones it followed are cited at 31, 112 and 712 [speaker anecdote]. These numbers are not calibration data. Do not use them as thresholds.

### 4.2 Supply and saturation

| Signal | How to measure | Starting heuristic |
|---|---|---|
| Near-identical titles | Count titles in the top 20 that follow the same pattern: same template words, same sentence shape, same noun. | 0 to 2 low / 3 to 5 medium / 6 or more saturated |
| Thumbnail sameness | Count thumbnails in the top 10 that share a composition: same character or prop type, same layout, same text placement. | 0 to 2 / 3 to 5 / 6 or more |
| Recency of new entrants | Count games in the top 50 created within the last six months. | under 3 / 3 to 8 / over 8 |
| Naming template | Whether the top titles share a template ("Don't X the Y", "X Tycoon", "Steal a X"). | Yes means template saturation. |
| Survival of early entrants | Of games created in the earliest visible wave of the trend, how many still have meaningful active players now. | Record the ratio. No threshold. |

Reading the block:

- Many new entrants with low active players means a crowded market, not a dead one. The entrants are copies that did not separate from the others.
- Many new entrants with a few games above the threshold in section 4.1 means active competition with room for a clear differentiator.
- The speaker's pattern is that copies of one template fell to low numbers while games that changed their title and thumbnail kept players [speaker anecdote]. Test this against the developer's data. Do not accept it as proof.

### 4.3 Execution gap

Play the top five competitors by active players, using the checklist in section 5. Score each game from 1 to 5 on each criterion, where 1 is poor, 3 is typical for the genre, and 5 is excellent for the genre:

| Criterion | What to score |
|---|---|
| Rate polish | How the repeated core action feels: response time, feedback, sound, animation, and whether the reward arrives at the right moment. |
| Mobile performance | Play with touch controls, or ask for a mobile recording. Score frame stability, control size, UI readability and load time. Roblox staff figures in the research notes put about 80% of users on mobile (Roblox 2024 annual report) [official]. |
| Onboarding | Time to the first meaningful action, and whether the first minute explains the core verb. Detailed diagnosis belongs to the roblox-first-minute skill. |
| Depth | The number of distinct decisions the player meets by minute 15, and whether each one changes the outcome. |
| Updates | The updated date from step 4, the visible update cadence, and whether the game responds to its own players (changelog, social posts, visible fixes). |

Execution gap = 5 minus the average score across the top five. The gap is open when:

- the average of the top five is 2.5 or lower, and
- no single game among the top five scores above 3 on the sum of its five criteria, divided by five.

Both are [heuristic]. Treat a closed gap as a real signal that entering this fantasy needs a clear differentiator, not a sign that the fantasy is dead.

### 4.4 Verdict matrix

Combine the three blocks into one zone. Zones are interpretations [heuristic], and each verdict must name the evidence behind it.

| Demand | Saturation | Execution gap | Zone and reading |
|---|---|---|---|
| Strong | Low | Any | Blue ocean with demand. The market is open. Check the first-mover risk: pioneers face higher uncertainty and followers can learn from their mistakes (Lieberman and Montgomery, 1988 and later revisions). Demand must still be confirmed by the developer's own analytics. |
| Strong | High | Open | Purple ocean. The target zone. Enter with a meaningful twist (file 04). |
| Strong | High | Closed | Red ocean with a strong incumbent. Enter only with a twist that promises something the incumbents do not, or with a different audience. |
| Weak | Low | Any | Unproven. The fantasy may be empty. Do not proceed on this evidence alone. The developer needs a cheap test of interest, such as a video or a playtest with a limited audience. |
| Weak | High | Any | Crowded and thin. Change the fantasy or the audience. |

## 5. Playing competitors critically

Claude cannot play a Roblox game from the repository. Ask the developer to play the top five by active players, plus any rival the developer names, and report using this checklist. If the developer provides a recording, use it. Label every score [user] or [observed].

Answer each item in one or two sentences, with evidence:

1. First 60 seconds. What does the game promise on the first screen? Does it match the title and the thumbnail?
2. Core verb. Name the one action the player repeats most. How many seconds pass between repetitions?
3. Feedback. Does the action feel good? Note sound, visual response and the timing of the reward.
4. Reward curve. How long until the first meaningful reward? How long until the second? Is the gap growing or shrinking?
5. Decisions. How many real decisions does a player make in 15 minutes? Which ones change the outcome?
6. Friction. What stops or slows the player: loading, menus, prompts, grinding, locked content, bugs?
7. Mobile. Play with touch controls, or check a mobile recording. Note small UI, control problems and frame drops.
8. Social. Is there a reason to play with someone: chat, groups, trading, competition, shared goals?
9. Return reason. What brings the player back tomorrow: daily rewards, unlocks, seasons, updates?
10. Updates. What changed since launch, visible in the game itself and matching the updated date?
11. Weak spots. List the three flaws you could fix most easily.
12. Strengths worth keeping. List two. Then state whether copying them would make the developer's game a clone.

Rules:

- Record the device, the time of each session, and the play length. Never give a score without at least 10 minutes of play. A shorter session is marked [partial].
- Play the game as a new player would. Do not use an account that has already unlocked everything.
- Score the game against the genre, not against your own preferences.
- Name specific gaps, such as "the first catch takes 4 minutes" or "the controls cover a third of the screen on a phone." Vague gaps ("needs more polish") cannot become plan items.

Why this matters: the execution gap is what the purple ocean is measured in. The speaker advises to "play some of the games and see how you could make something ten times better" [speaker anecdote]. The checklist turns that advice into named, testable gaps that the change plan can target.

## 6. Cole's checklist item, expanded into tests

The source transcript quotes the second item on Cole's checklist as: "is this idea clickable, relatable, or does it already have a passionate fan base?" [speaker anecdote]. Treat it as three separate tests. Each test has a pass or fail result with evidence. The critique reports all three, even when the answer is fail.

### 6.1 Clickable

Test:

1. Show the title and the strongest thumbnail to five people who have not seen the game. Show it for about one second, then hide it.
2. Ask each person to name the fantasy and the core action.
3. Count the correct answers.

Pass: at least three of five name both the fantasy and the action correctly. [heuristic]

Also check:

- Does one element on the thumbnail do the work alone (a strong character, an unusual setting, a clear action)?
- Does the thumbnail match the game's first screen? A mismatch is a promise failure, covered in file 04.
- Does the thumbnail or title use any element that could read as misleading? Roblox's official guidance says thumbnails must accurately reflect the experience, and the Rules of Conduct prohibit deceptive or misleading metadata used to drive discovery [official, research notes]. Clickable is not a reason to break these rules.

### 6.2 Relatable

Test: complete this sentence for the developer's game, then for each of the top five competitors:

"I play this when I want to ______, which I cannot do anywhere else on Roblox."

Pass: the sentence names an activity a player already does or wants to do (not only a theme), and it differs from the competitors' sentences.

Fail: the sentence fits every game in the top ten equally well, or it describes only the theme.

The speaker's example: Emergency Roleplay is reportedly played by adult first responders, who role-play a job they hold. He reports this secondhand, from a friend at a large gaming company [speaker anecdote]. The lesson, which Claude may use as a hypothesis, is that an audience that feels unserved elsewhere can be a blue ocean even inside a crowded platform. The jobs-to-be-done framing (Clayton Christensen) makes the same point: people "hire" a product to do a specific job, so a game that does a job for a specific group can have less competition than the fantasy label suggests [inferred].

Do not generalize the audience from this single anecdote. Ask the developer for their own player data by age group, if the dashboard provides it, and label any age claim as [user] or [inferred].

### 6.3 Passionate fan base

Test: look for evidence that people care about the fantasy beyond this game.

Measures:

- A franchise, show, sport, hobby or community with its own audience, measured on its own platform.
- Fan content: fan art, wiki pages, fan groups, community servers. Count and date them.
- Repeat play: favorites per visit and updated dates of the competitors (step 4), and the developer's D7 retention or playtime per user, if known.
- Complaint pattern: sample 20 public comments or posts about the top competitors, where the platform shows them. Record what players ask for that is missing. A consistent unmet request is a fan-base signal and a design target [heuristic].

Pass: at least two independent signals outside Roblox, or a clear, repeated complaint in the competitors' community that the game could answer.

Fail: the fantasy exists only inside Roblox games, and no one outside them asks for it.

### 6.4 Reading the three tests

- Two or three passes: strong. The fantasy has an audience that is either visible or unserved. Proceed to the scorecard.
- One pass: a twist is needed. Use the pass as the axis of the twist: a clickable fantasy needs a stronger promise, a relatable one needs a sharper job, a fan base needs content the fans already ask for.
- No passes: the fantasy may have no demand the game can reach. Report this directly to the developer, with the evidence, and do not write the change plan on this fantasy until the developer decides to continue.

## 7. Interpretation rules

These rules govern how Claude reads the scorecard and the tests.

- R1. No verdict from one metric. A verdict needs at least one demand reading, one saturation reading and one execution reading.
- R2. Snapshot discipline. Active players change through the day. Compare captures taken at similar local times, and state the time zone. A single capture is a snapshot, not a trend.
- R3. Separate the packaging problem from the market problem. The developer's analytics help here. Home impressions and clicks reflect packaging (thumbnail, title, icon) and the place's visibility. First-play bounce and D1 reflect what happens after the click, which is the experience and its promise. The research notes describe PTR as mainly packaging plus market fit: whether a player wants this game more than the alternatives shown beside it [official, research notes].
- R4. PTR caveat. The research notes record that from October 12, 2026, impressions, clicks and plays are measured more reliably, and PTR reads slightly lower as a result. PTR also tends to dip when impressions grow. Compare PTR only within the same measurement period, and name the change when the period spans it.
- R5. Survivors over launches. A game that holds players for six months is stronger evidence of demand than a launch spike. [heuristic]
- R6. Age adjustment. Older games have more visits. Compare new entrants with new entrants, and old games with old games.
- R7. Concentrated demand is not broad demand. Report the concentration figure with every demand sum.
- R8. A missing result is not zero. A search that does not show the developer's game, or a fantasy with few results, may reflect ranking, personalization or a narrow term. Re-test with alternate phrasings before concluding.
- R9. Speaker claims are hypotheses. The claim that mutated games survive more than copies is useful to test. It is not a finding.
- R10. Date every finding. Discovery systems change, and staff have said that recommendation and search changes can take days to show. State the capture date next to each number.
- R11. Do not turn a link into a verdict. A third-party tracker, a video or a comment supports a finding; it does not establish one alone.

Where designers disagree, use the default and the deviation rule:

- Blue ocean versus purple ocean. Some argue that the first mover in a category sets the standard and collects the market share; the research notes cite first-mover advantage with its conditions, and also note that pioneers face higher uncertainty and that followers can learn from them. Default: aim for the purple zone (strong demand, open execution). If the scorecard reads blue with strong demand, enter quickly and plan for copies. Deviate toward being first when the developer has a distinctive asset that copies cannot easily reproduce, such as a licensed property or an audience they already own. Deviate away from entering when the developer has no clear execution advantage over a game they would be copying.
- Packaging first or game first. The speaker argues that the thumbnail and title drive most of the problem [speaker anecdote]. Roblox's guidance stresses that metadata must accurately reflect the game [official]. Default: align the promise first (the title and thumbnail match the first minute), then improve the packaging. Deviate toward packaging work when the first-minute experience is already well matched and PTR is low while impressions are healthy.
- Trend-following. The speaker advises against templates and cites Roblox's guidance on repetitive titles and images [speaker anecdote, official]. Some developers argue that fast copies can still earn money. The research notes do not settle this. Default: do not clone a template. Deviate only when the developer has a real twist (file 04) and can show it in the title, the thumbnail and the first minute.

## 8. Common mistakes

- Treating the speaker's CCU figures, rankings or dates as current facts.
- Reading one screenshot as a market.
- Counting real-world uses of a word (an actual airport, a real fishing channel) as Roblox interest.
- Treating a missing search result as zero demand.
- Using a third-party tracker figure without checking it against the game page.
- Describing "Creator Exchange" as an official Roblox tool.
- Mixing up PTR, QPTR and CTR, or quoting a metric name the dashboard no longer shows.
- Leaving out the capture time on a figure that will go stale.
- Giving an execution score after a few minutes of play.
- Deciding who the audience is from one anecdote.
- Recommending more thumbnail testing when first-play bounce shows the game does not match its promise.
- Reading a high sum of active players as broad demand when one game holds most of it.
- Scoring a fantasy as blue ocean because it has few games, when the search returns few games because the term is unusual.

## 9. Output Claude should produce

When applying this file, the critique includes the following, in this order:

1. Evidence table. For each competitor: name, active players, visits, favorites, created date, updated date, capture time, and the evidence label.
2. Filled scorecard. Sections 4.1 to 4.3 completed, with each cell labeled, followed by the verdict zone from section 4.4 and the evidence behind it.
3. Three short readings, one each for demand, saturation and execution. Each names the strongest evidence and the weakest.
4. Cole's checklist results. Clickable, relatable and fan base, each with pass or fail, the test used, and the evidence.
5. Missing data. The items from section 2.3 that are still missing, grouped into those that block the verdict and those that only sharpen it.
6. Numbered plan items for each gap. Examples: "Play the top five on mobile and score them," "Ask the developer for the dashboard metrics for the last 28 days," "Test the fantasy with a five-person clickability check," or "Enter with a twist (see file 04)."
7. Verdict statement. Blue, purple or red ocean, with a confidence level marked [heuristic] and the reasons in one paragraph.
8. Discrepancies. Any conflict between sources: for example, the transcript's QPTR against the current PTR metric, or a speaker's claim against a research note.
