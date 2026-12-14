# 18 — Remix and differentiation

When to read this: when the developer wants to build or relaunch a game by borrowing a proven loop or mechanic and adding their own twist; when a critique says the game is "polished but generic"; when the developer asks how much to copy and how much to change; or before a build decision that an investor, producer or developer must make on incomplete evidence.

Source basis: the second source transcript (`source-transcript-2.md`, investor and producer talk) and its accuracy notes, the first transcript (`source-transcript.md`), and the verified research notes. Every CCU, visit, wishlist, view, sales and revenue figure in this file is a speaker anecdote unless a line says otherwise. Label it that way wherever it appears.

## 1. Summary for Claude

- A remix takes a proven loop, borrows proven mechanics by the job they do, and adds one fresh element the player can see. Keep the conventions players already know. Spend novelty in one or two places.
- The speaker's "make it 20% better" rule is a rule of thumb. It is not the Pareto principle. Use the established concepts in section 2 when you explain it.
- The Pareto principle is a different tool. Use it to rank the few friction points or churn causes that produce most of the loss. That is a diagnostic, not a remix rule.
- Polish raises retention after a player has clicked and started. It does not earn the click. Novelty and packaging do.
- Every remix must pass four tests before any build: identity, uniqueness, readability and feasibility (section 6).
- A pre-build checklist raises the odds of a good decision. It does not produce certainty. Most success stories told by investors are survivors, and the failures are not counted (section 7.3).

## 2. The speaker's heuristic and what it actually is

### 2.1 What the speaker says [speaker anecdote]

The speaker describes his process this way: take a proven loop and concept, research the demand signals, then ask how to make the game "20% better." He says copying a successful map one for one is "a cop-out and boring." He says a proven layout can be changed by about 20 percent and moved to a new setting, and the result has "its own identity." His test is that players should not join and say "this is just [the reference game]," even though the inspiration is clear. He closes by saying the method has "a method to this madness."

Treat this as one practitioner's rule of thumb. The transcript gives one example (a plot layout moved into a sky setting, section 5.4) and no measurements that show the 20 percent figure matters. The number is a metaphor for "change enough to be a different game, keep enough to be readable."

### 2.2 Why it is not the Pareto principle

The Pareto principle describes an uneven distribution: a small share of causes produces a large share of effects. The 80/20 split is a common approximation of that unevenness. Vilfredo Pareto's early observation concerned an unequal distribution of wealth, and Joseph Juran later popularized the "vital few and trivial many" framing in quality management. None of this is a rule about how much to change a design.

The speaker's heuristic is a ratio of change applied to a design. It is a different idea. The transcript uses the term "Pareto principle" for it, and that is a misnomer.

Rules for Claude:

- When the developer or the transcript says "Pareto," name the correct idea and explain the difference in one sentence. Do not repeat "80/20" as a design rule.
- Use the Pareto principle only for the diagnostic in section 2.5, where it fits.
- Do not state "20 percent" as a target, a threshold or a fact. Replace it with the change budget in section 6.6.

### 2.3 Established concepts that describe the heuristic

Name these when you explain a remix to a developer. They are real, well-known concepts. Their use here is Claude's framing, not a claim that any study tested Roblox games.

| Concept | Source | What it says | How it applies to a remix |
|---|---|---|---|
| Combinatorial creativity | Margaret Boden, *The Creative Mind* (one of her three types of creativity, with exploratory and transformational) | New ideas can come from combining existing ideas in new ways. | The speaker's "two proven concepts into one" move (section 5.4). Combine two proven parts, one from each source. |
| MAYA, "Most Advanced, Yet Acceptable" | Attributed to the industrial designer Raymond Loewy | Push the design as far forward as the audience will accept, and no further. | Sets the novelty ceiling. The fresh element must be advanced enough to be noticed and familiar enough to be used. |
| Optimal novelty (inverted-U) | Wundt curve; Daniel Berlyne's work on novelty and arousal | Liking tends to rise with novelty up to a point and then fall as the unfamiliar becomes confusing. | Explains why a game that is too new fails the readability test (section 6.3). |
| Mere exposure effect | Robert Zajonc (1968) | Repeated exposure tends to increase liking and familiarity. | Supports borrowing mechanics that players already know. Limit: exposure builds familiarity, not quality. A familiar mechanic that is poorly built still fails. |
| Value innovation | W. Chan Kim and Renée Mauborgne, *Blue Ocean Strategy* (2005) | Pursue differentiation and low cost together. | Cross-reference `02-blue-red-purple-oceans.md`. The remix is a way to differentiate without rebuilding everything. |

Rule: when you explain the heuristic, say which concept applies and why. Do not say the speaker "invented" the method, and do not say the research "proves" it.

### 2.4 Replace the number with a count

The number 20 is not useful to a developer. A count is. Replace the heuristic with these steps:

1. List the parts of the game that are borrowed, changed, or kept conventional. Use the form in section 10.
2. Count the changed parts that a player can notice in the thumbnail or the first 30 seconds.
3. Keep the number of fresh elements at one primary, plus at most one secondary that also shows in the thumbnail (section 3.6).
4. Run the four tests in section 6. A change that passes the identity test is enough, whatever its share of the design.

