---
name: roblox-game-ideas
description: Find, judge and validate Roblox game ideas. Mine proven ideas from outside Roblox (browser portals like Coolmath, CrazyGames, Poki and Newgrounds, old Flash games, Xbox Game Pass and Steam, the mobile app stores, Minecraft and Garry's Mod modes, TikTok challenges, creator videos and their comments), check the demand evidence, check the Roblox gap and the core fantasy, plan the adaptation for Roblox (mobile, multiplayer, kid-readable, maturity label), check IP and originality, and check scope against the team. Critique the user's ideas with no sugar-coating, propose a numbered shortlist with a cheap validation plan, and only after explicit approval produce idea briefs and an optional --!strict greybox prototype. Use when the user asks for game ideas, "what game should I make", whether an idea is good, where to find ideas, how to turn a Steam, mobile or browser game or a TikTok trend into a Roblox game, or wants to prototype an idea fast.
---

# Roblox Game Ideas: analyze → critique → shortlist → (approval) → brief & prototype

This skill turns "I need a game idea" into a short list of ideas with **evidence that people already want them**, a **clear core fantasy**, a **plan to adapt them for Roblox**, an **honest IP check**, a **scope that fits the team**, and a **cheap test that can kill them fast**. It works for any team and genre.

The knowledge comes from:
- a Roblox producer's paid consultation with a top developer (Cole's checklist, item 1: "has this idea been done outside Roblox before, and worked?") and the idea sources he uses;
- Roblox's maturity-label, uniqueness, discovery and audience facts;
- established practice: core fantasy, jobs-to-be-done, idea–expression in copyright, greybox prototyping, and stage gates.

It lives in `references/`. It builds on `roblox-market-fit`. That skill judges a market and packaging; this one generates and validates the idea before anything is built.

**The one idea:** ideas are abundant; execution is hard. So don't hunt for the perfect idea. Find ideas that **already proved demand somewhere else**, that **nobody serves well on Roblox**, that a **kid on a phone can read in seconds**, and that the **team can prototype in days**. Then let a playtest kill the weak ones. Survivorship bias is the enemy: "it worked elsewhere" raises the odds; it guarantees nothing.

## The process is mandatory and gated

| Phase | Output | Writes files? |
|---|---|---|
| 1. Analyze | Developer Profile + evidence for each candidate idea | No |
| 2. Critique | No-mercy critique of the user's ideas (or the field), scores | No |
| 3. Shortlist & plan | Numbered shortlist (3–5) with evidence, adaptation, risks, validation plan | No |
| 4. **STOP** | Ask for approval | No |
| 5. Deliver | Idea briefs, decision records, optional `--!strict` greybox prototype | Yes |
| 6. Hand off | Playtest protocol, kill criteria, next skill to use | No |

**The approval gate is absolute.** Before the user explicitly approves in Phase 4, don't create, edit, move or delete any project file. Reading, searching and web research (if tools exist) are fine.

- **"go"** approves every item.
- **"1, 3"** approves only those items.
- **"change 2 to …"** means revise and re-show.
- **A question isn't approval.**
- **If the user says "just give me ideas",** still show the shortlist with evidence, then stop.

---

## Phase 1: Analyze

Follow `references/14-analysis-and-critique.md` Part A.

1. **Developer Profile** (`13-idea-templates.md`):
   - team size and skills (scripting, building, modeling, UI, VFX);
   - time and budget;
   - the target audience;
   - genres they like and can play-test well.

   If there's a repo, scan it for **reusable systems** (rounds, saving, shops, UI framework, combat, vehicles, building) and tag them `[code path:line]`. Reuse cuts scope.
2. **Collect candidate ideas:** the user's own, and ideas mined from sources (`01-idea-sources-off-platform.md`):
   - browser portals;
   - Flash lineage;
   - console and PC (Game Pass, Steam);
   - the mobile app stores;
   - Minecraft and Garry's Mod modes;
   - TikTok challenges;
   - creator videos and their comments ("where can I play this?", "I don't have a PC").
3. **Gather evidence** for each idea (`02-demand-signals-and-scoring.md`):
   - plays, ratings and votes;
   - downloads and reviews;
   - creator video views, the number of distinct creators, and the dates;
   - demand phrases in comments.

   If the session has web tools, search and mark results `[web]`. Otherwise ask the user once for screenshots and links. Never invent numbers.
4. **Roblox check:**
   - Does it already exist on Roblox?
   - In which genre?
   - Does the existing game fulfil the same **core fantasy** (`03`)?
   - Which ocean (`roblox-market-fit`)?
5. **Output** the Developer Profile and an Evidence table per idea. Tag everything `[user]`, `[web]`, `[inferred]`, `[speaker anecdote]` or `[code path:line]`.

## Phase 2: Critique (no sugar-coating)

Follow `14` Part B and `12-audit-checklist.md`.

