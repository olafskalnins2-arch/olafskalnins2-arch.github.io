# Idea sources off-platform: where to mine game ideas and what to write down

When to read this: when a developer or Claude needs candidate game ideas, needs a place to look for a fantasy or core loop that already works somewhere else, or needs the weekly mining routine and the Idea Log format. Read 02-demand-signals-and-scoring.md once a candidate exists, because that file turns what you found into a measured signal and a score. Read the reading rules for each platform in roblox-market-fit's 15-off-platform-demand-signals.md, section 3, before quoting any number from a source. This file says where to look, what to record and what translates. It does not repeat the reading rules.

---

## 1. What mining is for

Mining produces candidates. It does not decide that a candidate is good. The speaker closes his talk by saying that game ideas are abundant, that nothing should be gatekept, and that execution is the hard part: making people do what they say they will do, and finding talented developers [speaker anecdote; the claim is sound in substance and the source is his opinion]. Take that as the job description. Mining should be cheap, frequent and disciplined, and every candidate it produces should go into a cheap test (07-idea-validation-pipeline.md), not into a long build.

Rules for every mining session:

- Mine for candidates that carry a dated signal. An idea with no dated source is a thought. Keep it in a parking list with the words "no dated signal yet," and do not score it as a candidate.
- Cap the output. More than about ten new candidates in one session is more than anyone can check. Keep the ten with the strongest sources. Log the others as dropped, with the reason.
- Mining is not building. Do not start a prototype (11-luau-prototype-kit.md) from a mining session. A prototype comes after a candidate has a score and a named test.
- Log every candidate, including the dropped ones. The log is the denominator for the survivorship check in 02, section 10. A log that holds only the ideas that were promoted shows the hits and hides the misses.
- Write the source down the moment you see it. A URL, a capture date and the metric as shown. A source you cannot find again later cannot be checked.

---

## 2. Evidence labels

Use the labels from roblox-market-fit 15, section 1, without change: [speaker anecdote], [observed], [user], [web], [inferred], [heuristic]. Apply them to every source entry in the Idea Log (section 7).

Three working rules for mining specifically:

- A screenshot the developer supplies is [user]. Record the date printed on the screenshot or the date the developer took it. If neither is available, the entry is [user, undated] and cannot be scored above the lowest verification level in 02.
- A page Claude reads through a web tool is [web]. Record the URL and the capture time. Do not read a search-engine snippet as the page.
- A claim made in a video is [speaker anecdote] unless the same number is shown on the platform. Repeat it as "the speaker says," and do not copy it into a table as a metric.

---

## 3. The translation rubric used for every source

Each source in section 4 is rated against the same six features. The features come from the transferability test in roblox-market-fit 15, section 5, and from the speaker's stated preferences. Rate each one strong, medium or weak, and say why in one line.

1. **Social play.** Can two or more players share the loop, through competition, co-operation or a party format? Roblox is a multiplayer platform at its core. A loop that is solo by nature can still work, but it has to earn its place against games that already offer a crowd. The speaker favours multiplayer games and PvP cart games [speaker anecdote; his preference, and his view that PvP cart games are underserved is his opinion].
2. **Short sessions.** Does one meaningful round finish in about one to three minutes? Short rounds let a player leave and come back without losing progress, and they suit a phone. Roblox's own retention measures (play days, first-play bounce; see roblox-market-fit 08) reward loops players return to, so a round length is a hypothesis to test, not a fact.
3. **Touch controls.** Can the loop be played with one thumb? A loop that needs a mouse, precise aim or keyboard shortcuts scores weak, because most of Roblox's audience plays on mobile (roblox-market-fit 06, section 3.4, gives the current device mix).
4. **Readability for a young player.** Can a child name the goal from the thumbnail and the first screen? This is the kid-readability test (roblox-market-fit 15, section 5, Q6; 16-readable-proven-mechanics in that skill).
5. **Maturity of the source.** Is the source a young audience's game, or an adult game? Roblox uses four content maturity labels: Minimal, Mild, Moderate and Restricted. Per the research notes, Restricted is limited to age-verified 18+ users. Adult-rated sources must be reworked, and the reworked version must match the label the Roblox game will actually receive (05-ip-originality-and-ethics.md).
6. **Translation effort.** Is the source 2D or 3D? A 2D source needs creative translation into 3D. A source made in a 3D engine is closer to Roblox, though the speaker's point that Unity-made browser games are easier to translate is his view [speaker anecdote] and still needs the expression check in 05.

Record the six ratings in the Idea Log entry. A source with three or more weak ratings is a poor first candidate unless the fantasy is unusually strong.

