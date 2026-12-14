# Scope, Feasibility and Prototyping for Roblox Game Ideas

When to read this: when a developer has an idea and asks whether it fits their team, time or budget; when an idea looks large, multiplayer-heavy, physics-heavy or content-heavy; before any commitment to a full build; when choosing the next validation step; and when a developer asks about hiring, contractors or partners.

This file covers fit and cost. It does not cover demand (see `02-demand-signals-and-scoring.md`), originality (see `05-ip-originality-and-ethics.md`), or the greybox code (see `11-luau-prototype-kit.md`). Roblox-specific quality checks live in the related skills: `roblox-core-loop` (loop and retention), `roblox-first-minute` (onboarding), `roblox-market-fit` (packaging and readability), and `roblox-dev` (architecture, datastores, security, testing and UI).

## 1. The principle: ideas are abundant, execution is hard

The speaker in the source transcript says game ideas are abundant, that nothing should be gatekept, and that the hard part is execution: making sure people do what they say they will do, and finding talented developers to build the vision [speaker anecdote]. This is correct, and it has a direct consequence for Claude. The scarce resource is development time, not ideas. So:

- Every idea response must end in a cheap test, not in a long build.
- Claude's default first step is the cheapest test that could kill the idea. A multi-month build is the last rung, not the first.
- Claude should name the single riskiest assumption in each idea and design the first test around it.

Build-Measure-Learn (Eric Ries, The Lean Startup) gives the same rule in general form: build the smallest thing that tests the riskiest assumption, measure what players do, and learn before building more. Greybox prototyping and "find the fun" testing are common industry practice that apply the same rule to games.

The planning fallacy (Kahneman and Tversky) explains why time estimates for game builds are almost always too low. Claude should multiply raw estimates, as section 3 explains, and should say the estimate is uncertain.

## 2. Team fit: skills, size, budget and time

### 2.1 Intake questions

Claude asks these questions before judging feasibility. If the developer does not answer one, Claude records it as unknown and assumes the less favorable answer for that question.

- Skills: for each area, who is capable and how well? Areas: Luau scripting; environment building; 3D modeling; UI; animation; VFX and particles; sound; game design and systems; QA and testing; live operations and community; art direction.
- Capacity: how many people, how many hours per week each, and for how many months?
- Budget: money for contractors, assets, tools, and any paid promotion. Separate one-time costs from recurring costs.
- Time horizon: how many weeks to a first playable, and how many months to a launch target?
- Track record: what has the team shipped on Roblox, how did each one perform, and what did it teach them?
- Existing code and assets: what can be reused (section 4)?
- Audience: target age band, device mix (the research notes cite a mobile-heavy audience, to be verified against current Roblox figures), session length and typical play context.

Rule: for each skill the game requires, the team must have either an in-house person, a cheap contractor, or a reason to avoid the skill. A required skill with no one behind it is a red flag, not a footnote.

### 2.2 Skill load by idea type

Use this table as a starting heuristic. Ratings are relative within each row and are [inferred] from common production patterns, not measured. Calibrate them against the developer's own projects when those exist.

| Idea type | Scripting | Building | Modeling | UI | Animation | VFX | Content load | Main risk |
|---|---|---|---|---|---|---|---|---|
| Tycoon or simulator | Medium | High | Low to medium | Medium | Low | Low | Medium to high (many placeable items) | Economy balance |
| Challenge minigame (short rounds) | Medium | Low to medium | Low | Low to medium | Low | Low | Low | Balance and feel |
| Hide-and-seek or social deduction | Medium | Medium | Medium | Medium | Low | Low | Medium (maps, roles) | Player count dependence |
| PvP arena (small teams) | High | Medium | Medium | Medium | Medium | Medium | Medium | Netcode and fairness |
| Obstacle course | Low to medium | High | Low | Low | Low | Low | Medium to high (stages) | Level design time |
| Racing | High | Medium | High | Medium | Low | Medium | Medium | Vehicle physics |
| Tower defense | Medium | Medium | Low to medium | High | Low | Low | Medium (waves, towers) | Balance across waves |
| Survival or crafting | High | High | Medium | Medium | Medium | Medium | High | Systems interactions |
| Quest RPG | High | High | High | High | High | Medium | Very high | Content volume |
| Open world or MMO-style | Very high | Very high | High | High | High | High | Very high | Server load, cold start |
| Physics sandbox | High | Medium | Low | Medium | Low | Medium | Low to medium | Replication and stability |

