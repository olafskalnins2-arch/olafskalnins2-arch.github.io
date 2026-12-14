# Off-platform demand signals: reading Steam, portals, video and social before building on Roblox

When to read this: when a developer wants to build a game in a fantasy or genre that is popular somewhere else (Steam, a web-game portal, YouTube, TikTok, Twitch, a mobile store, another user-generated content platform), when the developer asks whether a trend is worth porting or copying to Roblox, or when Claude must judge whether outside interest in a fantasy is evidence of Roblox demand. Read it together with 03-validating-demand-and-execution.md (the Roblox-side scorecard), 07-templates-clones-and-trends.md (clone and IP risk) and 04-mutation-and-meaningful-twists.md (how to change a proven loop enough to be yours).

---

## 1. Evidence labels and the source's status

Every number in this file comes from one speaker, a producer and project manager who says he does not code and who partners with developers. His examples are anecdotes. He quotes view counts, wishlist counts, sales, concurrent users (CCU) and revenue from memory or from screens, and he does not show sources for most of them. Label them as follows:

- [speaker anecdote]: a claim or number the speaker made on video. Never restate it as fact. Repeat it only as "the speaker says".
- [observed]: seen directly by Claude or the developer, on a named platform, with the date and time of capture recorded.
- [user]: stated by the developer, with a source they can show.
- [web]: read by Claude through a web tool in this session, with the URL and the capture date.
- [inferred]: Claude's reasoning from the labelled evidence above. State what it rests on.
- [heuristic]: a rule of thumb in this file that has not been tested. Use it to organise judgement, not to decide it.

The speaker's own framing needs correcting before any of his method is used:

- He says he can "know with certainty" whether a game will work. He also says, in the same talk, "Am I wrong sometimes? 100%," and that he is "not the ultimate fortune teller." Treat his method as a way of raising the odds. It does not produce certainty.
- All of his examples are successes he chose to show. A method judged only on its winners cannot show how often the same signals appeared in fantasies that failed. This is survivorship bias. Ask how many off-platform trends with similar signals did not become Roblox hits.
- He calls his remix heuristic the "Pareto principle" (see section 6 of the source). The Pareto principle describes an uneven distribution of causes and effects, often summarised as 80/20. "Take a proven loop and change about 20% of it" is a rule of thumb, not the Pareto principle. Do not repeat the label in a critique. Call the heuristic what it is.

The source is in `source-transcript-2.md` in this folder. Its accuracy notes already flag the "know with certainty" claim, the Pareto label, and the rights issue. This file adds the rest.

---

## 2. Why off-platform demand may predict Roblox demand

### 2.1 The speaker's reasoning [speaker reasoning, plausible, not proven]

The speaker's argument has two parts. Label both as his reasoning when you report it.

1. **Content consumption.** Creators on YouTube, TikTok and similar platforms record and post gameplay of a fantasy or core loop. Viewers watch it, learn the loop by watching, and some want to play it. If a fantasy draws many views across many creators, there is interest in the loop that a Roblox version could serve.
2. **A price and access gap.** A player who cannot or will not buy a paid PC or console game may look for a free equivalent. Roblox is free to enter, runs on the phone or tablet many players already own, and does not require a card or a parent's gift code. The speaker illustrates this with a hypothetical young player who would rather play a free version than ask a parent for the purchase. This is an illustration, not a measured population, and Claude must not present it as one.

Why this may hold: a paid game with a visible audience is evidence that the loop is attractive at a price. A free, familiar version on a platform with a large young audience is one route to that loop for players who cannot pay.

Why it is not proven: the speaker shows no data linking the two audiences. The fact that a fantasy is popular somewhere else does not show that Roblox players want it, that the loop works on Roblox, or that the Roblox version will find those players.

### 2.2 What would make the reasoning fail

Claude must check these conditions before accepting the argument for a specific game:

- **The off-platform audience is not the Roblox audience.** A Steam wishlist may come from adult PC players, a portal's players may be a different age group, and video viewers may be watching for entertainment rather than for a game they will play. Check the audience before assuming the overlap (see 06-audiences-and-underserved-markets.md for the age mix of Roblox).
- **The loop depends on the platform.** A loop that relies on a mouse and keyboard, long sessions, precise aim, or a PC-only control scheme may not survive on a phone (see section 5 of this file).
- **The interest is in a single creator, not the loop.** One streamer or one video can carry a whole count (section 4 of this file).
- **The Roblox market is already served.** Demand for a fantasy can be real while Roblox already has a dozen games that deliver it well. Check the supply side with 01-supply-demand-and-market-phases.md and 03-validating-demand-and-execution.md.
- **The off-platform product is recent or unreleased.** A wishlist count before release measures intent to buy, not play. It also says nothing about whether players will stay.

Default for Claude: treat off-platform demand as a reason to investigate the fantasy on Roblox, not as a reason to build. The decision to build needs the Roblox-side tests in 03 and the transferability test in section 5 of this file.

---

## 3. Signal sources: what each proves, what it does not, and how it misleads

For each source, record the number, the platform's label for it, the capture date, and the time window the number covers. Many platforms show all-time totals next to recent ones, and the two tell different stories.

### 3.1 Steam

**What is usually visible.** A Steam store page normally shows the game's release status, price, tags, review count and summary, and a follower count. Steam's public "Top Sellers", "New & Trending" and "Most Played" pages show ranked lists at a given moment. Third-party trackers that read public Steam data (SteamDB is the common one) show concurrent player estimates and charts over time. Label these tools by name and capture date.

**Wishlists.** The speaker quotes wishlist counts for upcoming games, such as "200k wishlists" for an unreleased game. Wishlist totals are generally not shown on public Steam store pages. A quoted wishlist number usually comes from the developer (from their own dashboard), from a press release, from a claim in a video, or from an estimate. Before using a wishlist figure:

- Ask who reported it and where. Mark it [user] if the developer shows the dashboard screen, [speaker anecdote] if it came from the video, and [unverified] if no source is shown.
- Do not treat a developer-reported wishlist figure as a platform-verified metric. Check whether the number is current, because wishlist counts move before and after launch.
- Do not compare a wishlist count to a CCU count. A wishlist is a promise to buy. A CCU is players in the game at one moment on a different platform.