---

## 4. The sources

Each entry gives the search method, what to record, what translates to Roblox, and the typical traps. Where the speaker names an example, it is labelled as an anecdote. Examples are illustrations of method, not evidence about the named games.

### 4.1 Addicting Games

**Search.** Open the site's popular or top lists. Record the list name, each game's rank, and the play or vote count as the page shows it. Open the game page and note whether it links gameplay videos. Note the developer as shown.

**Record.** Title, URL, list name and rank, play or vote count with its label as shown, capture date, developer, engine if the page says, whether creator videos are linked and how many.

**Translates.** Strong for short, single-verb loops such as tower defence, popping, catching or sorting. Medium for social play, because most browser games are single-player. Weak where the loop depends on a mouse.

**Traps.** Lists may rank by all-time totals, so an old game can look current. Featured placement drives plays (roblox-market-fit 15, section 3.2). Many older games depend on Flash-era technology; see section 4.7 before treating them as current.

**Speaker example.** The speaker says Bloons Tower Defense inspired a Roblox game called Pop a Balloon, and that the Roblox game's developer, another YouTuber, says so publicly [speaker anecdote]. Check the developer's public statement before citing it. A public statement of inspiration is useful, but it is the developer's claim.

### 4.2 Coolmath Games

**Search.** Open the top 10 and the most-popular pages. The speaker says the site is worth checking because "we played this in school because it wasn't blocked" [speaker anecdote about the site's history]. Note the audience framing as the site itself presents it.

**Record.** As in 4.1, plus the site's own audience description if one is shown.

**Translates.** Strong for puzzle loops and one-verb loops with a clear goal. Weak where the core is 2D physics that will not survive a move to 3D without a full redesign.

**Traps.** The translation cost from 2D is real. The speaker's example is Tiny Fishing, which he says has about 3 million ratings and is a 2D Flash game, so that "it takes some creativity to turn it into a working 3D Roblox game" [speaker anecdote]. A rating count can be all-time; record the window. Rating counts measure people who rated, not people who stayed.

### 4.3 CrazyGames

**Search.** Open the popular games list and scroll it. Open each candidate and check its engine where the page shows it. The research notes say many CrazyGames titles are made in Unity or WebGL, so some are already 3D. Verify each page; do not assume.

**Record.** Title, URL, votes and ratings as shown, creator videos linked on the page (count, channel, date and view count for each), multiplayer or not, engine, developer.

**Translates.** This is the speaker's favourite browser portal, because Unity 3D games are closer to Roblox's 3D world [speaker anecdote, his preference]. He prefers tycoon and simulator games, and games that can be played with friends. Strong for tycoon, simulator and social loops. Medium for 3D action, where controls must be simplified for a phone.

**Speaker examples.** An airport security game with about 85,000 votes, and a major YouTuber's video of it with about 6.2 million views, posted "four years ago" [speaker anecdote]. A PvP cart game with about 200,000 votes [speaker anecdote]. The speaker's view that PvP cart games are underserved on Roblox is his opinion and needs a Roblox-side check (roblox-market-fit 15, section 6, grid).

**Traps.** Unity 3D is not a licence to reuse anything. A game's engine says nothing about whether its art, names or code can be used (05-ip-originality-and-ethics.md). Votes can be pushed by portal promotion. A creator video on a game page is one video, and the concentration test in 02, section 3.4 applies. The speaker tells viewers to "dig deeper" and check whether creators played the game, which is the right instinct; do it with dated, distinct channels.

### 4.4 Poki

**Search.** Open the popular or most-played pages and the trending lists. Poki also publishes game-intelligence reports with category data. The research notes list a report on car games dated September 2026. Open it, check its date and method, and do not cite it from the notes alone.

**Record.** For a game: title, URL, list name and rank, category, capture date. For a report: title, publication date, the metric it uses, the window it covers, and the URL.

**Translates.** Category reports are good for direction: which kinds of loop are growing on a portal. They are weaker for a single game. Use them to choose a category to mine, then go to the game pages.

**Traps.** Poki curates and promotes its catalogue, so placement and paid promotion shape its rankings (roblox-market-fit 15, section 3.2). A platform's own report is self-reported by the platform. Label it as such, do not treat it as an independent audit, and do not read a category trend from one month as a durable one.

### 4.5 Newgrounds

**Search.** Open games, then popular and top-rated. The speaker calls Newgrounds an honourable mention and says the approach is "same deal": look for demand signals [speaker anecdote].

**Record.** Author (as shown), rating and vote count, plays or views as shown, upload date, and any credits for music or art. Credits matter for the rights check in 05.

**Translates.** Strong for short experimental loops and for finding a mechanic that a more polished game has not yet tried. The archive holds many Flash-era games; see 4.7.

**Traps.** Mature content is common. Many entries are short jam or experimental pieces built in days. Authors often use pseudonyms; record what is shown and do not try to identify the person.

### 4.6 itch.io

**Search.** Open top sellers, popular, and free games. Use tags such as multiplayer, tower defence, simulation or party. Game-jam entries are listed with their jam name, which is a useful filter for quick mechanics.

**Record.** Title, price (free or paid), rating and rating count as shown, tags, creator, date of the last update, and whether the page links to a Steam or mobile version.

**Translates.** Strong for small loops and prototypes. Many entries show a loop in a few minutes, which lets you test readability quickly. Note: the speaker does not mention itch.io. It is in the research notes as a source for indie games and is included here on that basis.

**Traps.** Quality is uneven. A jam entry was built in a short time, so its loop is a sketch, not a proof. A paid indie game may have a small audience. A game's creator may license it, so check rights before using any element.

### 4.7 Flash and the legacy lineage

This is the speaker's first method and the root of several Roblox games he cites. The argument is simple: a game that was popular and then disappeared from modern browsers shows past demand for a loop. If no modern version exists, the fantasy may be a gap.

**The fact that matters.** Adobe set Flash Player's end of life for 31 December 2020, and major browsers stopped running Flash content in 2021 [general knowledge; confirm current dates before quoting]. A large part of the browser-game archive from the 2000s and early 2010s became unplayable in ordinary browsers.

**Search.** Start from the speaker's examples and the archives. The speaker names The Forge, inspired by a Flash game called Jack Smith, and The Abyss, inspired by The Fisher Cat [speaker anecdote; he says the Forge developer has said this publicly]. Open the archive pages to understand the loop. Treat archive pages as records. Do not download game files for redistribution, and do not copy assets. Log the archive's name and the date you accessed it.

**Record.** Original release date, peak play count and its date, last update, the platform on which the game was last played, whether a modern version exists anywhere (search Roblox, Steam, mobile and the web, dated), and the number of recent comments about the game.

**Translates.** Many Flash games are 2D. A 2D loop needs creative translation, as with Tiny Fishing. Loops of a different kind map well: a tower defence or a lane-defence loop maps to a 3D Roblox tower defence; a resource-collecting loop maps to a tycoon; a catching or sorting loop maps to a simulator.

**Traps.**
- A fall in plays may be access loss, not loss of demand. A game that no longer runs cannot be played, so its counts stop rising for reasons unrelated to interest. This is the most important trap in this source. Section 5 of 02 gives the test.
- The audience that remembers a Flash game is often adult. Nostalgia is a real signal of past attachment, not necessarily of a current young audience.
- Many Flash games are copyrighted. Their loops are free to use; their names, art, music and levels are not (05).
- "Old demand, no modern version" is a claim that has to be checked on each platform on the day, not assumed.

**Speaker anecdotes.** The Forge ← Jack Smith; The Abyss ← The Fisher Cat. Both are the speaker's report of a developer's public statement [speaker anecdote].

### 4.8 Mobile app stores: iOS App Store and Google Play

**Search.** Open the top free, top grossing and category charts. Check the chart on the day you search, and check it again after a week. The speaker's instruction is "see what's popping on the app stores" [speaker anecdote].

**Record.** Store, chart, category, country, capture date, download band as the store shows it (Google Play shows ranges such as "1M+"), a sample of the most recent reviews, developer.

**Translates.** Strong for loops built for a thumb. A mobile game that holds a chart position has passed the phone test that Roblox's audience is most likely to face. The closest analogue to Roblox's device base is the phone.

**Speaker examples.**
- A meme "fake mobile game ad" that was turned into a Roblox game with about 11 million visits and about 13,000 concurrent users at one point. The speaker says it "kind of died" but the developer capitalised on it [speaker anecdote].
- My Singing Monsters, which the speaker says has 50 million downloads, and which his My Singing Brainrot was based on. He says he reskinned it with a theme that was popular at the same time [speaker anecdote].

**Traps.**
- Top grossing charts show spending mechanics. Those mechanics depend on in-app purchase patterns that do not transfer directly to Roblox's policies, pricing or age mix (see the roblox-monetization skill).
- Paid user acquisition can push a game up a chart for a short time.
- A title close to an existing brand carries trademark risk. The speaker presents "My Singing ___" as a smart reskin. Treat it as a risk to flag, not an approach to copy. Check 05 before any name is used.
- A meme-driven game can fall away quickly, as the speaker says of the fake ad game. Record how long its demand lasted.

### 4.9 Mod and custom-mode lineages

The speaker calls this his super bonus [speaker anecdote]. These are the modes that built whole genres inside other games. They are fertile because the loop is already a social, round-based game, and because a mode that was popular in a crowded older game has a built-in audience of players who know its verbs.

**The lineages named in the speaker's talk and the research notes.**
- Minecraft minigames: Spleef and BedWars (named by the speaker), and SkyWars and Hunger Games (named in the research notes).
- Garry's Mod modes: Prop Hunt (named by the speaker) and Trouble in Terrorist Town and Murder (research notes).
- Warcraft III and StarCraft custom maps (research notes): the tower defence and MOBA lineages.

**Search.** Search each mode's name plus "minigame" or "mode" on the platform's community hub. Find the earliest version you can. Record the first date you can document, the platform, and the most recent update.

**Record.** Mode name, the platform it ran on, its rules in one sentence, player count, round length, the round verbs (hide, seek, build, survive, eliminate, guess), date of the most recent update, and the Roblox games that use the same verbs.

**Translates.** Strong. Round-based, social, short, with clear verbs and a readable goal. The speaker's example is Hide or Die, which he says is basically Garry's Mod Prop Hunt, changed to 6v6 [speaker anecdote]. Roblox already has many games in these lineages, so the question is the genre cell, not the mode itself. Use the grid in roblox-market-fit 15, section 6.

**Speaker's claim about price.** He says Prop Hunt is "only on Steam" and costs "say, $20," and that a kid without a PC or the money wants to play it [speaker anecdote]. The price is his figure. The access gap it illustrates is in 02, section 6.

**Traps.**
- The mechanic is free to use. Models, names, maps and the mode's distinctive presentation are not (05).
- Fan-made modes often use copyrighted models and sounds. Check the license of every asset before reuse.
- A familiar verb reads well and may be crowded. Familiar does not mean open.
- A mode that has won once is a template. The trend risk is in roblox-market-fit 07-templates-clones-and-trends.md.

### 4.10 Social platforms: TikTok, Reels and Shorts challenges

**Search.** Open the challenge hashtags, the trending sounds and the challenge feed on each platform. The speaker's favourite source, because "the minigames are very easy to make" [speaker anecdote].

**The examples he names.** Bomb Chip, which he says has about 260 million visits; Blind Shot and Silent Assassins, which he groups as "games like this"; the lying challenge, which he says has about 78 million visits and works like this: the person on the left describes what is in their hands and the other guesses; and Rubber Band Watermelon, which he says has almost 20 million visits [speaker anecdote for all figures]. The transcript presents these figures as the games' visits on Roblox. Record them that way, and verify each on the Roblox game page with a dated capture.

**Record.** Challenge name; the original clip's date and view count; the rules as stated in the clip; the number of distinct channels doing the challenge in the last 90 days; the audio used and its rights status; each Roblox game built on the challenge, with its visits, active players and capture date.

**Translates.** Strong. A minigame with a social rule (guess, bluff, race, shout, hide) suits Roblox multiplayer. The speaker's example of the lying challenge is also a distance example: people who see the challenge want to play with a friend in another country, and Roblox lets them (speaker's point).

