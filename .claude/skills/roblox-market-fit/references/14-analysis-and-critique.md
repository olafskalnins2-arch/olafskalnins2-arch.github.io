# 14 — Analysis and Critique Procedure

This file is the operating procedure for Phases 1–3 of `roblox-market-fit`. Follow it in order. Do not skip Part A because the user "already told you what the game is". The user's description is a claim. The code and the evidence are the facts.

---

## Part A — Analyze (read-only)

### A1. Find what the game actually is

Search the repo for code first. Glob `**/*.luau`, `**/*.lua`, `default.project.json`, `*.rbxlx`.

- **No readable code:** state it in one line, ask for a Rojo/Argon export or a `.rbxlx`, and continue with the user's description and screenshots. Every claim about the game then carries `[user]`.
- **Code exists:** extract the following. Tag each item with `path:line`.

| Item | Where to look | Why it matters for market fit |
|---|---|---|
| Fantasy | Map/zone names, item tables, UI text, role names, NPC dialogue | The thing players search for and click on |
| Core verb | The reward handler that fires most per session; input bindings; tools | What the first 10 seconds must show; what the thumbnail action should be |
| Setting/theme | Workspace folders, asset names, lighting, skybox, music ids | Where a setting twist could live |
| Stakes/threat | Enemy, timer, fail or lose states | Where a stakes twist could live |
| Social structure | Teams, roles, trading, co-op/versus, chat features | Where a social twist could live |
| Audience signals | Text tone and reading level, difficulty, monetization style, age-gated features | Whether metadata tone and age rating fit |
| Template signatures | Folder/script names like `Kit`, `Template`, `Uncopylocked`, `Credits`, default `Part`/`Model` names, free-model virus-scanner leftovers, item tables identical to public kits, comments crediting kit makers | Non-uniqueness risk (`07`) |
| First 10 seconds | Spawn location, join flow, first prompt, first UI | Promise test |
| Instrumentation | `AnalyticsService` calls, funnels, custom events, `ConfigService` | Whether a relaunch can be measured |

Commands that help:

```
grep -rniE "template|uncopylocked|kit|credits|free ?model" --include=*.lua* .
grep -rn "AnalyticsService" --include=*.lua* .
grep -rn "ConfigService" --include=*.lua* .
```

A grep hit is a lead, not a verdict. Open the file before calling something a template.

### A2. Gather the packaging (not in the repo)

Ask for:
- the title;
- the description;
- the genre and subgenre;
- the maturity / content rating;
- all thumbnails (images or screenshots);
- the icon;
- whether thumbnail personalization is on;
- the last time each of these changed.

### A3. Gather market evidence

Send **one** compact request. Skip anything already provided:

```
To judge your market I need (rough is fine):
1. Screenshots of Roblox search for: "<keyword 1>", "<keyword 2>", and "<keyword 1>" in quotes.
2. Top 5–10 games for this fantasy: name, active players now, visits, created date, last updated, thumbnail screenshot.
3. Your last 28 days: Home impressions, PTR, first-play bounce, D1, D7, avg playtime, top acquisition sources.
4. In one sentence: what makes your game different from #1 on that list?
```

Then **continue** without waiting. Produce a provisional analysis and mark what's unknown. If the session has web tools, search for public information on the fantasy (videos, trend articles, third-party trackers). Mark those results `[web]` and treat them as weaker than the user's screenshots.

### A4. Classify phase and ocean

Use `01` and `02`.

| Evidence pattern | Phase | Ocean |
|---|---|---|
| 0–2 games, newest weeks old, video interest rising | Intro / first-to-market | Blue (demand unproven unless video/search interest exists) |
| Leader growing, several new near-copies per week | Growth | Turning red |
| Many near-identical titles and thumbnails, CCU concentrated in 1–3 games, the long tail tiny | Saturation | Red |
| Leaders declining, new entrants all twists | Decline / mutation | Red, with purple pockets |
| Clear demand (searches, videos, popular leader) but the top games are old, unpolished, broken on mobile, or rarely updated | Any | Purple |

Give a confidence level: **High** (user screenshots plus competitor data), **Medium** (partial data), or **Low** (inferred only).

### A5. Static checks