**What it proves.** Steam review counts and follower counts, where shown, indicate how many people have engaged with a game on that platform. A game that sits in a trending list has been bought or played enough to rank. Interest in a paid game is evidence that some people will pay for the loop.

**What it does not prove.** A high wishlist count does not show that the game will launch well, sell, or be played. It does not show that the loop works for a player under 13 on a phone. A Steam ranking shows relative purchase or play activity among Steam users, not interest among Roblox users.

**How it misleads.**
- Launch spikes: a game can rank for a week after release and then fall away. Check the time window of any ranking.
- Bundles, discounts and free weekends inflate sales and play counts.
- Review counts can reflect a sale, a giveaway, or a review campaign rather than organic interest.
- Bot and paid-for activity exists on many platforms; a sudden jump with little discussion is a warning sign.
- Early-access or unreleased titles have no settled reviews and small sample sizes.

**Rule.** For Steam evidence, record the platform, the page URL, the metric name as shown, the capture date, and whether the figure is platform-shown, developer-reported or third-party estimated.

### 3.2 Web-game portals (CrazyGames, Poki and similar)

**What is usually visible.** Many browser-game portals show a play count on a game's page, sometimes for all time and sometimes for a recent window. Some host gameplay videos or links to them. Portals differ; check each page.

**What it proves.** A web game with a large play count was played by many people in a browser, often on a phone or tablet, often in short sessions. That is directly relevant to the touch and short-session tests in section 5. A portal game with many gameplay videos attached shows that players want to watch the loop, which is part of the content-consumption argument in section 2.

**What it does not prove.** A play count does not show retention. A short web session is a single visit; the portal may count a play after a few seconds. Portal audiences often skew to a particular age group and region that Roblox may not share. Play counts say nothing about whether a player will return the next day.

**How it misleads.**
- A play count may be all-time, so an old game with a big total can look current.
- Portal placement (a featured slot, a front-page tile) drives plays. A game with a featured slot is not measuring organic demand.
- Some games are promoted by the developer through ad networks. Purchased traffic is not organic demand.
- The speaker cites a video from a portal showing an airport security game with about 6.2 million views, which he says was "four years ago," and says the game is a Unity game with a similar loop [speaker anecdote]. The video's views are a count at a past date and may be on a different game or a different creator's page. Check the link and the date before using it.

**Rule.** Record the play count, its time window, the page URL, and whether gameplay videos are linked. Treat the count as a signal of interest in the loop in a browser, not as a retention figure.

### 3.3 YouTube, TikTok and YouTube Shorts

**What is usually visible.** View counts, upload dates, channel names, and video descriptions. TikTok shows hashtag totals and some view counts. Shorts show view counts. Search results sort by relevance and, on some platforms, by date or view count.

**What it proves.** Viewing and sharing of a fantasy or loop shows that audiences watch it. A set of videos from many different channels showing the same fantasy shows that the topic is being covered by several creators, which is a better sign than one viral video. The timing and the spread across creators both matter.

**What it does not prove.** A view is not a play. A viewer may watch a game for entertainment and never open it. Videos about a fantasy may show a real-world activity (a real airport, a real firefighter) rather than a game. Count only game-related content.

**How it misleads.**
- One viral video can carry a fantasy's whole count. Count distinct creators, not videos.
- Old videos keep accumulating views long after the trend has moved on. Check upload dates.
- Reaction videos and "I tried this" compilations may not mean the game is good.
- Platforms change what they show and how they count. Record the displayed number and the date, and do not compare numbers across platforms.
- Creators can be paid. A sponsored video is not organic interest.

**Rules for reading a fantasy's video footprint:**
- Record the number of distinct channels in the last 90 days that posted about playing a game in the fantasy.
- Record the view count of the top five results and their upload dates.
- Note whether the views are concentrated in one video. If one video holds most of the views, treat the fantasy as "one viral video" until other channels show interest.
- Note whether the videos are about Roblox games specifically or about the same fantasy on another platform. Videos about the fantasy on Steam or mobile are off-platform evidence; videos about a Roblox game are closer to the Roblox market.

### 3.4 Twitch

**What is usually visible.** Twitch category pages show live viewers and channels for a game category at a moment in time. Third-party trackers show history. Some clips and past broadcasts are searchable.

**What it proves.** A category with sustained live viewers shows that people will spend time watching a game live. Live viewing is social: people watch, chat and sometimes join in. This is a different signal from video views: it can show that players enjoy watching the loop as a shared activity.

**What it does not prove.** Live viewers at one time are a snapshot. Viewers may be watching a streamer rather than a game. A category can have many viewers because a large streamer is present. Twitch's audience is also a different age and gender mix from Roblox's, and must not be assumed to overlap.

**How it misleads.**
- A single large channel can account for most of a category's viewers.
- Viewbotting and embedded players inflate counts on some channels. Look at chat activity relative to viewers.
- Category labels change; a game may appear under a broader category.

**Rule.** Use Twitch as a secondary signal. Record the category name, the snapshot time, the number of channels and the share held by the top channel. Do not use Twitch viewers as a proxy for Roblox CCU.

### 3.5 Google Trends

**What it shows.** Google Trends shows relative search interest over time on a 0 to 100 scale within the chosen region, time window and category. The number 100 is the peak of the selected series, not a volume. It does not show how many searches happened.

**What it proves.** Whether interest in a term is rising, falling, seasonal, or spiking. Comparing terms in the same query shows relative direction. A term that rises steadily over months suggests a sustained rather than a passing interest.

**What it does not prove.** Absolute volume. A term at 100 may have a small absolute number of searches. Trends does not measure game plays, purchases or retention. It can be distorted by a single news event or by a term that has more than one meaning (a real airport and a game about an airport share the search term).

**How it misleads.**
- Compare only terms in the same query, region and time window.
- Read the search term's ambiguity. Add the word "Roblox" to see the game-specific trend, and do not treat the combined result as clean evidence of Roblox interest.
- Recent spikes can be a news item or a creator's single video.

