# Supply, demand and market phases on Roblox

When to read this: read this file before judging whether a Roblox game's weak discovery (low PTR, few organic plays, a title or thumbnail that looks like many others on the Home page or in search) is a packaging problem, a market problem, or a game problem. Read it again when the developer names a trend they want to join, when they say "everything in my genre is copies", or when they ask whether they should change their title or thumbnail.

## 1. The core claim and how far it goes

The source transcript argues one idea. A fantasy (a theme such as fishing, airports, firefighters, or a "Don't Wake the..." style hide-and-avoid loop) goes through predictable phases. A first game gets the demand. Template sellers and copycats then flood the market. Most copies die. The survivors are the ones that change their title, thumbnail, or twist. A developer whose game gets no players may be entering a market that is already saturated, and the market, not the game's quality alone, may be what limits exposure.

The argument is useful, but it has limits that Claude must state every time it applies it:

- The phase model is the speaker's model. It is a practitioner's heuristic, not a published Roblox finding and not an academic framework. Label it [speaker anecdote] when citing it as the speaker's view.
- The supporting examples are anecdotes: one trend, a handful of named games, and CCU numbers spoken on video. They were correct when recorded, if the speaker read them correctly, but they are not a dataset.
- Roblox's own documentation supports the narrower claim that near-duplicate metadata and content get less recommendation exposure. Roblox does not publish a similarity threshold, and it does not say that a saturated fantasy is a dead fantasy. Label that rule [official].
- Survivorship bias is a real risk. The games that survived are visible; the many clones that died are mostly out of sight, so a sample of "winners that mutated" can overstate how often mutation works.

Claude's default: treat the phase model as a hypothesis to test against the developer's own evidence and the observable market, and say so in the critique.

## 2. Supply and demand, applied to Roblox fantasies

Define the terms before reasoning with them.

- A fantasy is the player's wish, stated in one phrase: "run a fishing business", "be a first responder", "hide from a monster". A fantasy is what a player searches for or clicks on.
- Demand is the number of players who want that fantasy and act on it. It shows up as search volume for the phrase, the number of players in games that serve it, and how long those players stay.
- Supply is the number of experiences that offer that fantasy, weighted by how good they look and play. A fantasy with ten near-identical experiences has more supply than one with two distinct ones, even if both have the same demand.
- Attention is the scarce resource. Players do not choose among all experiences on Roblox equally; they choose among the handful the platform shows them on the Home page, in search results, and in charts. That limited shelf is the market in practice.

The consequences for Claude's reasoning:

- Demand for a fantasy is not the same as room for your game. A fantasy can have very high demand and still offer no room, because the attention it generates is spread across near-identical alternatives shown next to each other.
- A game can be good and still get no players if the shelf it is placed on is full of equal-looking options. Claude must not conclude "the game is bad" from low discovery without first checking the market.
- A game can be mediocre and still get players if the fantasy is new or underserved. Claude must not conclude "the game is good" from a single spike.
- Demand is not a yes-or-no property. Describe it on a scale: strong (many active players across many experiences), moderate (a few large experiences and a long tail), or weak (search returns little, and the active players sit in one or two games).

Diagnostic questions Claude should answer before any market verdict:

1. What is the fantasy, in the player's words, not the developer's?
2. What do players search for when they want it? Exact phrase, broad phrase, and related phrases.
3. What comes back? How many results look the same as this game, and how many are distinct?
4. Where is the attention? Does it concentrate in one or two experiences at the top, with a long tail of near-zero games, or is it spread evenly across many?
5. Is the demand stable, growing, or fading? Look at creation dates and update recency of the leading experiences.

Evidence labels for this section: the developer's search screenshots are [user]; the developer's own statements about their game's theme are [user]; what the repository says about the theme (place name, README, asset names, scripts) is [code]; conclusions about demand are [inferred] until the search results and player counts are verified.

## 3. The speaker's three phases

The transcript describes three phases. Use these as labels, and always attribute them to the speaker.

### Phase 1: first to market (blue ocean) [speaker anecdote]

One developer makes a clear, fun version of a fantasy that did not have a strong version before. Players find it, and the first game takes most of the attention for that fantasy. The speaker calls this "blue ocean, chilling, eating up tons of players and all the market share".

Characteristics on Roblox:

- Very few experiences with the same core phrase.
- The leading experience has most of the active players for the fantasy.
- Creation dates of the leaders are clustered, and the first mover is usually the oldest.
- Updates are frequent because the first mover is still learning what players want.

### Phase 2: template sellers, clones and saturation (red ocean) [speaker anecdote]

Once the first game shows demand, copies appear. The speaker describes "template sellers", who sell a base that anyone can rename, and then "the market is flooded with clones: 'Don't Wake the [insert whatever]'". Developers see demand and act on it. The speaker calls this a red ocean: a crowded market where every entrant competes for the same players.

Characteristics on Roblox:

- Many experiences with near-identical titles, such as the same two-word pattern with a different noun.
- Thumbnails that share a composition, a character pose, or a background.
- Descriptions that repeat the same keywords.
- A long tail of experiences with very low active players, and a few that still hold most of the audience.

### Phase 3: clones die, survivors mutate [speaker anecdote]

Most copies stop earning. A few survive, and the speaker says the survivors "mutate": they change the title and thumbnail, sometimes keep the same core loop, and sometimes add a twist to the theme. The transcript's examples are a game that renamed itself while keeping the same loop, and a fishing-fantasy set of survivors that added an ice, tank, or cage twist.

Characteristics on Roblox:

- Most entries for the phrase now have low or near-zero active players.
- A few entries have distinct titles and thumbnails, even if the core loop is the same.
- The surviving entries are often the ones that updated their metadata and kept content updates coming.

Rule: phases are not sharp. Claude must describe the market by the signals in section 6, not by naming a phase from one search.

## 4. Case study: "Don't Wake the Brainrots" and "Don't Steal the Bobo" [speaker anecdote]

The speaker's central example. Facts as stated in the transcript, labelled as the speaker's account:

- A first developer released "Don't Wake the Brainrots", which the speaker says was first to market for that trend, roughly nine or ten months before the video.
- Template clones followed under the "Don't Wake the [noun]" pattern. The speaker says these clones died, and cites active-player counts of 31, 112, and 712 for several of them.
- A later game, "Don't Steal the Bobo", kept the same core loop. The speaker says the two are "the exact same game". The speaker reports that it changed the title to a "Don't Steal the..." pattern and made a new thumbnail, after the clones used a thumbnail of a bacon-like character hiding from a giant character. The speaker cites about 9.5K CCU at recording time and says the game is still making money.
- The speaker's explanation: the survivor changed the metadata, and the copies that kept the same title and thumbnail were ignored.

What Claude should take from this case:

1. The same core loop can survive or die depending on packaging, if the market is saturated and the copies look identical. This is consistent with the official Roblox guidance that repetitive titles and images are not prioritized. Label the consistency [official]; label the causal claim [speaker anecdote].
2. A survivor that changed title and thumbnail is one data point. It shows that the mutation can work, not that it always does.
3. Check the speaker's claim that the two are the same game. Claude cannot play both from the repository. Ask the developer [user] to compare the core loop, the first two minutes, and the progression. If the loops differ, the survival is not evidence for pure packaging.
4. Confounders the transcript does not address: launch timing, the creator's existing audience, update cadence, monetization, ad spend, and other trends running at the same time. Name these when the developer's case depends on the example.

Anti-pattern: copying the surviving game's title pattern as a strategy. The survivor's title worked in its own timing and audience. A new copy of the title pattern enters the same saturated market.

### Second case: the fishing fantasy [speaker anecdote]

The speaker uses a fishing fantasy to show the same loop at market level. Facts as stated:

- Searching "fish" on the platform returns many fishing games. The speaker says Fisch, or possibly Fish It, was first to market; the speaker hedges on which, so treat the first-mover identity as unverified.
- After the first success, developers built a red ocean: the speaker lists titles such as "Untitled Fishing Game", "Fish Go", "Catch a Fish", "My Fishing Pier", "My Fishing Tycoon", and "Hire a Fisher" as examples of the generic wave.
- A developer who came to the speaker for advice had a game called "My Fishing Tycoon". The speaker says the thumbnail was the first problem ("we've seen it a thousand times"), and that another game already had the exact same title. The developer's CTR (outdated term; read as impressions-to-click) was poor. The speaker's point is that the thumbnail and title were not the whole story: the developer had to understand the market they were entering.
- Survivors in the fishing market, per the speaker, are the ones with a twist: ice fishing, a fish tank, and cage fishing. The speaker says the generic ones, "My Fishing Brainrots" and "Steal a Fish", have lower active players.
- The speaker's test question is whether the market is in phase one (first to market) or phase two (saturated). If phase two, the developer must mutate with a meaningful twist on the fantasy, not just a new name.

