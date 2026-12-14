# Demand signals and scoring: making "done outside Roblox and worked" measurable

When to read this: when an idea has an off-platform signal and Claude must say how strong the demand is; when the developer asks which of two or more ideas has better evidence; when Claude ranks the candidates in the Idea Log (01, section 7); when someone says an idea "worked somewhere else" and the claim needs checking. Read 01-idea-sources-off-platform.md first for where the signals come from. Read roblox-market-fit's 15-off-platform-demand-signals.md for how to read each platform's numbers, and its section 9 for the porting scorecard. This file uses those as inputs. It does not repeat them.

---

## 1. What this file does and does not do

Cole's first checklist item, as the speaker reports it, is "has this game idea been done outside of Roblox before, and worked?" [speaker anecdote]. The speaker adds that "worked" is the caveat. This file does four things with that item.

1. It defines "worked" as a measurable level (section 2), so that two people can agree on what they are looking at.
2. It describes each kind of signal, how to record it, which measure to prefer, and how it misleads (section 3 and section 4).
3. It sets out an Idea Demand Score (section 8), a labelled heuristic from 0 to 100 used to rank candidates. It is a ranking aid, not a prediction.
4. It adds the Roblox-side check and the access-gap test (sections 6 and 7), which connect the off-platform evidence to the Roblox market.

It does not do these things:

- It does not replace roblox-market-fit 15, section 9. That scorecard (S1 to S8) decides whether one port is worth considering. The Idea Demand Score ranks original ideas and inspired ideas against each other. Section 8 shows how the two relate.
- It does not judge whether the game will be fun, whether the team can build it, or whether the core loop is sound. Those are the jobs of 03, 06 and 07, and of the roblox-core-loop skill.
- It does not predict success. None of the weights below is validated. No source gives a base rate of how often an off-platform signal becomes a Roblox hit, and Claude must not state one (section 10).

---

## 2. Defining "worked"

The talk does not define "worked" [speaker anecdote]. Without a definition, any game with a big number counts as having worked. Claude must state the level an idea reaches and the evidence for it. Use this ladder.

| Level | Name | What the evidence looks like | What it means |
|---|---|---|---|
| 0 | Existed | The game was published, or a prototype was listed, with no usable counts | The idea was built. It says nothing about demand. |
| 1 | Got attention | Plays, views or votes at or near launch, one capture or a total only | Early interest. It may be paid, promoted or a single spike. |
| 2 | Sustained | Counts still rising across three or more months, or steady active players, with recent comments | The loop held interest beyond the first wave. |
| 3 | Recurring | Later creators keep covering it, comment demand continues across years, or other developers have made versions | Demand came back after the first wave. |
| 4 | Measured retention or revenue | Platform-shown active players over months, or verified retention or sales from the developer | Players stayed, or paid. This is rare for off-platform games, and where a developer has it, it must be labelled [user] with a source. |

Rules for the ladder:

- **"Worked" means Level 2 on a recent window.** Level 1 is attention. Level 0 is only a build. A game that reached Level 1 years ago and has no recent activity has not "worked" in the sense the speaker means, unless it reached Level 2 or 3 at some point.
- **Level 3 strengthens the case, Level 4 settles it.** Most off-platform evidence will be Level 1 to 3. Level 4 is the best evidence and the least often visible.
- **State the level and its evidence.** A critique that says "this worked" without a level is not acceptable. Say "Level 2, evidence: two dated captures three months apart showing growth, labelled [user]."
- **Do not raise the level from the outcome.** Do not decide a game "worked" because a Roblox version is successful, and then cite that success as the evidence. The off-platform level must be set from the off-platform evidence alone.

---

## 3. Signal types

Each signal below has five parts: what to record, the preferred measure, the conservative measure, what it tells you, and how it misleads. Section 4 gives the detection tests for the misleading patterns.

### 3.1 Plays, ratings and votes

**Record.** The play count and its label as shown; the vote count; the rating average; the rating count; the capture date and time; the page URL.

**Preferred measure: the change between dated captures.** A single total is a history, not a rate. A total cannot tell you whether the game is still gaining players. Two captures can. Take the snapshot: capture the same page at the same interval, for example once a week, and record each reading in the Idea Log. The recent rate is the difference between captures divided by the time between them. Report it per week and state the sample period.

**Conservative measure for comparison: the lower bound of the Wilson score interval on the positive share.** When two items have different vote counts, comparing their average ratings is misleading. A 4.8 average from 12 votes is weaker evidence than a 4.5 average from 12,000 votes. The Wilson lower bound is a known method for ranking items by a positive-share rating, and it penalises small samples. Use it to compare items; do not present it as a rating the platform shows.

**What it tells you.** Attention and, over time, sustained interest on the platform where the game sits. It is evidence about people who play or rate on that platform.

**How it misleads.** Bundles, free weekends, sales, portal featuring, paid promotion, all-time totals, and bots (section 4.1). A count that rose after a sale is not organic interest in the loop.

### 3.2 Downloads and installs

**Record.** The download band or count as the store shows it; the store; the capture date; the category.

**Preferred measure.** The lower bound of the band, used as the value to score. A band such as "1M+" means the true number is at least that. Use the midpoint only when two dated captures show the band moving, and state that you used the midpoint.

**Conservative measure.** The lower bound, always, in the score. The score is then a floor, not an estimate.