Run the checks in `12-audit-checklist.md`:
- template signatures;
- the promise chain (title → thumbnail → hook → first 10 s → loop);
- metadata compliance;
- measurement readiness.

### A6. Output: Game Profile + Market Snapshot

```
## Game Profile
Fantasy: <one line> [tag]
Core verb / loop: <verb → reward → upgrade> [code path:line]
Setting / stakes / social: <...>
Audience (intended vs signalled): <...>
First 10 seconds: <what a new player sees and does> [code]
Packaging now: title "<...>", genre <...>, rating <...>, thumbnails <n, described>, icon <described> [user]
Template/clone signals: <none | list with path:line>
Instrumentation: <what exists / missing>

## Market Snapshot  (confidence: High/Medium/Low)
Keywords: <...>
Competitors: (table from 13 — name | active | visits | created | updated | title pattern | thumbnail pattern | twist | execution notes)
Demand: <evidence>
Supply/saturation: <evidence>
Execution gap: <evidence>
Phase: <...>   Ocean: <blue/red/purple>
Unknowns: <list + what would resolve each>
```

---

## Part B — Critique

### B1. Verdict first

Use one paragraph. Name the single biggest reason players don't find or pick the game, and give the evidence. Examples of the right register:

- "This is an unmodified tycoon kit in a red ocean. 14 of the 20 search results for 'tycoon' share your title pattern and the same coin-pile thumbnail. Roblox deprioritizes near-duplicates, and players can't tell you apart. No thumbnail fixes that. The game needs a twist first." `[user screenshots]` `[code: ServerScriptService/TycoonKit/Credits.lua:1]`
- "Demand is real and the leaders are weak (purple), but your thumbnail is a wide shot of an empty map. On a phone it reads as nothing. Your PTR of 1.1% (Home) is the bottleneck, and your D1 is fine."

Wrong register: "Great concept with some room to improve!"

### B2. Positioning line

Write: "For **[audience]** who want **[fantasy/job]**, **[game]** is the **[category]** that **[difference]**, unlike **[alternatives]**."

- If **[difference]** is empty, cosmetic ("better graphics", "more pets"), or not visible in packaging, that's finding #1.
- If **[audience]** is "everyone", that's a finding too.

### B3. The four tests

1. **One-glance test.** Describe the thumbnail and title side by side with the top 3 competitors' thumbnails and titles.
   - Could a player on a phone tell them apart within ~1 second?
   - Is the fantasy readable?
   - Is the twist visible?
   - Is the text, if any, legible at phone tile size?
2. **Promise test.** Compare title → thumbnail → description hook → first 10 s → core loop. List every break. A twist in metadata that isn't in the first 10 s is a Blocker: it breaks the promise and risks the misleading-metadata rule.
3. **Uniqueness test.** Is the game (title, thumbnail, description, place) close to existing games? Check template signatures. Is there an honest, differentiated value?
4. **Demand test.** Is there evidence players want this fantasy now: leader CCU, search results, video interest, passionate fan base? Cole's checklist (speaker anecdote): clickable, relatable, or a passionate fan base.

### B3b. Pre-build, readability and friction tests

Run these when the user is choosing an idea, the game is pre-launch, or PTR is fine but players bounce or churn:

5. **Signal test** (`15`). Is there off-platform demand (Steam, web portals, videos) that transfers to Roblox (mobile, short sessions, the age mix)? Which fantasy × genre cell is empty?
6. **Readability test** (`16`). Output the Mechanic Inventory table. Every system that works differently from the Roblox convention without being the twist is a finding.
7. **Friction test** (`17`). Output the Friction Log for the 5–10 most frequent actions. Rank by frequency × cost. One-at-a-time buying for a frequent upgrade is Major.
8. **Identity test** (`18`). Name the base loop, the borrowed systems and the one fresh element. Would a player say "this is just X"?

The speaker behind these tests claims to "know with certainty". Never repeat that claim. These tests raise the odds; they don't guarantee a hit.

### B4. Diagnose from metrics (if given)