**Traps.**
- A challenge may be a video moment, not a loop a player will repeat. Test the repeat with play days, not with the clip's views.
- Trends end quickly. A challenge that peaked last month may have no audience left when the game ships.
- Audio used in the clip may be licensed to the creator. Do not use the clip's sound in the game without a license.
- The speaker concedes that balancing still takes talent, and that low dev time does not mean low effort [speaker anecdote].
- Many challenges are aimed at teenagers or adults. Check the maturity label of each one before adopting it (see 4.13 for real-world content and 05 for expression).

### 4.11 YouTube creator videos and their comments, including Shorts

**Search.** Search the game name plus "gameplay," the fantasy name plus "game," and the fantasy name plus "roblox." Sort by views and by date. Record both sets, because the Roblox search is the side you need for the Roblox check.

**Record.** Video title, channel, upload date, views as shown, and a sample of comments with their demand phrases, classified as in 02, section 3.5.

**The speaker's example.** He says he saw a comment on a YouTube Short of a creator playing Prop Hunt: "Where can I play this game? I don't have a PC. I wish I could play this game." He reads comments like this as demand signals [speaker anecdote; one comment from one video].

**Translates.** Strong for access-gap signals. A creator's video also shows the loop in motion, which helps a readability check. The comment section tells you what the audience wants to do with the loop, not what the creator wants to sell.