### 2.5 The legitimate Pareto application: find the vital few frictions

The Pareto principle is useful for ranking problems. When a game loses players, a small number of points often account for most of the exits. Find them, and fix those first.

How to apply it:

- Ask the developer for the funnel or the exit points, labeled [user]. Typical points are: the first screen, the tutorial or first objective, the first purchase prompt, the first death or failure, the first long wait, and the first input the player cannot use on a phone.
- Count where players leave, or where first-play bounce and day-1 return fall, at each point. Use the developer's analytics. If the developer has no per-step data, say so and do not invent percentages.
- Sort the points by share of exits. Mark the top few that together account for most of the loss. Only those are the "vital few."
- Fix the vital few before adding any new feature. A remix that adds a new system on top of a leaking first minute will lose the same players.
- Write the result as a ranked list with evidence labels. Do not claim 80 percent unless the developer's numbers show it.

Example, generic: a game loses most of its new players at an upgrade screen where each purchase is one tap. Players leave while they tap. The Pareto step is to rank this friction against other frictions. If it is the largest exit point, fixing it (for example, a buy-max control) comes first. The transcript describes this kind of friction in its own game, with no measured share [speaker anecdote]. Cross-reference `17-mobile-friction-audit.md` for the friction checklist.

Common mistake: using a Pareto chart without data. If the developer has no exit or per-step numbers, the chart is a guess. Say so, and ask for the data first.

## 3. The remix recipe: proven loop, proven mechanics, one fresh element

A remix has three layers. Name each one in the critique and in the plan.

1. Base loop. One proven loop: the verb the player repeats and the reward that brings them back. This is what the player came for.
2. Proven mechanics. Borrowed systems that do a job the player already understands, such as a buy-max control, a base lock, or a plot layout. Each one is taken from a game where players already learned it.
3. One fresh element. A single change the player can see: a setting, a verb modifier, a signature mechanic, a stake, an audience, a perspective or a social rule. Section 3.5 lists where to spend it.

Rules:

- One base loop only. Two base loops make two games. Onboarding doubles, and the core verb is diluted. Cross-reference `12-audit-checklist.md` and the roblox-core-loop skill for loop design.
- Borrow mechanics by function. Ask what job the system does for the player, then find the proven Roblox game that does that job well. Copy the function, not the expression.
- Keep the fresh element to one primary. A second fresh element is allowed only when it can show in the thumbnail or the first 30 seconds.

### 3.1 Choosing the base

Pick the base loop using these checks. Mark each one with a label.

- Demand. The verb is one that players already want in this fantasy. Check the off-platform signals and search evidence (`15-off-platform-demand-signals.md` and `03-validating-demand-and-execution.md`). [user] or [observed].
- Proven on Roblox. The verb appears in games that players already play, so it is readable. Cross-reference `16-readable-proven-mechanics.md`.
- Rights. The loop is a general idea, a genre or a mechanic, which is free to borrow. The name, art, characters and distinctive expression of another game are not. Check any imported assets in the repository [code]. Section 6.2 and `07-templates-clones-and-trends.md` section 6 cover this in detail.
- Budget. The developer can build the base to a playable standard. The base must work on a phone (`17-mobile-friction-audit.md`).

Common mistake: choosing the base from the newest trend. A trend base has the most demand and the most clones at the same time. Check the trend timing in `07-templates-clones-and-trends.md` section 3.3 before choosing it.

### 3.2 Keep these systems conventional

Players learn conventions once and reuse them everywhere. Do not change them for novelty. Keep these conventional by default:

- Input and controls. Tap targets, jump and action placement, joystick or button layout. Players test these on a phone before they read any text.
- The heads-up display. Common buttons and icons, placed where players expect them. The speaker cites the heads-up display buttons in a top game as a proven pattern [speaker anecdote].
- Purchase and upgrade interfaces. A standard control to buy one, and a second control to buy the maximum. The speaker describes adding this after playtesters asked for it [speaker anecdote].
- Lobby, spawn, respawn, teleport and the first reward.
- Currency names and shop layout, unless the currency is the fresh element.
- Onboarding flow. The fresh element should not be explained through a long tutorial. If it needs one, it is too complex for the first minute.

Rule: keep conventional where the player must act without thinking. Spend novelty where the player chooses to engage.

Where designers disagree: some say all interface change is risk, and others say the interface is part of the brand. The default is conventional controls and an original brand skin. Deviate when playtests show a convention is the cause of the player's confusion, not the fresh element itself.

### 3.3 Borrow mechanics by job, with a source convention

Every borrowed element gets one line in the Remix Brief (section 10):

`Borrowed: [job the system does] — convention from [game type, or named game where the developer may name it] — modified by [the change]`

The source convention is the proof that players already know the mechanic. It also gives the developer a record of what was borrowed. Examples from the transcript, each a speaker anecdote:

- A base lock. A laser door that locks the player's base. The speaker says a top game trained players on this mechanic, so players read it at once [speaker anecdote, 70 billion visits, unverified].
- A buy-max control. Taken from an incremental game with both a buy-one and a max button [speaker anecdote].
- A knockback into the void. In one game, players launch opponents across the map. The speaker's change: make the launch end in a void that players can aim for [speaker anecdote].
- A plot layout. Plot spacing from a popular farming game, combined with sky-island separation from a popular battle game (section 5.4) [speaker anecdote].

Rule: name the job, not the look. "Lock your base so other players cannot enter" is a job. "A laser door" is a look. The job travels to new games. The look usually must be redesigned.

### 3.4 Transplant a mechanic only when its job still makes sense

A mechanic moved to a new genre can lose its meaning. Before you transplant one, check three things:

- The job it does in the source game also exists in the new game.
- The input that triggers it works on a phone in the new game's controls [17].
- The result is visible to the player in the first session, not after a long progression.

### 3.5 Where to spend novelty

Spend novelty in one or two of these places. The table gives the cost, how each shows in a thumbnail, and the typical risk.

| Place | What it looks like | Cost to build | Shows in thumbnail | Typical risk |
|---|---|---|---|---|
| Setting | The same loop in a different place or time (for example, a new environment or season). | Low to medium: art and level work. | Yes, as a silhouette or colour. | Becomes a reskin if the setting does not change any decision. |
| Verb modifier | The core verb with one new condition, such as a timing, a weight, a limit or a cost. | Low to medium. | Sometimes, if the modifier is visible. | Makes the verb harder to read on a phone. |
| Signature mechanic | One system nobody else in the fantasy has, such as a physics interaction or an ability drawn from a random source. | Medium to high. | Yes, if the moment is dramatic. | Can break the loop, and needs playtests. |
| Stakes | What the player risks: progress, currency, a timer, a rival. | Low to medium. | Yes, if the stake is shown (a countdown, a damaged item). | Raises frustration and churn if the stake is too harsh for a first session. |
| Audience | The player's role or identity, for example adults doing a real job, or a group the market does not serve. | Low in code, high in marketing. | Yes, in the title and icon. | Mismatch between who the packaging attracts and who stays. |
| Perspective or scale | Playing as a small object, from above, or in a closed space. | Medium: camera and UI. | Yes, through scale contrast. | Readability and camera problems on small screens. |
| Social rule | How players interact: cooperation, a shared object, a rivalry structure. | Medium to high. | Sometimes, in a group image. | Toxic play and moderation load. |

The speaker's own mix in section 5.4 uses two places at once (layout and social interaction through the knockback). Treat that as the upper bound, not the target.

### 3.6 The one-primary rule

Pick one primary fresh element. Then check whether a second one is needed.

- A secondary element is allowed only if it can be seen in the thumbnail, the title or the first 30 seconds.
- A secondary element that is only visible later is a retention feature. Schedule it after the first session, and do not count it toward the remix.
- If the developer names three or more fresh elements, the game is a new game. Re-run the four tests (section 6) on the new design, or narrow the list.

### 3.7 A generic worked example

No real game is named here. The example shows the layering only.

- Base loop: deliver items across a map and earn currency for each delivery (a delivery runner).
- Conventional systems: the standard upgrade board with buy-one and buy-max, standard controls, a standard lobby, and the usual first reward.
- Fresh element (primary): the parcel is a small creature with its own stats, so the player's choice of which parcel to carry changes the risk. Setting and perspective stay the same.
- Thumbnail: one creature with a visible stat and one delivery moment.
- Identity test (to run in section 6.1): would a player say "this is just a delivery game"? If yes, the fresh element is not visible enough.

## 4. Remix operators Claude can apply

Use these as prompts when the developer is stuck on how to change a game. Each operator gives an example, a risk, and how it shows in a thumbnail. The examples are generic.

### 4.1 Combine two proven loops

- Move: take the verb of loop A and the reward structure of loop B, so the player's action in A earns currency that B uses.
- Example, generic: a collection loop where the player gathers creatures, combined with a placement loop where the creatures defend a space.
- Risk: two loops double the onboarding. The player must learn two verbs before the first reward. Keep the verb that the demand evidence supports, and make the second loop a reward channel, not a second activity.
- Thumbnail: show the single moment where the two loops meet, such as a placed creature doing its job.

### 4.2 Transplant a mechanic across genres

- Move: take a mechanic from a genre the player already knows and place it in the fantasy's loop.
- Example, generic: a timing mini-game from a fishing game used as the repair action in a building game.
- Risk: the mechanic can lose its meaning, and the input may be hard on mobile. Check section 3.4.
- Thumbnail: the transfer moment, shown as the mechanic in use inside the new setting.

### 4.3 Change the setting or genre of a fantasy

- Move: keep the verb and change where or when it happens, and make the change alter a decision.
- Example, generic: the same delivery loop set on frozen water, where the cold limits the routes. The speaker's ice-fishing case is the same idea in a fishing fantasy [speaker anecdote; the research notes record the title pattern, not any sales result].
- Risk: the setting changes what the thumbnail shows but not what the player decides. This is a reskin (`04-mutation-and-meaningful-twists.md` section 2.1).
- Thumbnail: the setting silhouette with the verb visible in the same frame.