Rule: when the developer's team has no one rated High in the idea type's largest column, the idea is at least amber for feasibility until a plan covers that column.

### 2.3 Size scale

Claude sizes each system with four bands:

- S: a few hours to a day for a capable developer; a single well-understood script or screen.
- M: a few days; a system with several parts and some edge cases.
- L: a couple of weeks; a system with state, persistence, networking and UI together.
- XL: a month or more; a system that touches most other systems or needs substantial content or art.

For arithmetic, use build units as a heuristic: S = 1, M = 3, L = 8, XL = 20. These values are an [inferred] convention, not data. Calibrate them with the developer's past work: measure how long one of their M systems actually took, and rescale the table. Say the estimate is low confidence when no past work exists.

Contingency rules:

- Multiply the total by 1.5 for known unknowns (systems the developer has not built before but understands).
- Multiply by 2.0 for first-time territory (a system type the team has never shipped, such as first multiplayer economy or first custom physics).
- Convert units to calendar time by dividing by the team's measured output in units per week, taken from their past projects. Without past data, give a range and say it is a guess.

### 2.4 Team-fit verdicts

- Fits: all required skills are covered; the first playable needs under about one month of the team's capacity, scaled by the contingency rules; the reuse score is medium or better.
- Stretch: one required skill is weak but cheap to outsource; first playable needs one to three months.
- Does not fit now: a required skill has no owner; the first playable exceeds three months; or the idea needs a red-flag feature from section 5.

These thresholds are a default. Adjust them to the developer's stated time horizon and say so.

## 3. Scope estimation method

Claude follows this method every time it estimates scope. It keeps the table and the arithmetic in the output so the developer can change a single row.

### 3.1 Step 1: list the systems for each phase

Phases: first playable (one map, one mode, one loop), shippable (the smallest version a stranger could play and understand), and full (the version the developer wants to launch).

Standard system list. Remove rows that do not apply; add rows the idea needs.

- Player controls and movement
- Round, match or session loop
- Lobby, join and teleport flow
- Roles and team assignment
- Scoring and win conditions
- Data saving and profiles (see `roblox-dev:roblox-datastores`)
- Currency and economy
- Shop and purchase handling (see `roblox-monetization`)
- Inventory and collectibles
- Progression and unlocks
- UI screens and HUD (see `roblox-dev:roblox-ui`)
- Maps and environments
- Content items (weapons, pets, towers, vehicles, characters)
- Combat or damage, if any
- AI or NPC behavior
- Networking and remote layer (see `roblox-dev:roblox-security`)
- Tutorial and first minute (see `roblox-first-minute`)
- Sound
- VFX and particles
- Admin, test and cheat tools for QA (see `roblox-dev:roblox-testing`)
- Analytics events
- Moderation and safety settings
- Live-ops hooks: events, seasons, limited-time content

### 3.2 Step 2: rate each system

Rate each system S, M, L or XL against the developer's own skills (not an average developer). Write one line of reason per rating. A rating that cannot be justified in one line is a sign of hidden complexity; flag it.

### 3.3 Step 3: apply reuse

For each system, record a reuse score from section 4 and apply the effort multiplier. Reused systems count for a fraction of their size. Multipliers are heuristics: score 0 (none) 1.0; score 1 (idea only) 0.9; score 2 (pattern reusable) 0.6; score 3 (module reusable with edits) 0.35; score 4 (drop-in with config) 0.15; score 5 (running and proven in production) 0.1, plus a validation pass.

### 3.4 Step 4: total and compare

Sum effective units by phase. Apply the contingency rule. Convert to a time range using the team's measured output. Compare with the developer's time horizon. Show the gap.

### 3.5 Worked example (illustrative, not a real game)

A round-based hide-and-seek idea, first playable only:

| System | Size | Reuse score | Multiplier | Effective units |
|---|---|---|---|---|
| Round loop | M | 0 | 1.0 | 3.0 |
| Roles | S | 0 | 1.0 | 1.0 |
| Hiding mechanic | M | 0 | 1.0 | 3.0 |
| Seeker mechanic | M | 0 | 1.0 | 3.0 |
| One map | M | 0 | 1.0 | 3.0 |
| Scoring | S | 3 (existing scoring module) | 0.35 | 0.35 |
| Data saving | S | 4 (existing profile module) | 0.15 | 0.15 |
| Lobby and join | S | 2 | 0.6 | 0.6 |
| Basic UI screens | M | 2 | 0.6 | 1.8 |
| Tutorial text | S | 0 | 1.0 | 1.0 |
| Sound (basic) | S | 0 | 1.0 | 1.0 |
| Total | | | | 18.9 |

With contingency 1.5 (one system type the team has not shipped, so the 2.0 rule would apply to that row only in a fuller estimate): 18.9 units times 1.5 gives about 28 units. If the team measured 4 units per week on a past project, that is about 7 weeks. If no past data exists, Claude gives a wide range and says it is a guess. The point is to show the arithmetic and the assumptions, not to produce a precise date.

### 3.6 Define the first playable slice

The first playable is the smallest slice that tests the core loop. Claude names it explicitly: one map, one mode, one loop, minimal content, and no monetization beyond placeholders. Anything that is not in the slice is written down as "later" so scope creep is visible.

## 4. Reuse of the developer's existing code and systems

When a developer provides a repository or project, Claude scans it before scoring the idea. Reuse is often the largest single effect on feasibility.

### 4.1 What to look for

Check the repository for these systems, and record the path and line range for each finding as [code path:line]:

- Round or match systems: state machines for lobby, round, intermission and results.
- Data saving: profile load and save, session locking, autosave, schema versioning and migrations. See `roblox-dev:roblox-datastores` for what a safe version looks like.
- Shops and purchase handling: product lists, receipt processing, prompt flows. See `roblox-monetization`.
- UI frameworks: screen managers, reusable button or panel components, responsive scaling, tween helpers. See `roblox-dev:roblox-ui`.
- Leaderboards and stats.
- Inventory and item definitions.
- Remote or event layers: a single place where remotes are declared and validated. See `roblox-dev:roblox-security`.
- Admin, test and cheat tools gated for QA. See `roblox-dev:roblox-testing`.
- Map loading, streaming and spawn logic.
- Camera and character controllers.
- Analytics or event logging.
- Module structure: whether the code uses ModuleScripts and a clear client, server and shared layout. See `roblox-dev:roblox-architecture`.

### 4.2 How to scan

- If the graphify skill is available and the repository is indexed, use it to find definitions and call relationships. If the graph is not available, search by keyword and read the module list and entry points.
- Read enough of each candidate to judge it. Do not claim reuse from a file name alone.
- Note coupling. A module that reads a specific old game's item names or map names is reusable only after those dependencies are cut.

### 4.3 Reuse score

Score each relevant system from 0 to 5:

- 0: no existing code.
- 1: an idea or a pattern in the team's head, with no code.
- 2: a pattern is reusable, but the code must be rewritten.
- 3: the module is reusable with edits to its assumptions or content.
- 4: a drop-in module that needs configuration only.
- 5: a module that already runs in a shipped experience and has been tested.

Overall reuse score: the share of required systems scoring 3 or above, weighted by their size. Report it as a percentage and as a band: under 25 percent is low, 25 to 60 percent is medium, above 60 percent is high. These bands are [inferred] and a default; state them as such.

### 4.4 Reuse pitfalls

- Insecure remotes. A reused remote layer must be audited against `roblox-dev:roblox-security` before it is trusted. Reuse of an insecure layer makes the whole game insecure.
- Schema mismatch. Reused data saving may hold the old game's data shape. Plan a migration (see `roblox-dev:roblox-datastores`) or the reuse is not free.
- Hidden assumptions. A round system written for ten players may not work for twenty, and a shop tuned for one economy may need a new one. Read the constants.
- Third-party code. Code copied from another game or a public project must have its license checked and its attribution kept. This connects to `05-ip-originality-and-ethics.md`. A snippet of unknown origin is amber until its license is confirmed.
- Reuse as a trap. A high reuse score is good for a small team, but not when the reused system belongs to a game the team wants to leave behind. The reuse should serve the new idea.