What Claude should take from it:

- The "My Fishing Tycoon" case shows that a title can be a copy of another game's title as well as a generic phrase. Check for exact-title duplicates in the search results before advising on the title. Roblox's guidance on original naming applies directly.
- A twist works when it is in the name, as "ice" or "cage" is, and in the thumbnail. A twist that is only in the description is hidden from most players, because the discovery surface shows the title and thumbnail first.
- The speaker's examples are about one fantasy and a few titles. They show a pattern worth testing in the developer's own market, not a proof about all fantasies.

## 4A. Thumbnail originality: the Hack of Business test [speaker anecdote]

The speaker describes a game of the speaker's own, "Hack of Business", whose thumbnail was heavily inspired by "Be a YouTuber". The speaker says viewers notice the similarity, and that the thumbnail that performed best was the completely original one. The speaker's instruction is to keep this in mind.

What Claude should take from it:

- Inspiration is not the same as copying, but a thumbnail that viewers read as a copy performs worse than an original one, in the speaker's account. This is one game and one comparison. It shows the direction, not a measured effect.
- When a developer asks whether a thumbnail is "close enough" to a leader, ask them to place the thumbnail beside the leader's, as a viewer would see them on the same screen, and judge the similarity from that view [user].
- Roblox's guidance on original imagery and naming applies to this. Label the rule [official] and the performance comparison [speaker anecdote].
- Thumbnail testing has its own rules (section 8). If the original thumbnail is tested, give it at least the guidance period before judging it, and include the developer's best existing thumbnail as a comparison in the test, as the official tips recommend.

## 5. First-mover research and what it means on Roblox

### What the research says

The standard reference is Lieberman and Montgomery's work on first-mover advantage (1988, with later reviews in 1998 and 2013). Its findings, as used in this skill:

- First movers can gain advantage from three sources: technology leadership (being first to own a working approach), preemption of scarce assets (locking up what others need, such as a resource, a location, or a channel), and buyer switching costs (making it costly for customers to move to a rival).
- Pioneers also face higher uncertainty. They pay to learn what customers want and how the technology works. Followers can free-ride on the market the pioneer created and learn from its mistakes.
- The advantage is contingent. Being first does not guarantee success. The effect depends on the industry, the costs of learning, and whether the pioneer can keep its position.
- Fast followers with complementary assets (distribution, capital, an existing audience) often do better than the first mover. Use this as a default, not a rule.

Label all of the above as [research] or cite the authors directly. Do not state exact effect sizes; none are in the verified notes.

### What it means on Roblox

Map each source of advantage to what Claude can observe:

- Technology leadership. A first mover can own a working mechanic, a map design, or a loop that players recognize. On Roblox the equivalent is a clear identity for the fantasy: the first game that defines what the phrase means. Observable by: the first game's creation date and whether its loop is the template others copy.
- Preemption of scarce assets. The scarce resource on Roblox is discovery shelf space and the phrase itself. A strong title that holds the core phrase, such as an established fantasy name, is an asset. Observable by: the leading experiences hold the exact-match phrase and rank in the first results.
- Switching costs. Players invest progression, pets, inventory, currency, friends, and time into a game, so moving to a rival costs something. On Roblox this is real but limited: a click moves a player to a rival, and most early sessions carry little investment. Inferred. Observable by: whether the leader has long-lived progression systems, trading, or social groups that keep players returning. Treat this as [inferred] unless the developer has retention data.

The speaker's claim that copies can destroy the pioneer too is consistent with the research's point that followers can capture the market the pioneer created. On Roblox, a copy that uses the same phrase and similar packaging divides the same discovery shelf. Mechanism to check: after the copies appear, does the first mover's CCU fall, or does it hold? The speaker gives no before-and-after data for the first mover. Label the claim [speaker anecdote] until data is available.

### Rules for Claude