**Traps.**
- Comments are noisy. Bots, spam, jokes and copy-pasted lines are common. A single comment is an anecdote.
- Creators can be paid, and a sponsored video is not organic interest (roblox-market-fit 15, section 3.3).
- The views on one video belong to that video. Count distinct channels (02, section 3.4).
- Videos about a real-world activity (a real airport, a real fire crew) are not videos about a game. Filter them out.

### 4.12 Board, party and playground games

**Search.** Build a list of classic party and playground games: hide and seek, tag, musical chairs, charades, Simon says, the lying game the speaker's challenge recreates, and board game families built on bluffing, trading, deduction and racing. Use the names a child would use.

**Record.** The game in plain words; number of players; the verbs; the round length; the standard rules; and whether a Roblox game already performs the same verb. Check the verb on Roblox with the grid in roblox-market-fit 15, section 6, not from memory.

**Translates.** The strongest readability in this file, because a child already knows the rules. Party and playground games are social by default. The novelty must come from the twist, which is why this source produces the most candidates and the most crowded cells.

**Speaker note.** The speaker says that Cole saw hide-and-seek demand with weak execution and built a game that took market share [speaker anecdote, secondhand]. That is the speaker reporting another person's account. Do not treat it as the state of the hide-and-seek market today.

**Traps.**
- Board game names, boxes, cards and art are protected expression. The mechanics are not (roblox-market-fit 15, section 8, gives the general line).
- Deduction and hidden-information games can be hard for a young player to read on a phone. The hidden information needs a clear interface.
- A classic verb that is common on Roblox may need a twist before it is worth a candidate slot. The mutation method for a twist is in roblox-market-fit 04-mutation-and-meaningful-twists.md, and the trend rules are in 04-trends-challenges-and-minigames.md in this skill.

