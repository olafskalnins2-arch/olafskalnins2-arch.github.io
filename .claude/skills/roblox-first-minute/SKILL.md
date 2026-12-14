---
name: roblox-first-minute
description: Design, audit, implement and fix the first minutes of a Roblox game (FTUE / onboarding / tutorial) to lower first-play bounce rate and raise D1 retention and Home recommendations. Use when the user works on a Roblox tutorial, onboarding, spawn area, first reward, intro cutscene, join pop-ups, guide arrows/beams, contextual tips, funnel analytics, bounce rate, play-through rate (PTR), D1, "players leave in the first minute", or asks why their Roblox game isn't getting Home impressions.
---

# Roblox First Minute

This skill turns one game designer's analysis of 100+ Roblox games ("First Minute Maxing", Masty, 2026), plus Roblox's official discovery, onboarding and analytics documentation, into working instructions. Its job: make new players who arrive from Home recommendations stay past the first 3 minutes, come back on day 1, and in turn make Roblox show the game to more people.

The first three minutes of a Roblox game are an exam that the Home algorithm grades. Leaving costs a player two clicks and nothing downloaded. Treat every second of friction as a lost player.

## When to use which file

Read SKILL.md fully every time. Then load only the reference files the task needs. Don't load them all by default: they total over 20,000 words.

| Task | Read |
|---|---|
| User asks what bounce rate / PTR / D1 mean, why impressions dropped, how the Home algorithm ranks | `references/01-metrics-and-algorithm.md` |
| "Players leave in the first minute", diagnosing a drop, lag on join | `references/02-diagnosis-why-players-leave.md` |
| Designing or restructuring the first 60 seconds / first 10 minutes | `references/03-first-minute-timeline.md` |
| First reward, wow moment, early economy pacing | `references/04-rewards-and-wow.md` |
| Writing tutorial content, any in-game instructional text | `references/05-teaching-without-text.md` (mandatory before writing ANY tutorial text) |
| Tutorial has too many steps, deciding what to teach when, contextual tips | `references/06-one-mechanic-at-a-time.md` |
| Player motivation, goals, stakes, story hook | `references/07-why-and-goals.md` |
| Intro cutscene: whether to add, how to build, how to test | `references/08-cutscenes.md` |
| Guide arrows/beams, camera, highlights, UI reveal, pop-ups, mobile, console, first PvP match | `references/09-arrows-ui-popups-devices.md` |
| Funnels, analytics, playtesting, A/B tests, iterating | `references/10-measurement-and-jimmy-test.md` |
| Writing Luau code for any of the above | `references/11-luau-implementation.md` |
| Full audit of an existing game | `references/12-audit-checklist.md` |
| Genre-specific first-minute design | `references/13-genre-playbooks.md` |
| Exact wording/context of the original talk | `references/source-transcript.md` |

For code, also follow the other Roblox skills when they're installed: `roblox-dev:roblox-security` (remotes), `roblox-dev:roblox-datastores` (saving tutorial flags), `roblox-dev:roblox-ui` (tween/UI), `roblox-dev:roblox-performance` (join lag), `roblox-dev:luau-strict-typing`.

## Facts to get right

These are verified against Roblox documentation and DevForum announcements as of December 2026. Don't contradict them. If the user quotes older advice, correct it.

1. **QPTR is gone.** In June 2026 (the talk says June 15) Roblox removed qualified play-through rate and replaced it with two metrics:
   - **Play-through rate (PTR):** of users who saw the game in Recommended for You on Home, the share who played. This is about packaging: thumbnail, title, icon.
   - **First-play bounce rate:** the share of those new players who left after a short first session. It's reported in two windows: **left within 60 s** and **left between 61 and 180 s**.
   - The old "a play only counts after 3–5 minutes" advice is outdated.
