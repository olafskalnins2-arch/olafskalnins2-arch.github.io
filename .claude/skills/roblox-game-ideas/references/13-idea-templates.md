# Idea Templates: fillable cards for Roblox game idea work

When to read this: read before writing any idea card, Source Evidence card, Cole Checklist, Roblox Market Check, adaptation spec, scope estimate, scorecard, shortlist, greybox prototype plan, playtest log or decision record for a Roblox game idea, or when the developer asks for a blank template they can fill in themselves.

This file gives the card formats and the fill-in rules. The reasoning behind the scores lives in 02-demand-signals-and-scoring.md. The source lists live in 01-idea-sources-off-platform.md. The IP rules live in 05-ip-originality-and-ethics.md. The scope and prototype rules live in 06-scope-feasibility-and-prototyping.md. The stage gates live in 07-idea-validation-pipeline.md. The code for a greybox lives in 11-luau-prototype-kit.md. The critique wording lives in 14-analysis-and-critique.md. Do not copy those rules into a card. Link to them.

---

## Rules for every card

- A blank field means unknown. Write `ASK USER` in the field, or `N/A` with a reason. Never fill a blank with a guess. Why: a plausible-looking unknown is the most common source of false confidence in idea work, and the source transcript relies on unverified counts for exactly this reason.
- Tag every factual entry with one evidence label:
  - `[user]`: the developer told you, or showed you a screenshot or file.
  - `[web]`: you searched or opened the page in this session. Record the date you looked and the URL.
  - `[inferred]`: your reasoning from other entries on the card. Say which entries.
  - `[speaker anecdote]`: a claim made by a creator or speaker, including anything in the source transcript. These are not verified.
  - `[code path:line]`: read from the developer's repository. Give the file and line range.
  - `[unverified]`: a figure you recall without a source. Never put an `[unverified]` figure into a scorecard or a decision.
- Every metric needs the date it was observed. A count with no observation date is not usable. Why: a vote or view count means something different if it is three years old and still rising than if it was a one-week spike. The transcript gives counts with no observation dates.
- Keep cards short. Do not add fields that do not change a decision.
- Names of games, creators, portals and companies on a card must match what was seen. Do not correct or "improve" a name from memory.

---

## 1. Developer Profile card

Fill this first. Every later decision depends on who will build the idea and how much time they have.

| Field | What to write | Rule |
|---|---|---|
| Team size and roles | Count people by role: scripter, 3D modeler, UI, designer, animator, sound, producer. | A role with zero people is written as `none`. Do not assume a friend will help. |
| Skill confidence | One line per skill: Luau strict typing, client/server, remotes, UI, 3D modeling, rigging, animation, audio. Score 1 to 5 with a reason. | A score of 1 or 2 means the idea must not depend on that skill for the prototype. |
| Weekly hours | Hours per person that are actually free after other work. | Use free hours, not intended hours. Ask for the last two weeks as a check. |
| Planning window | Weeks until the first playable test. | The window is a time box, not a target. |
| Raw capacity | Hours per week, times people, times weeks. | Show the arithmetic. |
| Planned capacity | Raw capacity times a planning factor. | Default planning factor is 0.5, because estimates usually slip. Change it only with the developer's own track record, which you ask for. This is a planning convention, not a measured rate. |
| Budget | Money for assets, tools, paid plugins, contractors, and Robux for ads. | Write `zero` explicitly if the budget is zero. Zero budget means no paid assets in the prototype. |
| Reusable systems | Each system that already exists in the developer's code, with its path and state: reuse as-is, reuse with changes, or do not reuse. | Count a system as reusable only if it exists in the repository, and say whether it has been used in a live experience or only in a test. Cite `[code path:line]`. |
| Existing audience | Published experiences, their visits or player counts as shown to the developer, and whether they have a community. | An existing audience changes the playtest plan. Note it but do not let it inflate the demand score. |
| Target maturity label | Minimal, Mild, Moderate or Restricted, as the developer realistically intends. | Confirm the label rules in Creator Hub before assuming a label. Do not assume a rating from the look of a game. |
| No-go areas | Topics, mechanics, or platforms the developer will not build. | A no-go area is a hard constraint, not a preference. |
| Input and devices | Which devices the developer can test on. | If the developer has no mobile test device, say so. Mobile-first input is the default assumption for planning, but the developer must confirm it. |

Why: the transcript's main point about execution is that good ideas are abundant and finishing is hard. The profile is where Claude finds out whether the developer can finish. A profile with a missing role or a zero-skill score changes the shortlist, not only the schedule.

Rules when you fill it:
- Ask for the four numbers that matter most: free hours per week, number of people with build skills, budget, and time to first test. Do not move on with any of the four blank.
- If the developer says "I can do anything," record the skill scores anyway and ask for one finished example of each skill.
- Record constraints in their own words, in quotes, so the developer can see the record is theirs.

---

## 2. Idea Log row

One row per idea. The log is the running record across sessions. Keep rows short.

| ID | Date | Idea (one line) | Sources (card IDs) | Core fantasy (one line) | Demand evidence (tags) | Roblox overlap | IP flag | Status | Next step | Owner |
|---|---|---|---|---|---|---|---|---|---|---|
| `XX-01` | YYYY-MM-DD | | | | | | Green / Amber / Red | | | |

Status vocabulary, use only these:
- `Captured`: the idea exists in the developer's words. No evidence yet.
- `Sourced`: at least one Source Evidence card is attached.
- `Judged`: the Cole Checklist, Market Check and IP checklist are done.
- `Shortlisted`: it is on a shortlist with a cheapest test.
- `Prototype`: a greybox plan is in progress.
- `Build`: a Decision Record says build.
- `Killed`: a Decision Record says kill. The reason is linked.
- `Parked`: not now. The re-check trigger is written down.

Rules:
- A `Parked` row must have a re-check trigger that is observable, such as "a second source with dated metrics appears" or "the developer has a 3D artist for 10 hours a week." A trigger like "later" is not a trigger.
- A `Killed` row must link to its Decision Record. A kill without a reason is not allowed.
- Do not change a status to `Build` in a log row. Build is decided only in a Decision Record, after the prototype gates pass. Why: a status word that appears to decide things invites skipping the gates.

---

## 3. Source Evidence card

One card per source, per idea. The card is the proof for the Cole Checklist, the scorecard and the decision.