### 4.13 Real-world jobs, hobbies and everyday fantasies

**Search.** Search the job or hobby as a plain phrase: airport, firefighter, fishing, lifeguard, delivery, farm, mining. Then ask what a real worker or enthusiast does each minute, and what they do not do. Use the core-fantasy questions in 03-core-fantasy-and-adaptation.md.

**Record.** The fantasy in one sentence; the role the player takes; the verb the worker performs; the goal; the setting; the real-world rules that matter; and how the rules can be shown to a young player without a manual.

**The speaker's examples.**
- Airport security, which he says gives the player the core fantasy of being a TSA agent, and clippable moments [speaker anecdote]. For the Roblox airport games he cites, see roblox-market-fit 15, section 7, which carries the anecdote register. Do not repeat its figures here.
- A firefighter game that he says has held about 1,000 concurrent users steadily for a couple of years, was created in 2018, and has about 225 million visits [speaker anecdote]. Check the game page, its created date, current active players and visits before using the figures.

**Translates.** Strong readability when the verb is simple: check, extinguish, rescue, deliver, guard, catch. Real-world hobbies with a social side (fishing with friends, cooking together) fit Roblox's social play.

**Traps.**
- Real procedures are dense and can be wrong. A game that gets the rule set wrong loses the players who know the job.
- Real agency names, uniforms and logos carry trademark and endorsement risk. A game that uses a real agency's name or branding as if it were official needs permission. Use a fictional agency or a generic one.
- A rescue fantasy must not depict serious injury in a way that breaks the rating the game is aiming for. Check the Roblox maturity label before the art is made.
- Some jobs are familiar only to adults. The fantasy may be readable for adults and opaque for a child.

---

## 5. Cross-source rules

Apply these to every source in section 4.

- **Translate the mechanic, not the expression.** The verb, the round, the rule and the goal are free. The names, art, music, layout and text are not (05). The speaker's advice to "mix several proven mechanics" is design advice, not a rights position [speaker anecdote].
- **Read every count in its window.** Record the window as shown. Use the snapshot method in 02, section 3.1, to get a recent rate from two dated captures.
- **Ask which audience produced the number.** A browser portal's players, a video's viewers, a chart's downloaders and a commenter are different audiences. Record which one before you add the number to a log.
- **Rework adult sources to the target label.** Roblox Kids accounts (ages 5–8) can access only Minimal/Mild games that passed Roblox's selection process; Roblox Select accounts (9–15) can access games up to Moderate; Restricted is 18+ only [official, Roblox newsroom/Help Center 2026 — check Creator Hub "Roblox Kids and Select" for current rules]. The speaker's point that a kid should be able to understand the game is the readability test (roblox-market-fit 16) applied to content [speaker anecdote, extended in the research notes].
- **Do not treat a source as a Roblox metric.** A Steam wishlist, a YouTube view, a portal vote and a chart rank are not Roblox concurrent users (roblox-market-fit 15, section 4, rule 5).