**Rule.** Use Google Trends to see direction, not size. Record the terms, the region, the window, and the query used. Mark the output as [web] when read through a web tool, or as [user] when the developer shows a screen.

### 3.6 Reddit and Discord communities

**What is usually visible.** Subreddit and server member counts, post and comment activity, and the age of the community. Discord servers often show a member count, and some show an online count. Reddit shows members and, sometimes, online users.

**What it proves.** A community that discusses a fantasy in detail, asks questions, shares strategies, and organises events has a real passionate audience. Passion matters. The speaker's checklist includes "a passionate fan base" [speaker anecdote, attributed to Cole]. For the test in 03, a community's activity is better evidence than its size.

**What it does not prove.** Member counts are weak. They include inactive members, bots and people who joined and left. A community's interest may be in the franchise, the show or the hobby, not in a game about it. Discord servers that exist to promote a developer's game are not independent demand.

**How it misleads.**
- Large member counts with few posts.
- Communities that exist because a game or a creator advertises them.
- Recent bursts of posts after a single announcement.

**Rule.** Count the posts and replies in the last 30 days and the number of distinct active posters, not the member count. Note whether the community is independent of the developer. Mark any community a developer runs as [user].

### 3.7 App stores (mobile analogues)

**What is usually visible.** Ranking charts (top free, top grossing, category charts), review counts and average ratings. Some stores show install ranges rather than exact numbers (for example, a band such as "1M+"). Stores differ in what they show, and some show no download count at all.

**What it proves.** A mobile game in a ranking chart has enough installs and engagement, relative to others in the same category, to rank there. That is direct evidence that a loop works on a phone, which is the strongest reason to treat an app store game as a mobile analogue of a Roblox loop. Reviews that mention controls, session length or friends can show what players value.

**What it does not prove.** Chart rank is relative and changes daily. It is not an install count. Install bands are wide. Ratings and review counts reflect only users who chose to review. Mobile apps often have heavy paid acquisition, which inflates rank without organic interest.

**How it misleads.**
- Paid user acquisition and ad spend can push a game to the top of a chart briefly.
- Some categories are crowded with games from a single publisher.
- Reviews can be incentivised, and some are removed or reshaped by stores.
- Revenue-focused games (high grossing) may be built around spending habits that do not transfer to Roblox's age mix or to its policies on payment.

**Rule.** For mobile analogues, read the review text for control complaints, session-length comments and "I can't stop" statements. Those are more useful than the rating. Record the chart and the category, not only the rank.

### 3.8 Other UGC platforms

Other platforms with user-made content (for example, creation tools and marketplaces in other games, mod communities, and game hubs) show subscriber, download or play counts, and sometimes ratings. The same rules apply as for 3.2 and 3.7: check whether a count is all-time or current, whether it is platform-shown or self-reported, and whether it reflects organic players.

**Rule.** Treat a UGC platform's count as evidence that players will engage with the loop in that environment. Check whether the mechanic depends on that platform's tools, and whether the same mechanic is possible on Roblox with its physics, multiplayer and controls. Do not assume that a mod or user-made map on another platform shows demand for a paid product.

### 3.9 Summary table

| Source | Typical visible metric | Proves | Does not prove | Main distortion |
|---|---|---|---|---|
| Steam | Reviews, followers, ranked lists; wishlists usually developer-reported | Paid engagement; trending purchase or play activity | Roblox interest; retention; age fit | Launch spikes, bundles, sales, developer-reported figures |
| Web portals | Play count, gameplay videos | Browser play in short sessions; touch-friendly demand | Retention; age overlap | All-time totals, featured slots, paid traffic |
| YouTube, TikTok, Shorts | Views, upload date, channel count | Watching interest; creator coverage | Playing interest | One viral video, sponsored content, old views |
| Twitch | Live viewers at a snapshot | Live watching as a social activity | Playing interest; Roblox overlap | One large channel, viewbots |
| Google Trends | Relative index 0–100 | Direction and timing of search interest | Absolute volume; play or purchase | Ambiguous terms, news spikes |
| Reddit, Discord | Members, posts, replies | Passion and questions; fan-base depth | Size of an interested audience | Inactive members, developer-run servers |
| App stores | Chart rank, rating, review text, install bands | Mobile loop engagement, relative to category | Install count; retention | Paid acquisition, incentivised reviews |
| Other UGC platforms | Subscribers, downloads, plays | Engagement in that environment | Demand for a paid product | Self-reported counts, platform-specific tools |

---

## 4. Misleading patterns that apply to every source

Check these for any signal before it enters a critique:

1. **One-hit virality.** One video, one streamer, or one promotion carries the count. Count distinct creators and distinct sources.
2. **Bots and inflated engagement.** Sudden jumps with no discussion, no comments, or comments that are generic and repeated are a warning. Do not rely on a count that the platform's own users cannot see being earned.
3. **Paid reach.** Ads, sponsored videos, featured placements and paid acquisition create counts that are not organic demand.
4. **All-time versus recent.** An all-time count can describe a trend that has ended. A recent count can describe a short spike. Record the window.
5. **Mismatched metrics.** A wishlist, a view, a play, a live viewer and a concurrent player are different things. Do not add them together or treat one as a stand-in for another.
6. **Survivor selection.** The examples a speaker shows are the ones that worked. Ask for the failures: fantasies with similar counts that did not become Roblox games.
7. **Audience mismatch.** The audience that generated the signal may not be the Roblox audience. Check age, device and location where known.
8. **Mechanic transfer.** A mechanic that works in a PC game may need changes to work on a phone (see section 5).

---

## 5. Transferability test: will the loop work on Roblox?

A demand signal from another platform says that people want something. The transferability test asks whether the loop can be delivered on Roblox to the audience that will play it. Run all seven questions. Record each as pass, partial or fail, with the evidence.

### 5.1 The seven questions