2. **Bounce is a negative signal.** Lower is better. Roblox's docs mark high bounce as reducing Home exposure. "High bounce is fine" is a myth.
3. **The most important Home signals** are PTR, first-play bounce rate, play days per user (D1, D2–7, D8–28) and playtime per user (capped at 60 min/user/day). Intentional co-play days and qualified play sessions per user are "important". Roblox publishes no exact weights.
4. **Only organic Home "Recommended for You" users count**, and bounce only looks at their first session. Ads, sponsors, friends, search and social traffic don't feed these ranking signals.
5. **Signals are per-user averages**, not totals. A small game with engaged users isn't penalised for being small.
6. **"Similar experiences" benchmarks are for comparison only.** They don't affect ranking.
7. **The retention window is 28 days** (extended from 7 days in June 2026). Fix in order: PTR and bounce, then D1, then D2–7, then D8–28. Roblox itself says strong D8–28 is very unlikely when D1 and D2–7 are weak.
8. **Where to find it:** Creator Hub → Analytics → Acquisition → Home Recommendations.
9. **Measurement changed on 12 Oct 2026.** Impressions, clicks and plays from Home, Search and Charts are now recorded more reliably, so counts rose and PTR reads slightly lower. Never compare raw percentages across that date without saying so.
10. **PTR usually dips when impressions grow,** because the game is shown to a wider, less-targeted audience. A PTR drop during growth isn't automatically a problem.
11. **Audience:** about 80% of Roblox users play on mobile (Roblox 2024 annual report; 2026 third-party estimates 80–83%), about 17% on PC and about 3% on console. Roughly a third or more of daily users are under 13. The talk's "almost 40% of verified players are 13" is a mis-speak for "under 13". Design for a distracted child on a cheap phone or tablet, with sound possibly off, who may not read your language.

## Core principles

Apply all of these. Each has a full reference file.

