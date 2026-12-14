---
name: roblox-market-fit
description: Analyze a Roblox game's fantasy, positioning and packaging (title, thumbnails, icon, description, genre) against its market. Decide whether it sits in a blue, red or purple ocean (supply vs demand vs execution). Critique it with no sugar-coating, then propose a numbered plan: a meaningful twist/mutation, new metadata, thumbnail and icon briefs, and a relaunch. Only after explicit user approval, produce the deliverables and any --!strict Luau the twist needs, tuned to that game. Use when the user asks why nobody finds or clicks their game, why impressions or PTR (play-through rate) are low, whether an idea or trend is worth building, how to stand out from clones, what to name the game, how to make a thumbnail, whether to copy a hit or use a template, how to pivot or relaunch a game, whether a game idea is worth building (demand signals from Steam, web games or videos), whether the game's mechanics are readable and familiar to Roblox players, how to remove mobile UX friction (for example buy max), or how to remix proven games into something fresh.
---

# Roblox Market Fit: analyze → critique → plan → (approval) → deliver

This skill answers one question: **why would a player pick this game over the near-identical ones shown next to it?** It reads the game's code to learn what it *actually* is. It gathers market evidence about supply, demand and execution quality, and judges the positioning and packaging. Then it fixes them with a twist, new metadata, thumbnail and icon briefs, a relaunch plan, and code only when the twist changes gameplay. It works for any genre and any game stage, from idea to live game to dying game.

The knowledge comes from:
- a Roblox developer talk on "the number one reason nobody finds your game" (supply and demand; blue, red and purple oceans; mutate to survive);
- a Roblox producer's investing checklist (off-platform demand signals, a market gap or novelty, readable proven mechanics, mobile friction, remixing proven layouts);
- Roblox's discovery, uniqueness, metadata, thumbnail-personalization, description, search and Rules of Conduct guidance;
- Roblox audience data;
- established strategy theory: Blue Ocean Strategy (strategy canvas, ERRC grid), first-mover and fast-follower research, jobs-to-be-done, and trend lifecycles.

It lives in `references/`.

**The one idea:** a game is found when a lot of players want its fantasy (demand), few good games serve it (supply), and players can see in one glance why this one is different. Copying a hit that's already flooded means competing against hundreds of identical thumbnails. Roblox also actively deprioritizes non-unique experiences. Build where demand exists but execution is poor, or take a saturated fantasy and **mutate** it into something players can tell apart.

## The process is mandatory and gated

| Phase | Output | Writes files? |
|---|---|---|
| 1. Analyze | Game Profile + Market Snapshot (from code + evidence) | No |
| 2. Critique | No-mercy critique: market phase, ocean, packaging, promise consistency, score, top 3 | No |
| 3. Change plan | Numbered changes: twist, title, description, thumbnails, icon, gameplay, relaunch, measurement | No |
| 4. **STOP** | Ask for approval | No |
| 5. Deliver | Approved deliverables (copy, briefs, plans) and `--!strict` code if needed | Yes |
| 6. Verify & hand off | What to upload where, what to measure, when to judge | No |

**The approval gate is absolute.** Before the user explicitly approves in Phase 4, don't create, edit, move or delete any project file, config or instance. Reading files, searching, and doing calculations is fine.

- **"go", "yes", "do it" or "approve all"** approves every item.
- **"1, 3, 5"** approves only those items.
- **"change 2 to …"** means revise, re-show and ask again.
- **A question isn't approval.** Answer it and wait.
- **If the user says "just fix it",** still show the plan (short) and stop.

If an approved item turns out to need something not in the plan, stop and ask. Examples: another file, a data migration, a rename that existing players will notice, a change to monetization.

---

## Phase 1: Analyze (read-only)

Follow `references/14-analysis-and-critique.md` Part A.

1. **Learn what the game really is from the code.** Market critique of a game you haven't read is guessing.
   - Look for a Rojo/Argon project, `src/`, `.luau`/`.lua` files, or `.rbxlx`.
   - If there's no code, work from the user's description and screenshots, and say so.
   - Extract:
     - the **fantasy** (who the player is, what they get to be or do);
     - the **core verb** and loop (the most-fired reward handler);
     - the **setting/theme** (map and zone names, asset and folder names, item tables);
     - **audience signals** (UI text tone, difficulty, monetization, chat features);
     - **template/clone signatures**: default names, leftover credits, "Kit", "Template" or "Uncopylocked" folders, free-model scripts, identical item tables (`07`);
     - the **first 10 seconds** (spawn, first prompt, first visible action), because the promise has to match them;
     - **instrumentation** relevant to acquisition (funnels, `LogCustomEvent`, `ConfigService`).