**Q1. Does the core loop work with touch input in short sessions?**
- Can the loop be played with one thumb or two, on a phone screen, without precise aim, fast keyboard shortcuts, or a controller?
- Can a meaningful unit of play finish in under about two minutes, so that a player can leave and return without losing progress?
- Fail if the loop needs a mouse, a long uninterrupted session, or a fine timing skill that touch cannot deliver reliably. Partial if the loop works only with a simplified control scheme that changes what the player decides.
- Roblox's audience is mostly on mobile (about 80% of users, per 06-audiences-and-underserved-markets.md section 3.4). Treat a loop that fails touch as a failing loop for most of the audience, not as a niche.

**Q2. Does the loop fit Roblox's age mix?**
- Roblox's audience is young. Check the current age-checked figures in 06-audiences-and-underserved-markets.md section 3 before answering. An off-platform audience skewed to adults is not automatically a Roblox audience.
- Check the content of the loop: violence, gambling-like mechanics, adult themes and mature language are restricted or handled through age ratings and policy. A loop that relies on a mature theme may need a different framing for Roblox's audience.
- Fail if the loop only makes sense for adults and cannot be reframed for the age mix without breaking the loop. Partial if the theme must change and the change is cosmetic.

**Q3. Does the loop work in Roblox's physics and multiplayer model?**
- Roblox has its own physics, character controllers, replication delays, and server-client model. A loop built on frame-precise physics, deterministic simulation, or single-player state may not replicate cleanly.
- Ask whether the loop is solo, co-op or competitive on Roblox. Competitive loops need server-authoritative checks (see roblox-dev:roblox-security for the server-side pattern) and add cost.
- Fail if the loop cannot be made server-authoritative at the scale Roblox servers allow.

**Q4. Is the loop cheap to build in Roblox, with a small team?**
- Estimate the number of distinct systems the loop needs: movement, input, objects, scoring, progression, and multiplayer. Count the ones that are new to the team.
- A loop that needs custom physics, large assets, animation rigs or long art pipelines costs more than a loop built from existing Roblox systems. The speaker's claim that a clone can be built fast is about a copy of an existing loop, which is a different cost from building a new one in a new engine.
- Fail if the loop needs months of work that the team cannot fund or ship before the window in section 7 closes. Partial if a playable prototype is possible in weeks but the full version is not.

**Q5. Does the audience overlap with Roblox?**
- Use the audience evidence from the off-platform source. Compare the platform's audience with Roblox's age and device mix. An overlap in fantasy interest with no overlap in age or device is a weak transfer.
- Pass if the off-platform audience includes young players or players on phones. Partial if the overlap is only in the fantasy, not the people.

**Q6. Can a child read the fantasy and the loop without instruction?**
- Use the readability test from 03 and the first-minute rules in the roblox-first-minute skill. A fantasy is kid-readable when a player can name the goal from the thumbnail and the first screen.
- Test with a young player where possible. The speaker's own method is to watch a young player use the game on a phone without instruction [speaker anecdote, about the "little cousin" test].
- Fail if the fantasy depends on a real-world skill, language or knowledge that young players do not have (for example, reading a procedure document, knowing a real-world rule set). Partial if the fantasy is readable but the loop needs a long explanation.

**Q7. Does the loop's core mechanic already exist on Roblox, in a form players have learned?**
- Section 3 of the source transcript argues that a mechanic players already know, from a large Roblox game, lowers onboarding cost. Check whether the loop's core verbs (a lock, a build, a catch, a rescue, a checkpoint, a chase) already appear in popular Roblox games. Use 02-blue-red-purple-oceans.md and 03 for the market side.
- Pass if the core verb is familiar on Roblox and the twist is new. Partial if the verb is new and must be taught. Fail if the loop depends on a verb that is unfamiliar to the audience and cannot be taught in the first minute.

### 5.2 Scoring the test

| Result | Meaning | Action |
|---|---|---|
| 7 pass or partial, none fail | The loop is transferable with the stated changes | Proceed to section 6 and 7 |
| 1 or more fail | The loop does not transfer as-is | Redesign the failing part before building, or do not port |
| 3 or more partial | The loop transfers only with major changes | Treat it as a new game inspired by the signal, and say so |

A fail on Q1 (touch and short sessions) or Q6 (kid-readability) is serious. Most Roblox audience is on phones, and the readability test is the one most often skipped. A fail on Q2 (age mix) may be fixable by reframing the theme, but Claude must not suggest a reframe that makes the loop misleading about its content.

### 5.3 Generic patterns

These patterns are illustrations, not evidence about any real game:

- **Good transfer, illustrated:** a loop made of a few clear verbs (approach, check, act), with one-thumb controls, short rounds of a minute or two, a readable goal from the thumbnail, and a core verb already common on Roblox.
- **Poor transfer, illustrated:** a loop built on precise aim, a long simulation of a real procedure, or a skill the audience must learn from a manual. The signal may be real and the port still fail.
- **Hybrid, illustrated:** a loop that works on a phone in its original form but needs a new control layer or a new pace for Roblox. This is common. Label it as a mutation (04) and check Q1 again after the change.

---

## 6. The genre-shift move: same fantasy, different genre

### 6.1 The speaker's examples [speaker anecdotes]

The speaker describes a method he calls shifting the genre of a trending fantasy. He gives three examples. Each is his reading at the time of recording, not a current fact.

- **Airport.** He says that searching "airport" on Roblox, sorted by visits, shows almost every airport game in a roleplay or simulator genre, and that almost none is a checkpoint or action game. He says the game he cites, Secure the Airport, is a checkpoint game, a "Papers, Please"-style game, and that its genre choice is why it dominates the fantasy. He reads the gap as the reason it works.
- **Firefighter.** He says one firefighter game has held about 1K CCU for a couple of years, and that the game was created in 2018 and has about 225 million visits [speaker anecdote]. He reads this as a fantasy with demand and weak execution, and suggests a firefighter game in a current genre such as checkpoint or extraction.
- **Hide-and-seek, via a creator he names.** He says a creator called Cole saw hide-and-seek demand with weak execution and made a game that took market share [speaker anecdote, secondhand].