---

## 6. The weekly idea mining routine

Run this once a week, in a fixed slot. Total time is about 90 minutes. It is designed to be a habit with limits, not an open-ended search.

### 6.1 The rotation

Each week covers one or two source groups. Eight groups cover the whole list in eight weeks, then the rotation repeats.

| Week slot | Source group | Sections |
|---|---|---|
| 1 | Browser portals (Addicting Games, Coolmath, CrazyGames, Poki, Newgrounds, itch.io) | 4.1 to 4.6 |
| 2 | Legacy Flash lineage and archives | 4.7 |
| 3 | Console and PC (Game Pass catalogue, Steam) | Use roblox-market-fit 15, section 3.1 for Steam; the Game Pass note is in 6.3 below |
| 4 | Mobile stores (iOS, Google Play) | 4.8 |
| 5 | Mod and custom-mode lineages | 4.9 |
| 6 | Social challenges and creator comments (TikTok, Shorts, Reels, YouTube) | 4.10 and 4.11 |
| 7 | Party, playground and board games | 4.12 |
| 8 | Real-world jobs and hobbies | 4.13 |

If a week's group yields nothing with a dated signal, log that fact. A dry week is data.

### 6.2 The steps and their time limits

1. **Review the log (10 minutes).** Open the Idea Log (section 7). Check every candidate parked from last week. Check any candidate with a snapshot due (02, section 3.1). Drop anything whose kill date has passed.
2. **Capture (30 minutes).** Work through the week's source group. Stop at ten new candidates, even if more are visible. For each, write an Idea Log entry with the source, URL and capture date. Do not open a Roblox search yet.
3. **Check the Roblox side for up to three candidates (20 minutes).** For each of the three strongest, search the fantasy on Roblox, sorted by visits, and record the top 20 as roblox-market-fit 15, section 6 describes. Record the date. Other candidates wait.
4. **Score the three (15 minutes).** Use 02, section 8, for the Idea Demand Score. Record both the raw score and any gate result. Run the transferability questions from roblox-market-fit 15, section 5, for each of the three.
5. **Decide (10 minutes).** Each candidate gets one outcome: promote, park or drop.
   - Promote: the candidate has a score of 60 or more, no gate, and a named cheapest test (07). Promote at most three a week.
   - Park: the candidate has a dated signal but a missing piece. Write the missing piece and a revisit date, usually two or four weeks away.
   - Drop: write the reason in one sentence. Dropped ideas stay in the log.

### 6.3 Standing checks in every session

- Game Pass: a title's presence in a subscription catalogue is a publisher or platform decision about placement. It is not evidence of demand on its own. The speaker's example, Quarantine Zone: The Last Check, which he says was a huge game, is a sales claim [speaker anecdote]. Its Game Pass presence does not show that its loop is wanted. Check the game's own reviews and plays on the source platform, and check whether the speaker's "obviously rated M" is correct for the game's current label (he says it is; verify).
- Steam: use roblox-market-fit 15, section 3.1, for the reading rules, and 02 for the measures.
- Snapshot discipline: any candidate with a number that will change over time gets a snapshot on its next revisit. Two snapshots give a recent rate; one snapshot gives a total.

### 6.4 Monthly and quarterly

- **Monthly calibration check.** For each candidate that was promoted and then built, record the Roblox outcome at 28 days on the telemetry the developer's game gives (roblox-market-fit 08 lists the measures). Compare the outcome to the candidate's score band (02, section 10). The first months will be too thin to calibrate anything. Do it anyway, so the record exists.
- **Quarterly source review.** Check whether any source has changed its interface, its counts or its rules. A change to a platform's counting method invalidates the old readings for that platform. Note the change in the log.

### 6.5 Rules for the routine

- No building during mining. No prototype starts from this routine.
- At most three promotions a week. More promotions than that exceed the team's ability to test.
- A candidate promoted but without a test within four weeks is dropped, with the reason logged.
- If the developer cannot supply the evidence for a candidate, the candidate is parked, not promoted. Ask for the items in roblox-market-fit 15, section 10, that apply.
- If no web tools are available in the session, the developer collects the screenshots and URLs for each week's group and gives them to Claude with the capture dates. Claude then scores from the developer's evidence and says which entries are [user].

---

## 7. The Idea Log format

Keep one log per project. Each candidate has one entry. Use the fields below in this order. Keep the entry short; a long entry is harder to check.