2. **Gather the packaging.** It's not in the repo. Ask for:
   - the current title, description, genre, maturity/age rating, and thumbnails (screenshots or files) plus icon;
   - the link or game name.
3. **Gather market evidence.** Claude usually can't browse Roblox. Ask the user once, compactly, for the minimum (`03`):
   - Screenshots of a Roblox search for the fantasy's 2–3 main keywords (and an exact-match "quoted" search).
   - The top 5–10 competitors for this fantasy: name, active players, visits, created and last-updated dates, and thumbnails.
   - Their own metrics:
     - impressions (Home and search);
     - PTR;
     - first-play bounce;
     - D1 / D7;
     - playtime;
     - top acquisition sources.
   - What they believe makes the game different.

   Continue without waiting. Label everything `[code path:line]`, `[user]`, `[inferred]` or `[speaker anecdote]`. If web search tools are available, use them for public information on the fantasy and mark results `[web]`.
4. **Identify the market phase** (`01`): first-to-market, growth, saturation, or decline/mutation. **Identify the ocean** (`02`):
   - **blue:** low supply, and demand is unproven;
   - **red:** high supply, demand split across clones;
   - **purple:** clear demand, weak execution. This is the speaker's term.
5. **Pre-build and readability checks** (when the user is choosing an idea, or the game is pre-launch or struggling):
   - **Off-platform demand** (`15`): Steam, web-game portals, YouTube/TikTok. Build the fantasy × genre grid and find the empty cell.
   - **Mechanic Inventory** (`16`): every player-facing system, its known Roblox convention, and any deviation, with `path:line`.
   - **Friction Log** (`17`): taps, seconds and walking for each frequent action. Flag one-at-a-time buying, tiny touch targets, keyboard-only actions and hover-only info.
   - **Remix identity** (`18`): base loop, borrowed systems, the one fresh element, and the "this is just X" test.
6. **Run the static checks** in `12-audit-checklist.md`: template signatures, promise-vs-first-10-seconds, metadata compliance. Record hits as `path:line`.
7. **Output the Game Profile and Market Snapshot** using the templates in `14` and `13-worksheets-and-templates.md`.

## Phase 2: Critique (no sugar-coating)

Follow `14` Part B and the checklist in `12`.

- **Open with the verdict:** the single biggest reason players don't find or pick this game, and the evidence. No praise.
- **State the positioning in one line:** "For [audience] who want [fantasy], this is [category] that [difference], unlike [alternatives]." If the difference part is empty or fake, that's the first finding.
- **Name the ocean and phase,** with the evidence and how confident you are. If evidence is missing, say what's missing and give a provisional call.
- **The one-glance test.** Put the thumbnail and title next to the top competitors. Could a player on a phone tell them apart in one second? Is the twist visible?
- **The promise test.** Title → thumbnail → description hook → first 10 seconds → core loop must promise the same thing. A mismatch causes high bounce after a click, and misleading metadata breaks Roblox's rules.
- **The readability test** (`16`). Will a Roblox player know how to use each system without being taught, because a popular game uses the same pattern? Every unintentional deviation is a finding. The twist is the only place to be unfamiliar on purpose.
- **The friction test** (`17`). Count the frictions in the frequent actions. Ten small ones make the game a chore. Has the game been played on a real phone?
- **Diagnose from metrics when you have them** (`08`):
  - low impressions → eligibility/uniqueness/retention signals;
  - low PTR → packaging or a saturated market;
  - good PTR with high bounce → broken promise;
  - good bounce with weak D1/D7 → core loop (use `roblox-core-loop`);
  - weak first minute → `roblox-first-minute`.
- **Every finding includes:**
  - severity (Blocker/Major/Minor);
  - evidence;
  - the metric it hurts (impressions, PTR, bounce, D1);
  - the reference file.