The move has a clear shape: keep the fantasy the audience already knows, change the genre to one that is currently trending or missing for the fantasy, and make the verb the genre's verb.

### 6.2 Why the move can work [reasoning, plausible]

- The fantasy is already known to players. They do not need to learn the setting.
- The genre is new to the fantasy, so the game can be sold as a different experience rather than a clone (see 07 section 3.2, the four-question test for following a trend).
- Roblox search and genre sorts make the gap visible. Players who search the fantasy see a list of roleplay games and nothing else. A genre-shifted game is easy to find and easy to differentiate in a thumbnail.

Why the move can fail:
- The gap may be empty because the fantasy does not suit the genre. An airport checkpoint game needs a checkable rule set and a reason to repeat the loop. A firefighter extraction game needs a clear escape or rescue verb. A fantasy and a genre can be a poor match.
- The genre may be trending for reasons unrelated to the fantasy, and the trend may end before the game is built.
- Players of the fantasy may want the roleplay experience the genre shift removes. The roleplay games may be where the audience already is.

### 6.3 The fantasy-by-genre grid

Build the grid when a developer proposes a fantasy and wants to know the open genre. The grid shows, for each cell, how well the fantasy is already covered in that genre on Roblox.

**Step 1: Choose the rows.** List three to six fantasies the developer is considering. Use the search term a player would type (for example "airport", "firefighter", "fishing"). Include alternate spellings and plural forms (03 section 3, Step 1).

**Step 2: Choose the columns.** List the genres that can carry a loop. Use Roblox's own genre names where the game page shows them, plus common descriptors the developer can name. A practical starting set is: roleplay, simulator, tycoon, obby or runner, checkpoint or inspection, extraction or escape, co-op survival, tower defense, racing or vehicles, PvP or combat, and social or hangout. Add any genre the developer's loop suggests. Do not assume Roblox's genre taxonomy is complete; record the genre names as shown.

**Step 3: Fill each cell.** For a cell (fantasy row, genre column):
1. Search the fantasy term on Roblox, sorted by visits.
2. Open the top results and record the game's genre tag as shown on its page, its active player count, and its visits.
3. Count how many results in the top 20 carry that genre, and how many of those have meaningful active players (the threshold is a judgement; use the same threshold for every cell and record it).
4. Record the top result's active players in that cell and the date.

**Step 4: Mark each cell.** Use these labels, and state the threshold used:

| Cell state | Definition | Reading |
|---|---|---|
| Crowded | Several results in the genre with meaningful active players | Entering here means competing with proven games. Needs a strong twist. |
| Thin | One or two results with meaningful players, or many results with weak players | Possible room, but check whether the leader is the only executor. |
| Empty | No meaningful results in the genre for the fantasy | Either an open gap or a bad fit. Check the genre-level demand and the transferability test before deciding. |
| Mismatched | Results exist but are off-genre (the fantasy is present, the loop is not) | Shows the fantasy is searched; the genre is the gap. |

**Step 5: Check the genre-level demand.** An empty cell is only useful if the genre has demand in other fantasies. For the candidate genre, search three or four other fantasies and check whether the genre has active players in general. A genre with no demand anywhere is a bad choice in an empty cell.

**Step 6: Score the open cells.** For each cell that is thin or empty, score the four conditions below. Each is pass, partial or fail:
- The fantasy is known to players (the search term has volume).
- The genre has demand elsewhere on Roblox.
- The genre's loop passes the transferability test in section 5.
- The fantasy is kid-readable in the genre (Q6 in section 5).

An open cell that passes all four is a candidate. An open cell that fails any one is a weak candidate and needs a reason to be chosen anyway.

### 6.4 Reading the grid: rules for Claude

- Do not rank cells by emptiness alone. An empty cell with no genre demand is a dead end.
- Record the grid's date and threshold. Search results change daily, and a cell that is empty today can be crowded next month.
- Do not treat a single search result as the cell's state. Read at least the top 20 and look at active players, not only visits. Visits are lifetime totals and can be inflated by an old, large game.
- If the top results are the developer's own game or a game by a team the developer works with, say so. Their count is not independent evidence.
- Keep the grid as a record in the critique. It shows the developer where the twist sits and what it competes with.

### 6.5 Anti-patterns

- **Genre-shifting into a genre the fantasy cannot support.** A checkpoint game about a fantasy with no checkable rules is a theme change, not a twist.
- **Shifting the genre and keeping the roleplay verbs.** The players will expect the old verbs. The new genre must change the verb the player performs.
- **Shifting to the most popular genre regardless of fit.** A trending genre has more competitors. Check the crowded state before choosing.
- **Using the empty cell as the sole reason.** An empty cell is a question, not an answer.
- **Calling the speaker's airport and firefighter examples proof.** They are his reading at recording time. The current state of each cell must be read again, with the date.

---

## 7. Timing: being first on Roblox before the off-platform game arrives

### 7.1 The speaker's Secure the Airport account [speaker anecdote]

The speaker describes a Roblox airport game, Secure the Airport, which he says was at about 50 to 100 concurrent users when he publicly predicted it would blow up, and later reached about 38,000 concurrent users. He says it is not his game. Separately, he says he had built his own similar prototype with AI before that game came out, because of the same off-platform demand signals. So the prototype is a different project. His post predicted the growth; it did not cause it. All figures are [speaker anecdote].

He also cites a Steam game, Totally Secure Airport, which he says was not yet released, had about 200,000 wishlists, and was being ported to Roblox by a developer who "beat them to the punch" [speaker anecdote; wishlist figure developer-reported or unverified, see 3.1]. He presents the Roblox version as the first mover in that window.

### 7.2 The reasoning [speaker reasoning]

The speaker's timing argument: an off-platform game has a visible demand signal before it launches. The Roblox developer who ships a version first captures the players who want the fantasy and cannot yet buy the paid game. When the paid game launches, the Roblox version already has a playing audience.