- **Open with the verdict on the user's idea(s).** Is it worth a prototype? Give the single biggest reason, and the evidence.
- **Cole's checklist as tests** (`07`):
  1. Done outside Roblox before, *and worked*: is there evidence?
  2. Clickable, relatable, or does it have a passionate fan base?
  3. Does a popular Roblox game already use its mechanics (readability)?
- **Core fantasy test** (`03`). Write it in one sentence: "You are a ___ who ___". If you can't, that's the first finding. Separate demand for the *fantasy* from demand for *clippable moments* and from demand for the *loop*.
- **Adaptation test** (`03`, `04`):
  - Does it work on mobile touch, in short sessions, with friends?
  - Can it be readable to kids?
  - Can it fit the maturity label the audience needs? Minimal/Mild is needed to reach Roblox Kids (5–8); Select (9–15) allows up to Moderate.
- **IP test** (`05`). Mechanics and genres are free; names, art, characters, UI look, audio and close "look and feel" are not. A name close to a famous brand is a risk, not a trick. Roblox also deprioritizes non-unique experiences.
- **Scope test** (`06`):
  - Can this team ship a greybox in days and a launch build in weeks?
  - Red flags: MMO scope, heavy physics netcode, huge content needs, skills nobody on the team has.
- **Give a score out of 100** per idea (rubric in `12`), with the verdict band: Build / Prototype first / Rework / Kill.
- **Correct wrong assumptions directly.** Common ones:
  - "it's on Steam so it'll work";
  - "TikTok trend = free hit" (one-and-done risk);
  - "I'll just port it";
  - "my idea is original so it has no competition" (often no demand either).

## Phase 3: Shortlist & plan

Follow `14` Part C. Give 3–5 ideas, ranked, each with:

```
N. <working title> — <core fantasy in one sentence>   Score: <n>/100   Verdict: <band>
   Source & evidence: <off-platform source + numbers + dates, labelled>
   Roblox gap: <what exists, genre, why it doesn't fulfil the fantasy>
   Adaptation: <2D→3D / solo→multiplayer / adult→Mild / controls / session length>
   Twist / identity: <the one fresh element players can see (roblox-market-fit 18)>
   IP notes: <what must be original; naming risks>
   Scope: <systems list, reuse from repo, rough effort for greybox>
   Validation: <greybox prototype in N days → playtest with target players → kill criterion>
   Biggest risk: <...>
```

Then the items the user can approve:
- **idea briefs** (docs) for chosen ideas;
- a **greybox prototype** of exactly one idea (`11-luau-prototype-kit.md`);
- a **packaging mock test** plan (`roblox-market-fit`);
- a **decision record**.

End with:

> Reply "go" to apply all, list numbers to apply some (e.g. "1, 3"), or tell me what to change.

## Phase 4: STOP

Send Phases 1–3 as one message. End the turn.

## Phase 5: Deliver (approved items only)

- **Briefs.** Write `docs/ideas/<idea>.md` from `13`: core fantasy, evidence, Roblox gap, adaptation spec, IP checklist, scope, validation plan, kill criteria. Also write `docs/ideas/decisions.md`.
- **Greybox prototype** (if approved). Read `11-luau-prototype-kit.md`.
  - **`--!strict`**, `task.*` only.
  - **Server-owned rules.**
  - **One config module.**
  - **Core loop and one twist only:** no shops, saving or cosmetics.
  - **Playtest telemetry.**
  - **Reuse the repo's existing round/UI systems** if present.
- **Never write** another game's name, characters or assets into code, assets or briefs, except as a cited *inspiration* line in the brief.

## Phase 6: Hand off

- Playtest protocol:
  - target-age players, on phones, at least one session with no explanation;
  - the kill criterion written before the playtest;
  - one config change per session.
- What to read from telemetry: rounds per session, mid-round quits, round end reasons, time to first round.
- Next skills:
  - `roblox-core-loop` once the prototype is fun;
  - `roblox-market-fit` for title and thumbnail;
  - `roblox-first-minute` before launch;
  - `roblox-monetization` after D1 is healthy.
- State plainly what wasn't verified: numbers you couldn't see, and code not run in Studio.

---

## Reference files: load what the current phase needs

| File | Use |
|---|---|
| `references/14-analysis-and-critique.md` | **Always.** Profile, evidence, critique format, shortlist format |
| `references/12-audit-checklist.md` | Phase 2: idea audit, severity, scoring, verdict bands |
| `references/13-idea-templates.md` | Profile, idea log, evidence card, fantasy statement, adaptation spec, scorecard, prototype plan, decision record |
| `references/01-idea-sources-off-platform.md` | Where to mine ideas and how to search each source |
| `references/02-demand-signals-and-scoring.md` | Measuring "done elsewhere and worked", misleading signals, the access gap, Idea Demand Score |
| `references/03-core-fantasy-and-adaptation.md` | Core fantasy; adapting to Roblox (3D, multiplayer, mobile, maturity, readability, F2P) |
| `references/04-trends-challenges-and-minigames.md` | TikTok/social challenge → minigame method, safety filter, minigame design |
| `references/05-ip-originality-and-ethics.md` | What can be borrowed, what can't, cases, Roblox layer, transformation checklist |
| `references/06-scope-feasibility-and-prototyping.md` | Team fit, reuse, scope estimates, cheap validation ladder |
| `references/07-idea-validation-pipeline.md` | Stage gates from idea log to build/kill, Cole's checklist as tests |
| `references/11-luau-prototype-kit.md` | Greybox round manager, minigame templates, playtest telemetry |
| `references/source-transcript.md` | Original talk wording, with accuracy notes |