- **Flag every** template/clone risk, copied title or thumbnail style, IP/trademark use, misleading metadata, keyword stuffing, version text in the title, missing custom thumbnail, and twist that isn't visible.
- **Give a score out of 100** (rubric in `12`) and the **top 3 market-fit failures**, ranked.
- **Correct the user's wrong assumptions directly.** Common ones:
  - "it's trending so it'll work";
  - "a better thumbnail fixes a clone";
  - "a blue ocean is always good";
  - "I just need ads";
  - "renaming = mutating".

## Phase 3: Change plan

Follow `14` Part C. Numbered, ordered by impact:

1. Compliance blockers: misleading metadata, IP, missing custom thumbnail.
2. Positioning decision: stay, mutate, pivot audience, or start a new game.
3. Twist design: 3–5 options scored, 1 recommended.
4. Gameplay changes the twist needs, so that the promise is true.
5. Title.
6. Description hook (≤160 characters) and body.
7. Thumbnail set (up to 5 briefs) and icon brief.
8. First-10-seconds alignment.
9. Readability standardization (`16`) and the friction fixes ranked by frequency × cost (`17`).
10. Relaunch sequence.
11. Measurement plan.

Each item:

```
N. <title>  [Blocker|Major|Minor]
   Fixes: <finding ids>
   Change: <exact deliverable — e.g. 5 title options with the pick, the twist spec, the thumbnail brief>
   Files: <paths to create/modify, or "copy only — no repo files">
   Creator Hub / art work for the user: <uploads, settings, artist brief> or "none"
   Player impact: <rename confusion, progress, announcements> or "none"
   Verify with: <metric + when to check (PTR/impressions after 7+ days, D1 after a week)>
   Risk: <what could go wrong>
```

Plan rules:
- **Twist before packaging.** If the game is a clone, a new thumbnail alone is lipstick. The twist must exist in gameplay before metadata advertises it.
- **Minimum change.** Prefer metadata, then a reskin, then a loop modifier, then a new game. Escalate only with evidence (`09`).
- **No copying:** other games' names, thumbnail compositions, branding, or trademarked IP. Following a trend is allowed only with differentiated value that is accurately represented (`07`).
- **One packaging change at a time.** Don't restart thumbnail personalization constantly. Wait at least 7 days per change so the data is readable (`05`, `08`).
- **Protect existing players** during renames or pivots (`09`).
- End with the approval line:
  > Reply "go" to apply all, list numbers to apply some (e.g. "1, 3, 4"), or tell me what to change.

## Phase 4: STOP

Send Phases 1–3 as one message. End the turn. Don't write files or "prepare" deliverables.

## Phase 5: Deliver (approved items only)

Read `references/11-deliverables-and-code.md` first.

- **Copy deliverables:**
  - final title and 2 backups;
  - description (hook ≤160 characters plus body);
  - thumbnail briefs (≤5) and icon brief;
  - twist spec;
  - relaunch plan;
  - measurement plan.

  Write them to a `docs/market/` folder in the repo (or the path the user asks for), not only in chat.
- **Code, only if the twist or alignment needs it:**
  - **`--!strict`** in every new file. Keep strict files strict.
  - **Use `task.*` only.** No deprecated or invented APIs.
  - **The server is authoritative** for anything granting progress, currency or rewards.
  - **Reuse** the game's save system, remotes, UI framework and naming. Theme values go in one config module.
  - **Instrument** with `AnalyticsService` (`LogOnboardingFunnelStepEvent`, `LogCustomEvent`) where the twist must be measured.
  - **For larger loop or onboarding changes,** follow `roblox-core-loop` or `roblox-first-minute` rules as well.
- **Bulk buy and friction fixes** use the server-authoritative `BulkBuy` pattern in `11` §2.6. The client sends an upgrade id and a mode, never a cost.
- **Never write** misleading copy, fake player counts, fake "update" claims, other games' names, or trademarked IP into metadata.

## Phase 6: Verify & hand off

- Re-read every deliverable against the promise test and the Roblox metadata rules in `05`. Re-read code for types, nil paths, unvalidated remotes and leaked connections. Run `selene`, `stylua --check` and `luau-lsp analyze` if available. Report the results honestly.
- Hand-off contents:
  - exact Creator Hub steps (where to change the title, description, genre, thumbnails, icon; turn on thumbnail personalization);
  - the order of operations: ship gameplay first, then metadata;
  - which metrics to watch: impressions, PTR, bounce, D1, and acquisition source split;
  - when to judge: PTR and thumbnails after 7+ days; D1/D7 after 1–2 weeks. Note that the Oct 12 2026 measurement change lowered PTR readings, so don't compare across that date.
  - the go/no-go rule for the next step.