| Field | What to write |
|---|---|
| Card ID | `SRC-XX-nn`, linked from the Idea Log. |
| Source name | As shown on the page. |
| Source type | One of: browser portal, 3D browser game site, console or PC catalog, PC store page, itch-style indie site, mobile store chart, mod lineage (for example Minecraft minigames or Garry's Mod modes), social trend (short-video challenge), creator video, forum or Discord. |
| Link or capture | URL plus the date you looked, or the path of a screenshot the developer gave you `[user]`. |
| Original release | Year, if shown. A game's age changes what its metrics mean. |
| Demand metric(s) | Each metric as a number, with its label (ratings, votes, plays, reviews, downloads range, views) and the date observed. |
| Metric trend | Does the number grow, stay flat, or fall? Requires at least two observation dates. Record `not checked` if you have one date only. |
| Creator videos | Count, plus for each: title, channel, views, posting date. Mark as `[web]` or `[user]`. |
| Comment quotes | Verbatim, with the date and the page. Remove usernames and personal details. |
| Still played now? | Yes, no, or not checked, with the date. |
| Newer version or clone | Is there a newer version, a sequel, or a Roblox clone? Link it. |
| Source maturity | The label or age rating shown on the source page, with its rating system name. |
| Mechanic in one sentence | What the player does, in one sentence. |
| Survivorship note | How many similar games you looked at that did not do well, or `not checked`. |

Rules:
- Record the metric and the date it was observed. Do not paraphrase a number into "lots of" or "popular."
- Separate two kinds of demand on the card. Demand for the core loop means people keep playing the game. Demand for the fantasy or for clippable moments means people watch creators or share clips. The transcript's airport security example mixes the two. Score them separately in the Scorecard.
- A source "worked" only if the evidence shows sustained interest, not one spike. Check whether the metric was still rising or falling at the last observation.
- Adult or M-rated sources are allowed as evidence of demand. They are not allowed as the design target. The Adaptation Spec must name the Roblox target label.
- Archived copies of old browser games are evidence of what the game was. Do not use archived files, assets or code in the Roblox build. Why: Flash was discontinued in browsers in 2020, so many classics survive only in archives. Archive copies carry their own copyright.
- Speaker claims go in the card with the tag `[speaker anecdote]`. Do not present them as results.

Why: the transcript says "most popular" is not enough and that you should "dig deeper" to see whether creators played a game. The card forces the digging: each claim needs a date, a source and a trend.

### Evidence tiers

Put one tier on each idea after you have its cards. Use these tiers in the Cole Checklist and the Scorecard.

- Tier A: two or more sources, each with at least two dated observations, showing sustained interest, plus at least one creator or community signal.
- Tier B: one source with dated metrics that held up, plus creator or community interest. Or two sources where one is strong and the other is thin.
- Tier C: a single spike, a single creator video, or a single claim with no dates.
- Tier D: no verifiable evidence. Only the developer's belief `[user]`.

Rule: Tier C and Tier D cannot support a Build decision. They can support a short validation step.

---

## 4. Cole Checklist card

The transcript's speaker calls his method "the checklist." It comes from his own consulting practice as presented in the transcript. Treat it as a useful lens, not a rule that predicts success. It has three parts. Only item 1 is quoted in the transcript. Items 2 and 3 are taken from the research notes, which describe the speaker's earlier videos. Tag them `[speaker anecdote]`.

### Item 1: has this idea been done outside Roblox before, and worked?

- Evidence to attach: the Source Evidence cards that show the off-platform version.
- Check two things: did it exist, and did it work? "Worked" means sustained interest, not a spike. The transcript itself calls this "the caveat."
- Verdict options: `Yes, worked (Tier A or strong B)`, `Yes, unclear (Tier B or C)`, `No evidence`, `Unknown`.
- Note the survivorship bias: you hear about the games that did well. Record whether you looked at games that faded.

### Item 2: is the idea clickable, relatable, and does it have a passionate fan base?

- Evidence to attach: a one-line hook that a stranger understands from a thumbnail, and comments or community posts that ask for the idea.
- A comment that asks for the idea is a demand signal. A comment that only says "lol" is not.
- The transcript records one such pattern: a viewer's comment under a creator's video said "where can I play this? I don't have a PC." Record that kind of comment as an access-gap signal. Do not record it as proof that the game would be successful.
- Verdict options: `Strong`, `Partial`, `Weak`, `Unknown`.

### Item 3: does a popular Roblox game already share this mechanic?

- Evidence to attach: the Roblox Market Check table, with at least three search queries recorded.
- Ask which of the overlapping games fulfil the same fantasy. Same mechanic with a different fantasy is a different opportunity.
- Verdict options: `Heavy overlap, need differentiator`, `Partial overlap, gap possible`, `No overlap, check whether the loop works on Roblox`, `Unknown`.
- Note the reverse case. A mechanic with no Roblox version might be a gap, or the mechanic might not work well on Roblox. The greybox test decides which.

### Checklist rules

- Any item marked `Unknown` goes to `ASK USER` or to a web check before the idea can be shortlisted.
- The checklist does not replace the scorecard. An idea can pass all three items and still fail on IP or scope.
- Quote the speaker's checklist as the speaker's. Do not present it as established practice.

---

## 5. Core Fantasy statement

The core fantasy is who the player gets to be and what they do. It is not the topic. The transcript's example is "being an airport security agent," and the speaker calls the fantasy "really powerful for game ideation." Designers call this the player fantasy, and it links to the MDA framework: the fantasy is an aesthetic the player is chasing, and the mechanics are how it gets delivered.

Template:

> As [who the player becomes], I [the core action] so that [what I get or feel]. The fun comes from [the readable skill or the clippable moment].

Fields:
- Fantasy in one sentence (use the template).
- Topic in two or three words (for example "airport security"). Keep the topic separate.
- The clippable moment: the single moment a creator would cut into a short clip.
- Readable skill: the one thing a new player can get better at within a minute.
- Swap test: remove the source's theme and skin. Does the fantasy still work? If not, the idea is a reskin, and the Adaptation Spec must say so.
- Roblox fulfilment: does the top Roblox game in the Market Check deliver this fantasy? Yes, Partly, or No, with the reason.

Rules:
- One fantasy per game. If the developer has two, choose one for the prototype and park the other as a later idea.
- A topic is not a fantasy. "A game about cooking" is a topic. "I keep a kitchen moving under pressure with my team" is a fantasy.
- A fantasy that is only a moment (for example a single reaction or a single surprise) is weak as a game. It can support a short challenge, but not a loop. Score it lower on the fantasy criterion and check it in the playtest.
- Write the fantasy before you look at Roblox competitors. Otherwise the fantasy will be shaped to fit the competitors you found.

Why: the Roblox discovery guidance says players and the platform reward experiences whose value is clearly represented. A fantasy written as one sentence is also the test a stranger applies in the first ten seconds. That is why the playtest asks testers to restate it.

Common mistakes: writing the fantasy as the mechanic ("a tap-to-cut game"), writing it as the setting ("a fishing world"), or writing it so broadly that any game fits.

---

## 6. Roblox Market Check

Record what you can see on Roblox, not what you infer. Use Roblox search and game pages. Use the developer's own account view if the developer shows you it. Do not record visit or concurrent-user counts you cannot see. Record search position instead.

| Game (as shown) | Creator (as shown) | Genre | Core loop (one line) | Fantasy fulfilled? (Yes / Partly / No + reason) | Last update seen | Maturity label seen | Visible signal (what you saw) | Notes |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

Procedure:
- Run at least three searches: one on the fantasy words, one on the mechanic words, and one on the topic. Record the query text.
- Record at least the top 10 results per query, or note where the list ran out.
- Use the fantasy column to judge overlap. A game with the same genre but a different fantasy is a different competitor.
- Record the visible signals only: search rank, recent updates, the game's own page content, and anything the developer can see in their own analytics.
- Note any game that is close in title, thumbnail or description to the planned title. This feeds the IP checklist.

Rules:
- One search result is not the market. Three queries is the minimum.
- Ask whether the top games are still active. An old top result with no recent update is a signal to check, not a verdict. Do not assume a game is dead from one page view.
- Do not use this table to classify the market's ocean type. That is the job of roblox-market-fit. Link to its file on oceans and demand rather than repeating it.
- Roblox deprioritizes experiences whose title, thumbnails, description or place files closely resemble existing experiences. Record any close resemblance here, because it is a discovery risk even when it is legal.

Why: the transcript's method is to check Roblox for existing games "and see whether they really fulfil the same core fantasy." Genre alone is not enough, because two games can share a genre and serve different fantasies.

---

## 7. IP and Originality checklist

Run this before the Scorecard. The result is a colour, not a score: Green, Amber or Red.

Check each item and note the evidence.

- [ ] The idea reuses a mechanic or genre only, not the source's expression. Why: copyright protects expression, not ideas, systems or game mechanics (17 U.S.C. §102(b), the idea-expression distinction). Look-and-feel copying can still infringe. Cases such as Tetris Holding v. Xio Interactive (2012) and Spry Fox v. LOLApps (2012) show that a clone's visuals can be enough. This is background, not legal advice. Consult a lawyer when the design is close to a source.
- [ ] No name, logo, character, art, UI layout, music or sound effect from the source is used. Why: names and logos are trademarks, and art and audio are expression.
- [ ] The working title has been checked against famous brands and existing games. Why: a name close to a famous brand carries trademark risk even if the mechanic is free. The transcript presents a reskin named "My Singing ___" next to an existing brand as a smart move. Treat the pattern as a risk to flag, not a method to copy. Check a trademark register for any title that uses a known brand word or a catchphrase.
- [ ] Thumbnails and icons are made from scratch or from licensed sources. None is traced from source screenshots or art.
- [ ] The description is written from scratch and does not paraphrase the source's distinctive wording.
- [ ] Audio is original or licensed, and the license covers the use in a Roblox experience. Check the current Roblox audio rules before assuming any track is usable. Why: a trend or challenge often depends on a licensed song. Removing the song can remove the recognition that made the trend clippable.
- [ ] No footage or clips from the source are used in marketing without permission.
- [ ] If the source is adult or M-rated, the Adaptation Spec names the Roblox target label (Minimal or Mild for a young audience) and lists the changes. Why: the transcript's "would a kid understand it" point extends to content. Mature content must be reworked, not only relabelled.
- [ ] The design does not closely resemble an existing Roblox experience in title, thumbnail, description or place structure. Why: Roblox deprioritizes experiences that closely resemble existing ones, regardless of legality.
- [ ] A human legal review is triggered when any of these is true: the title uses a brand word; any asset or audio is licensed; the game will sell merchandise or licensed items; the source is a registered product in a country the developer will market to.

Colour:
- Green: mechanic or genre reuse only, original assets, neutral title, no licensed audio.
- Amber: one item needs rework (a close title, a similar visual theme, a maturity change). Rework must be in the Adaptation Spec before the idea can pass the gate.
- Red: copied expression, a brand name, a licensed element the design depends on, or unreworked adult content. A Red idea does not go to the Scorecard as a candidate. It is killed or re-designed from scratch.

Rules:
- The developer's assertion that "it's a free mechanic" is not enough to mark Green. Check the assets and the title.
- The checklist is not legal advice. When Amber or Red is marked, say so and recommend a lawyer for anything beyond a rename.
- Other countries' rules differ. Say which markets the developer intends and note where the check was done for US law only.

---

## 8. Adaptation Spec

The Adaptation Spec records what the idea keeps, what it drops, and what it changes for Roblox. Every change needs a reason.

| Field | What to write |
|---|---|
| Source | The Source Evidence card ID and a one-sentence description. |
| Keep | The mechanics and the core fantasy, each with the reason it must stay. |
| Drop | Anything that depends on the source's name, art, audio, IP, or a platform the audience does not have. Each with its reason. |
| Change for Roblox | Dimension changes (2D to 3D), camera, controls, session length, and player count range. Each with its reason. |
| Maturity | Source label, target label, and the specific changes. Examples of changes: consequences that look unrealistic, off-screen violence instead of on-screen, no gore, no realistic blood, no fear-driven scares. Check the current Roblox maturity rules in Creator Hub for the exact list. |
| Readability | The first action a new player takes, and the time it should take to see it. Link to the first-minute work in roblox-first-minute. |
| Social shape | Solo, co-op, versus, or party. The minimum and maximum player count and team sizes. |
| Input | Desktop, mobile, and gamepad (if any). List the actions and how each is performed on a touch screen. |
| Monetization | `none in prototype`, unless the developer has a monetization plan. Link to roblox-monetization for pricing. |
| Naming | The working title, the reason for it, and the check result from the IP checklist. |
| The one thing that must be true | A single sentence stating what has to be true for the idea to work. This becomes the first playtest question. |

Rules:
- The spec changes the mechanic only where the source's expression, its maturity, its platform or the developer's constraints force a change. Mark each change with its reason.
- A spec that changes only the skin is a reskin. Say so in the spec and check whether the fantasy survives the swap test.
- An adult-source adaptation must address the maturity change before the playtest. A playtest of an unreworked adult design tests the wrong game.
- Write the "one thing that must be true" sentence. It is the most useful line in the spec. Example: "Players will coordinate handoffs without a voice channel."

Anti-patterns:
- Keeping realistic gore and calling the game "Minimal."
- Converting a top-down 2D loop to 3D without deciding the camera.
- Adding a social or co-op layer the loop cannot support in two rounds.
- Leaving the drop list empty. Some things always need to be dropped in a prototype.

Cross-references: 03-core-fantasy-and-adaptation.md for the adaptation method, 04-trends-challenges-and-minigames.md for challenge and minigame shapes, 06-scope-feasibility-and-prototyping.md for cutting features.

---

## 9. Scope estimate

The scope estimate turns the design into a list of systems, each with a size, an owner and a reuse state. It does not give hours. It gives comparable points, and the developer calibrates the points into hours from their own data.

Size definitions (a planning convention used in this skill):
- `S`: one script or one screen. No persistence. At most one remote.
- `M`: a system with client-server communication, UI state, or simple data. Several remotes or states.
- `L`: persistence with migration, matchmaking, an economy, physics-heavy behaviour, or custom art needed for the system to function.

Points: S = 1, M = 3, L = 8. Reuse reduces points: `none` = 1, `partial` = 0.5, `full` = 0.25. These numbers are a planning convention. They are not a measured standard. Replace them with the developer's own data as soon as you have it.

| System | Size | Owner (one name or role) | Reuse (none / partial / full, with `[code path:line]` if any) | Points | Notes |
|---|---|---|---|---|---|
| | | | | | |

Totals:
- Prototype points: the sum for systems in the greybox scope only.
- Full build points: the sum for every system in the design.
- Owner load: points per owner. Flag any owner with more than half of the prototype points, because a single point of failure is a schedule risk.
- Excluded: list any system deliberately left out of the prototype, with the reason.

Calibration:
- Build the first S system and the first M system in the prototype. Time them. Divide the hours by the points. Use that number as the hours-per-point figure for the rest of the estimate.
- Until calibration, write the hours as `unknown until calibration` or give a range that the developer agrees to, with `[user]` tags. Do not state a confident hour figure without data.

Rules:
- Any `L` system in the prototype is a flag. Ask whether it can be cut or faked. Faking a system with a placeholder is cheaper than building it.
- A system with no owner is a team gap. If it is `M` or `L`, the scope fit score drops.
- Art is a system. Count it. Developers often forget it.
- Persistence is a system. Leave it out of the greybox unless the loop cannot be tested without it.

Why: the transcript's speaker says dev time for a challenge minigame is "very low," which is true for simple challenges. The cost of the design still depends on the number of systems and their owners. A cheap build does not make an idea worth building.

---

## 10. Idea Scorecard

Score each criterion from 1 to 5 using the anchors. Every score needs its evidence card IDs. Score only what the evidence supports. If a criterion has no evidence, score it 1 and say why, or mark it `Unknown` and send it to a validation step.

| Criterion | Weight | What 1 means | What 3 means | What 5 means | Evidence required |
|---|---|---|---|---|---|
| Demand | 2 | No evidence of demand. | One source with dated metrics, or a creator video with a date, plus some interest. | Tier A evidence: two or more sources, dated and sustained, with creator or community signal. | Source cards, with trend. |
| Gap | 1 | Top Roblox results already serve the fantasy well. | Some games serve the fantasy, but partly. | Few or weak Roblox games serve the fantasy, and the reason is clear. Check that the loop works on Roblox, not only that nobody has done it. | Market Check table. |
| Fantasy | 2 | Only a topic. | A fantasy sentence exists, with a readable skill. | A fantasy in one sentence, with a clippable moment and a readable skill. Survives the swap test. | Core Fantasy statement. |
| Readability | 2 | Needs a tutorial longer than a minute to explain the first action. | A new player understands the first action after some looking. | A new player understands the first action in the first ten seconds. Cross-check with the readability file in roblox-market-fit. | Adaptation Spec readability row, plus the playtest result when available. |
| Adaptation effort | 1 | Needs a full rebuild of art, mechanics and maturity. | Needs the 3D conversion, some mechanic changes and a maturity rework. | Mechanics survive unchanged, art is original, maturity label is already the target. Higher score = less effort. | Adaptation Spec. |
| IP risk | Gate | Not scored. Colour from the IP checklist. | Not scored. Amber needs a rework listed in the spec. | Not scored. Green passes the gate. Red fails the gate. | IP checklist. |
| Scope fit | 2 | Needs systems no one owns, or exceeds planned capacity by a wide margin. | Fits planned capacity after cutting the greybox to the core loop. | Fits planned capacity with margin, every system has an owner, the prototype is small. | Scope estimate and Developer Profile. |
| Reuse | 1 | Nothing reusable. | Some reusable code, with changes. | Tested reusable code covers a large part of the prototype. Cite the code path. | Developer Profile reuse rows, `[code path:line]`. |

Weights and thresholds (defaults, not evidence-based):
- Weighted total = score times weight, summed over the seven scored criteria. The maximum is 55 (weights sum to 11, times a score of 5).
- Demand and fantasy are weighted highest because the transcript's method starts with demand and the core fantasy. Readability and scope fit are weighted highest after those because an idea that is unreadable or unbuildable does not reach players.
- Where a designer would weight Gap more, for example in a crowded genre where differentiation decides everything, deviate from the default and say so on the card. Blue-ocean logic (Kim & Mauborgne) favours gap. Demand-led logic favours the evidence. Neither is always right. The roblox-market-fit skill covers the market side.
- Default thresholds: 38 to 55 is a shortlist candidate. 28 to 37 needs a validation step before shortlisting. Below 28 is park or kill. Calibrate these with the developer's own past projects when you have them.
- The IP gate runs before the total is read. Red means the total does not matter. Amber needs its rework recorded in the spec before the total counts.
- Scope fit at 1 or 2 cannot be shortlisted. Shrink the greybox to the core loop first, then re-score.

Why each criterion: demand and fantasy show whether people want the experience. Gap shows whether Roblox already has it. Readability shows whether a new player can get in. Adaptation and reuse show what the build costs. Scope fit shows whether the team can finish. IP risk shows whether the design can ship at all.

Common scoring mistakes:
- Scoring demand high because the source is famous. Fame without dated, sustained evidence is Tier C at most.
- Scoring gap high because searches returned few results. A search that returns few results may mean the loop does not work on Roblox. Check.
- Scoring readability from the developer's description. Readability is measured in the playtest.
- Averaging IP risk into the total. It is a gate, not a score.

---

## 11. Shortlist table

Shortlist at most three ideas by default. The developer can ask for more, but the cost of a shortlist grows with each entry.

| Rank | Idea ID | Weighted score (of 55) | Gates passed (IP colour, scope) | Biggest unknown | Cheapest test that answers it | Test cost (hours) | Decision |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |

Rules:
- Rank by score only after the gates have passed.
- Each shortlisted idea must name its biggest unknown in one sentence. "Whether it's fun" is not a biggest unknown. "Whether two players can hand off a ticket without voice chat" is.
- The cheapest test is the smallest action that answers the biggest unknown. Prefer a paper test, a search, a short greybox, or a playtest with five to eight people over any build.
- Test cost is the planned hours from the scope estimate for that test alone.
- The Decision column says one of: `Prototype`, `Validate first`, `Park`, `Kill`. Use `Build` only in a Decision Record.

Why: the transcript's close is that the hard part is execution, not ideas. A shortlist with a cheap test keeps the developer from spending a six-month build on an idea they have not tested.

---

## 12. Greybox Prototype plan

A greybox is a rough, playable test with primitive shapes, placeholder text and no final art. The code for a greybox is in 11-luau-prototype-kit.md. This card is the plan only. The plan must be written before any playtest.

| Field | What to write |
|---|---|
| Core loop | The loop as a sequence: action, feedback, reward, then the next action. One line per step. |
| In scope | Only what the loop needs to be tested. |
| Out of scope | Art, audio beyond a placeholder cue, menus, shops, saving, cosmetics, extra maps, and anything from the Adaptation Spec "Drop" list. Write each one. |
| Time box | Hours from the scope estimate. Say what the developer will do if the box is exceeded. |
| Testers | Number, age band within the target label, device, and how they were recruited. Friends are useful for bugs but weak for readability. |
| Session format | Length, number of rounds, group size, and whether the developer may speak during play. The default is that the developer says nothing except the single instruction "play however you want," so the test measures readability. |
| Playtest questions | The fixed list in the section below. Ask the same questions every time. |
| Measures | What is recorded: quit point, second-round rate, time to first success, questions answered, number of "how do I" questions. |
| Pass criteria | Written before the test. |
| Kill criteria | Written before the test. |
| Decision after test | Continue, change one thing and re-test, or kill. |

### Fixed playtest questions

1. In the first minute, what did you think you were supposed to do?
2. What did you do again without being told?
3. Where did you stop, and why?
4. In one sentence, what is this game about?
5. What was the funniest or most surprising moment?
6. Would you play another round? Why or why not?

Ask question 4 without any hint. Record the answer verbatim. Compare it with the Core Fantasy statement.

### Default pass and kill criteria (set your own with the developer)

These are defaults for the skill. They are not measured standards. Replace them with thresholds the developer agrees to before the test.

Pass (default):
- At least two-thirds of testers choose another round.
- At least half of testers restate the fantasy in one sentence that matches the card.
- No tester needs more than sixty seconds of explanation to find their first action.

Kill (default, any one of these):
- Fewer than half of testers choose another round after the second round of the test.
- Testers cannot tell their role or first action, even after a fix to the spawn or the first screen, in a second round.
- The fantasy is restated wrongly by most testers and the card's fantasy cannot be fixed by a wording change.
- The loop needs a longer tutorial than the first minute to work.
- The prototype reveals an IP or maturity problem the Adaptation Spec cannot fix.
- The scope estimate for the build is larger than the planned capacity even after the greybox is cut to the core loop.

Rules:
- Write the pass and kill criteria before the test. Adding a criterion after results come in is the most common way a prototype is rationalized into a build.
- A kill criterion is not a failure of the developer. It is the test doing its job.
- A fix between rounds must be recorded as a change, so the next round tests the change, not the original.
- Do not run more than two rounds on the same design without a written decision. Repeated rounds of a failing design are a way to avoid deciding.

Why: the transcript says that good ideas are everywhere and the cost is in execution. A greybox with written kill criteria makes the cost visible before the build.

---

## 13. Playtest notes

One block per session, one row per tester. No names. Use a tester ID such as `T1`.

| Session | Date | Tester ID | Age band / device / experience (no names) | Round | Q1 first-minute answer | Q2 unprompted action | Q3 quit point and time | Q4 fantasy (verbatim) | Q5 moment | Q6 another round? | Fantasy correct? (Y / N / partial) | Observed notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | | |

Rules:
- Record the first sixty seconds separately, as a timestamped list. This is the readability evidence.
- Record every hint the developer gives. Each hint is a failed readability point, even if the tester then succeeded.
- Record quotes verbatim. Do not clean them up.
- Record quit points with the time, not the reason. Ask the reason in Q3.
- Summarize at the bottom: count of testers who chose another round, count who restated the fantasy correctly, and the top three observed problems. Compare with the pass and kill criteria in the greybox card.
- Keep the raw notes. The summary is not a substitute.

Why: the transcript's method relies on watching people. A tester's words and actions are the only evidence that a game is readable to its audience, which is the point of the "would a kid understand this" test.

---

## 14. Decision Record

One record per decision. The record is the link between the evidence and what the developer does next.

| Field | What to write |
|---|---|
| Idea ID and title | As in the Idea Log. |
| Date | YYYY-MM-DD. |
| Decision | One of: `Build`, `Prototype`, `Validate first`, `Park`, `Kill`. |
| Top three reasons | Each one sentence, each linked to a card ID. |
| Gate results | IP colour; scope fit; the Scorecard total with its band. |
| What would change the decision | Stated as an observable. For example, "Tier A demand from a second source" or "a Roblox game that already serves the fantasy stops updating." |
| Next step and owner | The next action, with a name or role. |
| Review date or trigger | A date, or an observable event. |

Decision rules:
- `Build` requires all of: the greybox passed its written pass criteria; the IP colour is Green; scope fit is 3 or higher; the developer has calibrated hours. If any is missing, the decision is `Prototype` or `Validate first`.
- `Prototype` means spending the greybox time box. It does not mean the build has started.
- `Validate first` means running the cheapest test on the shortlist card. It is used when the biggest unknown is not answered.
- `Park` requires an observable re-check trigger.
- `Kill` requires the reason, the evidence card IDs, and a note on what would revive the idea. A kill also records what the team learned.
- A decision with no linked evidence is invalid. Say so and ask for the missing card.

Why: a kill is a valid output. The transcript argues that ideas are abundant. A developer who kills an idea early with a clear record has spent less than one who builds it and then finds out it does not work. A kill record also protects against re-litigating the same idea later without new evidence.

---

## 15. Worked examples (illustrative)

All game names, creator names, portal names, companies, metrics, dates, quotes and code paths in these examples are invented to show the card format. They are not real and must not be used as evidence. Any real game with the same name is coincidental. Before using a card for a real idea, redo every search and check every number on the real source.

The three examples follow the same cards. The first ends in a Prototype. The second ends in a Prototype with a validation step first. The third ends in a Kill.

### Example A: browser-portal cooking game to Roblox co-op restaurant (outcome: Prototype)

**Developer Profile (illustrative).**
- Team: one scripter (10 hours a week, strict typing confident 4 of 5); one part-time 3D modeler (6 hours a week, modeling 4 of 5, rigging 1 of 5).
- Window: eight weeks to a first playable test.
- Raw capacity: (10 + 6) times 8 = 128 hours. Planned at 0.5: 64 hours.
- Budget: zero paid assets. No Robux for ads.
- Reusable: an order queue module from an earlier project, `[code path:line]` illustrative: `src/shared/OrderQueue.luau:1-140`. Partial reuse.
- Target label: Minimal.
- No-go: voice moderation features.

**Idea Log row (illustrative).** `CK-01` | 2026-11-02 | Co-op kitchen where players take ticket roles | `SRC-CK-01` | "I keep my station moving so the team's queue never spills" | Tier B | Partial overlap | Green | Judged | Greybox kitchen | Scripter.

**Source Evidence card `SRC-CK-01` (illustrative).**
- Source: "Dish Dash" [invented], on a browser portal "FlipForge Arcade" [invented]. Single-player, top-down 2D cooking.
- Observation: 41,000 ratings, observed 2026-11-03.
- Trend: not checked (one observation).
- Creator video: one video, 210,000 views, posted 2023 [illustrative].
- Comment quote: "make this with my friends" [illustrative, no username].
- Still played now: yes at the observation date.
- Translation cost: ticket loop translates cleanly to 3D. Top-down camera needs a decision.
- Survivorship note: not checked.

**Cole Checklist (illustrative).**
1. Done outside and worked? Tier B. One portal with a dated count, one creator video with sparse history. Verdict: Yes, unclear durability.
2. Clickable and fan base? One-line hook is clear. Two comments asked for multiplayer on one page. Verdict: Partial.
3. Roblox overlap? Three queries. Three solo cooking games and one idle tycoon in the top 20. One co-op game with shared cooking but no role assignment. Verdict: Partial overlap. The gap may exist, or the role loop may not work on Roblox. The greybox decides.

**Core Fantasy (illustrative).** "As a line cook, I take a ticket, cook it and hand it off so that my teammate's queue never spills. The fun comes from the handoff timing."
- Swap test: remove the restaurant and the fantasy still works as a handoff game. Pass.
- Roblox fulfilment: the co-op game fulfils the teamwork part but not the role handoff. Partly.

**Roblox Market Check (illustrative, all names invented).**

| Game | Genre | Core loop | Fantasy fulfilled? | Notes |
|---|---|---|---|---|
| Grill Sim Alpha [invented] | solo simulator | cook and serve | Partly, no co-op | top 20 in one query |
| Tycoon Cafe Beta [invented] | tycoon | build and collect | No | idle loop |
| Kitchen Crew Gamma [invented] | co-op | shared cooking, no roles | Partly | queue not visible to players |

**IP checklist (illustrative).** Green. Mechanic only; original art planned; title changed from a close working name to "Ticket Line Kitchen" [invented] after the title check found two similar titles. The title change is recorded.

**Adaptation Spec (illustrative).**
- Keep: the ticket queue, the station handoff, the shared score.
- Drop: the portal's ad-based hints, which do not apply to a prototype. Single-player timer.
- Change: top-down 2D to third-person 3D kitchen. Reason: the team's coordination needs to be visible in the room.
- Maturity: Minimal. Cartoon food, no violence.
- Readability: spawn shows the player's station label and the first ticket within five seconds.
- Social: two to four players per team.
- Input: tap to pick up, tap station to use. Mobile-first.
- The one thing that must be true: players coordinate handoffs without voice chat.

**Scope estimate (illustrative).**

| System | Size | Owner | Reuse | Points |
|---|---|---|---|---|
| Ticket queue | M | Scripter | partial (0.5) | 1.5 |
| Station assignment and handoff | M | Scripter | none | 3 |
| Cooking timers | S | Scripter | none | 1 |
| Kitchen greybox layout | S | Modeler | none | 1 |
| Shared score and round end | M | Scripter | none | 3 |
| Lobby and team join | M | Scripter | none | 3 |
| Final art | L | Modeler | excluded from prototype | excluded |
| Saving | L | none | excluded from prototype | excluded |

Prototype points: 12.5. Owner load: the scripter holds 11.5 of 12.5, which is a flag. The developer calibrates hours per point after the first M system.

**Scorecard (illustrative).**

| Criterion | Score | Weight | Weighted |
|---|---|---|---|
| Demand | 4 | 2 | 8 |
| Gap | 4 | 1 | 4 |
| Fantasy | 4 | 2 | 8 |
| Readability | 4 | 2 | 8 |
| Adaptation effort | 4 | 1 | 4 |
| Scope fit | 4 | 2 | 8 |
| Reuse | 4 | 1 | 4 |

Total 44 of 55. IP gate: Green, passed. Band: shortlist candidate. Demand is Tier B, so the decision is not Build yet.

**Shortlist (illustrative).** Rank 1. Biggest unknown: whether the handoff stays fun past round two with three or four players. Cheapest test: greybox kitchen with one ticket queue and two stations, six testers in two groups. Test cost: 40 hours of the 64 planned.

**Greybox plan (illustrative).**
- Core loop: order appears, player takes ticket, picks ingredients at a station, cooks on a timer, hands to the serve counter, scores.
- Out of scope: art, ads, saving, menus, more than four players.
- Pass and kill: default criteria from section 12, with the team's agreement.

**Playtest notes (illustrative).**
- Round one, three testers. T1 played four rounds. T2 quit at 90 seconds. T2 quote: "I didn't know whose order it was." T3 played two rounds, then stopped.
- Fix recorded: station label and a "your ticket" marker on spawn.
- Round two, three new testers. Two chose a third round. All three restated the fantasy in one sentence.
- Summary: five of six testers chose another round; four of six restated the fantasy correctly. Pass criteria met after one recorded fix.

**Decision Record (illustrative).**
- Decision: Prototype. Not Build.
- Reasons: `CK-01` demand is Tier B; the greybox passed its pass criteria after one fix; the handoff fantasy is readable.
- What would change it: a second source with dated metrics, or a four-player round that stalls.
- Next step: run four-player rounds before any build decision. Scripter owns it.
- Review: after four-player rounds.

---

### Example B: PC party game mode to Roblox round-based team game (outcome: Validate first, then Prototype)

**Developer Profile (illustrative).**
- Team: one developer. Free hours: 12 a week. Window: ten weeks.
- Raw capacity: 120 hours. Planned at 0.5: 60 hours.
- Budget: zero paid assets.
- Reusable: none found in the repository `[code path:line]` not applicable, no matching code.
- Target label: Minimal, after rework.
- Input: mobile-first planned, one desktop test machine.

**Idea Log row (illustrative).** `PM-01` | 2026-11-10 | Hallway race where one player secretly sabotages the team | `SRC-PM-01`, `SRC-PM-02` | "I win the race while my team thinks I'm on their side" | Tier B | Heavy overlap with traitor-style games | Amber | Judged | Validate the readability of the role first | Developer.

**Source Evidence cards (illustrative).**
- `SRC-PM-01`: "Corridor Chaos" [invented], a PC game with a party mode, observed about 3,200 reviews on 2026-09-20. Trend not checked. Original release shown as 2024. Maturity label on the source: Teen [illustrative].
- `SRC-PM-02`: one creator clip with 900,000 views, posted 2025 [illustrative]. Two comments on the clip: "I don't have a PC, where can I play this?" [illustrative, no usernames].
- Survivorship note: two other party-mode games looked at; both faded in the observations. [illustrative]

**Cole Checklist (illustrative).**
1. Done outside and worked? Tier B. One PC game with reviews and one clip. Durability not checked. Verdict: Yes, unclear.
2. Clickable and fan base? The hook "sabotage your team in a race" is clear. The two comments show demand from young players without a PC. That is an access-gap signal. Verdict: Partial. The sample is two comments.
3. Roblox overlap? Several hallway and obby race games exist. Some have hidden roles. Verdict: Heavy overlap. A differentiator is needed.

**Core Fantasy (illustrative).** "As a saboteur, I help my team with one hand and trip them with the other, so that I win while they cheer me on. The fun comes from the moment they realize."
- Swap test: passes. The fantasy needs the hidden role, not the source's skin.

**IP checklist (illustrative).** Amber. The source's mode uses a catchphrase that appears to be a product name. Check a trademark register before use. Working title changed away from the catchphrase. Source maturity Teen [illustrative]; the design must change weapons to foam tags and water balloons, which is a maturity change in the Adaptation Spec. Amber until the change is recorded.

**Scope estimate (illustrative).**

| System | Size | Owner | Reuse | Points |
|---|---|---|---|---|
| Hallway greybox | S | Developer | none | 1 |
| Hidden role assignment | M | Developer | none | 3 |
| Sabotage gadgets (three) | M | Developer | none | 3 |
| Round timer and scoring | M | Developer | none | 3 |
| Lobby and team join | M | Developer | none | 3 |
| Placeholder audio cue | S | Developer | none | 1 |

Prototype points: 14. Owner load: one owner for all of it. Flag.

**Scorecard (illustrative).**

| Criterion | Score | Weight | Weighted |
|---|---|---|---|
| Demand | 4 | 2 | 8 |
| Gap | 4 | 1 | 4 |
| Fantasy | 4 | 2 | 8 |
| Readability | 3 | 2 | 6 |
| Adaptation effort | 3 | 1 | 3 |
| Scope fit | 2 | 2 | 4 |
| Reuse | 2 | 1 | 2 |

Total 35 of 55. IP gate: Amber, rework recorded. Band: needs a validation step before shortlisting.

**Decision Record (illustrative).**
- Decision: Validate first. Then Prototype if the validation passes.
- Reasons: `PM-01` demand is Tier B, with one clip and two access comments. Readability is unknown until a hidden-role test. Scope fit is 2 for a solo developer with 14 points.
- Validation step: a readability test on the hidden role with the role only, no gadgets. Five testers, one round, written pass criteria: at least three of five can say what their role is after round one, and at least three choose a second round.
- Gate before validation: rename the working title and record the Amber rework.
- Review: after the validation test.

Outcome of the validation (illustrative): four of five testers could describe their role; three of five chose a second round. Two testers said the role "felt like cheating" and asked for a visible tell. Decision: Prototype, with a visible tell added and the gadgets cut to one. Scope drops to 10 points. The team re-scores before the prototype starts.

Why this example matters: it shows a solo developer whose idea has real evidence but a scope and IP problem. The right output is a validation step, not a build and not a kill.

---

### Example C: social challenge to Roblox minigame (outcome: Kill)

**Developer Profile (illustrative).**
- Team: two developers, eight hours a week each. Window: six weeks.
- Raw capacity: 96 hours. Planned at 0.5: 48 hours.
- Budget: zero paid assets.
- Reusable: none.

**Idea Log row (illustrative).** `MM-01` | 2026-11-20 | Mirror Mimic: copy the pose your friend shows, faster than everyone | `SRC-MM-01`, `SRC-MM-02` | "I copy the pose before anyone else does" | Tier C | Heavy overlap, four games | Red | Killed | Decision Record `DR-MM-01` | Developer pair.

**Source Evidence cards (illustrative).**
- `SRC-MM-01`: a challenge trend on a short-video app "ClipLoop" [invented]. Creator clips total about 2.1 million views over nine days, observed 2026-10-30. Re-observed 2026-12-01: views flat. Trend not sustained.
- `SRC-MM-02`: the trend uses a popular licensed track as its audio. The track is central to recognition of the trend [illustrative].
- Comments: mostly "lol." A few asked "how do I do this with friends" [illustrative].
- Survivorship note: two earlier challenge trends in the same app were looked at. Both faded [illustrative].

**Cole Checklist (illustrative).**
1. Done outside and worked? Tier C. One spike, not sustained. Verdict: No evidence of sustained success.
2. Clickable and fan base? Hook is clear. Fan base shows as a single wave. Verdict: Weak.
3. Roblox overlap? Four games with copy-the-pose rounds. Verdict: Heavy overlap, no differentiator in the design yet.

**Roblox Market Check (illustrative, all names invented).** Four games: "Copy Cat Rounds" [invented], "Mimic Party A" [invented], "Pose Battle B" [invented], "Mirror Duel C" [invented]. Visible signals: search position and recent updates only. Visit and player counts are not visible to this check, so none are recorded.

**Core Fantasy (illustrative).** "I copy the pose faster than anyone." Test: the fantasy is a single moment, not a loop. A moment can support a challenge round, but not a game with a second and third round. Score low on fantasy.

**IP checklist (illustrative).** Red. The trend's recognition depends on a licensed track. The design would have to replace the track, which removes what made the trend clippable. The Red colour stands. A redesign from scratch would be a new idea, not an adaptation.

**Scope estimate (illustrative).**

| System | Size | Owner | Reuse | Points |
|---|---|---|---|---|
| Pose capture | M | Developer A | none | 3 |
| Matching score | S | Developer B | none | 1 |
| Round and lobby | M | Developer B | none | 3 |

Total: 7 points. Cheap to build.

**Scorecard (illustrative).**

| Criterion | Score | Weight | Weighted |
|---|---|---|---|
| Demand | 2 | 2 | 4 |
| Gap | 1 | 1 | 1 |
| Fantasy | 2 | 2 | 4 |
| Readability | 5 | 2 | 10 |
| Adaptation effort | 2 | 1 | 2 |
| Scope fit | 5 | 2 | 10 |
| Reuse | 2 | 1 | 2 |

Total 33 of 55. IP gate: Red. The gate fails and the total does not decide. The high readability and scope scores make the idea feel buildable. That is the trap this example shows.

**Playtest notes (illustrative, four testers, one round, pass criteria written first).**
- Four testers played two rounds each. Three stopped after round two and said "done." None asked for a third round. The written pass criterion (at least two-thirds choose another round) was not met.
- Quote: "It's the same as the video, I got it." [illustrative]

Kill criteria (set before the test): fewer than half choose another round; the design has no progression. Both kill criteria met.

**Decision Record `DR-MM-01` (illustrative).**
- Decision: Kill.
- Reasons, each linked:
  1. `SRC-MM-01`: Tier C. One spike, no sustained interest on re-observation.
  2. Market Check: four games already serve the same fantasy. No differentiator in the design.
  3. `SRC-MM-02`: the trend's recognition depends on a licensed track. The design cannot keep it. IP Red.
  4. Playtest notes: four of four testers stopped after round two, and none chose a third round. The written kill criterion was met.
- What would revive it: a progression layer that gives a reason to return, and a demand source with sustained metrics across two sources, with the design not using the licensed track.
- What the team learned: low build cost does not establish demand. The idea was cheap to build and still not worth building. Record this in the developer's notes so the next challenge idea starts with the durability check.
- Next step: none for this idea. The developers return to the Idea Log and pick the next candidate.

Why this example matters: the challenge format is cheap to build, which is the transcript's point. The example shows why cheap is not the same as worth building. The kill is the output the process is designed to reach.

---

## 16. Output Claude should produce

When applying these templates in a critique or plan, Claude produces the following in its reply. Present the cards as Markdown tables and bullets in the reply. Do not write them to a file unless the developer asks for a file.

1. A filled Developer Profile, with every blank listed as `ASK USER` and a question for each.
2. An Idea Log row for each idea the developer brought, with its status.
3. A Source Evidence card for each source with a date and a tag, and an evidence tier for each idea.
4. A Cole Checklist with a verdict for each of the three items and the evidence behind it.
5. A Core Fantasy statement for each idea, with the swap test result.
6. A Roblox Market Check for each idea, with the queries recorded.
7. An IP colour (Green, Amber or Red) for each idea, with the reason and any required rework.
8. An Adaptation Spec for each idea that passes the IP gate, with the one thing that must be true.
9. A Scope estimate for each shortlisted idea, with owner load flagged.
10. A Scorecard with the total and band for each idea that passed the IP gate.
11. A Shortlist of at most three ideas, with the biggest unknown and the cheapest test for each.
12. For each shortlisted idea, a greybox plan with pass and kill criteria written before any test.
13. A list of decisions still needed from the developer, each as a question.

Then stop and ask for approval before building any prototype, writing any code, or spending any budget. Why: the developer decides what to build. Claude's job in this step is to make the decision clear, not to make it.

When the developer asks for a blank template, give the empty card with its field names and the rules from this file. Do not fill it with example content.

---

## Common mistakes

- Treating "most popular" as demand. Without a date and a trend, a count is a snapshot. The transcript itself says to dig deeper.
- Treating "done outside Roblox and it worked" as a guarantee. It raises the odds. Only the games that succeeded are heard about, so survivorship bias is built into the evidence.
- Filling a number from memory. Mark it `[unverified]` or leave it blank.
- Scoring demand high because the source is famous. Fame without sustained evidence is a Tier C at most.
- Scoring gap high because a search returned few results. Check whether the loop works on Roblox.
- Adapting an adult game by changing only the skin. Run the swap test and the maturity change.
- Keeping an adult source's realistic violence and calling the game Minimal.
- Naming a reskin close to a famous brand, or copying a trend's licensed audio, because the trend is popular. Flag it and rework it.
- Copying source thumbnails, screenshots or wording.
- Assuming a cheap build means a worthwhile build. The transcript's point about abundance of ideas applies to cheap challenges too.
- Writing kill criteria after the playtest. Write them before.
- Calling a kill a failure. A kill record is a valid and useful output.
- Using the speaker's checklist as if it were a proven method.
- Averaging the IP gate into the score. It is a gate.
- Shortlisting more than three ideas by default, which dilutes the cheapest test.
- Writing a decision with no linked evidence.
- Letting a prototype grow into a build without a Decision Record that says build.
- Forgetting that the developer's own hours decide the scope. A plan built on hours the developer does not have is not a plan.