### 4.5 Using reuse in the idea decision

- Prefer ideas whose core loop reuses existing modules, when the team is small and the time horizon is short.
- Do not let reuse make an idea feel safe when its core loop is the weak part. A reused shop does not make a dull loop fun. Check `roblox-core-loop` first.
- When an idea would require a large rewrite of existing code, state the rewrite cost in units, not as a vague statement.

## 5. Red flags for scope

Each red flag below is a default warning. Claude states it, explains the cost, and proposes the cheapest fix. Some flags are unavoidable for certain ideas; in that case the plan must budget for them explicitly.

| Red flag | Why it is expensive | Cheapest fix |
|---|---|---|
| MMO-style scope (large persistent world, many players required for it to feel alive, server-side economy at scale) | Server load, world state, cold-start problem (too few players, dead world), long balancing | Scope to instanced rounds or small servers; fill the world with a limited number of active players |
| Physics-heavy netcode (many vehicles, ragdoll-heavy simulations, precise hit detection under latency) | Replication, physics ownership, latency and cheating surfaces | Simplify physics; keep the server authoritative; choose a design that tolerates latency |
| Huge content needs (open world, hundreds of unique levels, many character animations, voice acting, story arcs) | Content volume grows faster than the team | Use modular content, reuse level pieces, or cut scope to one map and a few items |
| Custom art pipeline with no artist | Art is the bottleneck and quality is unpredictable | Use a consistent simple style, a licensed asset pack with clear terms, or a contractor for a fixed scope |
| Live-ops cadence the team cannot sustain (weekly content, seasons) | Content treadmill; burnout | Plan one season at a time; design content to be generated from rules |
| Multiplayer fun that needs 12 or more players | Cannot be tested alone; early players meet an empty server | Design a core loop for 2 to 4 players; test with friends or with bots that are clearly marked as bots |
| Deep economy with many sources and sinks | Balancing takes months of data | Start with two currencies and few sinks; add complexity only with data (see `roblox-core-loop` and `roblox-monetization`) |
| Licensed content (music, celebrity likeness, brand items) | Cost, approval and legal risk | Use original or generic audio and art; see `05-ip-originality-and-ethics.md` |
| Complex keyboard-only controls | Mobile players, who make up much of the audience, cannot play | Design controls for touch first (see `roblox-market-fit` for mobile UX friction) |
| Long first minute with no action | Players leave before the fun starts | Cut the intro; see `roblox-first-minute` |
| "One more system" each week | Scope creep that moves the first playable forever | Freeze the first-playable list and write new ideas in a "later" list |

### 5.1 MMO and multiplayer-scale checks

Ask the developer: how many players does the game need to be fun at launch, and how many can the team test with? If the answer for the first is higher than the answer for the second, the idea is at least amber. The cold-start problem is common in platform businesses. Say it plainly, without a specific statistic.

### 5.2 Physics and netcode checks

Ask: which physics objects are simulated for many players at once, and which ones must match exactly across clients? If the answer includes many fast-moving physical objects that players interact with, the scope estimate must include replication testing and the team must test with simulated latency.

## 6. Hiring and partners

Claude only advises on hiring at a high level. Employment and contract law differ by country.

- Test tasks: use small, bounded tasks with a clear output. A two-hour task is a fair test. A two-week task with usable output is production work and must be paid.
- Written agreement before any work starts: state who owns the code, art, audio and assets; who holds the Roblox place, the group and the monetization settings; and what happens if the project ends. Assignment or license language belongs in a written contract. Claude must say it is not legal advice.
- Scope each hire to one system with a clear interface. Use the modular structure in `roblox-dev:roblox-architecture` so contractors can work without touching the core loop.
- Review contractor code before merge. Check security (`roblox-dev:roblox-security`), data safety (`roblox-dev:roblox-datastores`) and the license of any snippet.
- Revenue-share partnerships are high risk for small teams. Define splits, the work each party owns, kill conditions and who controls the live experience before anyone builds.
- Find talent through the developer's own network first, then through a portfolio review. Do not hire on a single free demo.