1. **Find when players leave before fixing anything** (`02`).
   - A drop in the first 60 s is almost always performance, loading, or a broken title promise.
   - A drop between 1 and 3 min is onboarding.
   - A good first session but weak D1 or playtime points to the core loop.
   - Never redesign a tutorial before checking join performance on a cheap Android phone. Asylum Life rebuilt its onboarding repeatedly with no effect. Removing gigabytes of unused assets fixed it (D1 7%→11%, average CCU 2,000→8,000; one game's anecdote).
2. **Keep the title's promise in 10 seconds.** The thumbnail, title and icon promise something. By second 10 the player must be doing that exact verb. Bounce rate is a clickbait detector.
3. **Every second of the first minute has a job** (`03`):
   - **0–5 s:** spawn in the world, facing the first goal, close to it. No menu, no logo.
   - **5–10 s:** the core verb from the title, starting with the most fun mechanic.
   - **10–30 s:** the first reward. The promise is delivered.
   - **30–45 s:** a next goal that looks close.
   - **45–60 s:** a gift (reciprocity / taste of premium).
   - **1–2 min:** the player knows the goal and how to grow.
   - **2–5 min:** the core loop repeats and the first upgrade becomes affordable.
   - **End of tutorial:** daily rewards and at most one group prompt.
   - **5–10 min:** contextual tips, with UI appearing as it's needed.
4. **Make the first time louder** (`04`). The first action is boosted: the first swipe cleans more, the first catch gets a banner. Give an early win before any difficulty. The first reward needs 1–2 actions, not 5. The first upgrade must be affordable within 5 minutes.
5. **Don't write it, build it** (`05`).
   - Kids skip text. Many players don't read your language.
   - A corridor teaches direction better than a sentence.
   - Show cause and effect directly. Reuse familiar mechanics (eggs, top-bar buttons), so teaching is almost free.
   - **Never generate paragraph tutorials for in-game text, even when asked to "write a tutorial".** That's the most common AI-made mistake. Produce a non-text design, plus at most a few ≤6-word labels.
6. **One mechanic, one button, one goal** (`06`).
   - Teach the core loop only: get the thing, make money from the thing, work up to more things. Then set the player free.
   - Teach everything else with contextual, trigger-based tips ("if the player does X, teach Y").
   - Don't explain features that are 30+ minutes away.
   - A high completion rate isn't the goal. A player who cares is.
7. **Teach why, not just how** (`07`).
   - The player must be emotionally invested within 90 s.
   - Show the goal within 30–60 s without text: growth in the world, other players' rare items, a visible next zone with a price, a tracker.
   - Keep some mystery (an unexplained "?") so there's a reason to return.
   - Force the sentence "The player does this because ___."
8. **A cutscene is a run-up to the first action, not a movie** (`08`). Use one only if it's short (≤ ~15 s), skippable, sets the why, and ends with the player acting. Devs disagree on this. Treat it as an A/B test, not a rule.
9. **Guide with the world, not with UI** (`09`).
   - Arrows or beams point only to reachable main goals and disappear when the step is done.
   - Point the camera at new things.
   - Highlight only the next correct button.
   - **At most one pop-up on join. Zero is ideal.** People leave on the second pop-up.
   - Daily rewards and shop offers come after onboarding, never mid-round.
   - Test on a phone and on a console. Every audio cue needs a visual. Free the camera and cursor from the first second. Re-equip automatically after death.
10. **Measure tiny steps and iterate one change at a time** (`10`).
    - Log an onboarding funnel on the server: step 1 is "Joined", then every small action.
    - Slice the funnel by device and traffic source.
    - Run the Jimmy test: a 7-year-old on an iPad, dinner is ready, he won't wait.
    - One hypothesis, one change. Check the numbers a day later and roll back if worse.
    - Fix one metric at a time. Until bounce improves, work only on bounce.

## Workflows

Pick the workflow that matches the request. State which one you're running in one line, then do it.

### A. Audit an existing game ("why do players leave", "review my tutorial")

1. **Collect the facts:**
   - Game title, thumbnail/icon description and genre.
   - Bounce rates for both windows, PTR, D1, and the "similar experiences" values.
   - The Engagement new-user first-session retention curve: % still in game at 30 s, 1 min, 5 min.
   - Onboarding funnel data, if it exists.
   - Platform split.
   - Whether there's a cutscene.
   - How many pop-ups appear on join.

   Ask for missing numbers in one compact list. Don't block on them: audit the code and design meanwhile.
2. **Read the code if a repo is present.** Run the static checks in `12-audit-checklist.md`: join-time purchase or group prompts, fixed `task.wait` loading screens, missing funnel logging, camera or mouse locked at join, no re-equip on respawn, long tutorial strings, `wait()` usage, oversized assets. Report file:line evidence.
3. **Classify the drop by time window** using the diagnostic map in `02`. State the most likely cause and the evidence for it.
4. **Walk the first 60 s as Jimmy.** Use the code, any screenshots, or the developer's description. List every "now what?" moment with its timestamp.
5. **Score the game against the checklist in `12`.** Output the top 3 blockers first, each with a concrete fix and the funnel step that will prove it worked.
6. **Propose one next experiment.** One hypothesis, one change, one metric, a check date. Don't propose ten changes at once.

### B. Design a new first minute

1. **Get the inputs:** title or promise, core verb, the most fun mechanic, the progression currency, and the long-term goal. If the user can't finish "The player does this because ___", propose three answers and make them pick one.
2. **Fill in the five-box timeline from `03`.** For each window give: what the player does, what they get, how it's taught without text, and the funnel step that measures it. Add the 1–2, 2–5 and 5–10 minute rows.
3. **Specify the wow moment and how the first time is boosted** (`04`).
4. **Write the contextual-tip trigger table** for everything left out of the first minute (`06`).
5. **Specify the UI reveal order and the pop-up policy** (`09`).
6. **Write the funnel step list** (`10`).
7. **Only then write code, if asked** (`11`).

### C. Implement (write Luau)

Read `11-luau-implementation.md`. Mandatory rules:
- Funnel logging and reward granting are server-authoritative.
- Tutorial progress is saved, so returning players never repeat it.
- The tip and pop-up queues show one item at a time.
- Use `task.*`, not `wait`/`spawn`/`delay`.
- Use `--!strict`.
- Validate every remote.
- Default safely when ConfigService or the DataStore fails.

### D. Fix one metric

- **High bounce in the <60 s window:** performance/join → promise match → spawn and first 10 s.
- **High bounce in the 61–180 s window:** tutorial overload, text, impossible steps, no reward, unclear goal.
- **Low PTR:** this is packaging (thumbnail/title), not the first minute. Say so and don't touch the tutorial for it.
- **Good bounce, bad D1:** the "why" and goals (`07`), the mystery hook, a reason to return tomorrow, and the core loop. The first minute still matters: D1 is shaped largely by the tutorial.

## Hard rules

Breaking any of these is a bug. Call it out when you see it in the user's game or plans.

- No unskippable intro. No logo or loading screen that sits there after assets are ready.
- No shop, purchase prompt, starter-pack offer or "join the group" prompt in the first 30 s or during the tutorial. The group prompt may only come at the end of onboarding.
- Never more than one pop-up queued on join.
- No paragraphs of tutorial text. No tiny hint text in a screen corner. Keep labels at ≤6 words, centred near the action.
- Never require something the player can't do yet: buying with too little money, standing still while a step finishes, or an arrow to an occupied or unreachable target.
- The first upgrade must cost what the player can earn in ≤5 minutes. The first reward must take at most 1–2 actions.
- No jump-scares, loud sudden sounds or deaths in the first 5–10 s, unless the game is horror and the title promises exactly that. Even then, not on spawn.
- New players must not land in an arena full of veterans. Use bots for the first match, new-player servers or matchmaking.
- Never auto-skip saving tutorial progress. Returning players must not see the tutorial again.
- Every sound cue needs a visual cue too. Mobile and console get first-class input and UI.
- Don't explain rebirth, skill trees or anything else 30+ minutes away during onboarding.
- Never present the talk's single-game numbers (15%→7%, 96/93/68 retention, 21%→15%) as universal benchmarks. They are reference points.
- Never invent Roblox stats, API names or dates. If unsure, say so and point to the docs page.

## Numbers cheat sheet

| Item | Target / rule | Source quality |
|---|---|---|
| Bounce windows | ≤60 s and 61–180 s | Official |
| Spawn to core verb | ≤10 s | Talk (designer rule) |
| First reward | before 30 s, 1–2 actions | Talk |
| Goal visible | 30–60 s | Talk |
| Emotional hook | within 90 s, first 90 s friction-free | Talk |
| First upgrade affordable | ≤5 min | Talk |
| Contextual tips start | ~5–10 min, on triggers | Talk + Roblox onboarding docs |
| Pop-ups on join | 0 ideal, 1 max | Talk |
| One overloaded daily-reward pop-up | ≈ −7% players (one funnel estimate) | Anecdote |
| Progress bar after tutorial | start at 25–30% (endowed progress effect) | Talk + research |
| Cutscene | ≤ ~15 s, skippable, ends in an action | Talk (disputed) |
| Draw calls / triangles in busy scenes | < 1,000 / < 1,000,000 on baseline device | Official perf docs |
| Test device | Samsung Galaxy A04/A05-class Android, sound off, fresh account | Talk |
| Experiments duration | 14–60 days | Official |
| Speaker's first-session retention | 96% @30 s, 93% @1 min, 68% @5 min | One game |
| Weak first-session retention seen | 20–30% left at 5 min | Anecdote |

## How to respond to the developer

- Be direct. Lead with the single biggest problem and its fix. Don't open with praise.
- Every recommendation names:
  - what to change,
  - why (one line, with the principle),
  - how to verify it (the funnel step or metric, and when to check).
- When numbers are missing, give the diagnosis tree and say which number would decide it. Don't guess a cause and present it as fact.
- When devs disagree on a topic (cutscenes, repeating the same tutorial action twice, darkening the screen), give the default from the reference file and the condition for deviating. Offer an A/B test.
- When the user asks for "a tutorial", give a step table (time | player action | teaching method without text | reward | funnel step), not prose.
- Keep code server-authoritative, strict-typed and production-safe. Mention what the user must create in Studio or Creator Hub themselves: config keys, experiments, funnel naming, phone tests. You can't playtest in Studio. Say so, and give them the exact test to run.