- Never assume the first mover wins. Ask whether the developer is the first mover, a fast follower, or a late entrant, and what evidence supports each answer.
- If the developer is a late entrant, the research says the advantage is with the pioneer. Claude should not recommend a plain copy. It should recommend a twist (section 3 phase 3) or a different fantasy.
- If the developer is the pioneer, the research says the advantage is contingent. Claude should recommend protecting the advantage through updates, retention, and a clear identity, not through thumbnails alone.
- If the developer is a fast follower with an existing audience or distribution, the research says that can be the stronger position. Ask about audience sources [user].

## 6. Trend lifecycle and observable signals on Roblox

The lifecycle has four stages: introduction, growth, saturation, and decline. These map onto the speaker's three phases. Table below gives the observable signals.

| Stage | Market shape | Observable on Roblox | Evidence label |
|---|---|---|---|
| Introduction (speaker's phase 1 start) | One or two experiences define the phrase. | Few near-identical titles in search. Leader is old and holds most active players. Little tail. | [user] search screenshots; [inferred] stage |
| Growth | Demand rises and entrants appear. | Count of near-identical titles rising across search and chart pages. New creations cluster in recent months. Tail of small experiences starts to form. Leader's share falls slowly. | [user] counts; [inferred] trend |
| Saturation (speaker's phase 2) | Many near-identical entrants compete for the same players. | Dozens of titles share a pattern ("Don't [verb] the [noun]"). Thumbnails repeat composition, character, or background. Most have very low active players. Leaders are few and dominant. | [user] screenshots and counts; third-party trackers, labelled and verified |
| Mutation (speaker's phase 3) | Survivors change title and thumbnail, or add a twist. | A few entries with distinct titles and thumbnails. Survivors have current updates and recent metadata changes. Dead copies have stale update dates. | [user] update dates; [inferred] survival |
| Decline | Demand moves to other fantasies. | Search for the phrase returns mostly old experiences. Leader's active players fall. New creations for the phrase slow or stop. | [user] trend check; [inferred] decline |

### How to measure, with what limits

- Count near-identical titles in the first results for the core phrase, and in the first results for two related phrases. Record the count and the pattern. Claude cannot count reliably without a list, so ask for the screenshot or the list [user].
- Look at the active-player distribution across the results. Is it concentrated (a few large, many tiny) or spread? Concentration suggests a dominated market; spread suggests room.
- Check creation dates. A cluster of creations within a short window after a leader's launch is the clone wave. A steady stream of creations over many months suggests a durable fantasy.
- Check update recency. Survivors update; dead clones usually do not. A mix of recent and stale updates is common in the mutation stage.
- Check thumbnail sameness. Ask the developer to put their thumbnail beside the top results. If the composition, character, and palette repeat, the market is packaged the same way.
- Use third-party trackers only as a label, and verify numbers against the game page or the developer's view. Label them [third-party, verify].

Default thresholds: none are in the verified notes. Claude may use a rough judgment, clearly labelled as a heuristic and not as evidence: for example, if most of the first page of results for the core phrase shares a title pattern, treat the market as saturated until the developer's data says otherwise. Revise the default with the developer's own search data.

## 7. PTR as the saturation meter

The transcript says the developer's "QPTR" and "CTR" look bad. Those terms are outdated. The current discovery metric in the verified notes is PTR, play-through rate: the share of organic Home "Recommended for You" users who play after seeing the game. QPTR was removed in June 2026. Use PTR. If the developer quotes CTR or QPTR, ask for the PTR, impressions, and bounce figures from the Creator Dashboard [user].

How PTR reflects saturation:

- A player sees the game on Home next to near-identical alternatives. The comparison is fast: the player reads the title and thumbnail, and picks the one that matches what they want. If the game looks like the others but is not the one the player picked, PTR is low even when the game is good.
- PTR is mainly packaging (thumbnail, title, icon) plus market fit (does the player want this game compared with the alternatives shown beside it). Both are affected by saturation.
- A saturated fantasy lowers PTR for every entrant, because the player has seen the same packaging many times.

Important limits from the verified notes:

- PTR is measured from organic Home RFY users only.
- An October 12, 2026 measurement change means impressions, clicks, and plays are counted more reliably, so PTR reads slightly lower than before that change. Do not compare pre- and post-change PTR as if they were the same measurement. Ask which period the developer's numbers cover [user].
- PTR tends to dip when impressions grow, because the platform shows the game to a wider and less ready audience. A PTR drop alongside a large impressions rise is not necessarily a market problem.

Diagnostic pairing. Read PTR with first-play bounce, which is a first-session signal in the verified notes:

- Low PTR and low first-play bounce: the player is not clicking or not finding what they expected in the first seconds. Suspect packaging and market fit. The first minute is fine. (Use the first-minute review for the first-minute side of this, not this skill.)
- Low PTR and high first-play bounce: the player clicked, or saw the game, and left quickly. Suspect a mismatch between packaging and the game (the thumbnail promises what the game does not deliver), or a weak first minute. Check the title and thumbnail for accuracy, which Roblox's guidance requires.
- Good PTR and low retention: the packaging works, but the game does not keep players. This is not a market-fit problem and must not be solved by changing the title or thumbnail.

Rule: Claude must not diagnose saturation from PTR alone. Pair PTR with bounce, impressions, and the market count from section 6.

## 8. Official Roblox guidance that bears on saturation [official]

These are the rules that link the speaker's market argument to platform behavior. Quote them exactly when the critique depends on them.

- Discovery best practices: "Use unique metadata. Focus on using original imagery and naming that you or your teammates created to help your experience stand out. Avoid publishing content with repetitive titles and images that have been previously published. When using thumbnail personalization, make sure all thumbnails accurately reflect your experience."
- Issues that limit exposure: "Experiences with metadata and place files that closely resemble existing experiences on Roblox are no longer prioritized for recommendations and might rank lower in search results."
- Roblox staff, on a reduced-exposure thread: even content built from scratch can be treated as non-unique if it is very similar to existing platform content. The staff suggestion is to update the experience to trigger a re-review. No similarity threshold is published.
- Roblox staff also say that creators can follow trends if they add differentiated value and represent that value accurately in the title, images, description, and place files. This is the official basis for the mutation strategy.
- Homepage recommendation eligibility requires at least one custom thumbnail. Default-only thumbnails are not featured on Home recommendations.
- The Rules of Conduct prohibit deceptive, sensational, or misleading content or metadata used to drive discoverability. A thumbnail that promises a different game is a rule risk, not only a conversion problem.
- Title: adding text unrelated to the core name, such as a version number or "UPDATE", can hurt discovery and recognition.
- Description: the first roughly 160 characters matter most, because they appear in search snippets and are what new users see first. Keep them accurate. Do not stuff irrelevant keywords; that can cause demotion.
- Genre: genre changes take a few days to reflect in discovery systems.
- Thumbnail personalization: it uses a multi-armed bandit method across up to about five thumbnails, shifting traffic toward better performers per audience segment. Staff advise waiting at least seven days, or until the next content update, before changing thumbnails, and advise against frequent restarts, which stop the system from finding a winner. Include the best existing thumbnail when starting a new test.

Consequence for mutation: a mutation needs original packaging, accurate packaging, and time. Changing title and thumbnail every few days defeats the test, and changing to a thumbnail that is not true to the game risks both rule and conversion problems.

## 9. Decision table: phase to developer action

Use this table after the market phase is established with evidence. Each row is a default. Change it when the developer's data says otherwise.

| Market phase (evidence) | Developer's position | Default action | Do not |
|---|---|---|---|
| Introduction or early growth, few near-identical titles | First mover or early entrant | Protect the lead: ship updates on a steady cadence, make the loop's identity clear in title and thumbnail, build retention systems, collect search-term data. | Wait for the market to saturate before updating. Copy your own pattern into many spin-offs. |
| Early growth, a few copies appearing | First mover | Defend with content and retention, not packaging alone. Check whether copies are taking your search terms; if so, add distinct, accurate phrasing. | Start a price war on packaging. Claim copies are the problem without checking your own numbers. |
| Saturation, many near-identical titles | Late entrant, copy or near-copy | Do not launch or keep the copy as is. Choose one of: a meaningful twist on the fantasy (section 3, phase 3), a different underserved audience, or a different fantasy. | Copy the leader's title or thumbnail. Stuff keywords. |
| Saturation | Entrant with a real twist | Make the twist visible in the title and thumbnail within one second. Test within the platform's guidance (at least seven days per change). | Change thumbnails every day. Overclaim the twist in the description. |
| Saturation | Entrant with strong execution, no clear twist | Compete on execution in the place: first-minute quality, retention loops, polish, updates. This is a red-ocean position; it needs a long runway. | Expect discovery to reward execution alone. Assume PTR will rise without packaging changes. |
| Mutation (survivors updating) | Developer's game is an old clone with stale updates | Decide: sunset it, or relaunch with a real mutation (new title, new thumbnail, changed loop or audience). Keep the existing place's history in mind. | Keep the clone's title while adding updates. Assume the old phrase will still bring players. |
| Decline (fantasy fading) | Any | Avoid investing in new entries for the phrase. Look for an adjacent fantasy with a current trend (section 6 signals). | Build a new version of a dead trend. |
| Unknown or contradictory signals | Any | Gather the evidence in section 10 before recommending a direction. | Recommend a phase from one screenshot. |

## 10. Evidence to request from the developer

Claude usually cannot browse Roblox from a repository session. Ask for the following, and state which items are still missing in the critique.

1. Search screenshots for the core phrase, exact-match (in quotes) and plain. Include the first two pages if possible.
2. A list of the top 10 to 20 results for the core phrase, with: active players, visits or favorites if visible, creation date, last updated date, and a note on the title and thumbnail pattern.
3. The developer's own thumbnail and title, and their thumbnail's position among the results.
4. The developer's PTR, impressions, first-play bounce, and the period they cover, from the Creator Dashboard. State if they quote CTR or QPTR and ask which period those came from.
5. The launch date and update history, and whether the game was built from a template. Ask directly; do not assume.
6. The developer's own statement of their fantasy in player language, and the phrases players use to describe the game.
7. Any third-party tracker numbers, labelled as third-party and verified against the game page.

What Claude can read from the repository without asking:

- [code] The place name, description text, and any marketing or thumbnail files in the repository.
- [code] Asset names and scripts that reveal the theme and core loop. These can show whether the game is a template with renamed assets, which Claude must flag as [inferred] until the developer confirms.
- [code] Existing metadata in the repository, including any stored title or description variants.

Evidence labels: [code], [user], [inferred], [speaker anecdote], [official], [research], [third-party, verify].

## 11. Common mistakes

- Treating demand as proof of room. A fantasy can be in demand and still be closed to a new entrant.
- Treating a low PTR as proof that the game is bad. Check the market first.
- Copying a surviving title or thumbnail. The survivor's packaging worked in its own timing and audience, and the copy enters a saturated shelf.
- Assuming the first mover always wins, or that a late entrant can never win.
- Quoting the speaker's CCU numbers as current. They were spoken at recording time, and they may have changed.
- Using "QPTR" or "CTR" as current metrics. Use PTR and the measurement period.
- Changing thumbnail or title more often than the platform's testing guidance allows, which stops the system from finding a winner.
- Attributing survival to one factor. Survival is usually a combination of packaging, timing, updates, audience, and retention.
- Overreading one case study. The "Don't Wake" and "Don't Steal" comparison is one trend. It is a useful illustration, not a rule of the platform.
- Recommending a phase from one screenshot. Use the evidence list in section 10.
- Stating a saturation threshold as if it were published. None is published.
- Forgetting that an adult or niche audience can be an underserved market even inside a saturated genre. Check this before calling a fantasy dead.

## 12. Output Claude should produce

When applying this file, Claude's critique must contain these items, in this order:

1. The fantasy, in the player's words, and the core phrase players search for.
2. The market phase, with the signals that support it (section 6), each with an evidence label, and a confidence level (high, medium, or low) with the reason. Name the missing evidence if confidence is not high.
3. The developer's position in the market: first mover, early entrant, copy, twist, or unknown. Give the evidence for the position.
4. The PTR diagnosis: the PTR value, the period, bounce pairing (section 7), and whether the result points to packaging, market fit, or the game's first minute. Say which of these the evidence can and cannot separate.
5. The official-guidance check: which Roblox rules the current title, thumbnail, description, or genre might conflict with (section 8), quoted exactly.
6. The recommended action from the decision table (section 9), with the reason and what would change the recommendation.
7. A list of the evidence still needed (section 10), prioritized by how much it would change the recommendation.
8. A statement of what is speaker anecdote and what is verified, so the developer can see which parts of the argument rest on evidence.

Hand off the twist and blue, red, or purple choice to 02-blue-red-purple-oceans.md. Hand off code changes to 11-deliverables-and-code.md. Do not recommend a specific title or thumbnail here; the approved deliverables come later, after the developer approves the plan.