**What it tells you.** That many people installed the game. On a phone store, an install is a stronger commitment than a page view.

**How it misleads.** Paid acquisition; reinstalls counted again; bundles and pre-installs; a band whose lower bound is far below the true figure for a large game. Install counts also do not show whether players stayed. Pair them with the review text and the chart persistence (section 3.8).

### 3.3 Reviews: count and score

**Record.** The review count; the average score; the count of reviews in the last 30 or 90 days if the store shows dates; a sample of the most recent 30 reviews with their dates.

**Preferred measure.** The count of recent reviews, and the text of the recent sample. The text carries the signal. Read it for control complaints, session-length comments and lines such as "I can't stop," using the reading rules in roblox-market-fit 15, section 3.7.

**Conservative measure.** The Wilson lower bound on the positive share, for comparison with other items.

**What it tells you.** Whether players who chose to review were satisfied, and in what way. The text tells you what they value, which is often more useful than the number.

**How it misleads.** Incentivised reviews, review campaigns, and removals by the store. A high average on a small count is weak. A game with 30 reviews and a 4.9 average is a small, possibly self-selected group, not a demand signal. Score it at the small-sample level (B1 in section 8 will be low).

### 3.4 Creator videos: views, distinct creators and recency

**Record.** For each video: the channel, the upload date, the views as shown, the capture date, and whether the video is about the loop rather than a real-world activity or a different game. Exclude the developer's own videos from the signal and list them separately.

**Preferred measures.** Three numbers, which together form a Creator Coverage Profile:

1. **Distinct creators in the last 90 days (D90).** The number of different channels that posted a video about the loop in the 90 days before the capture date. Count channels, not videos. This is the rule in roblox-market-fit 15, section 3.3.
2. **Concentration.** The share of the window's views held by the single largest video. Sum views only across the dated videos in the window you state.
3. **Recency share.** The share of the window's views on videos uploaded in the last 90 days. A high recency share on an old fantasy means the coverage is current. A low one means the coverage has moved on.

**Reading the profile [heuristic].**
- D90 of 6 or more, concentration below 40 percent: broad coverage.
- D90 of 2 to 5, or concentration of 40 to 60 percent: some breadth, with one video doing a lot of the work.
- D90 of 0 or 1, or concentration above 60 percent: one-video demand. Score it as one source until other channels show interest.

These thresholds are a judgement, not a measured boundary. Record them with the profile and use the same ones for every candidate in one comparison.

**Conservative measure.** Use D90 and concentration together. Do not use total views alone.

**What it tells you.** Creators are choosing to cover the loop, which suggests the loop is worth watching. Distinct creators show that the interest is not one person's.

**How it misleads.** One viral video; old uploads that keep accruing views; sponsored content; reaction videos (roblox-market-fit 15, section 3.3). A video that is about a real-world activity (an actual airport) is not about a game.

### 3.5 Comment-section demand phrases

**Record.** The video, its channel and date; the number of comments sampled; the number of distinct commenters who used a demand phrase; the phrase class (access, platform, wish, replay); the sample period.

**Procedure.** For each video in the set, take the top 50 comments by likes and the newest 50. Use at least three videos from at least three different channels. Classify each comment into one of four classes. A comment can be in only one class; use the first that fits.

- **Access.** Says the viewer cannot get the game. Examples: "I don't have a PC," "no console," "can't afford it," "my parents won't buy it."
- **Platform.** Asks for the game on another device or platform. Examples: "is there a mobile version," "is this on Roblox," "make a phone version."
- **Wish.** States a desire to play it. Examples: "I wish I could play this," "someone make this," "please make this."
- **Replay.** Says the viewer returns to the loop. Examples: "I can't stop," "I keep coming back to this," "played for hours."

The speaker's example, "Where can I play this game? I don't have a PC. I wish I could play this game," would be counted in two classes: access and wish. Count it once, under access, and note that it also contains a wish. Record the rule you used.

**Measure: the demand rate.** Count distinct commenters with a demand phrase, and divide by the number of comments sampled. Report the rate per class, the sample size and the sample period. A rate built on fewer than about 100 sampled comments is a weak measure. Say so.

**Conservative measure.** Use the count of distinct channels with at least one demand comment in each class, not the total of comments.

**What it tells you.** The audience is asking for the loop, and for which kind of access. The access class is the input to the access-gap test (section 6).

**How it misleads.** Bot or spam comments, which often repeat the same words (check for identical text); jokes and copy-pasted lines; comments by the creator's alternate accounts; fan fiction; a top-50 sample that reads only the oldest and most liked comments. Sample the newest comments as well, because a top sample is biased toward older videos.

### 3.6 Search interest

**Record.** The search term or terms, the region, the time window, the category, the exact query string, the capture date, and the series as shown.

**Preferred measure.** The direction and timing of interest within one query. Google Trends values are scaled within each query, so compare terms only inside the same query. Put the fantasy term and the fantasy term with "roblox" in one query, and compare their series. The value of "roblox" next to the fantasy shows whether the search is for the game. Do not divide one query's value by another query's value; the scales are not shared.

**Conservative measure.** Direction only, over at least twelve months, with the seasonal pattern noted. A spike in the last week is a spike.

**What it tells you.** Whether people are searching for the fantasy, and whether the search is rising or falling. It says nothing about play.

