# Blue, red and purple oceans for Roblox games

When to read this: read this file when the developer asks where their game should sit in its market, whether to enter a crowded fantasy, whether to copy or mutate an existing trend, how to find a new niche, or what a "10x better" game would mean. Read it together with 01-supply-demand-and-market-phases.md, which covers the market phases and the evidence about demand. This file covers the strategy choice and how to make it concrete for Roblox.

## 1. Summary for Claude

- Blue Ocean Strategy (W. Chan Kim and Renée Mauborgne, 2005) contrasts a red ocean, a known market with competition for share, with a blue ocean, an uncontested market space where demand is created rather than fought over. Its central tools are the strategy canvas, value innovation, and the Four Actions framework (Eliminate, Reduce, Raise, Create), usually shown as an ERRC grid.
- The speaker's "purple ocean" is not a framework from the book. It is the speaker's informal term for high demand with poor execution. Label it [speaker anecdote] every time it is used.
- Pure blue ocean on Roblox is risky, and the speaker says so: a new fantasy may have no demand. The default recommendation is a red-ocean mutation or a purple-ocean execution play for most developers, and a blue-ocean bet only when the developer has evidence of unmet demand or a real audience.
- "10x better" is a heuristic from the speaker, with no evidence in the transcript. Claude must turn it into named, measurable dimensions before using it, and must not present it as a rule.

## 2. Blue Ocean Strategy: the core ideas

### Red and blue oceans

The book's distinction is between two kinds of market:

- A red ocean is an existing, known industry. Its boundaries are accepted, competitors are fought for share, and growth is limited by the competition. Red oceans are bloody in the book's phrasing, because firms take share from each other.
- A blue ocean is an uncontested market space. It is created by offering something the market does not yet have, which makes competition less relevant. Demand is created, not just captured.

The authors' point is that most firms compete in red oceans by copying leaders and marginally improving on them, and that a smaller number create blue oceans by changing the basis of competition.

### Value innovation

Value innovation is the book's core move. The firm pursues differentiation and low cost together, rather than treating them as a trade-off. The question is not "how do we beat the leader on the dimensions they compete on" but "which dimensions does the market compete on, which does it take for granted, and which does nobody offer".

Claude should use value innovation as a question, not a formula: what can we change so that the offer is clearly different to the player and not much more expensive to build or run?

### The strategy canvas

The strategy canvas is the book's main diagnostic. It lists the competing factors of a market along the horizontal axis, and plots how much each offering invests in each factor on a vertical scale. Connecting the points gives a value curve per offering. Two things are visible on the canvas:

- Where the market's offers converge, which shows the factors the market is competing on.
- Where a new offer diverges, which shows the uncontested space.

The canvas is a shape comparison. It is useful even when the numbers are rough, because the shape shows where a game is following the herd.

### The Four Actions and the ERRC grid

For each factor, the framework asks four questions:

- Eliminate: which factors that the industry takes for granted should be removed?
- Reduce: which factors should be reduced well below the industry standard?
- Raise: which factors should be raised well above the industry standard?
- Create: which factors that the industry has never offered should be created?

The answers form the ERRC grid. The grid is the output that drives the offer's design: it says what to stop, what to dial down, what to dial up, and what new thing to add.

## 3. Translating the frameworks to Roblox

On Roblox, a "market" is a cluster of experiences that serve the same fantasy to the same audience through the same discovery surfaces (search, Home, charts, genre sorts). A blue ocean on Roblox can be any of these:

- A new fantasy, one that players do not yet search for or have not been served by a strong experience.
- A new twist on an existing fantasy, a meaningful change to the theme or the core loop that makes the experience clearly distinct. This is a red-ocean mutation, not a pure blue ocean, because the demand is already there.
- An underserved audience. The speaker quotes a checklist item attributed to Cole, the person behind Hide or Die: "is this idea clickable, relatable, or does it already have a passionate fan base?" Use it as a three-part screen before any blue-ocean bet. A clickable idea shows its fantasy in the title. A relatable idea gives the target player a reason to see themselves in it. A passionate fan base means an existing audience that already wants the fantasy and will bring others. The speaker's example is an emergency-response roleplay experience that, according to a secondhand account, is played by adult first responders who feel the wider market does not serve them. The speaker says that "a blue ocean doesn't necessarily just mean a genre. It could also be an underserved audience". [speaker anecdote]
- A new mechanic or core verb that the fantasy does not usually include. Label as [inferred] until the market has been played.