### 4.4 Add one physics or social mechanic that creates emergent moments

- Move: add one interaction, such as knocking opponents off a platform, that creates surprising results the players talk about.
- Example, generic: a shared object that players can take from one another, creating a chase.
- Risk: physics and social interactions run on the server and can be exploited. Server authority matters here: use the roblox-dev:roblox-security patterns for any interaction that touches currency, damage or position. Also a toxicity and moderation risk.
- Thumbnail: the spectacular outcome, the moment a player is launched or a chase is happening. This is the strongest thumbnail operator when the physics is visible.

### 4.5 Change scale or perspective

- Move: make the player small, large, or at a different camera angle, so the verb feels different.
- Example, generic: a farming game played from ground level as a small creature, rather than from a standard third-person view.
- Risk: camera and UI problems on small screens, and loss of readability.
- Thumbnail: the scale contrast, one object next to a much larger one.

### 4.6 Swap the stakes

- Move: change what the player loses on failure, or what the timer is for.
- Example, generic: a failed delivery costs the parcel, not the progress. Or a timed rescue replaces an open-ended collection.
- Risk: harsher stakes raise early churn. Test them with a first-session playtest (section 8.3).
- Thumbnail: the stake shown, such as a timer, a damaged item, or a rival on the same track.

### 4.7 Packaging-only mutation (not a remix)

Changing only the title and thumbnail on an unchanged loop is a packaging-only mutation. The speaker cites a game that changed its title and thumbnail on the same loop and kept players [speaker anecdote]. It is a valid step when a trend's packaging is saturated, but it is not a remix. Name it that way in the critique. The experience still needs a check (`04-mutation-and-meaningful-twists.md` section 2.2), and the packaging must be honest about what the game does (`05-metadata-title-thumbnail-icon.md` section 3.5).

## 5. Polish is not differentiation

### 5.1 What polish does and what novelty does

- Polish raises retention once the player is in the game. It affects first-play bounce, play days and playtime. These are measured after the player starts.
- Novelty and packaging earn the click and the choice. Under the research notes, PTR (play-through rate from Home recommendations) is mainly a function of packaging (thumbnail, title and icon) and market fit: whether the player wants this game more than the alternatives shown beside it.
- A polished game with generic packaging loses at the click, where most of the discovery happens. A rough game with novel packaging loses at first play. Both must be fixed, but in that order of diagnosis: find the failing number first.

### 5.2 The speaker's FPS comparison [speaker anecdote]

The speaker describes a team-deathmatch shooter that is well polished, with a strong weapon system, but with guns that are "pretty much the same" and old-style maps. He says it struggles because "there's nothing new about it." He contrasts it with a shooter that has building mechanics, a Mario Kart-style mystery box that grants an ability mid-match, destruction physics and a different title. He uses the second game as the example of a fresh idea that is polished too.

What the transcript does not show: any data for either game. The "struggles" claim is the speaker's read. He also gives a revenue estimate for the second game, $30–50k a month at 3.8K CCU, "depending on how well it's monetized." This is an unverified estimate. Do not repeat it as a fact, and do not use it to forecast a game's revenue.

Use the comparison only as a pattern: a polished generic game can lose to a rougher game that the player has not seen before. Do not use it to conclude that polish is useless.

### 5.3 The diagnostic: polished but generic, or not polished

Ask for these numbers, labeled [user], before judging the game:

1. Impressions and PTR from Home recommendations (or the nearest equivalent the developer has). Low PTR with healthy impressions points to packaging and market fit.
2. First-play bounce. High bounce with decent PTR points to the first minute, which is an execution problem.
3. Play days per user (D1, D2 to D7, D8 to D28) and playtime. Low values with a healthy first play point to the loop and retention.

Then sort the game:

- Low PTR, healthy first-play bounce: differentiation or packaging problem. Polish will not fix it. Run sections 3 and 4 for the fresh element and section 6 for the tests.
- Healthy PTR, high first-play bounce: execution problem. Fix the first minute first (`roblox-first-minute` skill and `12-audit-checklist.md`).
- Healthy PTR and healthy first play, low play days: loop and retention problem. Polish may help here, but only after the core verb is correct (roblox-core-loop skill).

Rule: do not recommend polish as the fix before the numbers say the player is staying.

### 5.4 The level-design example [speaker anecdote]

The speaker describes a game that began as a large map with plots separated by water. Players used a boat to visit other plots. He thought the idea was interesting but hard to make work, so the team borrowed a proven layout: plot spacing from a popular farming game, and floating islands from a popular battle game. The result has "a sky-based feel" with plots separated by small bridges. Players can also knock each other off the islands into the void, which the speaker borrows from a knockback mechanic in another game. He says this "combined two proven concepts to come up with a somewhat fresh idea."