- State plainly what wasn't verified: market data you didn't see, art you didn't make, code not run in Studio.

---

## Reference files: load what the current phase needs

| File | Use |
|---|---|
| `references/14-analysis-and-critique.md` | **Always.** Discovery, Game Profile + Market Snapshot, critique format, change plan |
| `references/12-audit-checklist.md` | Phase 2: checklist, severity, scoring |
| `references/11-deliverables-and-code.md` | Phases 3 and 5: deliverable formats, copy rules, optional `--!strict` modules (theme config, twist flags, acquisition analytics, twist spawn, bulk buy) |
| `references/13-worksheets-and-templates.md` | Market snapshot, scorecard, strategy canvas, ERRC, positioning, twist/title/thumbnail/icon briefs, relaunch, measurement |
| `references/01-supply-demand-and-market-phases.md` | Supply/demand, market phases, first mover vs follower, trend lifecycle |
| `references/02-blue-red-purple-oceans.md` | Blue Ocean Strategy on Roblox, strategy canvas, ERRC, the purple ocean |
| `references/03-validating-demand-and-execution.md` | Research procedure, scorecard, playing competitors, what to ask the user |
| `references/04-mutation-and-meaningful-twists.md` | Twist types, generation method, scoring, anti-patterns |
| `references/05-metadata-title-thumbnail-icon.md` | Roblox metadata rules, thumbnail personalization, description, title, icon |
| `references/06-audiences-and-underserved-markets.md` | Demographics, underserved audiences, jobs-to-be-done, personas |
| `references/07-templates-clones-and-trends.md` | Templates, clones, trend chasing, IP limits |
| `references/08-measuring-market-fit.md` | Impressions, PTR, bounce, diagnostics, before/after protocol |
| `references/09-pivot-reposition-relaunch.md` | Repositioning ladder, relaunch sequencing, when to start over |
| `references/15-off-platform-demand-signals.md` | Steam, web portals, video demand; transferability; fantasy × genre grid; port/IP line |
| `references/16-readable-proven-mechanics.md` | Mechanic Inventory, Roblox conventions, borrowing function not expression, readable level layouts |
| `references/17-mobile-friction-audit.md` | Friction Log, code-detectable friction, device testing, the "little cousin" test, bulk-buy rules |
| `references/18-remix-and-differentiation.md` | Proven loop + one fresh element, remix operators, identity test, pre-build checklist, cheap validation |
| `references/source-transcript.md` | Original talk wording (market / oceans) |
| `references/source-transcript-2.md` | Original talk wording (investor checklist), with accuracy notes |

Related skills: `roblox-first-minute` (bounce, first session) and `roblox-core-loop` (D1/D7, loop, economy). Market fit gets the click. They keep the player. A perfect thumbnail on a game that loses players in the first minute burns its impressions faster.

## Facts that must be right (verified Dec 2026)

1. **Uniqueness:**
   - Roblox deprioritizes experiences whose title, thumbnails, description or place files closely resemble existing ones. They're not prioritized for Home or Charts and appear less in search.
   - A game built from scratch can still be judged non-unique if it's very similar.
   - Updating the experience triggers a re-review.
   - Trend-following is allowed only with differentiated value that is accurately represented.
   - No similarity threshold is published.
2. **Accuracy:**
   - The title, thumbnail, genre, description and age rating must match the experience, or it won't be recommended.
   - Roblox's Rules of Conduct ban deceptive, sensational or misleading metadata used to drive discovery.
   - Irrelevant keywords can demote a game.
3. **Thumbnails:**
   - At least one custom thumbnail is required for Home recommendations.
   - Up to 5 thumbnails, 16:9 (1920×1080 ideal).
   - Thumbnail personalization is a multi-armed bandit that shifts traffic per audience segment.
   - Wait 7+ days, include your best existing thumbnail, and don't restart it constantly.
   - No official title or icon A/B testing was found.
4. **Description:** the first ~160 characters matter most: title, core genre, and the most unique feature. Don't repeat keywords. Roblox's guide is marked experimental.
5. **Title:** don't add version or "UPDATE" text. It hurts discovery and recognition.
6. **Home signals:**
   - PTR replaced QPTR in June 2026; the speaker's "QPTR/CTR" is outdated.
   - First-play bounce counts at ≤60 s and 61–180 s.
   - Play days and playtime are "most important".
   - Only organic Home RFY users count.
   - Oct 12 2026: measurement got more reliable and PTR reads lower.
   - PTR tends to dip when impressions grow.