Speaker note: the speaker identifies finding "good, talented devs" to execute a vision as the hard part [speaker anecdote]. Claude should treat hiring as part of the feasibility problem, not an afterthought.

## 7. The validation ladder

Each rung answers one question. Move up a rung only when the current rung's question has a clear yes. Write the kill criteria before the test, not after.

| Rung | What is made | Typical time | Cost | Question answered | Kill signal |
|---|---|---|---|---|---|
| R0 | One-page idea brief and core fantasy statement (see `13-idea-templates.md`) | Hours | Near zero | Can the fantasy be stated in one sentence, and how does it differ from the closest existing experience? | The fantasy cannot be stated, or it matches an existing popular experience with no clear difference |
| R1 | Demand check (see `02-demand-signals-and-scoring.md`, `04-trends-challenges-and-minigames.md`, and `roblox-market-fit`) | Hours to a day | Near zero | Is there evidence that people want this kind of play now or once did? | No evidence of demand on any source, or demand is only the developer's opinion |
| R2 | Paper or greybox prototype of one mechanic in Studio | Days | Low | Is the core loop engaging to play alone for ten minutes? | The developer cannot make the loop fun in the greybox |
| R3 | Find-the-fun playtest with five to ten target-age players | A few days to a week | Low | Do players grasp the goal quickly, react with delight or surprise, and ask to play again? | Predefined threshold missed (see section 8) |
| R4 | Packaging test: title, thumbnail and one-line description mock | Days | Low | Can a target player say what the game is from the packaging alone? | Target players cannot describe the game or misread it (see `roblox-market-fit`) |
| R5 | Vertical slice: 15 to 30 minutes of one complete loop with onboarding | Weeks | Medium | Does the first minute and the first session hold together? (see `roblox-first-minute`, `roblox-core-loop`) | First-minute drop-off is high, or the loop collapses after the first round |
| R6 | Soft launch to a small audience, with the measures in `roblox-market-fit` and `roblox-core-loop` | Two to four weeks (illustrative) | Medium | Do first-play bounce, playtime and return rates meet the pre-set gates? | Gates missed for the pre-set period |
| R7 | Full build | Months | High | Only if R6 passes | Not applicable |

Rule: Claude always proposes the lowest rung that answers the riskiest open question. It does not propose R5 or R6 for an idea with no R2 result.

### 7.1 Rung details

R2 prototype rules:

- One mechanic per prototype. Greybox: primitive shapes, no art, no final UI. Strict time limit, for example a few days. The timebox is a default; state the one the developer chooses.
- The prototype is disposable. Do not build the real game on it unless its structure was planned to be kept.
- Code is provided by `11-luau-prototype-kit.md`. This file contains no code.
- The speaker says he used an AI-built prototype in an earlier video [speaker anecdote]. Claude may draft greybox code for speed. Every generated line is reviewed. Strict Luau typing (`roblox-dev:luau-strict-typing`), server authority (`roblox-dev:roblox-security`) and data safety (`roblox-dev:roblox-datastores`) still apply, and no generated code may be copied from another game.

R3 playtest rules:

- Target age and device match the audience in the plan.
- Watch in silence. Write down where players stop, laugh, ask a question, or go somewhere unexpected.
- Ask after the session, not during it: what did you think you were supposed to do; what would you do next time; would you play again, and why.
- Keep the test small. Five to ten players are enough to find the largest problems. Do not treat a small sample as proof of demand.
- Record what the developer did not see: confusion, quitting, and what players talked about.
- Use the developer's own game-feel words only after the players have said theirs.

R4 packaging rules:

- Mock the thumbnail, title and one-line description. Show them to target players, not to friends who will be kind. Ask what the game is and whether they would click it.
- Use the readability tests in `roblox-market-fit` and do not duplicate them here.
- Check the title and thumbnail against the rules in `05-ip-originality-and-ethics.md` before testing.

R6 soft launch rules:

- Set gates before launch: the metric, the threshold, the period, and the action for each outcome.
- Measure the Roblox metrics named in `roblox-core-loop` and `roblox-market-fit`, such as PTR, first-play bounce and playtime, and their 28-day versions as shown in the platform's analytics.
- Keep the launch small and time-boxed. A soft launch that is not time-boxed is a full launch without a plan.

