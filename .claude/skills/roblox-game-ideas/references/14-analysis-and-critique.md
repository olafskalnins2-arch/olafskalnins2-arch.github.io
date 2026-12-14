# 14 — Analysis and Critique Procedure

This file is the operating procedure for Phases 1–3 of `roblox-game-ideas`. Follow it in order. An idea the user loves is still a hypothesis. Evidence and a playtest decide.

---

## Part A — Analyze

### A1. Developer Profile

Ask once, compactly, and skip anything already known:

```
To pick ideas that fit you:
1. Team: how many people, who scripts / builds / models / does UI / VFX?
2. Time: hours per week, and when do you want a playable prototype?
3. Budget for art, testers, ads (0 is fine).
4. Who do you want playing: kids, teens, adults? Solo, with friends, competitive?
5. Your idea(s), if any — one sentence each.
6. Genres you actually play and understand.
```

Continue without waiting. Mark unknowns.

**If there's a repo, scan it for reuse.** Tag each hit `[code path:line]`:

```
grep -rniE "round|intermission|lobby|minigame" --include=*.lua* .
grep -rniE "DataStore|ProfileStore|ProfileService" --include=*.lua* .
grep -rniE "shop|inventory|vehicle|tool|weapon|build|plot|tycoon" --include=*.lua* .
```

Note the UI framework, the remotes pattern, and the strict typing level. An idea that reuses a working round system and saving is days cheaper than one that doesn't.

### A2. Candidate ideas

- **The user's ideas:** take them as given and test them.
- **Mined ideas:** sweep the sources in `01-idea-sources-off-platform.md`. Pick 5–10 candidates that match the profile (team skills, audience, multiplayer preference).
  - If the session has web tools, search the sources directly (`[web]`).
  - If not, give the user a 10-minute search list: which sites and sections to open, what to screenshot. Then work with what they bring back.
- Don't generate ideas from imagination alone and present them as validated. An unvalidated idea is labelled `[inferred]` with "evidence needed".

### A3. Evidence per idea

Use `02-demand-signals-and-scoring.md`:

| Idea | Source | Metric (value, date) | Creator videos (count, top views, dates) | Comment demand quotes | Roblox versions (name, genre, fantasy fulfilled?) | Labels |
|---|---|---|---|---|---|---|

Watch for:
- **A single viral video:** weak evidence.
- **Old data:** demand once existed. Check that it's still alive: recent videos, still-active communities.
- **An adult-only audience:** it needs a maturity rework and may not transfer.
- **Platform-specific appeal:** the mouse precision, long sessions or single-player depth that made it work may not survive on Roblox.

### A4. Output

```
## Developer Profile
Team / skills / time / budget / audience: <...> [user]
Reusable systems: <list with path:line> | none
Constraints: <...>

## Evidence
(table from A3, one row per idea)
Unknowns: <list + what would resolve each>
```

---

## Part B — Critique

### B1. Verdict first

One paragraph per user idea. Examples of the right register:

- "Your 'open-world RPG with crafting and guilds' has no demand evidence beyond 'RPGs are popular'. It needs about 8 systems your 1-person team has never built. Verdict: Kill as stated. The smallest testable slice is the combat loop alone. Is that fun in a 5-minute greybox?"
- "Your 'prop hunt but with food' has strong evidence for the base mode (a long-running PC mode, heavy creator coverage, 'where can I play this' comments [user screenshots]). But Roblox already has big hide-and-seek games in this exact form. The food theme is a reskin, not a twist. Verdict: Rework. Find a twist that changes the hiding or the seeking, or a fantasy the existing games don't deliver."

Wrong register: "Cool idea! Lots of potential!"

### B2. Tests per idea

1. **Cole 1: done outside Roblox, and worked?** Show the evidence. "Worked" means sustained demand, not one spike.
2. **Cole 2: clickable, relatable, or a passionate fan base?** Can it be shown in one phone thumbnail? Do kids know the fantasy (a job, an animal, a trend)? Is there an existing community?
3. **Cole 3: does a popular Roblox game share its mechanics?** If its key mechanics are unfamiliar, it needs strong onboarding (`roblox-first-minute`) or simplification (`roblox-market-fit` 16).
4. **Core fantasy** (`03`). One sentence. Then: do current Roblox versions deliver it, or only the theme?
5. **Adaptation** (`03`, `04`):
   - mobile;
   - multiplayer;
   - session length;
   - readability for kids;
   - the maturity label;
   - the free-to-play loop: what's the reason to play again tomorrow?
6. **IP** (`05`). What must be original? Any naming or brand risk?
7. **Scope** (`06`). Systems × complexity versus team skills and time. Reuse credit from A1.

### B3. Finding format

```
I<n>.F<m>. <finding>  [Blocker|Major|Minor]
   Evidence: <...labelled...>
   Principle: <ref file + rule>
```

Blockers:
- an IP copy;
- dangerous challenge content;
- no possible maturity fit for the target audience;
- scope impossible for the team;
- zero demand evidence plus a big build.

### B4. Scores

Score each idea /100 with `12-audit-checklist.md`. Band it Build / Prototype first / Rework / Kill. Rank the ideas.

Correct the user's wrong assumptions in one line each. Common ones:
- **"It's on Steam, so it'll work."** It needs to transfer to mobile, kids and short sessions.
- **"TikTok trend = free hit."** Trends fade. Without replay and social hooks it's one-and-done.
- **"I'll just port it."** That's IP risk, plus Roblox's non-unique deprioritization.
- **"My idea is totally original."** Often that means no proven demand. Find the nearest proven relative.
- **"I'll build it all, then launch."** Build a greybox, playtest it, then decide.

---

## Part C — Shortlist & plan

### C1. Shortlist

3–5 ideas, ranked, in the SKILL.md format. At least one should be the user's own idea if it survived critique, or its reworked version. At least one should be a mined idea with stronger evidence. If nothing scores above "Rework", say so and propose a 1-week mining-and-prototype sprint instead.

### C2. Validation plan for the top idea

```
Greybox (N days): <core loop + one twist only; systems list; reuse>
Playtest: <who (target age, on phones), how many sessions, what to watch>
Telemetry: rounds per session, mid-round quits, round end reasons, time to first round
Kill criterion (written now): <e.g. median < 3 rounds/session or testers don't ask for "again">
Next gate if it passes: packaging mock test (roblox-market-fit), then core loop design (roblox-core-loop)
```

### C3. Approvable items

1. Idea briefs for ideas X, Y.
2. A greybox prototype of idea X (files and folders listed).
3. A decision record and idea log in `docs/ideas/`.

Then the approval line. Stop.

---

## Quality bar

- **Every number** has a source and a date, or is marked "needs data". Speaker figures are anecdotes.
- **Every idea** has a one-sentence core fantasy and a kill criterion.
- **Never recommend** copying names, art or characters, or a dangerous challenge. Offer the transformed version.
- **Keep it short.** The user reads the verdicts, the ranked shortlist and the validation plan.
