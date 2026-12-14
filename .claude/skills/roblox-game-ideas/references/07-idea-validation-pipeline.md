# Idea validation pipeline: from raw idea to build decision

When to read this: read this file when a developer brings one or more game ideas and asks whether to build them, which is strongest, or how to test them cheaply; when a shortlist from `01-idea-sources-off-platform.md` or `02-demand-signals-and-scoring.md` has to become a decision; when several ideas must be run at once; or when a validated idea is about to move from desk research into a prototype. Read `12-audit-checklist.md` for the item-by-item audit of one idea. This file sets the order of work, the gates, the kill criteria, the decision record and the bias guards. It does not repeat the evidence-gathering detail that lives in `01` and `02`, and it does not repeat the market scorecard that lives in `roblox-market-fit`.

---

## 1. Principles

These rules govern every stage. Apply them before the stage rules.

- **Treat every idea as a hypothesis with a price.** Ideas are cheap and abundant. The speaker in the source transcript makes this point directly: "game ideas are everywhere... what's actually difficult is execution" [speaker anecdote]. Execution is hard, so the pipeline must end in a cheap test, not a long build. Run the cheapest test that can kill the idea first. This follows the build-measure-learn logic of Ries (The Lean Startup): the smallest experiment that can change the decision.
- **The stage order is fixed.** Do not start stage N+1 for an idea that failed a gate at stage N. The exception is writing the kill reason down, which is always allowed.
- **"Done outside Roblox and worked" raises the odds. It does not guarantee a result.** We hear about the games that won. Failed copies of the same loop rarely get videos, write-ups or top-list placement. This is survivorship bias, and Stage 1 has a specific guard for it (section 14.1).
- **Keep three things apart: the theme, the loop and the packaging.** The theme is the setting or job (airport security, a fishing trip). The loop is the repeated action that produces the fun (tap to hold, release to launch, hide and search). The packaging is the title, thumbnail, icon and description. Evidence for one does not prove the others. Most failed ideas are a good theme with a loop nobody repeats, or a loop with packaging that says a different game.
- **Every number has a label and a date.** Speaker figures such as visits, votes, CCU, downloads and views are anecdotes [speaker anecdote]. Write them into a record only with the label, the source and the date they were observed. A number without a date cannot show whether demand is alive.
- **Pre-register the criteria.** Write the pass and kill criteria for a stage before the evidence is gathered. Once the evidence exists, it is too easy to find a reason that the result is "close enough".
- **Claude asks when it cannot check.** Claude often cannot browse. If web tools are available in the session, search and label the result [web]. If they are not, ask the developer for screenshots, links, dates and numbers, and label the answers [user]. Do not fill a gap with a remembered figure. Mark it Unverified.

---

## 2. The pipeline at a glance

| Stage | Question the stage answers | Main evidence | Gate output | Effort (heuristic, per idea) |
|---|---|---|---|---|
| 0. Idea log | Is the idea written down with its origin? | Developer's words, source link or screenshot | Log entry with ID | Minutes |
| 1. Checklist | Has the loop worked outside Roblox? Is there a clickable, relatable or fan-backed hook? Is the mechanic readable and already shared? | Off-platform signals, quotes, Roblox games in the same space | Pass, or kill with reason | 1 to 3 hours of desk research |
| 2. Roblox market | Does the fantasy exist on Roblox, is it saturated, and does it deliver the fantasy? | Roblox search, charts, game pages, critical play | Ocean verdict | 1 to 2 hours |
| 3. Adaptation and IP | What is borrowed, what is new, what must change for the target label, and is the name safe? | Source inventory, label plan, name check | Written adaptation statement | 1 to 2 hours |
| 4. Scope fit | Can this team build the minimum playable version in the time box? | Team sheet, time box, repository inventory | Scope go or no-go | 30 to 60 minutes |
| 5. Greybox and playtest | Do strangers repeat the core action and name the fantasy? | Observed playtest notes | Build, prototype again, rework or kill | One to two weeks of build and test |
| 6. Packaging test | Does the title and thumbnail say what the prototype does? | One-second tests with strangers | Pass or rework packaging | Days |
| 7. Build or kill | Commit, retest, rework or stop | Full decision record and devil's advocate section | Decision with revisit trigger | One decision meeting |

The effort column is a planning heuristic [heuristic], not a measured benchmark. Adjust it to the team's real speed after the first two ideas.

---

## 3. Stage 0: idea log

### 3.1 Rules