Claude should name which of these the developer means before judging the strategy. Many developers say "blue ocean" when they mean "a twist I like", and the difference matters for risk.

## 4. The strategy canvas for a Roblox game

### Factors to consider

Choose six to ten factors that matter for the market in question. Do not use all of the following on every game. The list is a menu:

- Fantasy and theme: the setting and premise the player recognizes in one phrase.
- Core verb: what the player does most often (collect, build, run, hide, trade, fight, sell). This is the core loop's centre, and it is often the strongest signal of a clone.
- Art style: the look, its palette, and the character design. It is a discovery factor as well as a play factor, because it shows up in the thumbnail.
- Progression depth: the number of steps between first session and the late game, and how visible each step is.
- Session length target: the intended length of a typical session, and whether the design supports short and long sessions.
- Social features: co-play, trading, groups, guilds, shared goals, and chat tools that are part of the experience.
- Update cadence: how often new content or systems arrive, as observed from the update history.
- Monetization fairness: how paid items affect the free player's experience and whether paid advantage is visible in play.
- Performance on mobile: how the experience runs on the device class most players use. Verified notes say about 80% of users are on mobile (Roblox 2024 annual report, as recorded in the research notes). Use this as context, not as a per-game measure.
- Polish: onboarding, feedback, animation, sound, and the clarity of the first minute. Use the first-minute review for the detail.
- Audience age and needs: the audience the game serves. Use the age-share figures from the research notes only as context. They are company-level, not per-game, and only cover users who completed age checks.
- Discovery packaging: title, thumbnail, icon, and description. These matter because they decide whether a player sees the game as different at all.

### How to plot