7. **Search** ranks by query relevance plus engagement for that query. New keyword matches can take days. Quoted searches give exact matches.
8. **Audience:**
   - About 80% of players are on mobile.
   - Age-checked users, Q1 2026: 36% under 13, 38% aged 13–17, 26% 18+.
   - 18+ was 29% of global and 37% of US age-checked DAU in Q3 2026, the fastest-growing cohort.
   - Age-checked data covers only users who completed a check.
9. **There is no official Roblox "Creator Exchange" market-research tool** that we could find. Use Roblox search, Charts, game pages and labelled third-party trackers.

## Core principles (detail in the references)

1. **Demand first, then supply, then execution.** A blue ocean with no demand is an empty ocean. (`01`, `02`, `03`)
2. **Know the phase.** First to market wins attention but feeds the clones. Late entrants must mutate. (`01`)
3. **Purple oceans are the practical sweet spot** for small teams: proven demand plus weak execution. Win by doing the fantasy better in ways players can see. (`02`)
4. **Mutate to survive.** A meaningful twist changes setting, verb, stakes, audience, tone or social structure, and shows in the title, thumbnail, first 10 seconds and loop. A rename alone is not a mutation. (`04`)
5. **One glance, one promise.** On a phone, among near-identical tiles, the thumbnail and title must say "this fantasy, with this twist". Everything after the click must keep that promise. (`05`)
6. **Original packaging beats borrowed packaging.** That's the speaker's Hack of Business anecdote, and Roblox's uniqueness rules say the same. (`05`, `07`)
7. **Audiences are oceans too.** Underserved groups (older players, hobbyists, professions, regions) are often bluer than genres. (`06`)
8. **Templates and straight clones are a losing bet now.** Roblox deprioritizes them, and the market drowns them. (`07`)
9. **Measure packaging changes one at a time,** long enough to read. (`08`)
10. **Familiar systems, one fresh element.** Borrow how proven Roblox mechanics *work* so players already know them, never how they look. Spend novelty where it shows. (`16`, `18`)
11. **Off-platform demand is an early signal,** not proof. Test whether it transfers: mobile, short sessions, Roblox's age mix. Porting someone else's game without rights is infringement. (`15`)
12. **Friction compounds.** Fix the most frequent frictions first, and test on a real phone with a player you don't coach. (`17`)
13. **No method gives certainty.** "I called it" stories show only the hits. Validate cheaply before building big. (`18`)
14. **Climb the repositioning ladder** before starting over: metadata → alignment → reskin → loop twist → new game. (`09`)

## Hard rules: call these out whenever you see them

- Another game's name, near-identical title, copied thumbnail composition, or trademarked IP/branding in the game or its metadata.
- Misleading metadata: features, characters, rewards or player counts the game doesn't have. Clickbait thumbnails.
- Keyword stuffing, irrelevant keywords, or version/"UPDATE" text in the title.
- No custom thumbnail. Wrong genre or age rating.
- A twist advertised in metadata that isn't in the first 10 seconds or the loop.
- An unmodified template or kit shipped as a game.
- Packaging changed weekly, or several things changed at once so nothing can be measured.
- A port of another studio's game (its name, art, characters or levels) without rights.
- An upgrade or purchase flow that forces repeated single taps for a frequent action. Keyboard-only or hover-only actions. Touch targets too small for a phone.
- A common system (shop, upgrades, base lock, inventory) that works differently from the Roblox convention for no reason, with nothing teaching the difference.
- Invented market data, CCU figures, Roblox stats, APIs, or claims about specific games. Speaker anecdotes must be labelled as anecdotes.
- In code: client-authoritative rewards, unvalidated remotes, `wait`/`spawn`/`delay`, missing `--!strict`.

## Tone

- Direct and short. The worst problem goes first.
- Evidence, not adjectives: competitor counts, CCU distribution, thumbnail comparisons, `path:line`.
- When evidence is missing, say what's missing, give a provisional call, and say what would change it.
- When the honest answer is "this idea has no room" or "start a new game", say it, and give the best alternative.