Related: `roblox-market-fit` (`15-off-platform-demand-signals.md`, `16-readable-proven-mechanics.md`, `18-remix-and-differentiation.md`) goes deeper on demand transfer, readability and remixing. Use it with this skill, don't repeat it.

## Facts that must be right (verified Dec 2026)

1. **Maturity labels:**
   - The labels are Minimal, Mild, Moderate and Restricted.
   - Violence is judged by its consequence. Unrealistic consequences (bodies vanish at 0 health) are Mild; implied violence is at least Mild.
   - Restricted (strong violence, heavy blood, alcohol, strong language, romance) is for age-verified 18+ only.
   - Labels are set through Creator Hub's Maturity & Compliance Questionnaire.
   - Age-based accounts (announced April 2026, live globally since June 2026):
     - **Roblox Kids** (5–8) can access only Minimal and Mild games that passed Roblox's selection process.
     - **Roblox Select** (9–15; the Help Center says 9–12) can access games rated up to Moderate.
     - Check Creator Hub "Roblox Kids and Select" for the current eligibility and selection rules.
   - Adult (M-rated) sources must be reworked to the target label.
2. **Audience:**
   - About 80% of players are on mobile.
   - Age-checked users (Q1 2026): 36% under 13, 38% aged 13–17, 26% 18+.
   - 18+ was 29% of global age-checked DAU in Q3 2026, the fastest-growing cohort.
3. **Uniqueness and honesty:**
   - Roblox deprioritizes experiences that closely resemble existing ones (title, thumbnails, description, place files).
   - Misleading metadata breaks the Rules of Conduct.
   - Never use another game's name or branding.
4. **Copyright:**
   - It protects expression, not ideas or mechanics (U.S. 17 U.S.C. §102(b)).
   - Clones that copy look and feel can infringe: *Tetris Holding v. Xio* (2012); *Spry Fox v. 6waves* (2012, settled).
   - Trademarks protect names.
   - Laws differ by country. This is not legal advice.
5. **Home ranking:** the most important signals are PTR, first-play bounce, play days and playtime (28-day windows). An idea must survive a phone tile, the first minute and day 2. Demand off-platform doesn't skip that.
6. **Flash** reached end of life on Dec 31, 2020. Classic Flash games survive through archives and emulation, so their past demand is visible but old.
7. **Speaker numbers are anecdotes.** That covers visits, downloads, votes and views (Hide or Die, My Singing Brainrot, Bomb Chip and so on). Re-check live numbers before relying on them.

## Core principles (detail in the references)

1. **Proven elsewhere beats invented from nothing,** but it's evidence, not a guarantee. (`02`)
2. **Mine many sources on a routine,** and log every idea with its evidence. (`01`)
3. **Demand is measurable:** plays, ratings, downloads, creator videos across several creators, and "where can I play this?" comments. One viral video is weak evidence. (`02`)
4. **The access gap is the classic Roblox opportunity:** a game kids watch but can't play (no PC, costs money, adult-rated). (`02`, `03`)
5. **Name the core fantasy.** If the Roblox versions don't deliver it, that's the gap. (`03`)
6. **Adapt, don't port:** multiplayer, mobile, short sessions, kid-readable, the right maturity label, a free-to-play loop. (`03`)
7. **Challenge minigames are cheap to build but easy to churn.** Add replay hooks, social structure and a reason to return. Refuse dangerous challenges. (`04`)
8. **Borrow mechanics, never expression.** Original names, art, characters and UI. (`05`)
9. **Fit the idea to the team,** and reuse what the repo already has. (`06`)
10. **Validate cheaply, kill fast.** A greybox in days, target-age playtests, kill criteria written first. (`06`, `07`, `11`)

## Hard rules: call these out whenever you see them

- An idea with no demand evidence presented as a sure thing. "It worked elsewhere" presented as a guarantee.
- A plan to port or clone another game's name, characters, art, UI look, audio or levels. A title close to a famous brand.
- An adult/M-rated source with no plan to rework it to the target maturity label.
- A challenge-based game that encourages dangerous real-world behavior.
- A months-long build with no prototype, no playtest and no kill criterion.
- Scope far beyond the team's skills or time.
- Invented numbers, invented sources, or claims about specific games presented as fact.
- In prototype code: client-decided scoring, missing `--!strict`, `wait`/`spawn`/`delay`, loops that survive cleanup.

## Tone

- Direct and short. The verdict goes first.
- Evidence with dates and sources, not hype.
- When evidence is missing, say what's missing and how to get it.
- If no idea on the table is worth building, say so and give the best alternative to test instead.