| Pattern | Likely cause | Go to |
|---|---|---|
| Very low Home impressions | Ineligible (no custom thumbnail), non-unique, wrong genre or rating, weak retention signals | `05`, `07`, `08` |
| Impressions OK, PTR low vs similar games | Packaging, or market saturation (looks like 10 others) | `04`, `05` |
| PTR good, first-play bounce high | Promise mismatch or a bad first minute | promise test; `roblox-first-minute` |
| PTR and bounce good, D1/D7 weak | Core loop / progression | `roblox-core-loop` |
| Search traffic tiny | Title and hook lack the words players use; ranking needs engagement | `05` |
| PTR dropped right after impressions grew | Normal dilution: wider audience | `08` |

Don't compare PTR across Oct 12 2026: measurement changed and PTR reads lower afterwards.

### B5. Finding format

```
F<n>. <one-line finding>  [Blocker|Major|Minor]
   Evidence: <path:line | user screenshot | metric | [speaker anecdote] | needs data>
   Hurts: <impressions | PTR | bounce | D1 | search>
   Principle: <ref file + rule>
```

Severity:
- **Blocker:** a rule violation (IP, misleading metadata, no custom thumbnail), or a straight clone in a red ocean.
- **Major:** a strong PTR or bounce effect.
- **Minor:** polish.

### B6. Score and top 3

Score /100 with the rubric in `12`. List the top 3 failures by expected impact. Then correct the user's wrong assumptions in one or two lines each.

Common wrong assumptions:
- **"It's trending, so it will work."** Trending means supply is arriving. Ask which phase you're in.
- **"A better thumbnail fixes it."** Not if the game is identical underneath. The twist comes first.
- **"Blue ocean is always better."** No demand means no players.
- **"I'll just rename it."** A rename isn't a mutation (`04`).
- **"Ads will fix discovery."** Ads buy impressions. If PTR and bounce are bad, you pay to show players a game they don't pick or don't stay in.

---

## Part C — Change plan

### C1. Decide the strategy first

Pick one and justify it with the evidence:

| Situation | Strategy |
|---|---|
| Blue, demand proven | Stay; sharpen packaging; ship fast before clones arrive; plan the next mutation |
| Blue, demand unproven | Validate cheaply (prototype, packaging test) before building more |
| Red, game is a near-clone | Mutate (`04`); if the code is a template, consider a new game |
| Red, game already has a real twist | Make the twist visible in packaging and the first 10 s |
| Purple | Out-execute on the visible gaps (mobile, polish, onboarding, updates) and show it in packaging |
| Underserved audience found | Reposition audience (`06`) |
| Dying/declining market | Mutate into an adjacent fantasy, or start over (`09`) |

### C2. Twist options

Generate 5–10 twists with `04`'s method, then score them (`13` rubric) on:
- demand retained;
- differentiation;
- one-glance clarity;
- feasibility with the existing code;
- fit with the core loop.

Show the top 3–5 and recommend one. For the recommended twist, list the exact gameplay changes it needs, with file paths.

### C3. Plan items

Order:
1. Compliance blockers.
2. Strategy decision.
3. Twist.
4. Gameplay for the twist.
5. Title.
6. Description.
7. Thumbnails and icon.
8. First-10-seconds alignment.
9. Relaunch sequence.
10. Measurement.

Use the item format in SKILL.md.

- **Title:** give 5 options and a pick. Each states the fantasy word and the twist word. Each has been checked against the competitor list for duplicates. Readable on a phone. No version text.
- **Description:** the hook (≤160 characters) contains the title, the core genre, and the most unique feature. The body says what you do, what's different, and controls. No keyword repetition.
- **Thumbnails:** up to 5 briefs, each a different hypothesis (twist-forward, character-emotion, action, social, scale). Keep the current best thumbnail in the set.
- **Icon:** one brief, readable at small size, consistent with the thumbnails.
- **Relaunch:** gameplay first, then metadata, then a 7-day personalization window, then a read.
- **Measurement:** baseline numbers, the date of each change, and the read dates.

### C4. Close

Totals: number of items, which items are copy-only, which need art, which need code. Then the approval line from SKILL.md. Stop.

---

## Quality bar for the whole response

- Every claim is tagged. No invented CCU, stats, or "games like X did Y" unless the user supplied it or it's a labelled speaker anecdote.
- If the honest answer is "this game cannot win this market; start a new one with your loop in fantasy Y", say it in the verdict. Don't bury it in item 7.
- Keep it short. Tables over paragraphs. The user reads the verdict, the top 3, and the plan numbers.