- Log every idea the developer mentions, including weak ones and ideas that are copies. A log that keeps only good ideas hides the base rate of ideas the developer tends to produce.
- Write one line for the fantasy ("who the player gets to be") and one line for the core action ("what the player repeats"). If the developer cannot write them yet, write the best guess and mark it [inferred]. A missing fantasy line is a finding, and Stage 1 will test it.
- Record the origin. The origin matters for Stage 3 (adaptation and IP) and for the survivorship check. Categories: own idea; viewer or player comment; off-platform game (name and link); trend or social challenge; mod or mode (for example a Minecraft or Garry's Mod style); app-store item; other.
- Do not rank ideas in the log. Ranking happens at Stage 1 and later, against evidence. A ranking at logging time reflects enthusiasm.
- Give each idea a stable ID (for example `IDEA-007`). Use the ID in every later record so the history stays attached.
- Keep killed ideas in the log with the kill reason and a revisit trigger (section 10.3).

### 3.2 Idea log entry template

```
ID:                     IDEA-###
Date logged:            YYYY-MM-DD
Logged by:              developer | Claude | other
Idea in plain words:    (one or two sentences, no jargon)
Fantasy (who the player is):
Core action (what is repeated):
Origin:                 own | comment | off-platform (name, link) | trend | challenge | mod | app store | other
Evidence in hand:       (links, screenshots, numbers with dates; "none" is a valid answer)
Known risks at logging:
Status:                 logged | stage 1 | stage 2 | stage 3 | stage 4 | stage 5 | stage 6 | stage 7 | killed (stage, reason) | building
```

---

## 4. Stage 1: Cole's checklist as three tests

The source transcript describes a checklist the speaker attributes to Cole, a developer whose games are reported to have very large visit counts [speaker anecdote]. Item 1 is "has this game idea been done outside of Roblox before, and worked?" Item 2 is about a clickable, relatable or passionate fan base. Item 3 is whether a popular Roblox game already shares the mechanic, which the speaker frames as readability [speaker anecdote; the wording is from the speaker's earlier videos]. Treat all three as tests with evidence and pass criteria. Do not treat them as a vibe check.

Run the three tests in order. Stop at the first failed test and record the kill reason, unless the failure is cheap to fix and the developer asks for a rework path (section 10.2).

### 4.1 Test 1: done outside Roblox, and worked

**Purpose.** Prior demand for the same loop, outside Roblox, lowers the risk that nobody wants it. It does not prove that Roblox players want it, and it does not prove the loop transfers (see `roblox-market-fit` `15-off-platform-demand-signals.md`, section 5, for the transferability test).

**Procedure.**

1. Write the core loop in one line that names the action and the outcome, without the theme. For example, "repeat a timed action to build a score that resets on failure" is a loop. "A fishing game" is a theme. Test the loop, not the theme.
2. Search the outside sources in the order given by `01-idea-sources-off-platform.md`: browser portals (2D and 3D), console and PC catalogs, mobile stores, mods and modes, social challenges, and creator videos with comments. Stop when the gate's signal count is reached or the list is exhausted.
3. For each hit, record the game, the source, the loop as it works there, one demand metric with its date, and whether the loop is the same or only the theme is shared.
4. Define "worked" before reading results. Use one of these as the working definition: a metric that held over time rather than a launch spike; a sequel, update or remake that still draws attention; creator coverage that continued after the first upload; or comments from players that show the loop is still wanted. A single high number on the day of a viral post does not count as worked [inferred].
5. Search for failures: other games with the same loop that got few ratings, died quickly, or were abandoned. The guard in section 14.1 is mandatory. Record at least one failure, or record "no failure found after N searches" as an explicit gap that lowers confidence.
6. Check the dates. An old hit with no recent version can mean an open gap, which is the speaker's point about old games with past demand and no modern version [speaker anecdote]. It can also mean the loop has aged out. Decide which by checking whether newer games with the loop exist and whether their metrics are still alive. Cross-reference `roblox-market-fit` `15-off-platform-demand-signals.md`, section 7, for timing.
7. Check the translation cost. A 2D Flash-era game can need real creative work to become a working 3D Roblox game. The speaker says this about a 2D fishing game with a very high rating count [speaker anecdote]. Note the translation cost as a risk, not a reason to skip the game.

**Pass criteria (default, judgment).**

- At least two independent off-platform signals for the same core loop, from different source types, each dated, or one strong signal (a metric that held over time plus creator coverage) plus at least one player comment showing the loop is wanted.
- At least one failure example examined, with its reason recorded, or an explicit "no failure found" gap that the report carries forward.

**Fail.** No dated signal for the loop itself. Signals only for the theme. Signals that exist only in the developer's claim.

**Kill.** Every signal is theme-only. Or the only version that worked is an adult-rated game whose loop cannot survive the change to the target maturity label without becoming a different game (check with Stage 3).

**Common traps.**

- Treating a "most popular" list as a number. A list position is a signal of rank, not of size. Record the metric.
- Treating a creator's view count as the game's demand. The creator's audience is the demand being measured. A large creator video shows interest in the clip or the fantasy as much as in the game.
- Counting a 2D game as equal evidence for a 3D game without a translation note.
- Collecting ten signals from one source. Ten pages on one portal are one source type.

### 4.2 Test 2: clickable, relatable, or passionate fan base

**Purpose.** Demand is not enough. A game must be picked from a crowded screen, explained to the player who clicks, and talked about after play. The three sub-tests cover the three places where ideas usually fail at the outset. The developer needs evidence for at least one of them. Two or three is a stronger case.

**Sub-test A: clickable.** A stranger understands the game from the thumbnail and title in about one second.

- Evidence at idea stage: a rough thumbnail sketch or a reference thumbnail from a game with the same loop, shown to three to five strangers who have not seen the game. Ask what the game is and what they would do. Record the answers verbatim.
- Evidence from the market: existing high-performing thumbnails for the same fantasy, if they exist, with their dates.
- Passes if most strangers name the fantasy or the core action correctly. Cross-reference `roblox-market-fit` `05-metadata-title-thumbnail-icon.md`, section 4.4 (the one-second test) and section 4.3 (thumbnail brief).
- Clickability is necessary for discovery. It is not enough for retention.

**Sub-test B: relatable.** The situation, object or culture is already part of the players' lives.

- Examples from the source transcript: a viral social challenge turned into a minigame, where the speaker notes that friends in different countries can now play the challenge together [speaker anecdote]. A mobile-store meme turned into a game [speaker anecdote].
- Evidence: the cultural object is recognizable, and the developer can name three players or viewers who would know it without explanation. A player who already knows the thing needs no tutorial for the fantasy.
- Relatable games tend to create clippable moments, which the speaker links to creator content [speaker anecdote]. Record whether the loop produces moments worth sharing. That is tested again at Stage 5.
- Relatable does not mean fleeting. A challenge that peaks in a week has a short demand window. Record the date the cultural object peaked, if the sources show it.

**Sub-test C: passionate fan base.** A community already asks for the thing.

- Evidence: verbatim requests with their source, date and platform. The speaker reports a YouTube Shorts comment in the form "where can I play this game? I don't have a PC" under a creator playing a PC-only game [speaker anecdote]. Such a comment is a different kind of demand: the wish to play something people only watch. Record it as such.
- Evidence: fan art, fan wikis, Discord members asking for a version, petitions or repeated feature requests, each with a date and a link.
- A fan base is the strongest signal in this test, and the hardest to find for a new fantasy. Do not count a single enthusiastic comment as a fan base.

**Pass criteria.** Evidence for at least one sub-test. Record which sub-test passed and how strong the evidence is: "one verbatim comment" is weak, "several dated requests on two platforms" is strong.

**Fail.** No sub-test has evidence after an honest search. Or the only evidence is the developer's statement that the idea is "cool" or "would sell".

**Kill.** No sub-test passes and the developer cannot name any recognizable object, situation or audience that the idea is built on.

### 4.3 Test 3: shared mechanic and readability

**Purpose.** A mechanic that players already know lowers the cost of learning the game. A mechanic that nobody knows needs a readable first minute. This test asks two questions and records both answers. Cross-reference `roblox-market-fit` `16-readable-proven-mechanics.md`, which covers the readability question in depth, and `roblox-first-minute` for the onboarding side.

**Question (a): does a popular Roblox game already share a mechanic with this idea?**

- Search Roblox for the mechanic under its common names and under the genre names players use. Record the games, their rough metrics with dates, and whether the fantasy is also the same.
- Classify the result into one of three cases:
  1. Shared mechanic, different fantasy. This is a strength for readability. The player arrives with a habit. Proceed to Stage 2.
  2. Shared mechanic and same fantasy, with a popular incumbent. This is a red-ocean risk. Proceed only to Stage 2, with the incumbent treated as the direct competitor. Do not proceed to Stage 3 until a twist is named (`roblox-market-fit` `04-mutation-and-meaningful-twists.md`).
  3. No shared mechanic. This is novelty. Novelty is valuable only if it can be read in the first minute. Apply the readability question below with extra care.

**Question (b): can a new player understand the core action without text?**

- Write the core action in one sentence that does not use a genre label or a game term. If the sentence needs a glossary, the test fails at this step.
- Show the stranger a sketch, a storyboard or a greybox clip. Do not explain the game first. Ask them to state, in their own words, the goal and the action.
- The speaker's own check is "would a kid understand how to play this?" [speaker anecdote]. Use it as the operational question. He also says that a real skill is taking a mature adult game and simplifying its mechanics so that a large young audience can read them [speaker anecdote]. Adaptation is covered in Stage 3 and in `03-core-fantasy-and-adaptation.md`.

**Pass criteria.**

- Question (a) answered with one of the three cases, with the games and dates recorded.
- Question (b): two of three strangers state the goal and action correctly from the sketch or greybox, without help.

**Fail.** The core action needs a long explanation. Or the only readable version of the loop is a close copy of a single popular game's expression, which is a Stage 3 IP problem (flag it to `05-ip-originality-and-ethics.md`).

**Kill.** After two design iterations that each keep the fantasy, no readable version of the core action exists.

**Common traps.**

- Confusing "popular Roblox game shares the mechanic" with "the idea is a clone". Shared mechanics are normal. Clones share the fantasy, the title, the thumbnail and the feel.
- Testing readability with the team. The team already knows the game. Use strangers.
- Testing readability with a long written description. Players read the thumbnail and the first screen, not the description.

---

## 5. Stage 2: Roblox market check

Stage 2 asks three things: does the fantasy exist on Roblox, is it saturated, and do the existing games deliver the fantasy the idea promises. The ocean verdict (blue, red or purple) comes from the market-fit method. Do not redesign that method here. Apply it.

### 5.1 Steps

1. **Search the fantasy on Roblox.** Search plain phrases and exact phrases, and search the theme name and the loop name separately. Record the number of results shown, the first page of titles, and whether those titles are the same fantasy or only the same genre. Roblox search can return results that look unrelated, so check at least two phrasings before concluding that no game exists. Cross-reference `roblox-market-fit` `03-validating-demand-and-execution.md`, sections 3 and 4.
2. **Classify the genre.** Note the genre setting the closest competitors use and the genre the loop actually belongs to. A mismatch is a discovery risk. Cross-reference `roblox-market-fit` `05-metadata-title-thumbnail-icon.md`, section 7.
3. **Check whether competitors deliver the fantasy.** Play at least the top three close competitors critically, as `roblox-market-fit` `03-validating-demand-and-execution.md` section 5 describes. For each, record whether the player is actually the role the fantasy promises. A game in the same genre that does not deliver the role is an opening. A game that delivers the role well is a warning.
4. **Assign the ocean.** Run the market scorecard and the verdict matrix in `roblox-market-fit` `03-validating-demand-and-execution.md` (sections 4.1 to 4.4) and read the blue, red and purple framing in `roblox-market-fit` `02-blue-red-purple-oceans.md`. Record the ocean and the evidence behind it. Do not invent a new scoring scale.
5. **Carry the off-platform demand across.** Apply the transferability questions in `roblox-market-fit` `15-off-platform-demand-signals.md`, section 5, to the Stage 1 signals. Demand elsewhere is a reason to look, not a reason to build.
6. **Check trend timing and clone risk.** Read `roblox-market-fit` `15-off-platform-demand-signals.md`, section 7 (timing), and `roblox-market-fit` `07-templates-clones-and-trends.md` (clone and template risk). A trend that is peaking when the team could ship is a timing risk.

### 5.2 Gate

**Pass** if any of these hold:
- Blue ocean: the fantasy has demand evidence and little delivery of the fantasy by competitors.
- Purple ocean: the fantasy has a named differentiator that changes the loop, the audience or the fantasy, and the differentiator is stated in one sentence.
- Red ocean with a twist: the twist changes the loop, the audience or the fantasy, not only the skin, and the developer accepts the cost of entering a crowded niche.

**Kill** if either of these hold:
- Red ocean with no twist, or with a twist that is a skin or a title change.
- The fantasy is already delivered well by a competitor with a strong, sustained record, and the idea adds nothing the player would notice.

### 5.3 Rules and anti-patterns

- Never judge a fantasy on one search result. Search results depend on the phrasing and on the discovery ranking at that moment.
- Do not treat "there are a lot of games like this" as a kill by itself. Crowded markets can still hold demand. The question is whether the new game gives the player something the crowd does not.
- Discovery rules matter here. Roblox deprioritizes experiences whose title, thumbnail or description closely resemble existing experiences, while following a trend with differentiated value is allowed (Roblox discovery documentation, as summarized in `roblox-market-fit` `05-metadata-title-thumbnail-icon.md`, section 3). A near-copy is a Stage 2 kill, not a packaging fix.
- Mark every number from a Roblox page as [web] if Claude searched it, or [user] if the developer supplied it, with the date.

---

## 6. Stage 3: adaptation and IP check

Stage 3 decides what the idea borrows, what it changes and what it must never copy. It also checks the maturity label and the name. The detailed rules for each are in `03-core-fantasy-and-adaptation.md` (adaptation) and `05-ip-originality-and-ethics.md` (IP and ethics). This section sets the gate.

### 6.1 Steps

1. **Inventory the source.** List every element the idea takes from its source: the loop, the fantasy, the rules, the setting, the art, the names, the characters, the UI look, the audio and the title. Do this for each source if the idea combines more than one.
2. **Classify each element.**
   - Free to borrow: mechanics, rules, genre, general fantasies such as a job or a setting, and the general idea of a challenge or a minigame.
   - Must change: names, art style, UI trade dress, character designs, specific music and distinctive phrasing.
   - Never copy: titles, logos, characters, trade dress and any asset the developer does not own or license.
3. **Check the maturity label.** Record the source's rating or audience. Record the target Roblox maturity label and list every change needed to reach it. Roblox's labels are Minimal, Mild, Moderate and Restricted, and Restricted is limited to age-verified 18+ users (Roblox maturity documentation). Roblox Kids accounts (ages 5–8) can access only Minimal/Mild games that passed Roblox's selection process; Roblox Select accounts (9–15) can access games up to Moderate; Restricted is 18+ only [official, Roblox newsroom/Help Center 2026 — check Creator Hub "Roblox Kids and Select" for current rules]. If the source is adult-rated, the adaptation must be reworked to the target label. Reworking can mean replacing realistic consequences with unrealistic ones, removing realistic blood and gore, or changing the fear level. The adaptation is a different game if the rework removes the reason the source was fun. Name that case in the record.
4. **Run the name check.** Search the candidate names on Roblox and in a general web search. Flag any name close to a famous brand, a well-known title or an existing experience. The source transcript presents a reskin named in the form "My Singing ___" next to a well-known mobile title as a smart move [speaker anecdote]. Treat that pattern as a trademark and confusion risk to flag, not as a model to copy. Do not endorse it.
5. **Write the adaptation statement.** Use the adaptation template in `03-core-fantasy-and-adaptation.md`. Do not duplicate the template here.
6. **Note the legal position once.** Copyright protects the expression of a work, not its ideas, systems or mechanics (the idea-expression distinction in US copyright law, 17 U.S.C. section 102(b)). Look-and-feel copying can still infringe. Court cases have gone both ways on this, and the rules differ by country. This is not legal advice. For any borderline case, recommend that the developer consult a lawyer before publishing.

### 6.2 Gate

**Pass** when the adaptation statement is complete, every borrowed element is classified, the label plan is feasible without making the game a different game, and the name has passed a basic check.

**Kill** when any of these hold:
- The target label can only be reached by removing the feature that makes the source work, and no replacement feature is proposed.
- The idea's identity depends on copying expression: the title, the characters or the visual trade dress of the source.
- The candidate name is confusable with a famous brand, and the developer will not change it.

### 6.3 Common mistakes at this stage

- Treating "mechanics are free" as "everything is free". Mechanics are free. Names and art are not.
- Keeping the source's title as a "tribute" in the Roblox title. Tribute is still a name match.
- Assuming a reskin is enough for maturity. A reskin of gore is still gore if the consequences stay realistic.
- Assuming an M-rated game becomes Minimal with a palette change. The label follows the content the player sees and experiences, which is the Roblox maturity questionnaire's concern.

---

## 7. Stage 4: scope fit

Stage 4 asks whether this team can build the minimum playable version of the idea in the time the team can give it. It is the cheapest stage to kill an idea that looks good on paper.

### 7.1 Steps

1. **Write the team sheet.** Headcount, roles (design, Luau programming, art, audio, QA, marketing), hours per week per person, deadline and budget. Any unknown item is Unverified. Do not assume a team that the developer has not described.
2. **Define the minimum playable version (MPV).** One core loop, one map or space, one mode, and no progression beyond what the first session needs. Name what is cut. An MPV that still needs five systems is not minimal.
3. **Estimate the build in units the team understands.** Screens, systems, content items (maps, weapons, characters, levels), and integrations (data saving, purchases, social features). Do not estimate in hours until the units are listed.
4. **Compare the build with the time box.** The time box is the period the team has agreed to spend before the next decision. A greybox MPV should fit within the first time box of Stage 5. If it does not, the idea is either cut or the time box is extended with an explicit decision.
5. **Inventory reuse.** If the developer has existing code or assets, list them with their location, for example `[code path:line]`. Reuse cuts scope. It also carries risk if the reused code is untested or insecure. Cross-reference `06-scope-feasibility-and-prototyping.md` for the reuse rules and `11-luau-prototype-kit.md` for prototype scaffolding. For reuse risks on the server side, point to the `roblox-dev` security and datastore skills rather than rebuilding those rules here.
6. **Assign owners or sources.** Each system in the MPV needs an owner on the team, a decision to hire or outsource it, or an asset source. A system without an owner blocks the build.

### 7.2 Gate

**Pass** when the MPV can be greyboxed inside the time box, every system has an owner or a sourcing decision, and no system depends on a skill the team lacks without a plan to acquire it.

**Kill** when the MPV needs more scope than the time box allows and the developer will not cut it. Record the cut list that would have been needed, so a later version of the team can use it.

### 7.3 Worked shape (hypothetical)

A hypothetical three-person team with a six-week window: the MPV must be one loop, one map and one mode, with placeholder art, and reused movement and round-state code from an earlier project if the code inventory confirms it. Any system beyond that goes to the cut list. [example, invented, not a real project]

---

## 8. Stage 5: greybox prototype and playtest

The greybox is the first point where the idea meets players. It is also the first place where the cost rises sharply, so the gate criteria must be set before the build starts.

### 8.1 Build rules

- Build greybox only: primitives, placeholder interface, no final art, one loop. Do not add monetization, long progression or extra modes. Those answer questions the playtest does not ask.
- Use `11-luau-prototype-kit.md` for the prototype scaffold. Keep the core action working before adding anything around it.
- Add a visible goal and a visible score or result, because strangers need feedback to say what the game is about.
- Do not start the greybox until the developer has approved the Stage 5 plan. The skill proposes; the developer approves; then the build starts.

### 8.2 Playtest setup

- Use strangers, not friends or the team. Friends are biased and the team already knows the game. Recruit a small group, typically five to eight people, [heuristic: enough to see repeated patterns, few enough to read every session]. Mix devices if the target audience plays on phones, because the core action may behave differently with touch controls (`roblox-market-fit` `17-mobile-friction-audit.md`).
- Run it as silent observation. Do not explain the game first. Do not answer questions about rules until the player has tried for a while. The protocol and the measurement rules are in `roblox-first-minute` `10-measurement-and-jimmy-test.md`.
- Give a time frame for the first session, for example a fixed number of minutes [heuristic], and record when the player first performs the core action.
- Ask questions after the session, not during it: "What is this game about, in your words?", "What were you doing when you were having the most fun?", "What would you tell a friend about it?", "Where did you get stuck?"
- Do not lead with "would you play this?". Stated intent is a weak predictor of behavior [inferred, common practice in user research]. Use behavior as the main evidence: did they repeat the action, did they return, did they ask for the next session.

### 8.3 Measurements

Record these per tester:

| Measure | How to record | Why it matters |
|---|---|---|
| Time to first core action | Seconds from start | Readability of the core action |
| Repeated core action without prompt | Count, and whether unprompted | Loop pull |
| Fantasy named correctly | Their words, verbatim | Core fantasy clarity |
| Stuck points | Where, and whether they resolved it | Readability and onboarding |
| Clippable moments | Any moment they laughed at, reacted to or described | Sharing potential |
| Ask for more or return | Yes or no, and what they asked for | Retention signal |

### 8.4 Gate

**Pass** when most testers repeat the core action unprompted, most name the fantasy correctly, at least one reports a moment they would share, and no stuck point stops the first session.

**Prototype again** when the result is mixed. Change one variable (the core action, the fantasy framing, or the first minute) and retest with new testers. Never retest with the same testers, because they already know the game.

**Kill** when no tester repeats the core action, the fantasy is not recognized after the session, or the fun depends on features the prototype does not contain. In the last case, write the claim the idea depends on, because that claim is the next thing to test in a separate, smaller prototype, or it is the reason to kill.

---

## 9. Stage 6: packaging test

Packaging is the first thing a player sees. It must say what the prototype does, and nothing more. A packaging test runs before the full build because a game that cannot be described is a game nobody finds, however good the loop is.

### 9.1 Steps

1. Write the working title, a thumbnail sketch built from the prototype's real footage, an icon concept, and a one-paragraph description. Every claim in the description must be in the prototype. Misleading metadata is a rules issue in its own right (`roblox-market-fit` `05-metadata-title-thumbnail-icon.md`, section 3.5).
2. Run a one-second test: show the thumbnail and title to five strangers for about one second, then ask what the game is and what they would do in it. Record the answers verbatim. Use `roblox-market-fit` `05-metadata-title-thumbnail-icon.md` section 4.4 for the procedure.
3. Compare the title with the Stage 2 competitor list. A title that matches an existing experience's name or structure is a Stage 2 finding, not a packaging polish problem.
4. Check the description against the prototype. Every claim must be true in the build the player will see.

### 9.2 Gate

**Pass** when most strangers name the fantasy correctly from the thumbnail and title, none names a different genre, and the title is distinct from the Stage 2 competitors.

**Rework** when strangers cannot describe the game, when the packaging promises a feature the prototype lacks, or when the title is too close to an existing one. Re-enter at the step that broke: packaging (for a title or thumbnail fix) or Stage 2 (for a title that is too close to a competitor). Retest the packaging with new strangers.

---

## 10. Stage 7: build or kill

### 10.1 Decision options

- **Build.** Commit a time box, a launch plan and a measurement plan. Only when Stages 1 to 6 pass, or pass with a named and accepted risk.
- **Prototype again.** One more test with one changed variable. Use this when the result is mixed and the change is cheap.
- **Rework.** One of the fantasy, the loop or the packaging is changed. Re-enter the pipeline at the stage where it broke, not at Stage 0.
- **Kill.** Write the kill reason, the stage, and the revisit trigger. The idea stays in the log.

### 10.2 Rules

- Build only with a complete decision record (section 13) and a completed devil's advocate section (section 14.3).
- A Blocker failure is not bypassed by enthusiasm, by the developer's experience or by a popular example. Either the failure is fixed with evidence, or the idea is reworked or killed.
- A rework that changes the core fantasy restarts Stage 1 for the new fantasy. A rework that changes only packaging restarts Stage 6.

### 10.3 Revisit triggers

Every kill needs a revisit trigger: the condition that would make the idea worth reconsidering. Examples of the kind of trigger to set: a new source of demand appears, a competitor that blocked the niche stops updating, the team gains a skill the idea needs, or the target label changes in a way that makes the adaptation cheaper. Write the trigger in observable terms. "When the market is better" is not a trigger.

### 10.4 Launch-to-live kill criteria

Before a build, set the criteria that would make the team rethink after launch, and the date by which they are checked. Use the developer's own baseline, not a number from this file. Metrics that matter for discovery and early retention are described in `roblox-market-fit` `08-measuring-market-fit.md` and in `roblox-first-minute` `01` (metrics and algorithm). Set thresholds with the developer after they have a baseline. Do not invent thresholds, and do not present any threshold as a benchmark [inferred].

---

## 11. Stage gates and kill criteria at a glance

| Gate | Pass evidence | Kill criteria | Default record |
|---|---|---|---|
| 0. Log | Fantasy and core action written, origin recorded | None; logging never kills | Log entry |
| 1. Checklist | Dated signal for the loop; a clickable, relatable or fan-backed sub-test passed; readable core action | Theme-only signals; no sub-test passes; no readable core action after two iterations | Three test cards with evidence |
| 2. Roblox market | Blue ocean, or purple with a one-sentence differentiator, or red with a loop-changing twist | Red ocean with no real twist; a competitor delivers the fantasy well and the idea adds nothing | Ocean verdict with evidence |
| 3. Adaptation and IP | Complete adaptation statement; label plan feasible; name passes basic check | Label requires removing the core; identity depends on copying expression; name confusable and not changeable | Adaptation statement and name check |
| 4. Scope | MPV fits the time box; owners or sourcing for each system | MPV exceeds the time box and cuts are refused | Team sheet and cut list |
| 5. Playtest | Most testers repeat the action, name the fantasy, report a shareable moment | No tester repeats the action; fantasy unrecognized; fun depends on unbuilt features | Playtest notes and measures table |
| 6. Packaging | Most strangers name the fantasy; no genre confusion; title distinct | Strangers cannot describe the game; packaging promises absent features | One-second test notes |
| 7. Decision | Complete decision record and devil's advocate answered | Unanswered Blocker risk | Decision record (section 13) |

---

## 12. Running many ideas in parallel, cheaply

The cost of an idea pipeline is mostly desk research and playtests, and both can be batched. The cost that cannot be batched is greybox building. Plan around that difference.

### 12.1 Batching rules

- **Work in batches of about ten idea cards [heuristic].** Beyond that, Stage 1 research becomes shallow and the evidence quality falls. Split a longer list into batches and rank within each.
- **Sweep sources once, not once per idea.** One pass over a portal's top list, a Roblox search result page or a creator's video comments covers many ideas. Log each finding against every idea it touches. Searching again per idea repeats the work and lowers the quality of each search.
- **Cluster by core loop.** Several ideas often share one loop with different themes. Test the loop once and let the themes share the result. Two ideas that share a loop share their Stage 1 Test 1 result.
- **Cap the desk time per idea.** For Stage 1, allow about ninety minutes per idea [heuristic]. An idea that cannot be tested inside that time gets an Unverified mark and a data request, not more hours.
- **Keep an evidence cache with dates.** Store each source's link, the date it was read and the metric. Numbers move. Re-check any cached number before it is used at Stage 2 or later.

### 12.2 Scorecard for a batch

Use a matrix with ideas as rows and tests as columns. Record Pass, Fail or Unverified in each cell, with a link to the evidence in the record.

| Idea | T1 outside | T2 hook | T3 readable | S2 ocean | S3 IP | S4 scope | Open Unverified | Status |
|---|---|---|---|---|---|---|---|---|
| IDEA-001 | Pass | Pass | Unverified | (not yet) | (not yet) | (not yet) | 2 | Stage 1 |
| IDEA-002 | Fail | (skipped) | (skipped) | (skipped) | (skipped) | (skipped) | 0 | Killed, Stage 1 |

Sort the batch by the number of Unverified cells. Items with the most Unverified cells are the cheapest to resolve with one more data request, and the most likely to change the decision. Items with a Fail are closed.

### 12.3 Keep the expensive step narrow

- Build a greybox only for the top one to three ideas that pass Stages 1 to 4. Prototypes are the expensive step. Do not prototype every idea that looks good.
- Run Stage 5 playtests for the prototypes in sequence, with the same tester pool rotated, so one idea's result does not contaminate another's.
- Record the time spent per stage. The record shows where the pipeline is slow, which is more useful than a feeling about it.

---

## 13. Decision record template

Keep one record per idea. Update it at each gate. Do not start a new record for a rework; add a revision.

```
DECISION RECORD: IDEA-###
Revision:               (1, 2, ...) and date
Idea (plain words):
Fantasy:
Core action:
Origin and sources:     (list with link, date, label)

STAGE RESULTS
Stage 0 log:            done | date
Stage 1 Test 1 outside: Pass | Fail | Unverified; evidence summary with labels
Stage 1 Test 2 hook:    Pass | Fail | Unverified; which sub-test (A clickable, B relatable, C fan base); evidence
Stage 1 Test 3 readable: Pass | Fail | Unverified; shared mechanic case (1, 2, 3); readability result
Stage 2 Roblox market:  ocean (blue | red | purple); competitors checked; differentiator
Stage 3 adaptation/IP:  borrowed | changed | never copied; source rating; target label; name check result
Stage 4 scope:          MPV; time box; owners; cut list
Stage 5 playtest:       testers; repeat rate; fantasy named; shareable moments; decision
Stage 6 packaging:      one-second result; title distinctness; description match

BIAS GUARDS
Failures searched for:  (count and examples, or "none found after N searches")
Pre-registered criteria: (link to where criteria were written before evidence was gathered)
Devil's advocate:       (link to section 14.3 answers; open risks)

OPEN UNVERIFIED ITEMS
- (item, data request, who supplies it)

DECISION
Decision:               build | prototype again | rework | kill
Reason in one sentence:
Named risks accepted by developer:
Revisit trigger (if killed or paused):
Next action:            (one action, owner, time box)
Launch-to-live criteria (if build): (metric, baseline, threshold agreed with developer, check date)
```

---

## 14. Survivorship and confirmation bias guards

Bias is the main reason ideas that look validated fail later. These guards are part of the pipeline, not optional advice.

### 14.1 Survivorship guard

**The problem.** The games that come up in searches, lists and videos are the ones that succeeded. A loop that "worked" may have been tried ten times with nine quiet failures.

**Rules.**

- Search for the failures on purpose. Use the same loop name with phrases such as "unfinished", "dead", "few players", "abandoned", or search low-rated lists in the same genre. Record the count of searches and the examples found.
- State the base rate in the record when possible: "of the games with this loop that I could find, N had signals, M did not". If the count cannot be made, say that the base rate is unknown, and lower the confidence of any Stage 1 pass.
- Look at one dead game in detail. Ask why it died: the loop, the packaging, the audience, the timing, the platform, or the team. The reason often matters more than the success story.
- Do not let one anecdote carry a decision. A single success story, including the speaker's examples, is a starting point [speaker anecdote].

### 14.2 Confirmation bias guard

**The problem.** Searches are chosen by someone who already likes the idea. Sources that support the idea get read; sources that do not get skipped.

**Rules.**

- Write the pass and kill criteria before the search and the playtest. Store them in the decision record with a timestamp.
- Keep a source log: which sources were searched, which were skipped and why. A skipped source is a gap, and the record shows it.
- Search for the reason the idea will fail. Use a query shaped like "why did [loop] not work", and a playtest question shaped like "what did you not enjoy".
- Do not use the developer's enthusiasm as evidence. Enthusiasm is a reason to test faster, not a reason to pass a gate.
- Do not anchor on the largest number in the sources. A famous example can dominate the discussion and make a modest idea look weak, or the reverse.

### 14.3 Devil's advocate step (mandatory before Stage 7)

Before any build, Claude writes the strongest case that the idea fails.

1. Write three to five reasons the idea will fail. Each reason must cite an evidence item or name the missing evidence. Generic reasons ("the market is competitive") do not count unless the record shows the specific competitor.
2. Run a pre-mortem: assume the game failed six months after launch, and list the most likely causes in order.
3. The developer answers each reason. An answer must cite evidence, a planned test or a change. An unanswered reason becomes a named risk in the decision record, and the developer accepts it in writing.
4. Claude writes the devil's advocate section even when the developer is enthusiastic, and even when every gate has passed. The step is most important when every gate has passed, because that is when confidence is highest and the evidence is most likely to be cherry-picked.

### 14.4 Sunk cost and attachment

- A prototype that already exists does not count as evidence. Its existence shows effort, not demand. Run the gates as if it did not exist.
- Time already spent is recorded but not counted toward a pass. "We have already spent three months" is a reason to check the gates carefully, not a reason to pass them.
- If the developer resists a kill, offer the rework path (section 10.1) and the revisit trigger. A kill that keeps a path back is easier to accept than one that closes it.

### 14.5 Popularity anchoring

- A popular game in a genre does not make every idea in that genre good for the developer. Popularity shows that demand existed at one time for one version. It does not say which part of that version the developer can execute.
- Compare the idea with the developer's team, skills and time before comparing it with the popular example.

---

## 15. Common mistakes

- **Starting a build because one signal looked strong.** One signal is one data point. Stage 1 needs the sub-tests and the failure search.
- **Using speaker numbers as facts.** Visits, votes, CCU, downloads and views in the source transcript are anecdotes. Label them and never place them in a decision as a measured value.
- **Passing Test 1 on theme alone.** A popular theme with a different loop does not pass the outside-Roblox test for the idea's loop.
- **Calling a shared mechanic a clone, or the reverse.** A shared mechanic is normal and often helpful. A clone shares fantasy, title, thumbnail and feel. Keep those apart.
- **Testing readability with the team or with friends.** Both groups already know the game. Use strangers.
- **Skipping the failure search.** This is the most common survivorship error. It is cheap to do and it changes the confidence of the whole idea.
- **Treating a name close to a famous brand as a marketing win.** It is a trademark and confusion risk. Flag it.
- **Changing the rating with a reskin.** The label follows the content. A reskin does not reduce realistic gore, realistic consequences or fear.
- **Running Stage 5 without pre-registered criteria.** Without criteria, any playtest result can be read as a pass.
- **Retesting with the same testers.** They have learned the game. Use new testers for every retest.
- **Building every idea in parallel.** The greybox is the expensive step. Keep it to the top one to three ideas.
- **Letting a killed idea disappear.** Keep the kill reason and the revisit trigger. The next batch will often include a case that the killed idea could answer.
- **Writing thresholds as if they were benchmarks.** Thresholds in this file are defaults for judgment. Set real thresholds from the developer's baseline.

---

## 16. Output Claude should produce

When applying this file, Claude writes the following in the critique and plan. It writes the plan and waits for approval before any stage that uses developer time or build time.

1. **Stage summary per idea.** A table with each idea, its ID, the stage it reached, the gate result, the open Unverified items and the status.
2. **Stage 1 test cards.** For each idea that reaches Stage 1, three short cards, one per test, each with its evidence labels, the pass result, and the data request for anything Unverified.
3. **Kill reasons.** One sentence per killed idea, naming the stage and the gate that failed, and a revisit trigger.
4. **Next test with a time box.** One next action per surviving idea, with the owner, the test type and the time box. For example: "run the one-second packaging test with five strangers, two hours, developer's team".
5. **Batch scorecard.** The matrix from section 12.2, sorted by open Unverified count.
6. **Decision record drafts.** One per idea that reaches Stage 7, using the template in section 13, with the devil's advocate section filled in.
7. **Approval request.** A short statement of what the next build step is, what it costs in time, and what evidence it will produce, with a request for explicit approval before work starts.
8. **Data requests.** A list of what the developer must supply: screenshots with dates, links, numbers with dates, playtester names or recruitment plan, team sheet, and any existing code paths, labeled as requested.

Keep the report plain. Use the evidence labels consistently: [web], [user], [inferred], [speaker anecdote], [code path:line], and [heuristic] for planning thresholds that are judgments rather than facts.