**How it misleads.** An ambiguous term (an airport, a real one, shares the word with an airport game); a news item; a single creator's video; a term with two meanings. Read 15, section 3.5.

### 3.7 Community size and activity

**Record.** The community's name and where it lives; the member count; the number of posts and replies in the last 30 days; the number of distinct active posters in the same 30 days; whether the community is run by the developer.

**Preferred measure.** Distinct active posters in the last 30 days. Members are a weak number, because they include inactive accounts. The rule is in roblox-market-fit 15, section 3.6.

**Conservative measure.** Exclude any community that the developer runs or that exists to advertise a game. Mark it [user] instead, and do not count it as independent.

**What it tells you.** Whether a group of people discusses the fantasy in enough detail to suggest a playing audience.

**How it misleads.** Large member counts with few posts; communities built around a single announcement; the franchise rather than the loop.

### 3.8 Chart persistence

**Record.** The chart name, the category, the country, the rank at each capture, and the capture date.

**Preferred measure.** Persistence: the number of consecutive weeks in the top N of the chart. A single peak is a spike. Several weeks in the same band is persistence.

**Conservative measure.** Require at least four weekly captures before you read persistence. With fewer, say "one reading," and do not score persistence.

**What it tells you.** That a loop held a place among its competitors on a phone store for a period. Among signals in this file, chart persistence is the closest to a measure of sustained engagement on a phone, which matters for the touch test (roblox-market-fit 15, section 5, Q1).

**How it misleads.** Paid acquisition; a category with few competitors; a single publisher dominating the category; a top-grossing chart, which measures spending rather than play (01, section 4.8).

---

## 4. How each signal misleads: detection tests

Apply these tests before a signal goes into the score. Each test gives a result you can record. A failed test lowers the signal's weight or removes it, and the reason goes in the log.

### 4.1 Bots and inflated engagement

Tests, any one of which is a warning:
- **A step change with no dated cause.** A count jumps by a large amount in one capture interval, and no update, press item, creator video or sale is dated in the same period.
- **Comments far below peers.** The ratio of comments to views is much lower than in similar games from the same platform. Compare with at least three peers.
- **Repeated comment text.** Several comments from different accounts use the same words, or the same sentence structure, in a short time.
- **Rating bursts with no text.** A run of top ratings arrives without written reviews, in a short period.
- **Hidden or removed counts.** The platform has stopped showing a count, or the count has changed its label. Note the change; do not read the old and new counts as one series.

Action: exclude the affected capture interval from the rate, record the reason, and mark the signal's verification level (02, section 8, A2) as lower.

### 4.2 One viral video

Test: the concentration test from section 3.4. If the largest video holds more than 60 percent of the window's views, treat the whole creator signal as one source for scoring. Set B2 to 0 (section 8). Keep the other numbers in the log, because they show what the coverage would be if the video were removed.

### 4.3 Old data

Test: the half-life check. Look at the activity in the last 90 days. If there is none, the count is historical. Say so in the record. If the platform shows only an all-time total, you cannot read recency from it, and you must take a snapshot before you can score C1 (section 8) above the lowest value.

### 4.4 Adult-only audience

Tests:
- **The source's own maturity.** If the game is rated for adults, or its content is adult, the audience that produced the signal is adult by default. Record the label as shown.
- **The platform's age information.** Most platforms show limited age information. Where it is shown, record it. Where it is not, the test is inconclusive; say so.
- **Content in the comments.** Comments that mention the viewer's age or school are a weak indicator of a young audience. Mark any age read from comments as [inferred], and do not use it as a count of children.

Action: check the fit against roblox-market-fit 15, section 5, Q2, and 05 for the rework. An adult-only signal scores 0 for D2 (section 8). It can still inform the fantasy; it cannot carry the age argument.

### 4.5 Platform-specific appeal

Test: "If this loop were played on a phone with one thumb, would the comments still say the same thing?" In practice, count the comments that mention keyboard, mouse, controller, aim, graphics settings, frame rate, or specific key binds. If these comments make up most of the demand-class comments, the appeal is probably the platform, not the loop.

Action: run Q1 in roblox-market-fit 15, section 5. A loop whose appeal depends on the platform does not transfer as it stands. The score cap in section 8 applies if Q1 fails.

### 4.6 Access confounds: the Flash case

Test: is the game still playable on the devices its audience uses? A game that no longer runs in a modern browser, or that has been removed from a store, cannot gain plays. A fall in plays after that point is evidence of an access problem, not a fall in interest. Record the date the access changed, and read the counts before and after it separately.

This is the most important test in this file for the legacy lineage (01, section 4.7). Do not read the decline of an old Flash game as a loss of demand until the access test is done.

---

## 5. Signal age: reading old demand

The age of a signal is the time between its capture date and the date you are reading it. Use the capture date, not the upload or publication date, because a page can be captured years after the thing it describes.

| Age of the signal | Reading | What to check |
|---|---|---|
| Under 6 months | Current. It can be scored as recent. | Whether it is a spike (check C1 and C2). |
| 6 to 24 months | Recent-to-middling. Use it, with its trend. | Whether there are two or more dated captures showing direction. |
| 2 to 5 years | Historical. It shows past interest and the loop's history. | Whether activity continues, and whether later games in the fantasy have done well. |
| Over 5 years | Legacy. It is evidence of an old attachment, not of a current audience. | Whether the access test (4.6) explains the decline, and whether the audience is still reachable. |