Use the pattern, not the numbers. The visit counts the speaker gives for the reference games (for example, 11.3 billion visits for the battle game) are anecdotes and unverified. Also note that the layout is a borrowed convention and the knockback is a borrowed job. The fresh element is the combination in one setting.

Claude should write this as: "Borrowed: plot spacing (farming-game convention); island separation (battle-game convention). Fresh: knock-off-the-island as the social mechanic. Thumbnail: the knock moment in the sky setting." Then run the four tests.

### 5.5 Mobile friction matters more than the speaker's examples suggest

The speaker's buy-max change is a friction fix, not a novelty. He argues that many small points of friction add up to a poor experience, and that most Roblox players are on mobile [speaker anecdote; consistent with the research note of about 80 percent mobile usage]. He recommends watching a young player use the game on a phone without teaching. A friction audit belongs in every remix review (`17-mobile-friction-audit.md`). A remix that adds novelty on top of friction loses the players the novelty attracted.

## 6. How much to change: four tests and a budget

Every remix must pass these tests. Each test has a procedure, a pass condition and an evidence label.

### 6.1 Identity test: would a player say "this is just X"?

Purpose: find out whether the game reads as its source or as something new.

Procedure:

1. Name the candidate sources (the games the market scorecard in `03-validating-demand-and-execution.md` section 4 identifies, and any game the developer used as inspiration).
2. Show the title, the thumbnail and a one-sentence description to 5 to 10 people from the target audience. Remove the source game's name from the packaging for this test.
3. Ask: "What game is this like?" and "Which game does this copy?"
4. Record the answers verbatim, with the number of people.

Pass: most respondents name the twist, or no specific game.
Fail: most respondents name a source game. Revise the fresh element or the packaging.

Also run the one-sentence test from `04-mutation-and-meaningful-twists.md` section 2.1: "It's [original fantasy], but [changed element]." The changed element must alter a verb, object, stake, place, audience or social rule.

Evidence label: [user] for the respondent answers. If the developer cannot recruit people, say so and label the result [inferred] from Claude's own reading.

Rule from the transcript: "People won't join and say 'this is just Grow a Garden', but it has clear inspiration" [speaker anecdote]. Use it as the target, not as proof.

### 6.2 Uniqueness test: does the game resemble existing experiences?

Purpose: check the platform's non-unique rule before the game is published.

Official guidance, quoted in the transcript and recorded in the research notes:

- Use unique metadata and original imagery and naming. Avoid repetitive titles and images that have been previously published.
- Experiences whose metadata and place files closely resemble existing experiences are no longer prioritized for recommendations and might rank lower in search.
- Staff say that even a game built from scratch can be treated as non-unique if it is very similar to existing content. There is no published similarity threshold.
- Creators can follow trends when they add differentiated value and represent it accurately in the title, images, description and place files.

Procedure:

1. Search the fantasy and its exact-match phrases. Record the top results [observed].
2. Compare titles and thumbnails in the top results with the developer's planned packaging. Note any shared word, shared composition or shared element.
3. Compare the place file signature from the repository [code]: place name, asset names, script strings and any template markers (`07-templates-clones-and-trends.md` section 2.2).
4. Judge whether the game would read as a copy. This is a judgment; no threshold exists. Say so.

Pass: the title, thumbnail and place file each have a visible difference from the nearest existing experiences, and the difference is the fresh element.
Fail: the title or thumbnail matches a top result, or the place file is a template. Change the packaging first (`05-metadata-title-thumbnail-icon.md` section 6), then the experience if needed.

Never copy another game's name, art, characters or distinctive expression. Borrowing a general mechanic or genre is normal; copying protected expression is not (`07-templates-clones-and-trends.md` section 6).

### 6.3 Readability test: can a player who knows the platform read it?

Purpose: check that every borrowed mechanic is recognizable and that the fresh element is understood quickly.

Checks:

- Each borrowed mechanic has a known convention on Roblox, with its source named in the Remix Brief. Cross-reference `16-readable-proven-mechanics.md` for the full list of readability checks.
- The core verb is visible in the first 30 seconds without reading a tutorial.
- The fresh element is shown by a moment or a visual, not only by text. If the explanation needs a paragraph, the element is too complex for the first session.
- A new player can name the goal after one short session. Test this in the playtest (section 8.3).

Pass: each borrowed mechanic is recognizable, and the first 30 seconds show the verb and the fresh element together.
Fail: a borrowed mechanic is unfamiliar, or the verb is hidden behind a menu.

Rule from the transcript: a mechanic used by a top game has been seen by many players, and they "immediately know how to use it" [speaker anecdote]. The inference is that familiarity reduces onboarding cost. It is supported by the mere exposure concept in section 2.3, but no measurement is given.

### 6.4 Mobile test: does it work on a phone?

Cross-reference `17-mobile-friction-audit.md` for the full checklist. The minimum for a remix:

- Every borrowed control works with one thumb and does not hide the verb.
- Purchase and upgrade flows have a buy-one and a buy-max control where the game uses repeated purchases.
- The fresh element does not need a precision input that a phone cannot give.
- The game is tested on a phone by someone who has not been taught the game (section 8.3).