1. Pick the competitor set: the games the developer's target player would compare against, taken from the market evidence in the first reference file.
2. Score each competitor on each factor on a simple scale, for example 1 to 5, where 1 is minimal and 5 is maximal. Use the same scale for every game. Write the scale's anchor in one line so the scores can be checked.
3. Score the developer's game on the same factors and scale.
4. Plot the value curves. Look for the convergence (many curves follow the same shape on the same factors), and for the divergence (the developer's curve departs from the others on one or two factors).
5. Mark each score with its evidence label: [user] for the developer's own game, [inferred] for a competitor scored from its page, [code] for something visible in the repository, and [speaker anecdote] if it comes from the speaker's account.

Rules:

- Claude must play or inspect the competitors it scores, or the developer must do it. A score from the page alone is [inferred].
- Do not score the developer's game more generously than the competitors. Use the same anchors.
- If the curves are identical on every factor, the game is in a red ocean with no visible difference. Say so.
- If the developer's curve differs on many factors at once, that is usually a sign of an unfocused design, not a blue ocean. Name the one or two factors that matter for the target player.

### Example canvas, illustrative

This table is illustrative. It does not describe a real game.

| Factor | Market competitors (typical) | Developer's game (proposed) | Divergence |
|---|---|---|---|
| Core verb | Collect and upgrade | Collect and trade with others | Social verb added |
| Progression depth | Long, visible steps | Shorter, visible steps | Reduced |
| Social features | Little or none | Co-op trading | Raised |
| Art style | Bright, cartoon | Bright, cartoon | Converged |
| Monetization fairness | Paid speed-ups | No paid speed-ups | Eliminated |
| Update cadence | Irregular | Weekly | Raised |
| Discovery packaging | Same composition | Unique composition | Raised |

Read the table as: the developer converges on art (which costs nothing to differ on if the packaging is the issue), and diverges on social, monetization, and update cadence. Claude should ask which divergences the target player cares about, not treat all of them as equal.

## 5. The ERRC grid on Roblox

The ERRC grid is the decision tool that comes after the canvas. For each of the four actions, write specific, testable entries. Vague entries such as "better graphics" or "more content" are not allowed.

### Rules for each action

- Eliminate: list factors the category assumes and the player does not need. Examples in Roblox categories: a long mandatory tutorial, a currency that is hard to earn early, a paid gate on a core verb, a required wait timer on the first reward. Each entry must name the mechanism it removes and what the player would do instead.
- Reduce: list factors that the category over-invests in, below the standard. Examples: the number of currencies, the length of each progression step, the cost of the first purchase, the number of menus before play. Each entry needs a target: the number, the time, or the step count.
- Raise: list factors that the category under-invests in, above the standard. Examples: the speed of the first reward, the clarity of the core loop, the frequency of updates, the quality of the first-minute feedback. Each entry needs a measurable target.
- Create: list factors no competitor in the set offers. Examples: a verb nobody uses in the fantasy, an audience feature, a structure the fantasy has not had. Each entry must be feasible with the team's skill and budget.

### Checks Claude runs on any ERRC grid

- Does each entry change what the player does, or only what the player sees? Changes that are only visible, such as a skin or a title word, are packaging, not value innovation. Packaging matters for discovery, but it is not the same as a new offer.
- Is each entry testable? Name the metric and the target: a session length, a play-days figure, a PTR change, a first-minute completion rate, an update count.
- Does the grid stay focused? Four actions are not a wish list. Limit Create to two or three entries and Raise to a few, or the grid stops being a strategy.
- Is the Eliminate list realistic? Removing a factor the player needs (for example, a core progression step) is not innovation. Check the factor against the core loop and the economy in the other skills.
- Does each entry have a cost? Value innovation aims to be differentiated and not much more costly. If an entry needs a large, unfunded system, flag it.

## 6. Blue, red and purple, defined for Roblox

### Red ocean

- A crowded fantasy with many near-identical experiences, where demand is known and each entrant competes for the same players.
- The player decides on packaging and execution. Winning requires a clear difference or better execution, usually both.
- Position for most late entrants. It is also where most existing Roblox games in any given fantasy sit, so the default for a new developer in a crowded fantasy is red.

### Purple ocean (speaker's term) [speaker anecdote]

The speaker defines a purple ocean as high demand with poor execution, and says the developer should "find something somewhere in the middle" between blue and red. It is not in Kim and Mauborgne's framework; it is the speaker's name for an informal position.

The speaker's examples, all as anecdotes:

- An airport fantasy, which the speaker says has many roleplay games with weak execution. The speaker says the demand is high and the game in his own example is one of the few executing well.
- A firefighter fantasy, where the speaker says one game dominates and the rest do not execute well.
- Hide-and-seek. The speaker reports that Cole, whose checklist the speaker quotes, looked at the hide-and-seek genre, saw much demand and poor execution, and built Hide or Die, which "ate the market share". This is a reported account, not verified; the game's data was not checked.

How to check whether a fantasy is purple, with the evidence labelled:

- Demand: count of search results for the core phrase, and the active players across the top results [user, third-party verify]. High demand means the leading experiences have many players, and that the phrase returns many experiences.
- Poor execution: proxies visible from outside the game. A proxy is a sign, not a measurement. Use these as [inferred] signs and say which ones are present:
  - Many experiences for the phrase with very low active players, which suggests they fail to hold players.
  - Stale update dates on most of the top experiences.
  - Thumbnails and titles that are generic or misleading, which the Roblox guidance treats as a discovery problem.
  - Playing the top experiences and finding a poor first minute, unclear loop, or weak progression. This is the strongest signal and needs a person to play it [user or inferred from a play session].
- Verdict: a fantasy is purple when the demand evidence is strong and most of the execution proxies are present. A purple verdict is a hypothesis to check with the developer, not a guarantee.

Purple is usually the best default for a developer with limited resources who wants to enter a visible demand, because the demand is already proven and the risk is execution, which the developer controls. It is still a competitive position: the speaker's own examples describe games that had to execute well, not games that got players for free.

### Blue ocean

- An uncontested space, with no or very few experiences serving the fantasy or the audience.
- Highest potential and highest risk. The speaker's own warning, in the transcript: "it's risky, very risky, to enter a brand-new market. Meaning you just come up with a fantasy and there's no demand for it."
- The demand must be created or proven, and discovery may not help: a player who does not know the fantasy cannot search for it.

## 7. Risks of pure blue ocean on Roblox

Claude must state these risks whenever a developer proposes a blue-ocean bet.

- No demand. If nobody searches for the fantasy, search and Home will not carry the game to players who do not know they want it. The speaker's warning is direct: a fantasy with no demand is the main risk.
- Discovery cannot explain you. Search and recommendation are matching systems. In a blue ocean, there may be no query that matches the game well, so the developer must create the phrase and teach it to players. This takes marketing outside the platform, which the research notes say is not covered by any verified Roblox tool. Inferred.
- Long runway. Creating demand takes time, and the developer must fund the time. Ask about runway [user].
- Fragile evidence. A blue-ocean claim often rests on the developer's own belief. Verify with a small test before committing the full build, such as a prototype, a short test experience, a non-Roblox audience check, or a trailer or post aimed at the target player [inferred]. Keep the test honest: a test that is only seen by friends proves little.
- Mismatch between blue-ocean design and the platform. Some players reward familiar patterns. A blue-ocean design that is too unfamiliar can fail on the first minute even if the concept is good. Check the first minute.

Mitigation rule: a blue-ocean bet should be small first, measured on PTR, first-play bounce, and play days, and expanded only if the numbers move. Claude should recommend the test before recommending the build.

## 8. The "10x better" claim

### What the speaker says [speaker anecdote]

The speaker tells viewers to validate demand by typing the fantasy into a search and playing some games: "see how you could make something ten times better. Nine times out of ten, if you do that, you'll win." The transcript gives no evidence for the "nine times out of ten" figure. It is a rule of thumb from the speaker's practice.

### How Claude should treat it

- As a heuristic only. It may help a developer aim high, but it is not a rule and must not be used to claim a win.
- Undefined as stated. "Ten times better" has no unit. Claude must not repeat it without defining "better".
- Partly a trap. A 10x change on the dimension the player does not notice (for example, a hidden system) is invisible in packaging and in the first minute. A 10x change on the dimension the player sees first (the thumbnail, the title, the first reward) can be real but is not a game improvement by itself.

### How to define "better" with measurable dimensions

Before using any multiplier, name the dimension, the metric, the current value, and the target. Use metrics the developer can see or that Claude can compute from the data.

| Dimension | Example metric | How to get it | Evidence label |
|---|---|---|---|
| Discovery | PTR (organic Home RFY play-through) | Creator Dashboard | [user] |
| First session | First-play bounce | Creator Dashboard | [user] |
| Return | Play days per user (D1, D2 to D7, D8 to D28) | Creator Dashboard | [user] |
| Time | Playtime per user | Creator Dashboard | [user] |
| Updates | Updates per month, and time from update to first play | Update history | [code] or [user] |
| Packaging | Thumbnails tested, days per test | Creator Dashboard, thumbnail history | [user] |
| Execution | First-minute completion, tutorial skip rate, core verb frequency | Analytics the developer has | [user] |

Rules for "better":

- Name one or two primary dimensions and one guard dimension, the one that must not get worse. For example: primary is play days; guard is first-play bounce.
- Write a target: a change in a number, from a baseline, over a period. Example form: "D1 play days rise from the current measured value to a target set by the developer, over a stated number of weeks." Do not invent target values; ask the developer or state a formula.
- Separate the dimensions the player sees from the ones they experience. A thumbnail change changes what is seen. A progression change changes what is experienced. Both matter, but they are tested differently.
- If the developer cannot name a metric, the "10x better" claim has no content. Say so.

### The usable version of the heuristic

Replace "ten times better" with: pick one dimension the target player cares about, make it visibly and measurably better by a large margin, and keep the guard dimension from getting worse. The size of the margin is a judgment that depends on the market; do not state a multiplier as a fact.

## 9. Decision framework: blue, red or purple

Use this framework after the market phase is established (file 01) and the developer's constraints are known. Ask for each input that is missing.

### Inputs

- Team size and roles (design, Luau, art, sound, marketing). [user]
- Skill: where the team is strong and weak. [user]
- Budget and runway: months of funding, and whether the team has income. [user]
- Speed: how soon the game must be live for it to matter (for example, a launch window). [user]
- Existing audience: followers, a YouTube or social channel, a community, a previous game's players. [user]
- Update capacity: how many updates per month the team can ship. [user]
- Market evidence: the demand and execution signals from file 01. [user, third-party verify, inferred]

### Decision matrix

| Situation | Recommended position | Reason |
|---|---|---|
| Small team, low budget, fast needs, no audience | Purple (execute well in a visible fantasy), or a red mutation with one clear twist | Demand is visible; execution is controllable; blue is too slow and risky. |
| Small team, strong design, weak art | Red mutation driven by a mechanic or core verb change, with simple packaging that is accurate | The twist lives in the loop; packaging can be modest but must be original and accurate. |
| Small team, strong art, weak design | Purple, where demand is high and execution is the gap, but only if the design gap can be closed | Art helps packaging and discovery, but the play must keep players. |
| Large team, long runway, budget for discovery | Blue is possible after a small test; otherwise purple | A large team can fund a blue bet, but must verify demand first. |
| Existing audience (followers, community) | Blue becomes more viable, because the audience supplies initial demand | The audience reduces the demand risk that the speaker warns about. [inferred] |
| No evidence of demand for the fantasy | Do not recommend blue as the main plan | The speaker's warning applies: no demand means no discovery. Run a test first. |
| Saturated fantasy with a strong incumbent | Red only with a clear twist, or a different fantasy | Entering the incumbent's space without a difference is the weakest position. |

### Decision steps

1. Confirm the market phase with evidence (file 01, section 6). If the phase is unknown, stop and gather evidence.
2. Choose the position using the matrix, and state the input that determined it.
3. If the position is blue, name the demand evidence. If there is none, recommend a small test before any build.
4. If the position is purple, name the execution gaps that the developer can close, with a measurable target for each.
5. If the position is red, name the twist, the dimension it changes, and the metric that will show whether it works.
6. Write the ERRC grid for the chosen position (section 5) and the "better" dimensions (section 8).
7. Name the guard dimension, the first test, and the decision point (for example, the number of days a change must run before it is judged).

Gate: a blue-ocean recommendation needs named evidence of unmet demand or a real audience. Without either, the recommendation is purple or red, with the blue idea kept as a test.

## 10. Choosing a twist for a red-ocean mutation

The speaker's survivors add "a meaningful twist to the theme": ice fishing, a fish tank, cage fishing. The phrase "meaningful" carries the weight, so define it.

A twist is meaningful when it does all three:

1. It changes what the player does or who the game is for, not only the setting. Ice fishing changes the setting but also the conditions of play; a skin change does not.
2. It is visible in the title and thumbnail in about one second. A twist the player cannot see at a glance will not raise PTR. The speaker's own examples put the twist in the name.
3. It fits a real player need. Name the player who wants it and why. [user]

Test each candidate twist with these questions:

- Does the twist change a verb, a progression step, a social form, or an audience? If only the art changes, it is packaging.
- Can the title and thumbnail show the twist without a long description? If not, it is hidden.
- Does the twist survive the "ten copies" test? If ten developers could make the same twist in a week, it is a trend, not a moat. Say so.
- Is it accurate to the game? A twist promised in packaging but absent from play breaks Roblox's guidance on accurate representation and risks player trust.

Twist families to consider, as ideas to test rather than rules:

- Setting twist: same loop, new place or condition (a specific environment, season, or constraint).
- Mechanic twist: a new verb added to the core loop, such as a trade, a timing challenge, or a choice.
- Audience twist: the same fantasy built for a specific audience with its own needs, as in the speaker's first-responder account [speaker anecdote].
- Structure twist: a different progression shape or session shape, such as short rounds versus a long build.
- Social twist: a shared goal or a co-play form that the category does not offer.

Each twist family needs a test: a prototype or a first-minute check that shows the twist is felt in play before the thumbnail is designed. Thumbnail and title work come after the play has proven the twist. The deliverables for these come in later files.

## 11. Evidence labels in this file

- [code]: visible in the repository, such as the place name, the theme assets, the update history in version control, or the scripts that define the core verb.
- [user]: stated by the developer, including screenshots, dashboard figures, team size, budget, and runway.
- [inferred]: a conclusion Claude reached from partial evidence, with the reasoning stated.
- [speaker anecdote]: a claim or example from the source transcript. Includes the purple-ocean term, the airport and firefighter examples, Hide or Die, the "10x" rule of thumb, and the first-responder audience account.
- [official]: Roblox documentation or staff statements quoted in the research notes.
- [research]: the academic or book sources (Kim and Mauborgne; Lieberman and Montgomery).
- [third-party, verify]: numbers from external trackers, always verified against the game page before use.

## 12. Common mistakes

- Using "blue ocean" for any new idea, when the idea is a twist in a red market or a purple execution play.
- Recommending a blue ocean without evidence of demand. The speaker's own warning is that a fantasy with no demand is a very risky entry.
- Treating "purple ocean" as an academic term. It is the speaker's informal label.
- Repeating "ten times better" without defining better, its metric, or its target.
- Building a canvas with too many factors, so the curves are noisy and the divergence is hidden.
- Scoring the developer's game more generously than its competitors.
- Confusing packaging with value innovation. A new title or thumbnail matters for discovery, but a value-innovation claim must change the play or the audience.
- Writing an ERRC grid with vague entries, or with more Create entries than the team can build.
- Eliminating a factor the player depends on, such as a core progression step, and calling it innovation.
- Treating the Hide or Die and airport examples as proof. They are anecdotes.
- Recommending a twist that cannot be seen in the title and thumbnail. It will not raise PTR.
- Recommending a copy of a surviving trend as a plan. Survival in the speaker's example involved a changed title and thumbnail, and the copy repeats the saturated pattern.
- Ignoring the team's size, skill, budget, and runway. The best strategy on paper is wrong if the team cannot ship it in time.

## 13. Worked ERRC grids for three generic examples

These are illustrative. They describe generic game types and are not real games, and they do not assume any genre. Each grid states the entries as a Claude critique would, with evidence labels shown as they would appear in a real critique. Replace the entries with the developer's own facts before using any of them.

### Example A: a generic collection game in a crowded fantasy

Context [inferred]: a collection-and-upgrade loop in a fantasy with many near-identical titles, where the developer's game sits in the red ocean. The developer's current design is a standard loop. The competitors are scored from their pages [inferred].

| Action | Entry | Metric or target | Evidence |
|---|---|---|---|
| Eliminate | Remove the paid speed-up on the first upgrade tier, so early progress is free. | First-session completion rate, measured on the developer's analytics. | [user] to confirm the current paid gate exists. |
| Eliminate | Remove the wait timer on the first reward. | Time to first reward, in minutes, from the first session. | [code] to locate the timer; [user] for the current value. |
| Reduce | Cut the number of currencies from three to two. | Count of currencies visible in the first ten minutes. | [code] to count currencies in the economy. |
| Reduce | Shorten the menu steps before the first play to one. | Number of menus or clicks before the first play. | [user] to play and count. |
| Raise | Make the first reward appear within the first minute. | Time to first reward, and first-play bounce. | [user] for the current baseline. |
| Raise | Raise the update cadence to a fixed weekly schedule. | Updates per month, and time from update to play. | [code] update history; [user] for the plan. |
| Create | Add a shared goal that the players work on together once a week. | Co-play days, and share of sessions with two or more players. | [inferred] until built. |
| Create | Add a single collectable that only appears in the shared goal. | Collectable pickup rate in the shared goal. | [inferred] until built. |

Reading: the grid focuses on the first-session friction and one social feature. The Create entries are limited to two, which keeps the build feasible. Packaging is not in the grid because it is a discovery factor, handled in the deliverables file. The grid is a red-ocean mutation with a social twist, not a blue ocean.

### Example B: a generic co-op survival game with a common map

Context [inferred]: a co-op game in a fantasy with an established leader and many copies. The leader is strong on the core verb. The developer's game is a copy with a different map. Evidence on the leader's activity is [third-party, verify].

| Action | Entry | Metric or target | Evidence |
|---|---|---|---|
| Eliminate | Remove the lobby wait for a full team; allow solo starts with scaled difficulty. | Time from join to first round, and share of sessions that start solo. | [user] to confirm the current wait. |
| Eliminate | Remove the mandatory tutorial round, and replace it with a short in-round prompt. | First-play bounce and first-round completion. | [user] analytics. |
| Reduce | Reduce the number of resources to gather from six to three. | Resource types in the first ten minutes. | [code] resource definitions. |
| Reduce | Reduce the round length to a target the developer can measure. | Average round length. | [user] analytics. |
| Raise | Raise the difficulty curve's early clarity: a visible goal in each round. | Round completion rate, first three rounds. | [user] analytics. |
| Raise | Raise the feedback speed on each action. | Qualitative first-minute check. | [user] play review. |
| Create | Add a map-specific event that changes the round's objectives on a schedule. | Event participation rate. | [inferred] until built. |
| Create | Add a trade between players during the round, limited to one item type. | Trade count per session. | [inferred] until built. |

Reading: the grid targets the first-round experience, where the copy is most vulnerable, and adds two specific mechanics. The developer is a red-ocean mutation with a mechanic twist. The discovery change (new title and thumbnail that show the map-specific event) is required for PTR to move, and it is handled separately.

### Example C: a generic obby or runner in a niche theme

Context [inferred]: a skill-based obstacle game in a theme with some demand but weak execution. The developer's game is a purple-ocean candidate. Demand is [third-party, verify]; execution gaps are [inferred] from play.

| Action | Entry | Metric or target | Evidence |
|---|---|---|---|
| Eliminate | Remove the forced restart after a single failure; restart at the last checkpoint. | Restart rate and session length. | [user] analytics. |
| Eliminate | Remove the paid skip for stages. | Share of players who pay for skips. | [user] monetization data. |
| Reduce | Reduce the number of stages before the first checkpoint to a short run. | Time to first checkpoint. | [code] stage list. |
| Reduce | Reduce the stage design variety in the first world to a clear progression. | Stage-type count in world one. | [code]. |
| Raise | Raise the checkpoint frequency in hard stages. | Checkpoint use per stage. | [user] analytics. |
| Raise | Raise the update cadence with a new stage each week. | Stages per month. | [code] update history; [user] for the plan. |
| Create | Add a stage editor that lets players share stages with friends. | Shared stage plays. | [inferred] until built. |
| Create | Add a theme-specific reward track tied to the niche's audience. | Reward track progress per session. | [inferred] until built. |

Reading: this is a purple-execution play. The Eliminate and Raise entries close the execution gap that the proxies in section 6 point to, and the Create entries add audience-specific value. The grid claims no blue ocean; it competes on execution in a visible demand space.

## 14. Output Claude should produce

When applying this file, Claude's critique must contain these items:

1. The developer's stated position (blue, red, or purple, or the developer's own word) and Claude's assessed position, with evidence labels. If they differ, say so and give the reason.
2. The competitor set used for the canvas, with the scale and anchors, and the evidence label for each score.
3. The strategy canvas summary: converged factors, divergent factors, and which divergences matter for the target player.
4. The ERRC grid for the recommended position, using the checks in section 5. Limit Create to the entries the team can build, and list the Eliminate and Reduce entries with their metrics.
5. The "better" definition: the primary dimension, the guard dimension, the metric, and the target or the formula. Note explicitly that "10x" is a speaker heuristic, and state what it becomes in measurable terms.
6. The risk statement: for a blue-ocean proposal, the demand risk and the test. For a purple or red proposal, the execution or twist risk and the proof the team needs.
7. The decision matrix row or rows that apply, with the inputs that decided them, and the missing inputs that could change the answer.
8. The twist candidates, tested against the three conditions in section 10, with the family each belongs to.
9. The next step: the test to run before the build, and the metric and decision point for the test.

Hand off the title, thumbnail, icon, and description options to the packaging deliverables. Hand off the code for the approved changes to 11-deliverables-and-code.md. Do not finalize any deliverable before the developer approves the plan.
