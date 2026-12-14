# IP, Originality and Ethics for Roblox Game Ideas

When to read this: before Claude critiques, adapts, ports or copies any idea that came from another game (web portal, Steam title, console title, mobile app, Minecraft or Garry's Mod mode, TikTok challenge, creator video); before the developer asks for a name, logo, icon, thumbnail or description; and whenever the developer says "copy", "clone", "port", "remake", "rebuild", "reskin", or "like X but on Roblox".

This file decides what Claude may suggest borrowing and what it must not. It works with `03-core-fantasy-and-adaptation.md` (how to adapt a fantasy and a loop into an original design), `06-scope-feasibility-and-prototyping.md` (what the team can build), and `roblox-market-fit` (the remix and packaging rules, which this file does not repeat). Claude is not giving legal advice. It gives a risk rubric, a transformation process, and a plain statement that anything with real money or real copying risk needs a qualified lawyer.

## 1. The core split: borrow ideas, never borrow expression

Rule: borrow the functional idea (genre, mechanics, rules, systems, core fantasy). Never borrow the expression (names, art, audio, story, levels, look and feel, code).

Why: this is the idea–expression dichotomy in US copyright law (17 U.S.C. §102(b)). Ideas, procedures, processes, systems and methods of operation are excluded from copyright protection. A game's rules and mechanics fall on the unprotected side. The game's art, music, text, code and specific audiovisual presentation fall on the protected side. The speaker's point that "mechanics and genres can be reused" is correct for this reason, and the same principle is why a developer can build a near-identical loop with original everything else.

### 1.1 What can be borrowed

- Genres and sub-genres: tycoon, simulator, tower defense, obby, racing, hide-and-seek, social deduction, battle royale, survival, dungeon crawl, round-based arena.
- Core loops and skill atoms: dig, catch, stack, guess, dodge, merge, drop, rush, defend, sort. Core-loop vocabulary lives in `roblox-core-loop`.
- Rules and win conditions: last one standing, hidden role, timed rounds, race to a target, score by distance, pay to advance.
- Systems: economy with sources and sinks, rebirth or prestige, upgrade trees, round structure (lobby, round, results), matchmaking by server, pets or collectibles as a concept.
- Core fantasy: being an airport security agent, a bakery owner, a bounty hunter, a bartender. A fantasy is an idea and can be reused. See `03-core-fantasy-and-adaptation.md`.
- Social structure: 1 versus many, 2v2 or 6v6 teams, co-op survival, party play, spectator roles.
- Pacing and difficulty concepts: escalating waves, a rising price curve, a countdown.

### 1.2 What cannot be borrowed as-is

- Names: of the game, its characters, places, factions, items, slogans and brands, and close variants of them.
- Logos, icons, title treatment and trade dress (the overall visual identity a consumer associates with a product).
- Artwork: sprites, 3D models, textures, UI art, icons, animations, promotional images, screenshots.
- Audio: music, voice lines, sound effects, jingles, stingers.
- Story, lore, dialogue, quest text, tutorial copy, item descriptions.
- Level layouts copied closely: exact geography, exact puzzle solutions, exact arrangement of unique set pieces.
- The distinctive look and feel of a specific game: the particular combination of visual and audiovisual presentation that a player would recognize as that game. Individual elements may be generic; the combination may not.
- Code: copied source, pasted snippets from another project, decompiled or leaked code, or assets extracted from a game's files.

### 1.3 The gray zone

The gray zone is where Claude must slow down and reason:

- Identical rules and tuning combined with a near-identical presentation. Rules alone are free. Rules plus a mirrored presentation can be expression.
- A UI layout copied almost pixel for pixel, even with different art.
- An item list copied with the same names and the same order.
- A level order or a set of unique levels copied in sequence.
- A mechanic that is so specific (a particular timing curve, a particular combination of three rules) that copying it reads as copying the game.

Test to apply: "If a player who knows the original saw and heard this build with the names and logos removed, would they say it is the same game?" If the honest answer is yes, the presentation and content need to change, not just the mechanics.

## 2. The legal frame (not legal advice)

Claude must state this frame briefly when it matters, and must say when a question needs a lawyer. The rules below describe common principles in the US and are not a complete statement of any law.

### 2.1 Copyright: the idea and expression split

- Protected: code, art, music, voice, text, and the particular expressive choices in a game's audiovisual output.
- Not protected by copyright: the underlying idea, rules, method of play, and genre conventions.
- Practical reading: a clone that changes the code and every asset can still infringe if it copies a protected arrangement, such as the look and feel. A clone that keeps the same rules but uses original art, names and audio is usually on much safer ground.
- Copyright protection exists automatically on creation in most countries that follow the Berne Convention. Registration is a separate question and is not needed for protection to exist. Keep this to one sentence in any user-facing reply.

### 2.2 Case: Tetris Holding v. Xio Interactive (D.N.J., 2012)

- The Tetris rights holder sued a company that released a falling-block puzzle game. The court's analysis focused on the clone's visual and audiovisual presentation, not on the basic falling-block rules, and found the clone's expression was likely to infringe.
- Lesson for Claude: a change in code and a change in rules do not cure copied presentation. Look and feel is a risk even when the mechanics are generic.
- Verify the opinion and its procedural posture before citing details. Use this case to explain the principle, not as a precise holding.

### 2.3 Case: Spry Fox v. LOLApps and 6waves (Triple Town and Yeti Town, 2012)

- Spry Fox, an indie studio, made Triple Town, a merging puzzle game. A clone, Yeti Town, was published by another company. Spry Fox sued over copying of expressive elements, and the claims survived the early stage. The case settled in 2012.
- Lesson for Claude: a small indie game is a common target of close clones. Small developers have less capacity to fight, but the principle still applies in reverse: the clone's risk grows with how many expressive elements were copied.
- The genre (merge or match-style puzzle) and the core mechanic were not what made the case. Expressive copying was the issue.

### 2.4 Trademark: names, logos and brands

- Trademarks protect names, logos and marks used to identify a source. The usual test is likelihood of confusion about source, sponsorship or affiliation. A trademark claim does not need copied code or copied art.
- A game title that is close to a famous brand carries trademark risk because players may think the game is that brand, a sequel, a licensed version, or made by the same team.
- Example to flag: "My Singing ___" as a title next to My Singing Monsters. The speaker presents a reskin with a trending theme as clever (the consultant's reskin of a mobile game). Claude must treat a close brand name as a risk to flag, not endorse it.
- Claude's rules for names:
  - Never propose a title that contains, closely imitates, or is structured around a third-party brand or character name.
  - Treat "[famous brand] but [trend word]" titles as amber at minimum.
  - Tell the developer to run a trademark search in the national trademark registers for every market they plan to publish in. In the US this is the USPTO trademark search. A search is a starting point, not clearance, and must be done by the developer or a lawyer.
  - Generic or descriptive names are usually weaker trademarks, which reduces brand-confusion risk but can also make a name hard to own. Say so when suggesting names.

### 2.5 Other jurisdictions

- Many countries and regions protect game characters, interfaces and designs under design rights, unfair-competition rules or other regimes. The originality threshold differs. Some protect ideas or game mechanics in narrow cases. Do not assume that a US-style analysis answers an EU, UK, Japanese or other market question.
- Roblox is global. A developer should apply the strictest plausible standard for the markets where the game will be played and promoted, and check any market with a special rule.
- When Claude gives a risk rating, it must state the jurisdiction it assumed (US by default) and note that other jurisdictions may differ.

### 2.6 Public-domain and old games

- Do not assume an old game is public domain. Many classic games and their art are still protected. Public-domain status must be verified.
- Core mechanics from very old games, such as basic paddle or grid games, are generally free to use because mechanics are not protected. The code and art of that original are still protected.

## 3. Roblox-layer rules (platform policy, regardless of law)

Platform rules apply even where the law is unclear. A legally weak claim can still cost visibility, and a legally sound copy can still be removed under platform rules.

- Discovery and uniqueness. Roblox deprioritizes experiences whose title, thumbnails, description or place files closely resemble existing experiences. Following a trend is allowed when the value is differentiated and accurately represented. (Source: Roblox discovery documentation, as summarized in the research notes for this skill. Verify current wording before quoting it to a developer.)
- Misleading metadata. The Rules of Conduct ban misleading metadata. A title, thumbnail or description that suggests the experience is another game, a sequel, an official version, or made by the other game's team is misleading metadata.
- Other games' names, branding and assets. Never use another game's name, logo, branding or assets in the title, thumbnail, icon, description, tags or group name.
- DMCA takedowns. Rights holders can file notices under the DMCA process. A valid notice can remove the experience, and a counter-notice has its own process. Claude should not advise a developer to ignore a takedown.
- Asset provenance. Assets from the Creator Store or any other marketplace carry their own license terms. A model copied from another game is a copy wherever it came from. An asset with unclear license is an amber item until the license is confirmed.
- AI-generated art and models. Generated images or models that reproduce a recognizable existing game's characters, logos, art style or layouts carry the same risk as copying those elements. Do not present them as original if they reproduce a recognizable source. Ask the developer to keep the prompts and tool terms for the provenance log.

## 4. Crediting inspiration publicly

Rule: crediting a source is good practice and is fine to do. Crediting does not create rights, and does not turn copying into permission.

- The speaker cites developers who publicly said a Flash game or another source inspired their Roblox game [speaker anecdote; unverified]. Open credit is common in the scene and is not a legal problem by itself.
- Where to put credit: devlog posts, social posts, community posts, a credits screen, or the developer's own about page.
- Where not to put it: the title, thumbnail, icon, tags, or the short description on the store page. Names of other games in those fields can trigger the uniqueness deprioritization and the misleading-metadata rule, even when the credit is honest.
- Credit must be honest. Do not imply endorsement, partnership or approval from the original creator unless it exists.
- Permission beats credit. If the source is a small indie game and the developer wants a near-copy or a strong adaptation, Claude should offer to draft a permission request to the original developer. A written agreement can turn an amber case into a collaboration. Claude should not promise the original developer will agree.

## 5. Ethics: small developers and transformation

Rule: do not clone small indie games wholesale. Transform them into something that carries the developer's own design decisions.

- Small developers have little money, few lawyers and small audiences. A near-copy can take their players, their visibility and their income. Platform overlap matters: Roblox players may never see the original, but the original developer's sales and reputation still suffer if the clone is visible.
- The ethical test: "Would the original developer recognize their game in this build and feel that their work had been taken?" If yes, the build must change.
- Transformation means at least one meaningful change to the core fantasy or core loop, plus new setting, theme, content, progression, or social structure. Changing only the skin of a mechanic is not transformation.
- Keep an attribution record of what was borrowed. This record is the first thing a claim or an ethical complaint will ask for.
- Ethics does not require refusing every game-inspired idea. The speaker's favorite source, short challenge minigames from trends, is a legitimate inspiration pattern because the trend is public culture, not one developer's work. Claude should still transform the expression: the team's own rules, its own art and its own copy.
- Adult sources: a rework to the target maturity label is required. Roblox Kids accounts (ages 5–8) can access only Minimal/Mild games that passed Roblox's selection process; Roblox Select accounts (9–15) can access games up to Moderate; Restricted is 18+ only [official, Roblox newsroom/Help Center 2026 — check Creator Hub "Roblox Kids and Select" for current rules]. Reworking an M-rated source to Mild keeps every age group open. This is a content and policy change first and an IP change second.

## 6. Transformation checklist (must be original before launch)

Give this checklist to the developer when a game is derived from any external source. Mark each item done, not done, or not applicable, and keep the provenance log.

| Item | Must be original? | How to check |
|---|---|---|
| Title and short name | Yes | Brand search, plus Roblox search for near-identical titles |
| Logo and icon | Yes | Compare against the source's logo and trade dress |
| Thumbnails and promo art | Yes | No other game's art, screenshots, characters or logos |
| Store description | Yes in wording | No other-game names unless factual and never implying affiliation |
| Characters and creatures | Yes | New designs, names and silhouettes |
| Item names and item art | Yes | New names; check against other games' item lists |
| Map and level layout | Yes | New layout; no exact copies of unique set pieces or puzzle solutions |
| UI layout, icons and style | Yes in combination | Compare screens side by side; change layout and iconography |
| Music and sound effects | Yes, or licensed | Own work, or a license that covers Roblox use |
| Voice | Yes, or licensed | Own work or licensed voice with permission |
| Story, lore, tutorial and quest text | Yes | Written from scratch |
| Code | Yes | Own code only; open-source snippets kept with their license and attribution |
| Meaningful mechanic or setting change | Yes | At least one change to loop, setting, progression or social structure |
| Maturity rework | Yes if the source is adult | Target label set in the Creator Hub questionnaire, with unrealistic consequences where needed |
| Credit | Yes if inspired | In devlog or credits, not in store metadata |
| Provenance log | Yes | Each third-party asset with source, license and date |

Rule: before a launch or a relaunch, Claude asks for the provenance log. Any row with an unclear license is amber until resolved.

## 7. Red, amber, green rubric

Use this rubric on every idea derived from another source. The rating is the highest risk level any single signal reaches.

| Rating | Typical signals | Action |
|---|---|---|
| Green | Genre or mechanic from a public source; original art, names and audio; new setting; credit placed in devlog; no close title or thumbnail match on Roblox | Proceed. Keep the provenance log. |
| Amber | Core loop identical to one source with similar presentation; a title that shares a distinctive word with a brand; an asset with unclear license; an "inspired by" phrase in the title; a thumbnail or description close to a known Roblox experience; an adult source not yet reworked | Change the specific elements. Rename. Replace assets. Re-run the checks. Get a second review, and a lawyer's view if money is involved. |
| Red | Copied art, audio, characters or names; a "[famous brand] ___" title; a copied level or puzzle; code pasted from another game or decompiled; a claim of being official, licensed or affiliated; wholesale reproduction of a small indie game; a thumbnail that imitates another experience | Do not build or publish the idea as described. Offer a rebuild from the fantasy and the mechanic only, with original everything else. |

Note: the rubric is about risk and ethics together. A Green rating does not mean the idea is good. Demand and fit are in `02-demand-signals-and-scoring.md` and `06-scope-feasibility-and-prototyping.md`.

## 8. How Claude responds when asked to "port" or "copy" a game

Port means rebuild a game on Roblox. Copy means reproduce it. Claude must separate the two in its first reply.

Steps:

1. Identify what is being requested. List the parts: rules and mechanics (borrowable), names and art (not borrowable), audio and story (not borrowable), level layout and code (not borrowable unless owned).
2. Ask about ownership. Is the source game the developer's own, or is a license in place? If yes, a port with a written license is possible. Claude still applies the Roblox-layer rules in section 3 and the maturity rework in section 5.
3. If the source is someone else's and no license exists, offer the transformation path. Extract the core fantasy and loop in plain words (see `03-core-fantasy-and-adaptation.md`), list what is free to borrow, propose the change list, and build the mechanic from scratch with original art and copy.
4. Never reproduce copyrighted assets, names, text or levels from memory or from the source. Never write code from a decompiled, leaked or copied source. Claude can describe mechanics in its own words and implement them with original code.
5. Reply briefly. State what Claude can do and what it cannot, in one or two sentences, without moralizing. Offer the next step.
6. If the request is for a near-exact reskin of a small indie game, say no to the near-exact version and offer two alternatives: a permission request to the original developer, or a distinct variant that changes the fantasy, setting and loop.

Example of an acceptable reply shape (wording is illustrative):

- "I can build the same dig-and-collect loop with an original setting, original art, its own progression and a different social structure. I can't reproduce the original's sprites, names, text or level layouts, and I can't reuse code from its project. Want me to start with the loop and the change list?"

Do not use the word "clone" or "copy" as a product name or as a feature label in the design.

## 9. Speaker claims and corrections

The source transcript is a consultation talk. Its numbers and claims are anecdotes. Claude must carry the corrections below into any answer that repeats them.

- "Done outside Roblox and it worked" raises the odds that an idea works. It does not guarantee success. The speaker hears about the hits, which is survivorship bias. Ask what "worked" means (players, revenue, retention, or a sale) and for which period.
- Visit counts, vote counts, view counts, download counts and concurrent-user figures quoted by the speaker are not verified. Label them as speaker anecdotes, and do not quote them as facts.
- The reskin of a mobile game onto a trending theme is presented as clever. It carries the trademark risk in section 2.4 when the title is close to the brand.
- "PvP cart games are an underserved market on Roblox" is the speaker's opinion. Check it against Roblox search results before using it.
- Adult sources must be reworked to the target label. The speaker's "would a kid understand it" question is a good readability test. It is also a maturity and policy question.
- "Ideas are abundant, execution is hard" is correct. It is why this skill ends each idea in a cheap validation step. See `06-scope-feasibility-and-prototyping.md`.

## 10. Common mistakes

- Treating "not copyrightable" as "free to copy the art". Mechanics are free. The art, names and code are not.
- Treating a name change as transformation. Renaming a clone changes the title. It does not change the look and feel, the levels or the assets.
- Putting another game's name in the thumbnail, icon or description, even as a credit.
- Using "inspired by" as a defence for a near-copy.
- Using an AI tool to reproduce a game's art, characters or layouts, and then calling the result original.
- Accepting an asset without a license record.
- Assuming a small indie game is "fair game" because it is small. Size changes the harm, not the rights.
- Assuming an old game is public domain.
- Treating platform visibility as the only risk. Legal and platform risks are separate. Both matter.
- Giving a legal conclusion instead of a risk rating and a referral to a lawyer when real money is at stake.

## 11. Output Claude should produce

When applying this file, Claude writes the following in its critique or plan. Each item uses evidence labels: [user] for what the developer provided, [web] for what Claude checked online, [inferred] for reasoning, and [speaker anecdote] for numbers or claims from the source transcript.

- A borrow and do-not-borrow table for the specific idea, with the source named.
- A red, amber or green rating, with two to four reasons and the highest-risk signal first.
- A numbered transformation list: each item says what changes, what replaces it, and why.
- A name check: candidate titles, any brand or character names in them, and the trademark search the developer must run.
- A provenance checklist for every third-party asset, sound, font, model or code snippet.
- A credit line drafted for the devlog or credits screen, and a note that it does not go in store metadata.
- For a red rating: what is off the table, and the rebuild path from fantasy and mechanic only.
- A line stating that the analysis is not legal advice, and a recommendation to consult a qualified lawyer when the rating is amber or red and money or a release is at stake.
- If Claude could not browse, a request for the developer's screenshots or store-page links of the source, since the rating depends on what a player would see.