Research cited in 01-supply-demand-and-market-phases.md section 5 says first-mover advantage is conditional. It can come from technology leadership, preemption of resources, or buyer switching costs. Pioneers face higher uncertainty, and followers can learn from the pioneer's mistakes. The advantage is not guaranteed. On Roblox, a first mover's advantage is mainly the early discovery and identity of the fantasy, which can be lost to a clone (see 07-templates-clones-and-trends.md).

### 7.3 The clone risk after a signal becomes visible

Once a demand signal is visible to everyone, the window shrinks. Other developers see the same Steam wishlist count, the same portal video, and the same search results. Clones follow. The speaker's own earlier example, "Don't Wake the Brainrots", is cited in 01 section 4 as a first mover that clones followed [speaker anecdote]. The mechanism is the one in 01 section 3 and 07 section 1: template buyers and clone developers copy the first mover's title, thumbnail and loop, and Roblox's non-unique rules can then reduce the visibility of all of them.

Read the timing with these questions:
- How long between the first visible off-platform signal and the earliest Roblox version? Record the date of each.
- How many Roblox games in the fantasy appeared in that window? Count distinct developers, not games.
- Has the Roblox version of this fantasy already launched? If yes, the developer is not first, and the critique must say so.
- Does the off-platform game have an announced launch date? A launch date means the signal may change in a known window. A release could also strengthen the Roblox version if it refers players back, but do not assume that.

### 7.4 Rules for timing

- Record the date of the first visible off-platform signal, the date of the first Roblox game in the fantasy, and the date the developer's build could be ready. These three dates decide whether a window exists.
- Do not claim first-mover advantage on Roblox without a dated check of the search results. A game that launched a month before may be the first mover.
- Do not rush a clone. A fast copy of a loop lands in the same red-ocean position as every other copy (see 01 section 3, phase two). Speed is worth it only when the twist is already designed, not when the game is a copy.
- If the window is open, the developer should ship the smallest version that tests the loop with real players. A shipped prototype with real telemetry (08 section 2) is better than a polished build that arrives late.
- If the window is closed, the fantasy is still usable through a genre shift (section 6) or a mutation (04), not a copy.
- Where designers disagree: some say the first mover should ship fast and fix later, others say a fast copy destroys the first mover's identity. Default: ship a small, original version fast; do not ship a copy. Deviate when the developer has a proven twist and a rights-clear product, in which case speed matters more.

---

## 8. The legal and ethical line: porting another game

### 8.1 What is generally free to borrow

General mechanics, genres, verbs, and fantasies are generally not owned. An airport can be a setting. A checkpoint is a loop. A lock on a base is a mechanic. A firefighter is a job. Borrowing a general idea is normal game development, and most of Roblox's genres exist because many developers borrowed the same verbs.

Borrowing the idea is different from copying a specific expression. Treat these as generally free, with the caveat that free-to-use assets carry their own license:
- A genre name and its common conventions.
- A general mechanic, such as a timed check, a point system, a trade, or a building grid.
- A real-world fantasy (a firefighter, an airport, a fishing trip).

### 8.2 What is not free to copy

Treat these as owned by someone else, and do not reproduce them without a right to use them:
- The title, logo, or any name that identifies the other game or its publisher.
- Art, characters, models, textures, icons, and UI layouts that are distinctive.
- Music, sound effects and voice.
- Story, lore, dialogue and written text.
- Distinctive levels, layouts and maps, where the layout is the creative expression rather than a convention.
- Code and scripts, unless the license allows reuse.

Porting another game's name, art, characters, distinctive levels, UI, music or story is copyright infringement. It is also a metadata and discovery problem on Roblox: 05-metadata-title-thumbnail-icon.md and 07 section 6 describe how Roblox's uniqueness rules reduce the visibility of experiences that closely resemble others. A near-copy can be removed for infringement and can be deprioritised even when it is not removed.

These are general principles, not legal advice. Where a developer is uncertain whether an element crosses the line, they should get advice from a qualified person before shipping.

### 8.3 The Mecha Chameleon anecdote [speaker anecdote]

The speaker reports that Mecha Chameleon sold about 10 million copies on Steam and that a Roblox version reached about 55,000 and 42,000 concurrent users [speaker anecdote]. He calls porting a successful Steam game "probably the easiest way to print money." His supporting story is a hypothetical young player abroad who would rather find a free Roblox version than ask a parent to buy the Steam game. That is an illustration, not data.

The speaker does not say who made the Roblox version, whether the Steam developer licensed it, whether the Roblox version used the original's art or names, or whether it was licensed, unlicensed or tolerated. Claude must not assert any of these. The right statement is: "The speaker reports a Roblox version with those concurrent counts. He does not say who made it or on what terms. Whether a port of a specific game is permitted depends on the rights, and this file cannot confirm them."

The speaker also says that copying one for one is "a cop-out" and that the smarter route is to mix several proven mechanics. That advice is about design, not rights, and it does not make a copy lawful.

### 8.4 Rules for porting

- Port only with rights. Ask whether the developer is the owner of the original, or holds a written license that covers the Roblox version, the names, the art and the music. Record the answer as [user] and ask for the document or the license terms.
- If the developer is not the owner and has no license, do not port the game's name, art, characters, distinctive levels, UI, music or story. Reframe the loop as an original game with the mechanic (section 5 and 04) and check every element against 8.2.
- A license that allows use of the material may require attribution, a specific name, or a specific form. Check it and keep the required credits.
- Ask the developer to remove any name, art or UI that was copied from the reference game before the critique is final. Mark each as a blocker.
- Do not advise removing credits or attribution from licensed material to hide its source. See 07 section 6.
- Do not treat a speaker's claim that a port "prints money" as a reason to port. The claim is anecdotal and the rights risk is high.
- Impersonation or implied endorsement is a separate limit. A title that names the original as if it were official, or a thumbnail that uses its logo, is not acceptable without permission. See 07 section 6.4.

---

## 9. Demand Signal Scorecard [heuristic]

Use this scorecard to organise an off-platform demand review. It is a heuristic. Its weights and thresholds are not validated, and the developer's own judgement and Roblox evidence (03) can override it. Show the numbers and the evidence used, not only the total.