### 7.1 The entry template

- **ID:** a short code with the year and a sequence number, for example `2026-014`.
- **Captured:** the date you saw the source, `YYYY-MM-DD`.
- **Fantasy:** one sentence, in the player's words, for example "a checkpoint inspector who decides who gets through."
- **Core verb:** the one verb the player performs most, for example check, catch, hide, rescue, sort.
- **Source platform:** the platform name as the source shows it.
- **Source URL and page title:** the exact address and the page title.
- **Source type:** portal, store, video, comment, chart, mod hub, social challenge, real-world, or other.
- **Metric as shown:** the number and its label, exactly as displayed. Do not convert it.
- **Window:** the period the metric covers, or "all-time" if the platform shows only a total.
- **Capture date and time:** when you read the metric.
- **Evidence label:** one of the labels in section 2.
- **Signal level (02, section 2):** 0 to 4, with the evidence that sets it.
- **Distinct creators, last 90 days:** a count, with the list in a linked sheet if long.
- **Concentration:** the top item's share of the window's views or votes.
- **Transfer ratings (section 3):** the six ratings, each strong, medium or weak.
- **Roblox check:** date, search terms, sort, number of results read, genre tags seen, and the cell state from roblox-market-fit 15, section 6.
- **Idea Demand Score:** the raw score, the gates applied and the band (02, section 8).
- **Outcome:** promote, park or drop, with the date and one sentence of reason.
- **Next test:** the cheapest named test from 07, with an owner and a date.
- **Kill date:** the date after which the candidate is dropped if the next test has not run.
- **Revisit snapshots:** dates on which the metric was re-read, with each reading.

### 7.2 Example entry (invented, for format only)

The entry below describes an invented candidate. The title, numbers and dates are not real and do not describe any game.

- **ID:** `2026-031`
- **Captured:** 2026-10-04
- **Fantasy:** a ferry ticket checker who lets the right passengers through.
- **Core verb:** check.
- **Source platform:** an invented browser portal.
- **Source URL and page title:** placeholder, to be filled with the real page.
- **Source type:** portal.
- **Metric as shown:** "Plays 41,200" (invented).
- **Window:** all-time, per the portal's label.
- **Capture date and time:** 2026-10-04, 14:10.
- **Evidence label:** [user], with a screenshot dated 2026-10-04.
- **Signal level:** 1 (one capture, no trend yet).
- **Distinct creators, last 90 days:** 2 (invented).
- **Concentration:** 60 percent, from one video (invented).
- **Transfer ratings:** touch strong; short sessions strong; social medium; readability strong; maturity strong; translation effort medium.
- **Roblox check:** not yet done.
- **Idea Demand Score:** not yet scored.
- **Outcome:** park, 2026-10-04, because the signal has one capture and one video.
- **Next test:** take a second dated snapshot and list the creator channels.
- **Kill date:** 2026-11-01.
- **Revisit snapshots:** 2026-10-04 (41,200).

---

## 8. Speaker examples register (short form)

The full register of anecdotes, with what to check for each, is in roblox-market-fit 15, section 12. The list below gives the examples this file uses, with their source in the speaker's talk. Each is an anecdote.

| Example | What the speaker said | Label | What to check |
|---|---|---|---|
| The Forge ← Jack Smith (Flash) | The Forge was heavily inspired by Jack Smith; the developer said so publicly | Speaker anecdote | The developer's public statement, with date |
| The Abyss ← The Fisher Cat (Flash) | The Abyss was inspired by The Fisher Cat | Speaker anecdote | Both games' pages and dates |
| Pop a Balloon ← Bloons Tower Defense | Bloons TD inspired a Roblox game; its YouTuber developer says so | Speaker anecdote | The developer's statement, the Roblox game's current status |
| Tiny Fishing | About 3 million ratings; a 2D Flash game that needs creativity to make 3D | Speaker anecdote | The rating count, its window and the source page |
| Airport security (portal) | About 85,000 votes; a major YouTuber's video of about 6.2 million views, posted years ago | Speaker anecdote | The game page, the video's URL and current view count, whether it is the same game |
| Quarantine Zone: The Last Check (Game Pass) | Huge game; a Roblox game made nearly the same game; the speaker says it is rated M | Speaker anecdote | The source's own reviews and label; the Roblox game and its date |
| My Singing Monsters → My Singing Brainrot | About 50 million downloads; the Roblox game was reskinned with a trending theme | Speaker anecdote | The download band as the store shows it; the name's trademark status (05) |
| Prop Hunt → Hide or Die | Hide or Die is basically Garry's Mod Prop Hunt changed to 6v6; Prop Hunt is about $20 on Steam | Speaker anecdote | Prop Hunt's current price and platform; the game's current active players |
| Fake mobile game ad | A meme ad turned into a Roblox game with about 11 million visits and about 13,000 concurrent users at one point | Speaker anecdote | The game page, its visits and active players, dated |
| TikTok challenges | Bomb Chip about 260 million visits; the lying challenge about 78 million; Rubber Band Watermelon almost 20 million | Speaker anecdote | Each game's visits on Roblox, dated, and whether the challenge is still trending |
| YouTube Short comment | "Where can I play this game? I don't have a PC." | Speaker anecdote, one comment | The video's URL, the count of similar comments across channels |