### 6.5 Feasibility test: can the developer build it from the current code?

Purpose: estimate how much of the existing game the remix reuses.

Procedure:

1. Read the repository [code]. Identify the systems that the fresh element touches: the core loop, the economy, the spawn, the player controller, the UI.
2. Score the change: a setting, asset or text change is low cost; a new system that reuses the existing loop is medium; a rewrite of the core loop is high.
3. If the fresh element requires a rewrite of the core loop, tell the developer. Either scope it down, or move the loop design to the roblox-core-loop skill, and do not treat it as a packaging change.
4. Where a design requires server authority (currency, damage, position), flag it for the roblox-dev:roblox-security patterns.

Pass: the fresh element fits inside the current loop or adds one bounded system.
Fail: the fresh element needs a loop rewrite and the developer has not budgeted for it.

### 6.6 The change budget

This replaces the speaker's "20 percent."

- One primary fresh element, which must be visible in the thumbnail or first 30 seconds.
- Up to two or three borrowed conventions, each named in the Remix Brief.
- Conventional controls and purchase interfaces unless playtests show a convention is the cause of confusion.
- If the developer exceeds this budget, the design is a new game. Re-run all four tests on it, and treat the packaging and the first minute as new work.

This budget is a heuristic [heuristic]. It is not a Roblox rule and no source supports a specific count. Its purpose is to keep the remix readable and buildable.

## 7. Pre-build checklist for investors and producers

This section combines the checks from the second transcript: off-platform demand signals, novelty and gap, readability, mobile experience and remix identity. It adds rights and feasibility, which the transcript touches only in its accuracy notes.

### 7.1 The checklist

Run each item. Mark it with its evidence label. An unfilled item is a gap, not a pass.

A. Demand signals off-platform. Are there signals outside Roblox that players want this fantasy and verb (wishlists, creator videos, views of similar games)? Use `15-off-platform-demand-signals.md`. Label each figure [third-party] or [speaker anecdote] unless the developer can verify it.

B. Gap and novelty. Is the fantasy under-served on Roblox, or is it crowded? Use the scorecard in `03-validating-demand-and-execution.md` section 4 and the phase reading in `01-supply-demand-and-market-phases.md`. Check whether the fresh element is absent from the top results.

C. Readability. Does each borrowed mechanic have a known convention? Are the verb and the fresh element visible in 30 seconds? Use section 6.3 and `16-readable-proven-mechanics.md`.

D. Mobile experience. Does the game work on a phone with one thumb? Are there friction points in the first session? Use section 6.4 and `17-mobile-friction-audit.md`.

E. Remix identity. Does the identity test pass? Use section 6.1.

F. Uniqueness. Does the title, thumbnail and place file avoid close resemblance to existing experiences? Use section 6.2.

G. Rights. Is every borrowed element a general idea, genre or mechanic, not another game's name, art, characters or expression? Does the developer own, or hold a licence for, any imported asset? Check the repository [code] and ask the developer [user].

H. Feasibility and runway. Can the developer build the base and the fresh element in the time and budget available? Is there a runway to test before the full build? Ask about the runway [user]. Use section 6.5.

I. Cheap validation done. Has the developer run at least the packaging mock or the greybox in section 8? If not, the build is premature.

### 7.2 Score sheet [heuristic]

Score each item from 1 to 5 using the evidence available. A score of 3 is "some evidence, with a named gap." A score of 1 is "evidence points against it." Do not score an item higher than the evidence allows.

| Item | Score 1 to 5 | Evidence label | Gate |
|---|---|---|---|
| A. Demand signals off-platform | | | None, but a score of 1 means no build yet. |
| B. Gap and novelty | | | None. |
| C. Readability | | | A score of 1 stops the build. |
| D. Mobile experience | | | A score of 2 or lower requires a fix before the build. |
| E. Remix identity | | | A fail stops the build until the fresh element changes. |
| F. Uniqueness | | | A close match to a top result requires a packaging change before the build. |
| G. Rights | | | A fail stops the build. |
| H. Feasibility and runway | | | A score of 1 requires scoping before the build. |
| I. Cheap validation | | | A score of 1 means run section 8 first. |

Gates override the average. A failed gate stops the build decision, whatever the average.

Average the scores (without gates). Thresholds [heuristic]:

- Average of 4.0 or higher, with no gate failures: proceed to the cheapest validation in section 8, then the build.
- Average of 3.0 to 3.9, with no gate failures: proceed only with the weakest item named and a plan to raise it.
- Average below 3.0: do not build yet. Gather the missing evidence first.

### 7.3 What the checklist cannot do