Score each line 0, 1 or 2, using the rule given. Record the evidence label for each.

| # | Item | 0 | 1 | 2 | Evidence needed |
|---|---|---|---|---|---|
| S1 | Off-platform demand is recent and multi-source | One source, or only all-time totals | Two sources, or one recent source | Three or more independent sources, recent, with dates | Source list with dates |
| S2 | Source metrics are verified | Developer-reported or unsourced | Developer-reported with a screen | Platform-shown or third-party tracker with capture date | Screenshot or URL with date |
| S3 | Demand is for the loop, not one creator | One creator or one video dominates | A few creators | Many distinct creators | Distinct channel count |
| S4 | Transfer test (section 5) | Three or more fail | One or two fail | Zero fail, and at least five pass | Results for Q1 to Q7 |
| S5 | Roblox genre gap (section 6) | Crowded cell | Thin cell | Empty or mismatched cell with genre demand elsewhere | Grid with threshold and date |
| S6 | Timing window (section 7) | Roblox version already launched | Window closing or uncertain | Window open, dated, with a shippable prototype | Three dates and a build estimate |
| S7 | Rights (section 8) | Unclear or copying protected material | Rights in progress | Developer owns the source or holds a written license | License or ownership statement |
| S8 | Audience overlap | Off-platform audience clearly adult and device-specific | Partial overlap | Clear overlap in age and device | Audience evidence |

Reading the total [heuristic]:
- 14 to 16 with S4 and S7 at 2: the signal and the transfer both look sound. Proceed to the critique with the usual Roblox-side tests in 03.
- 9 to 13: the signal is real but the transfer, timing or rights need work. Name the items at 0 or 1 as the plan's first steps.
- 0 to 8, or S7 at 0: do not recommend porting. Recommend an original game or a genre shift (section 6), and say why.

Hard rules that override the total:
- S7 at 0 blocks porting, whatever the total.
- S4 with two or more fails means the loop does not transfer as-is, whatever the other scores.

---

## 10. Evidence to request from the developer

Ask for these before scoring. Ask for each item in a form that can be checked: a screenshot with date, a URL, a document. Do not accept a number in a chat message as evidence without a source.