### 5.1 The decision matrix for old demand

"Old demand with no modern version" is the speaker's opening for a gap [speaker anecdote, section 4.7 of 01]. That claim has two possible readings, and the matrix sorts them out. Read each row only after running the search for a modern version, dated, on the platforms the audience uses.

| Past peak | Recent activity (comments, videos, plays) | Modern version exists and does well | Access to the original still blocked | Reading |
|---|---|---|---|---|
| High | Present | No | Any | **Dormant demand, candidate gap.** Test it. |
| High | Absent | No | Yes | **Access loss.** Demand may remain. Run the access-gap test (section 6). |
| High | Absent | Yes | Any | **Covered or dead.** The fantasy is served by a newer game. Check the newer game before anything else. |
| High | Absent | No | No | **Likely dead.** The audience has left, or the loop has aged. Do not build from this alone. |

"Dormant demand" and "dead" look the same on an all-time total. They differ on recent activity, and that is why section 3.1 asks for snapshots.

---

## 6. The access gap

### 6.1 Definition

An access gap is an audience that wants a loop but cannot obtain or run the original. Barriers include:

- no PC or console;
- no payment method or gift code, or a price the audience cannot pay;
- a platform that no longer runs the original (4.6);
- a region where the original is not sold or not available;
- an age that prevents the purchase;
- an installation that the device does not support.

The speaker's version is the hypothetical young player who would rather find a free version than ask a parent to buy the paid game [speaker anecdote; an illustration, not measured data]. The comment "I don't have a PC" in a creator's video is his real-world example [speaker anecdote; one comment].

### 6.2 The test

Run these four steps. Record each as pass, partial or fail.

1. **Name the barrier with evidence.** Which barrier applies, and what shows it: a comment class count (3.5), a platform's age or device note, a store listing with a price, a dated end-of-life notice. Pass needs a source; a guess is a fail.
2. **Confirm the barrier applies to the target ages.** A barrier that only affects adults does not help a Roblox game for a young audience. If the barrier is price, check whether the target players can pay it. Pass needs evidence for the target ages.
3. **Confirm Roblox is available on the audience's device.** Roblox is free to enter, and the research notes say roughly 80 percent of users are on mobile (roblox-market-fit 06, section 3.4). Check the current access requirements in the platform's own documentation, dated, before relying on them.
4. **Confirm the Roblox version does not depend on the barrier's hardware.** A loop that needs a PC, a controller or a precise mouse fails Q1 in roblox-market-fit 15, section 5, however large the access gap is.

Score D1 (section 8) from step 1, and D2 from step 2.

### 6.3 Cautions

- **Free access is not permission to copy.** The access gap is a reason for a Roblox version of a loop. It is not a reason to use the original's name, art or code. The rights line is in roblox-market-fit 15, section 8.
- **Do not aim monetisation at young players because of the gap.** A gap that is about price invites the temptation to sell to the players who cannot pay. Any monetisation built for this audience goes through the roblox-monetization skill, and it must respect Roblox's rules on payments and minors. The access gap argues for free access to a loop, not for paid products aimed at children.
- **Do not use the speaker's illustration as data.** The hypothetical young player is a story. The population that cannot buy a PC game is not measured in the talk, and Claude must not state its size.
- **An access gap is a multiplier only when it is evidenced.** An inferred barrier scores 2 at most for D1 (section 8).

---

## 7. The Roblox-side check

The off-platform evidence says that people want a fantasy or loop. The Roblox-side check says whether Roblox players already have it, and in which form. Run these steps on the day of the check, and date every result.

### 7.1 Search the fantasy on Roblox

Search the fantasy term that a player would type. Use the plural and the alternate spellings too (roblox-market-fit 15, section 6.3, step 1). Sort by visits. If the search also sorts by active players, record that sort as well. If Claude cannot browse Roblox in the session, the developer takes the screenshots (roblox-market-fit 15, section 10, item 4) and gives them to Claude with the date.

Record the top 20 results: name, genre tag as shown, visits as shown, active players as shown, and the date. Note any result that is the developer's own game or a game by a team the developer works with, and mark it as not independent.

### 7.2 The fantasy-match table

For each of the top results that share the fantasy, record four matches: the role the player takes, the core verb, the goal, and the setting. Rate each as full, partial or none. Then record the result's overall match: full if all four are full, partial if any is partial, none if the main two (role and verb) are none.

| Result | Role | Verb | Goal | Setting | Overall |
|---|---|---|---|---|---|
| Result 1 (name, date) | full / partial / none | full / partial / none | full / partial / none | full / partial / none | full / partial / none |

Two traps show up in this table:

- **Same setting, different fantasy.** An airport roleplay and an airport checkpoint game share a setting but differ in role, verb and goal. The setting matches; the fantasy does not. Score the match on the fantasy, not the setting.
- **Same verb, different fantasy.** A check verb can serve a customs officer or a ticket inspector. Compare the goal as well as the verb.

The core-fantasy questions in 03-core-fantasy-and-adaptation.md give the full method for the fantasy. This table only records the outcome.

### 7.3 The genre cell

Use roblox-market-fit 15, section 6.3, to place the idea in the grid: crowded, thin, empty or mismatched, with the threshold and the date. Do not repeat the grid procedure here.

### 7.4 The ocean position

Classify the idea's position using the definitions in roblox-market-fit 02-blue-red-purple-oceans.md. In brief, for scoring purposes:

- **Blue.** No meaningful Roblox game delivers the fantasy with the verb.
- **Purple.** The fantasy has meaningful Roblox players, but the verb or the combination is new.
- **Red.** The fantasy and the verb are both served by strong games.

These three labels are the source of the ocean points in section 8. Read the ocean definitions in that file before you apply the labels; this section does not restate them.

### 7.5 What the Roblox check adds to the score

The Roblox check raises a tension in the score. Players engaging with a fantasy on Roblox is good for demand (E1 and E2 in section 8). A crowded cell and a red ocean are bad for novelty (F1 and F2). A candidate can score high on demand and low on novelty, and the score shows both. That is intended. The developer then decides which trade-off to take, with the numbers in front of them.

---

## 8. The Idea Demand Score [heuristic]

The Idea Demand Score (IDS) ranks candidates on a 0 to 100 scale. It has six blocks, which add to 100. Each item carries its points. The score is a heuristic. Its weights, thresholds and bands are not validated. Show the items and their evidence with the total, not only the total.

### 8.1 The items

| Block | Item | Points | Scale |
|---|---|---|---|
| **A. Off-platform evidence** (30) | A1. Signal level reached (section 2) | 0 to 12 | Level 0 = 0; Level 1 = 3; Level 2 = 7; Level 3 = 10; Level 4 = 12 |
| | A2. Verification | 0 to 10 | Developer-reported or unsourced = 0 to 2; developer screenshot with date = 4; platform-shown with URL and capture date = 8; two or more dated captures showing direction = 10 |
| | A3. Independent sources | 0 to 8 | One source = 2; two independent sources = 4; three or more independent sources = 8 |
| **B. Breadth** (15) | B1. Distinct creators, last 90 days | 0 to 8 | 0 = 0; 1 to 2 = 2; 3 to 5 = 5; 6 or more = 8 |
| | B2. Concentration (largest item's share of the window) | 0 to 7 | Above 60 percent = 0; 40 to 60 percent = 3; below 40 percent = 7 |
| **C. Recency and trend** (15) | C1. Activity in the last 90 days | 0 to 8 | None = 0; low or one-off = 4; sustained across two or more dated captures = 8 |
| | C2. Trend direction | 0 to 7 | Sharply falling = 0; flat = 3; rising, or stable at a high level = 7 |
| **D. Access and audience** (10) | D1. Access barrier | 0 to 5 | None = 0; inferred = 2; evidenced (section 6.2, step 1) = 5 |
| | D2. Audience fit | 0 to 5 | Adult-only = 0; mixed = 3; reachable at the target ages with kid-readable framing = 5 |
| **E. Roblox demand** (20) | E1. Fantasy engagement on Roblox | 0 to 10 | None = 0; adjacent genre only = 4; several games with meaningful active players in the fantasy = 10 |
| | E2. Genre demand on Roblox | 0 to 10 | None = 0; some demand = 5; clear demand across several different fantasies = 10 |
| **F. Gap and novelty** (10) | F1. Genre cell (roblox-market-fit 15, section 6) | 0 to 5 | Crowded = 0; thin = 2; mismatched = 3; empty with genre demand elsewhere = 5 |
| | F2. Ocean position (section 7.4) | 0 to 5 | Red = 0; purple = 3; blue = 5 |

The points add to 100: A is 12 + 10 + 8 = 30; B is 8 + 7 = 15; C is 8 + 7 = 15; D is 5 + 5 = 10; E is 10 + 10 = 20; F is 5 + 5 = 10.

Scoring notes:
- "Meaningful active players" is a threshold the developer must set. Record it, and use the same threshold for every candidate in a comparison.
- Use the lower bound of any band (section 3.2) and the most recent dated capture for every count.
- Points for E and F pull in opposite directions by design (section 7.5).

### 8.2 The gates

Apply the gates after the sum. Report the raw score and the gated score together.

- **G1. Rights gate.** For a port of an existing game, S7 in roblox-market-fit 15, section 9, at 0 blocks the port, whatever the score. Status: BLOCKED for porting. An original concept that borrows only a general mechanic is not blocked by this gate, but the expression check in 05 still applies.
- **G2. Transfer gate.** If Q1 (touch and short sessions) or Q6 (kid-readability) fails in roblox-market-fit 15, section 5, cap the gated score at 39. If any other question fails, cap it at 59. These caps follow the failure rules in 15, section 5.2.
- **G3. Signal-age gate.** If no off-platform source has a dated activity in the last 12 months, cap the gated score at 49, unless D1 is 5 (an evidenced access gap that explains the silence). This stops an old signal from scoring as current.

### 8.3 The bands [heuristic]

| Gated score | Band | Action |
|---|---|---|
| 80 to 100 | Strong | Run the cheapest named test in 07 now. Keep the Roblox side under review. |
| 60 to 79 | Promising | Name one test that closes the weakest block. Run it before any build decision. |
| 40 to 59 | Weak | Collect the missing evidence. Make no build decision yet. |
| 0 to 39 | Drop or park | Drop, or park with a revisit date. Log the reason. |

The bands are not calibrated against outcomes. They become meaningful only after the Idea Log has 28-day results for enough scored ideas (section 10.3). Until then, say "not calibrated" in the report.

The band names do not match the S1 to S8 bands in roblox-market-fit 15, section 9. Do not translate one into the other. Use S1 to S8 for a single porting decision and the IDS for ranking.

### 8.4 Mapping the IDS to the porting scorecard

For a candidate that is a port or a close copy of an existing game, record the S1 to S8 scores from roblox-market-fit 15, section 9, alongside the IDS. The items correspond roughly as follows:

- S1 (several recent sources) draws on A1 and A3, and on C1.
- S2 (verified metrics) draws on A2.
- S3 (demand for the loop, not one creator) draws on B1 and B2.
- S4 (transfer test) is the G2 gate.
- S5 (Roblox genre gap) is F1 and E1.
- S6 (timing window) has no IDS item. Record it from roblox-market-fit 15, section 7.4, as a separate line.
- S7 (rights) is the G1 gate.
- S8 (audience overlap) draws on D2.

The correspondence is a convenience for reading both scores together, not a conversion. Keep both records.

---

## 9. Worked illustrative scoring: three invented ideas

Every title, source, count and date below is invented. None describes a real game, and the sources are not real pages. The examples show the arithmetic and the gate logic. Do not use the numbers as evidence about any existing game.

### 9.1 Idea 1: "Harbour Inspector" (invented)

**The idea.** A checkpoint game in which a player inspects tickets and bags at a ferry terminal and lets the right passengers through. The verb is check.

**The invented evidence.**
- A browser portal page with 40,000 plays, all-time, captured on two dates: 1 September and 1 November. Between the captures the count rose by 2,000. Level 2 (sustained) for the portal.
- A creator set of four distinct channels in the last 90 days, the largest video holding 35 percent of the window's views.
- A community forum thread, with 14 distinct active posters in the last 30 days. Developer-independent.
- A comment sample from four videos: demand phrases appear among distinct commenters, including one access comment: "can't run it on my school laptop."
- The portal page is platform-shown, with the URL and both capture dates.
- The game's trend across the two captures is rising, and recent activity is present.
- On Roblox, two games with a checkpoint verb have meaningful active players, but in a different fantasy (a border or a security checkpoint, not a ferry). Genre demand for checkpoint games appears across several fantasies. The cell for ferry inspection is thin.
- Transfer: Q1 pass (one-thumb, short rounds); Q6 pass (goal readable from the thumbnail); Q2 pass (no mature theme); Q3 partial (solo or small-group only); Q4 pass; Q5 partial (overlap in fantasy, not in age data); Q7 pass (checking is familiar).

**Scoring.**

| Item | Evidence | Points |
|---|---|---|
| A1 Level | Level 2 | 7 |
| A2 Verification | Platform-shown with URL and two dated captures | 10 |
| A3 Sources | Three independent sources (portal, videos, forum) | 8 |
| B1 Creators | Four distinct channels | 5 |
| B2 Concentration | Largest video at 35 percent | 7 |
| C1 Activity | Sustained across two captures | 8 |
| C2 Trend | Rising | 7 |
| D1 Access | Evidenced by a comment class count | 5 |
| D2 Audience | Reachable at target ages with kid-readable framing | 5 |
| E1 Fantasy on Roblox | Adjacent genre only | 4 |
| E2 Genre demand | Clear demand across several fantasies | 10 |
| F1 Cell | Thin | 2 |
| F2 Ocean | Purple | 3 |

Sum by block: A = 25; B = 12; C = 15 (C1 = 8 and C2 = 7); D = 10; E = 14; F = 5. Raw total = 25 + 12 + 15 + 10 + 14 + 5 = 81.

**Gates.** G1: not a port; not blocked. G2: Q1 and Q6 pass; Q3 and Q5 are partial, which is not a fail, so no cap. G3: activity within 12 months is present, so no cap. Gated score: 81.

**Band.** Strong (80 to 100), by the raw score. The weakest blocks are F (5 of 10) and E1 (4 of 10). The band is Strong, but the novelty is the open question.

**Action.** The cheapest test in 07 comes first. Because F1 and E1 are the weak items, the test should be a dated look at the two Roblox checkpoint games and the thin cell: their active players, their creator, and whether they cover ferries or only borders. A second test is a check of the access comment's source. The score is a ranking aid; the band does not authorise a build.

Note on the arithmetic: the raw total is 81, which sits in the Strong band. Had the forum thread been dropped, A3 would be 4 and the total 77, which is Promising. That single item moves the band, so the log must show which sources were used.

### 9.2 Idea 2: "Orchard Tag Relay" (invented)

**The idea.** A party-style tag game in which players pass a token through an orchard, with a small twist: the token changes rules every round. The verb is tag.

**The invented evidence.**
- One dated clip from a party-game channel, with 1.2 million views, captured once. No second capture. Level 1 (got attention).
- A developer-reported figure of "several thousand plays," with no screenshot. Developer-reported.
- Two distinct channels in the last 90 days. The largest video holds 50 percent of the window's views.
- A comment sample with no access comments and a small number of wish comments.
- On Roblox, many tag and hide-and-seek games exist with meaningful active players. The verb is common.
- Transfer: all seven questions pass or partial. No cap.

**Scoring.**

| Item | Evidence | Points |
|---|---|---|
| A1 Level | Level 1 | 3 |
| A2 Verification | Developer-reported, unsourced | 2 |
| A3 Sources | One source | 2 |
| B1 Creators | Two channels | 2 |
| B2 Concentration | 50 percent | 3 |
| C1 Activity | Low, one-off | 4 |
| C2 Trend | Flat | 3 |
| D1 Access | None | 0 |
| D2 Audience | Reachable at target ages | 5 |
| E1 Fantasy on Roblox | Several games with meaningful players | 10 |
| E2 Genre demand | Clear demand across several fantasies | 10 |
| F1 Cell | Crowded | 0 |
| F2 Ocean | Red | 0 |

Sum: A = 7; B = 5; C = 7; D = 5; E = 20; F = 0. Raw total = 44.

**Gates.** None applies. Gated score: 44.

**Band.** Weak (40 to 59).

**Action.** The demand is real on Roblox, but the verb is served and the off-platform signal is thin. The only lever is a specific twist that changes the verb or the goal (roblox-market-fit 04 covers the method). Do not build the orchard version as it stands. Ask the developer for a dated second capture of the clip and the plays screenshot. Then ask for the twist in one sentence. The IDS does not say the idea is bad; it says the evidence for the idea as written is weak and the novelty is zero.

### 9.3 Idea 3: "Storm Chaser Photo Hunt" (invented)

**The idea.** A photography game in which the player frames a storm through a camera viewfinder, using precise mouse aim and timing. The verb is capture.

**The invented evidence.**
- A PC store page with reviews, captured on three dates over four months. Platform-shown. Level 3 (recurring), because later videos and a community fan-art thread continued the coverage.
- Seven distinct channels in the last 90 days. The largest video holds 30 percent of the views.
- Three independent sources: the store page, the videos, and a community thread.
- Comments include an access comment: "I don't have a PC, I wish I could play." Counted under access.
- On Roblox, a few adjacent games exist with a camera verb, but none with the storm fantasy. Genre demand for photography exists elsewhere. The cell is empty with genre demand elsewhere.
- The source is rated for adults, and its themes are adult.
- Transfer: Q1 fails. Precise mouse aim and framing timing do not work with one thumb.

**Scoring.**

| Item | Evidence | Points |
|---|---|---|
| A1 Level | Level 3 | 10 |
| A2 Verification | Platform-shown with dated captures | 10 |
| A3 Sources | Three independent sources | 8 |
| B1 Creators | Seven channels | 8 |
| B2 Concentration | 30 percent | 7 |
| C1 Activity | Sustained | 8 |
| C2 Trend | Rising | 7 |
| D1 Access | Evidenced | 5 |
| D2 Audience | Adult-only | 0 |
| E1 Fantasy on Roblox | Adjacent only | 4 |
| E2 Genre demand | Clear demand | 10 |
| F1 Cell | Empty with genre demand | 5 |
| F2 Ocean | Blue | 5 |

Sum: A = 28; B = 15; C = 15; D = 5; E = 14; F = 10. Raw total = 87.

**Gates.** G2: Q1 fails, so the gated score is capped at 39. G1 does not apply, since no port is proposed; if a port were proposed, S8 would also be 0 and the porting scorecard would stop it.

**Band.** Drop or park (0 to 39), by the gate, although the raw score of 87 would read as Strong.

**Action.** The off-platform demand is strong and the Roblox gap is open. The loop fails the touch test, which is the most important question for most of Roblox's audience (roblox-market-fit 15, section 5, Q1). The access comment is real, but the barrier is partly the platform, not just the price. Park it with the note "touch test fails." A revisit is worth doing only if a version of the loop works with one thumb, for example with a locked aim assist and a single tap to frame. That is a different loop, so it must be scored again from the start. The raw score of 87 shows why the gate exists: the demand is real, and the loop does not transfer as it stands.

---

## 10. Survivorship bias

### 10.1 The problem

The examples in the talk are the games that worked [speaker anecdote]. The speaker says he is "not the ultimate fortune teller" and that he is sometimes wrong [speaker anecdote, recorded in roblox-market-fit 15, section 1]. A method judged only on its winners cannot show how often its signals appeared in fantasies that failed.

This bias shapes the whole scoring system in three ways:

- **The signal list is built from hits.** The signals that appear in the talk are the ones that preceded a success. The other signals that preceded failures are not in the talk, so the method's apparent accuracy is inflated.
- **"Worked" is judged after the outcome.** A game labelled as having "worked" has an outcome in hand. The same signals on a game that did not do well are not recorded as "did not work" anywhere, so the label is retrofitted to the outcome.
- **The misses are invisible.** A fantasy with similar off-platform signals that did not become a Roblox success leaves no trace in a search of Roblox's top results. It has to be looked for on purpose.

### 10.2 Rules against the bias

1. **Build a miss list for every high-scoring fantasy.** For each candidate with a Strong band, find at least three off-platform fantasies with similar signal levels (A1 and B1 at or near the candidate's values) that do not have a Roblox game with meaningful active players now. Record the search, the date and the sources. "Did not become a hit" needs a definition, such as no Roblox game with meaningful active players in the same genre cell. Label the result [inferred], because the search is a snapshot.
2. **Log every scored idea, including the dropped and parked ones.** The log is the denominator. Without it, the hit rate for any band is unknown. The Idea Log format in 01, section 7, requires this.
3. **Calibrate the bands with 28-day outcomes.** For every scored idea that was built, record the Roblox result at 28 days from the developer's own telemetry (the measures in roblox-market-fit 08). Group the results by score band. After enough ideas exist in each band, compare the outcomes between bands. Until then, the bands are not calibrated, and the report must say so.
4. **Do not state a base rate.** None of the sources in these files gives one. If the developer or the speaker quotes a hit rate, ask for its source and its denominator, and say that it is unverified until both are shown.
5. **Correct for regression to the mean.** A spike from one video will fall back. A score built on the peak of a spike overstates demand. Use the recency blocks (C1 and C2) and the sustained level (A1) to offset it. The snapshot method in section 3.1 is the practical correction.
6. **Treat inspiration stories as stories.** A Roblox game that was inspired by a Flash game, or a game that was cloned from a successful game, tells you that copying happened. It does not show that copying works. The speaker's examples of inspiration (01, section 4.7) are the success side of the same question.

### 10.3 What calibration looks like

Calibration is a table kept in the project. It has one row per scored idea with its band, its gated score, its build decision and its 28-day outcome. After about two dozen ideas have been built, Claude can say whether the higher bands produced better 28-day results than the lower ones in this project. Until then, Claude must not say the score predicts anything.

Keep the calibration table in the project, not in this skill. The skill cannot know the team's outcomes.

---

## 11. Common mistakes

- **Scoring "worked" without a level.** Name the level and its evidence (section 2).
- **Using a total as a rate.** Take two dated captures (section 3.1).
- **Adding a wishlist, a view, a play and a concurrent player into one number.** They measure different things. Score each block separately (roblox-market-fit 15, section 4, rule 5).
- **Counting one creator's videos as many signals.** Count channels (section 3.4).
- **Reading a rating average without its count.** Use the Wilson lower bound to compare, and the count to judge the sample (section 3.1).
- **Reading an old decline as a loss of demand.** Run the access test first (section 4.6).
- **Treating a high raw score as a green light.** Apply the gates. Section 9.3 shows a raw 87 gated to 39.
- **Treating an empty cell as a reason to build.** The Roblox check needs the fantasy-match table and the genre demand (section 7).
- **Letting the access gap drive monetisation for children.** Route any spending design through the roblox-monetization skill and keep the gap argument about free access.
- **Using the speaker's numbers as inputs to the score.** Enter a figure only when it has a source the developer can show (A2 at 0 to 2 for unsourced figures).
- **Quoting the IDS bands as validated.** Say "not calibrated" until the calibration table exists.
- **Dropping the misses from the log.** The log is the record of the denominator (section 10.2).

---

## 12. Output Claude should produce

When applying this file, Claude writes these items into the critique or the ranking. Keep each short, with its evidence label.

1. **Signal ledger.** For each signal: source, metric as shown, window, capture dates, evidence label, signal level (section 2) and the reason for the level.
2. **Creator Coverage Profile.** D90, concentration and recency share, with the reading from section 3.4.
3. **Comment demand table.** The sample size, the sample period, the rate per class, and the number of distinct channels per class.
4. **Misleading-signal checks.** Which tests in section 4 were run, with their results, and which signals were down-weighted.
5. **Signal age reading.** The age band for each source, and the matrix row from section 5.1 if the claim is "old demand."
6. **Access-gap test.** The four steps in section 6.2, each pass, partial or fail, with evidence.
7. **Roblox-side results.** The top 20 results, the fantasy-match table (section 7.2), the genre cell (roblox-market-fit 15, section 6), and the ocean position (section 7.4), each dated.
8. **Idea Demand Score table.** The items in section 8.1 with their points and evidence, the raw total, the gates applied (section 8.2), the gated total and the band. State "not calibrated" if no calibration table exists.
9. **Survivorship note.** Whether the miss list (section 10.2, rule 1) was built, what it contained, and whether the calibration table exists.
10. **Evidence requests.** The items still missing, in the order Claude needs them, using the list in roblox-market-fit 15, section 10.
11. **Next test.** One named test, from 07, that closes the weakest block. Not a build.

---

## 13. Cross-references

- 01-idea-sources-off-platform.md: where the signals come from, the Idea Log format and the weekly routine.
- 03-core-fantasy-and-adaptation.md: the core-fantasy questions behind the fantasy-match table.
- 05-ip-originality-and-ethics.md: names, art, audio, the maturity rework and the expression check.
- 07-idea-validation-pipeline.md: the cheapest named test for each candidate.
- roblox-market-fit/15-off-platform-demand-signals.md: the platform reading rules (section 3), the signal misleads (section 4), the transferability test (section 5), the genre grid (section 6), the timing and first-mover checks (section 7), the rights line (section 8), the S1 to S8 porting scorecard (section 9), the evidence request (section 10), the web-check rules (section 11) and the anecdote register (section 12). This file extends it. Use its sections; do not copy them.
- roblox-market-fit/02-blue-red-purple-oceans.md: the ocean definitions behind F2.
- roblox-market-fit/04-mutation-and-meaningful-twists.md: the method for changing a loop enough to be original, used in Idea 2 of section 9.
- roblox-market-fit/06-audiences-and-underserved-markets.md: the current age and device mix behind D2 and the access test.
- roblox-market-fit/08-measuring-market-fit.md: the telemetry used for 28-day calibration.
- roblox-market-fit/16-readable-proven-mechanics.md and 17-mobile-friction-audit.md: the readability and touch checks behind Q1 and Q6.
- roblox-monetization skill: any spending design, and the rules that apply to audiences with young players.