- It raises the odds of a good decision. It does not give certainty. The speaker says so himself: "Am I wrong sometimes? 100%." He also says he is not the ultimate fortune teller [speaker anecdote]. The transcript's own title, "I know with certainty," contradicts this, and Claude must not repeat the certainty claim.
- The examples are wins only. The transcript describes games that did well (for example, a checkpoint-style airport game, a copied Steam game brought to Roblox, a "Don't Steal the..." game, and a hide-and-seek game). It does not show how many airport, fishing, firefighter or hide-and-seek games failed in the same period, or why. This is survivorship bias. Ask the developer: how many similar attempts failed, and what did they have in common? [user]
- Market conditions change. A signal that worked for one game may not work for the next, because the market has already responded (`01-supply-demand-and-market-phases.md`).
- Execution, marketing, timing and luck decide much of the outcome. The checklist covers the decision before the build, not the outcome after it.
- "I called it" stories are not evidence on their own. A story is one data point with no denominator.

Rule: when a developer or investor cites a success as proof of the method, ask for the denominator and the failures. If none are available, label the story [speaker anecdote] and do not use it as a basis for a score.

## 8. Cheap validation before a full build

The principle: spend the least possible to test the riskiest assumption first. The order is: signals, then the packaging mock, then the greybox, then a playtest, then the full build. Stop at the first step that fails, and change that step before going on.

### 8.1 Why cheap first

- A full build costs time and money the developer may not recover. A test that costs days can reveal the same risk.
- The transcript's examples are of developers who tested an idea quickly with an AI-assisted prototype [speaker anecdote], and of games whose packaging was tested against competitors on the platform.
- Cheap tests are weaker than the real launch. Use them to kill bad ideas early, not to prove good ones.

### 8.2 AI-assisted or greybox prototype

The speaker built a prototype of an airport game with AI tools after finding off-platform demand signals [speaker anecdote]. Use the same idea with a clear limit.

- Build a greybox: primitive shapes, one map, one verb, placeholder UI. No final art, no monetization, no content beyond what tests the verb.
- Time-box it [heuristic]: a few days, not weeks. If it takes longer, the scope is too big for a test.
- Test the one question that matters most: does the core verb feel good to repeat? Measure time to the first verb, whether players repeat it without prompting, and where they stop.
- Publish the greybox, if at all, as a test experience with honest metadata. A test experience with misleading packaging breaks the rules in section 6.2 and in `05-metadata-title-thumbnail-icon.md` section 3.5.
- Do not let the greybox become the final game without the full packaging and the readability checks.

### 8.3 Playtest with target-age players

The transcript's method, "have your little cousin play the game," means: watch a player you did not teach, on the device they will use [speaker anecdote; consistent with usability practice].

Procedure:

1. Recruit players from the target age and device group. Use the audience evidence in `06-audiences-and-underserved-markets.md`. Note that the Roblox user base is young, but the adult share is growing (the research notes record age-checked shares from Roblox shareholder letters).
2. Give no instructions. Watch silently. Record the first 60 seconds: where they tap, where they stop, what they ask.
3. Count the questions. A question about the goal or the verb in the first minute is a readability failure.
4. Ask one open question afterward: "What was this game about?" Compare the answer with the identity test.
5. Repeat with enough players to see a pattern. Claude cannot set a sample size for statistical confidence. Say the number tested, and treat small samples as weak evidence.

Child safety and consent: players under 13 are a large part of the user base. Any playtest with minors needs guardian consent, a method that keeps personal data out of the record, and no recording without consent. Do not suggest recruiting minors through channels that the platform or the local law does not allow. This is a hard limit for Claude, not a suggestion.

### 8.4 Packaging mock test

The speaker's thumbnail lesson is that the original thumbnail performed best in his test, and the near-copy did not [speaker anecdote]. The packaging mock test checks the same thing before the thumbnail goes live.

Procedure:

1. Create two or three title and thumbnail variants, following `05-metadata-title-thumbnail-icon.md` section 4.
2. Build a mock search result row: the variants placed beside real screenshots of the top results from the developer's search [user], with dates recorded.
3. Ask 5 to 10 people from the target audience which they would click and why. Ask them to say what they think the game is.
4. Record the answers. A variant that people click, and describe correctly, is the candidate. A variant that people click but misdescribe is a promise problem.

Limits:

- A mock test informs the choice. It does not replace the live test. Roblox thumbnail personalization is a live multi-armed bandit that shifts traffic toward better thumbnails over time (research notes).
- Staff advise waiting at least 7 days, or until the next content update, before changing thumbnails, and advise against frequent restarts that stop the model finding winners. Plan the live test around that (`05-metadata-title-thumbnail-icon.md` section 4.2).

### 8.5 Stop rules

- If the greybox fails the verb test, change the verb or the base before building content.
- If the identity test fails, change the fresh element before changing the packaging. Packaging on a game that reads as a copy is a cosmetic fix.
- If the packaging mock fails, change the packaging before building content.
- If all three pass, proceed to the full build with the live test planned.

## 9. Where designers disagree