1. **The off-platform source.** The URL of the Steam page, the portal page, the video or the post the developer relied on, with the date they saw it.
2. **The wishlist or follower number, if quoted.** A screenshot of the developer's dashboard for wishlists, or the Steam page showing followers, with the date. Note any figure that comes from the video or a press release.
3. **The count of distinct creators.** A list of the channels that posted about the fantasy or loop in the last 90 days, with dates.
4. **The Roblox search screenshots.** The fantasy term, sorted by visits, with the date and the top 20 results, and the genre tag on each game page where shown.
5. **The genre grid.** The filled grid from section 6.3 for their candidate fantasies, with the threshold they used.
6. **The rights position.** Whether they own the source game, hold a written license, or are building an original game inspired by a mechanic. Ask for the license or the ownership statement, not only a yes or no.
7. **The reference game's name and creator, if the game is a port or inspired by a specific title.** Record it as stated and ask for the rights evidence. Do not infer the creator.
8. **The build estimate.** The number of weeks to a playable prototype, and to a version that can be tested with players. Ask who on the team will build the Roblox-specific systems.
9. **The target age and device mix.** Their stated audience, and the evidence for it (their own analytics, age rating, the platform's audience data).
10. **The playtest notes.** Any observation of a young player on a phone using the prototype without instruction, with date and device.
11. **Their own telemetry, if any.** PTR, first-play bounce and play days from a prior game, as described in 08-measuring-market-fit.md.

If the developer cannot provide items 1, 4, 6 or 8, Claude should say that the critique is limited and mark the affected scorecard items as unknown rather than guessing.

---

## 11. Using web tools to check signals [web]

Claude may have web search or web fetch tools in some sessions. Check which tools are available before stating that a check was done. Do not claim a web check that did not happen.

When web tools are available:
- Read the platform page directly where possible (the Steam store page, the portal page, the video page, the Trends page). Record the URL and the capture date.
- Label every figure read this way as [web]. Note that the page may show a different number to a logged-in or different-region viewer.
- Verify a third-party tracker against the platform page before using its number. Trackers can be stale, can estimate, and can change their method. Label them by name.
- Do not treat a search-engine snippet as a verified count. Open the page.
- Do not read a number from a page that says it is an estimate as a measured figure.
- Do not fetch a page to confirm a rights claim and then treat the page as a license. A public page is not a license.
- When a web read conflicts with a speaker's number, report both, the dates, and the conflict. Do not pick the more flattering number.

When web tools are not available, say so and list the checks the developer must run (section 10). Do not invent a count.

Roblox's own pages (game pages, search results, charts) are in the same position. Claude usually cannot browse Roblox from the developer's repository. Use the developer's screenshots or a labelled third-party tracker, as described in 03 section 3.

---

## 12. Speaker anecdotes: register

Record each as a speaker anecdote, with the claim as the speaker made it, in the critique. Do not add the figure to a scorecard as verified.

| Anecdote | Claim as the speaker made it | Label | What to check |
|---|---|---|---|
| Secure the Airport | Went from about 50 to 100 concurrent users to about 38,000 after a post; the speaker says he did not make it [speaker anecdote] | Speaker anecdote | Developer, date, current CCU from a tracker |
| Totally Secure Airport (Steam) | Not yet released at recording; about 200,000 wishlists; a Roblox version by a developer who beat others to market [speaker anecdote] | Speaker anecdote; wishlist likely developer-reported | Steam page, follower count, dated wishlist source, release status |
| Airport Security (CrazyGames video) | About 6.2 million views, "four years ago," a Unity game with a similar loop [speaker anecdote] | Speaker anecdote | Video URL, current views, whether it is the same game |
| Mecha Chameleon | About 10 million Steam sales; Roblox version with about 55,000 and 42,000 concurrent users [speaker anecdote] | Speaker anecdote; rights not stated | Steam sales source, Roblox version's developer, license |
| My Gaming Cafe | Found at about 1,000 concurrent users; peaked at about 15,000 to 20,000 "if I remember correctly" [speaker anecdote] | Speaker anecdote, from memory | Tracker history, date |
| Firefighter game | About 1,000 concurrent users steadily for a couple of years; created in 2018; about 225 million visits [speaker anecdote] | Speaker anecdote | Game page, created date, current active players, visits |
| FPS games (genre-level) | The speaker says FPS games "print" at about 3,800 CCU and may earn $30,000 to $50,000 a month, depending on monetisation; he does not name the game the figure belongs to [speaker anecdote, estimate] | Speaker estimate | Name the game and its tracker data; do not repeat the revenue as income |

Discrepancies to keep in the record:
- The firefighter game's "since 2018" and "a couple of years" describe a steady count over time. The source describes the game as created in 2018 and steady at about 1,000 concurrent users for a couple of years. Do not restate the period as a continuous count since 2018 unless a tracker shows it.
- The speaker's revenue estimate for a game is his guess from its concurrent user count and monetisation. Do not treat it as a figure.

---

## 13. Where designers disagree

- **Copy the proven loop, or never copy at all.** Some developers say a proven loop is safe to clone with new art. Others say any clone is a dead end. Default: borrow the mechanic and the genre, never the expression. Deviate when the developer owns the source game and has a license, in which case a faithful port with the developer's own name and art can be a legitimate product.
- **Speed versus originality.** Shipping fast captures a window but a fast copy can be weaker than a slow original. Default: ship a small original version fast. Deviate when the window is closing and the developer has a rights-clear twist already designed.
- **Trust the off-platform signal, or distrust it.** Some see a wishlist or a view count as strong evidence. Others say off-platform interest is weak until it becomes Roblox play. Default: treat off-platform signals as a reason to investigate on Roblox, and score them as one input (section 9). Deviate when the Roblox-side evidence (03) is already strong and the off-platform signal only confirms it.
- **Mobile first, or PC-style depth.** Some argue a loop should be designed for PC and simplified for phones. Others design for phones first. Default: test the loop with touch before building anything else (Q1 in section 5). Deviate when the audience is clearly on desktop, which must be shown with the developer's own data.

---

## 14. Common mistakes

- **Treating the speaker's wins as a method's record.** The examples are chosen wins. Ask for the failures.
- **Treating a wishlist as a Roblox demand figure.** A wishlist measures intent to buy on another platform. It says nothing about Roblox play or retention.
- **Adding views, wishlists, live viewers and CCU into one total.** They measure different things. Score each separately.
- **Counting one creator's videos as many signals.** Count distinct creators.
- **Using all-time totals as current demand.** Record the window.
- **Using an empty genre cell as a green light.** Check genre demand and transferability first.
- **Copying a name, art or layout because the loop is free to use.** A loop can be free while its expression is not.
- **Claiming the rights for a port without a license or ownership statement.** Ask for the document.
- **Assuming a Roblox version's creator or license.** Do not infer either from a page, a video or a count.
- **Repeating the "Pareto principle" as the basis for a remix rule.** Name the heuristic for what it is.
- **Treating the transferability test as passed by default.** Answer each question with evidence.
- **Ignoring touch input.** Most Roblox players are on phones and tablets (06 section 3.4). Test Q1 first.
- **Letting a fast clone plan skip the twist.** Speed without a twist lands in the red ocean (02 and 04).

---

## 15. Output Claude should produce

When applying this file, Claude writes these items into the critique and the change plan. Keep each short, with its evidence label.

1. **Off-platform signal table.** For each source the developer or Claude used: platform, metric as shown, value, time window, capture date, evidence label, what it proves, what it does not prove. Use the table in section 3.9 as the template.
2. **Source reliability note.** Which figures are platform-shown, developer-reported, third-party estimates or speaker anecdotes. Flag any figure that could not be sourced.
3. **Transferability results.** Q1 to Q7, each with pass, partial or fail and the evidence. State the total result from section 5.2.
4. **Genre grid summary.** The fantasy rows, the genre columns, the cell states with the threshold and date, and the one or two open cells that pass section 6.3 Step 6. Mark any cell that depends on a speaker's reading.
5. **Timing statement.** The three dates from section 7.4 and the reading of the window: open, closing, closed or unknown.
6. **Rights statement.** For any reference game: what is borrowed (mechanic, genre, theme), what is not (name, art, characters, distinctive levels, UI, music, story), the developer's ownership or license position, and each element that must change. State that the critique is not legal advice.
7. **Scorecard.** The S1 to S8 table from section 9 with the scores and evidence, the total, and the hard-rule check.
8. **Evidence request.** The items from section 10 the developer has not supplied, in the order Claude needs them.
9. **Speaker anecdote register.** Each anecdote used in the critique, labelled, with what to check, as in section 12.
10. **Plan items.** Numbered changes, each with a reason, an evidence label and the file it depends on (for example, "reframe the loop for touch, see 15 section 5 Q1; mutation method, see 04"). Do not propose a port until the rights statement is complete.

Where the evidence is thin, say so in the critique and keep the claim at its evidence level. A critique that says "the signal is a speaker anecdote and the rights are unknown; the next step is the developer's license and a dated search" is more useful than a confident recommendation built on a single video.

Cross-references in this file:
- 01-supply-demand-and-market-phases.md (phases, first-mover research, the clone mechanism)
- 02-blue-red-purple-oceans.md (ERRC and the red-ocean position of copies)
- 03-validating-demand-and-execution.md (Roblox-side scorecard and search procedure)
- 04-mutation-and-meaningful-twists.md (how to change a loop enough to be yours)
- 05-metadata-title-thumbnail-icon.md (Roblox uniqueness and packaging rules)
- 06-audiences-and-underserved-markets.md (age mix and device mix)
- 07-templates-clones-and-trends.md (clones, trend-following and IP limits)
- 08-measuring-market-fit.md (telemetry after launch)
- 11-deliverables-and-code.md (deliverables and code, if a twist needs gameplay changes)
- 14-analysis-and-critique.md (the critique format)