---

## 9. Common mistakes

- **Treating the speaker's examples as a method's record.** He shows the games that worked. Ask which candidates from the same source did not. The survivorship check in 02, section 10, is the way.
- **Quoting a figure from the talk as a metric.** Every number in section 8 is his. Verify it on the platform or mark it as his.
- **Logging only the promoted ideas.** The log has to show the misses, or no calibration is possible later.
- **Mining without a window.** An all-time count is not a current signal. Record the window and take a second snapshot.
- **Treating one video as a trend.** Count distinct channels.
- **Choosing a source because it is easy to read.** Choose it because its loop translates. A source that reads well but needs a mouse fails the rubric in section 3.
- **Copying the name, art or audio of a source because the mechanic is free.** Expression is not free (05).
- **Using an adult source without reworking it.** Check the maturity label of the source and the target.
- **Building during mining.** A mining session that starts a prototype has stopped being mining. Start a new session for the build, after the score and the test exist.
- **Confusing a platform's own count with an independent one.** A portal's report about its own games is self-reported.
- **Assuming the game is still playable.** A Flash-era game may not run. A dead link is not evidence of a dead audience, and the reverse also holds.

---

## 10. Output Claude should produce

When applying this file, Claude writes these items into the mining report for the session. Keep each item short, with its evidence label.

1. **Session summary.** The source group covered, the date, the number of candidates captured, the number promoted, parked and dropped, and the reason for each drop in one line.
2. **Idea Log entries.** One entry per candidate, in the format of section 7.1. Use placeholders for anything not yet verified, and do not fill a field with a guess.
3. **Source reliability line.** For each source used, one line: platform-shown, developer-reported, third-party tracker, platform self-report, or speaker anecdote.
4. **Translation ratings.** The six ratings in section 3 for each candidate, with a one-line reason.
5. **Roblox-side results for up to three candidates.** The search date, terms, sort, the count of results read, and the cell state from roblox-market-fit 15, section 6. Note any result that is the developer's own game.
6. **Next tests.** The cheapest named test for each promoted candidate, from 07, with an owner and a date. Do not propose a build as a next test.
7. **Evidence requests.** The items the developer must supply before a candidate can be scored, in the order they are needed. Use the list in roblox-market-fit 15, section 10, where it applies.
8. **Kill dates.** The date after which each parked candidate is dropped if its test has not run.

If the session has no web tools, say so in the first line of the report. List the checks the developer must run, and do not invent a count.

---

## 11. Cross-references

- 02-demand-signals-and-scoring.md: the signal measures, the Idea Demand Score, the access gap, the survivorship check.
- 03-core-fantasy-and-adaptation.md: the core-fantasy questions used in 4.13.
- 05-ip-originality-and-ethics.md: names, art, audio, trademarks and the maturity rework.
- 07-idea-validation-pipeline.md: the cheapest test for each promoted candidate.
- 11-luau-prototype-kit.md: the prototype kit, used only after a candidate has a score and a test.
- roblox-market-fit/15-off-platform-demand-signals.md: the reading rules per platform (section 3), the transferability test (section 5), the genre grid (section 6), the porting rights (section 8), the porting scorecard S1 to S8 (section 9), the evidence request (section 10), and the speaker anecdote register (section 12). This file extends that one and does not repeat it.
- roblox-market-fit/02-blue-red-purple-oceans.md: the ocean definitions used in the Roblox check.
- roblox-market-fit/06-audiences-and-underserved-markets.md: the current age and device mix.
- roblox-market-fit/07-templates-clones-and-trends.md: the trend and clone risk.
- roblox-market-fit/08-measuring-market-fit.md: the telemetry used at 28 days.
- roblox-market-fit/16-readable-proven-mechanics.md and 17-mobile-friction-audit.md: readability and touch friction.
- roblox-monetization skill: any spending mechanic taken from a grossing chart.