- How much to borrow from one game. The speaker says not to copy a single game one for one, and to mix several proven mechanics [speaker anecdote]. Some developers reproduce a successful game closely and succeed. Default: combine at least two sources, borrow the job rather than the expression, and never copy one game for one. Deviate only when the developer owns or licenses the original, and then the design is an adaptation, not a remix.
- Conventional or original interface. Default: conventional controls and purchase flows, original skin. Deviate when playtests show a convention causes the confusion.
- Packaging-first or experience-first. Default: packaging first, because it is cheaper and testable (`04-mutation-and-meaningful-twists.md` section 2.3). Deviate to experience-first when the game is a clone with no unique loop.
- How much novelty. Default: one primary fresh element. Deviate when the market is a purple ocean with a clear gap and the developer can test the element cheaply first.

## 10. Common mistakes

- Calling the 20 percent rule Pareto. It is not Pareto. Use the correct concept (section 2.2).
- Repeating the speaker's percentages, revenue estimates or visit counts as facts.
- Treating a packaging change as a remix. It is a packaging-only mutation unless the experience changes too.
- Borrowing a mechanic by its look (a specific door, a specific button) rather than its job.
- Two base loops in one game.
- Several fresh elements, none of them visible in the thumbnail.
- Polishing a generic game before the numbers show the player is staying.
- Using a Pareto chart without per-step data.
- Claiming certainty from a success story with no denominator.
- Copying another game's name, art, characters or distinctive expression under the heading of "remix."
- Skipping the identity test because the developer "knows" the game is different.
- Building the full game before any cheap validation.
- Testing only with friends, who will say yes.
- Teaching the playtester before watching them.
- Recruiting minors for playtests without consent.

## 11. Remix Brief template

Fill this in for every remix. Use evidence labels on every claim.

```
Remix Brief: [working name]
Fantasy (search term): [term]           [user] or [observed]
Base loop (the verb the player repeats, one sentence): [text]
Base evidence: [observed] or [third-party], with date

Borrowed systems (one line each, with source convention):
  1. Job: [what the system does for the player]
     Convention from: [game type, or named game if the developer may name it]
     Modified by: [the change]
     Label: [observed]
  2. ...

Kept conventional (no change):
  - [input, purchase controls, lobby, first reward, ...]

Fresh element (one primary):
  - Type: setting / verb modifier / signature mechanic / stakes / audience / perspective / social rule
  - One-sentence test: "It's [original fantasy], but [changed element]."
  - Where it shows: thumbnail / title / first 30 seconds
  - Secondary element (optional, must show in thumbnail or first 30 s): [text or none]

Identity test: [pass or fail], respondents [n], what they named: [text]  [user]
Uniqueness check: [search results reviewed, title and thumbnail comparison, place-file markers, verdict]  [observed] [code]
Readability check: [each borrowed system has a convention; verb visible in 30 s; fresh element shown by a visual]
Mobile check: [see 17-mobile-friction-audit.md; one-thumb controls; buy-max where repeated purchases]
Feasibility: [systems reused from the repository]  [code]; [new systems]; [estimated scope, from developer]  [user]
Rights check: [what is borrowed; owned or licensed assets; any imported IP]
Off-platform demand: [signals, with labels]  [third-party] or [speaker anecdote]
Cheap validation: [greybox result; playtest result, n; packaging mock result, n]
Top risks (max 3): [risk, evidence, mitigation]
Decision: proceed / change fresh element / change base / change packaging / stop
```

## 12. Plan items

Write plan items as concrete, testable steps with an owner, a test, and a stop rule. Examples, generic:

- Run the identity test with 8 target-age players on the title, thumbnail and one-sentence description, with no game name shown. Stop and change the fresh element if most players name a source game. [user]
- Build a 3-day greybox of the base verb and the fresh element, with one map and placeholder UI. Measure time to the first verb and repeat rate with 8 playtesters on a phone. Stop the build if the verb is not repeated without prompting. [heuristic]
- Compare the planned title and thumbnail with the top 10 results for the fantasy. Change any element that shares a composition or wording with a top result. [observed]
- Replace the single-tap upgrade with a buy-one and buy-max pair, then re-run the first-session exit count to check the change. [user]
- Rank the top five exit points in the first session by share of exits. Fix the top two before adding any new system. [user]

## 13. Output Claude should produce

When this file applies, the critique and plan Claude writes must contain:

1. A statement of which remix layer is missing or overloaded: the base loop, the borrowed systems, or the fresh element. Use section 3.
2. The correct name for the heuristic, if the developer or the transcript uses the speaker's terms. One sentence, no percentages as fact (section 2).
3. The Pareto diagnostic, only if the developer has per-step data. Otherwise state that the data is missing and ask for it (section 2.5).
4. The polish diagnostic: which of the three numbers shows the problem, and whether polish is the right fix (section 5.3).
5. A filled Remix Brief (section 11), with each claim labeled, or with the missing fields marked as missing.
6. The four test results (identity, uniqueness, readability, feasibility) and the change budget check (section 6).
7. The pre-build checklist and score sheet, with gates and the heuristic label on the thresholds (section 7). State that the checklist raises the odds and does not give certainty.
8. The cheap validation plan in order, with stop rules (section 8).
9. Plan items in the form of section 12, each with a test and a stop rule.
10. A list of any speaker figures used, each with its label, and any figure the developer must verify before it is relied on.