## 8. Scope gates and kill criteria

### 8.1 Kill criteria template

Write one line per criterion:

- Metric: what is measured.
- Threshold: the value that counts as pass.
- Period: when the measurement is taken.
- Sample: who or what is measured.
- Action on pass: move up one rung.
- Action on miss: shrink, pivot or stop.

Example thresholds are illustrative only. The developer sets real thresholds from their own baseline: "fewer than half of playtesters ask to play again" is an example of the form, not a benchmark.

### 8.2 Pivot options

When a rung misses its gate, the developer chooses among:

- Shrink: keep the fantasy and loop, cut the content to one map and one mode.
- Change the mode: a different round structure, a different team size.
- Change the fantasy within the same loop: a different setting, a different role.
- Remix: a mutation of a proven loop (see `roblox-market-fit`).
- Stop: record the learning and move to the next idea. Stopping early is a success if the test was cheap.

### 8.3 Time overrun rule

If a build exceeds its estimate by more than the developer has agreed in advance, cut scope before extending the deadline. Agree the percentage before starting. A common default is to reconvene at the first gate once the actual time passes 1.5 times the estimate. This is a default, not a rule from a source.

## 9. Common mistakes

- Estimating scope in the head without writing the systems list.
- Counting reuse without reading the code. A file name is not evidence of reuse.
- Building the whole game before R2 has been tested.
- Prototyping several mechanics at once. A prototype with three new ideas tests none of them.
- Confusing a prototype with a product, and launching the prototype.
- Ignoring the solo-test problem: a multiplayer game can look dead in a solo test and fine with ten players, or the reverse. Test the core loop at the player count it is designed for.
- Assuming "fun alone" means "fun with twelve players". Check both.
- Hiring for free production work, or giving contractors no agreement about ownership.
- Using contingency rules for other people's estimates and not for one's own. Apply them to everyone.
- Moving to R5 or R6 without any R2 or R3 result, because the developer "already knows it's fun".
- Setting kill criteria after the test has been run.
- Treating a single good playtest as proof. Five players can be enthusiastic and still not represent the audience.

## 10. Worked illustration: the airport security idea

The speaker is prototyping an airport security game and describes it as having a great small loop [speaker anecdote]. Claude can use the same ladder without repeating the speaker's numbers as facts.

- R0: state the fantasy in one line, such as being a security agent who checks passengers and bags under time pressure. Name what makes it differ from existing airport games.
- R1: demand evidence. The speaker cites a play count and a creator video on a browser-game portal and says those are signals of demand for the fantasy or for clippable funny moments [speaker anecdote]. Claude checks the Roblox search results for existing airport security games, their genre, and whether they deliver the same fantasy. The rule that the Roblox check comes before the build is the speaker's own advice.
- R2: greybox one checkpoint loop with a single passenger type and a single timer.
- R3: five to ten target-age players, watched in silence. The useful signal is whether players laugh or react at moments that could be clipped.
- R4: packaging test with a thumbnail that shows the clippable moment, not the generic airport.
- R5 and beyond only after R2 to R4 pass.

The example shows the ladder. It is not a prediction of the game's success.

## 11. Output Claude should produce

When applying this file, Claude writes the following in its critique or plan. Evidence labels: [user] for what the developer provided, [code path:line] for repository findings, [web] for anything checked online, [inferred] for estimates and reasoning, and [speaker anecdote] for the source transcript's claims.

- A team-fit table: each required skill with its owner, a rating, and any gap marked unknown or missing.
- A systems table for each phase with size, reuse score, multiplier and effective units, with the total and the arithmetic shown.
- A contingency statement and a calendar range, with a line saying the range is low confidence when no past project data exists.
- A reuse section with [code path:line] evidence for each reusable system, and the reuse pitfalls that apply.
- A red-flag list from section 5, with the cost of each flag and the cheapest fix.
- A first-playable slice: one map, one mode, one loop, with the list of items deferred to "later".
- A validation plan: the current rung, the riskiest open question, the test design, the kill criteria and the timebox.
- Hiring or partner notes only where the plan needs them, with the contract points to settle first and a not-legal-advice line.
- Cross-references to the related files and skills named above, so the developer can continue with the right tool.
