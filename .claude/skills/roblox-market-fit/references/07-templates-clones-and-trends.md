# Templates, clones and trends

**When to read this:** Read this when the game's title, thumbnail, description, genre or place files look like another experience; when the repository shows signs of a template or a free starter kit; when the developer asks whether to copy a hit or follow a trend; or when the market analysis places the game in a crowded niche. Read it before writing any positioning advice that involves a competitor.

## Purpose and evidence labels

This file covers four decisions: whether a clone or template can work on Roblox now; whether following a trend is legitimate and worth the time; how to enter a trending fantasy late without becoming a copy; and how to respond when the developer wants to copy a successful game. It also sets the hard limits on intellectual property and impersonation.

Tag every claim you make with one of these labels:

- **[code]**: read directly from the repository. File names, folder names, script names, asset names, leftover text and credits.
- **[user]**: stated by the developer in chat or supplied in files (search screenshots, competitor lists, their own dashboard numbers).
- **[official]**: Roblox documentation or staff statements. Name the source (for example "Roblox discovery docs" or "DevForum staff reply on reduced exposure").
- **[inferred]**: your reasoning from the evidence above. Say what the reasoning is, and how confident you are.
- **[speaker anecdote]**: observations from the speaker in a developer-business video that the research and transcript record. These are unverified, often about specific games, and were true at the time of recording. Never cite them as market data.

## 1. Why clones and templates fail now

Three forces combine. The first is official and documented. The second and third are market dynamics that the official rule makes worse.

### 1.1 The official rule

- Roblox discovery best practices say to use unique metadata, to focus on original imagery and naming, and to avoid "repetitive titles and images that have been previously published." [official]
- Roblox's documentation on issues that limit exposure says that experiences "with metadata and place files that closely resemble existing experiences on Roblox are no longer prioritized for recommendations and might rank lower in search results." [official]
- The penalty is triggered by the whole package: metadata (title, thumbnail, description, genre) and place files. Do not tell the developer that only the thumbnail matters. A clone that changes its thumbnail but keeps the same title pattern, the same place structure and the same starter layout still resembles the original. [official, inferred]
- Staff in a DevForum discussion of reduced exposure have said that an experience built from scratch can still be considered non-unique if it is very similar to existing content on the platform, and that updating the experience triggers a re-review. No similarity threshold is published. Do not quote a percentage or a rule of thumb for similarity. [official]
- The Roblox Rules of Conduct (spam section) prohibit deceptive, sensational or otherwise misleading content or metadata used to drive discoverability or engagement. A copied title that implies a different or bigger game is also a conduct risk, not only a ranking risk. [official]

### 1.2 The saturated-market mechanism

The speaker describes three phases. This is useful as a model, labelled as a model:

1. **First to market.** One game in a fantasy does well. In the speaker's example, "Don't Wake the Brainrots" was first to market, roughly nine or ten months before the video. [speaker anecdote]
2. **Template flood.** Template sellers and copycats publish near-identical games with the same title pattern ("Don't Wake the [anything]"). The speaker says many of these died quickly, with reported player counts of 31, 112 and 712 concurrent users. These numbers are anecdotal and date from the recording. [speaker anecdote]
3. **Survivors mutate.** The games that keep players change the title and thumbnail, and in some cases add a twist. [speaker anecdote]

The underlying trend-lifecycle model is intro, growth, saturation and decline. Pioneers face higher uncertainty, and the advantage of being first is contingent, not guaranteed (Lieberman and Montgomery, first-mover research). A clone enters in the saturation phase by definition, when the market has already learned what the fantasy is.

Why the clone dies, as a mechanism:

- Players who see a clone in the Home feed have usually just seen the original or its siblings. The clone is compared with them, not judged alone. [inferred]
- The first-session signals that discovery uses (play-through rate and first-play bounce) are weakest for a game that looks like the last three games the player bounced from. [inferred, based on the documented signal definitions]
- Discovery already deprioritizes near-duplicates, so the clone also loses the exposure it needs to recover. [official]

### 1.3 Buyers share the same thumbnail and title

A clone copies two things players see first: the title pattern and the thumbnail composition. Players scanning a grid of tiles with the same layout cannot tell the games apart, so the clone competes on nothing except price or luck.

- The speaker describes many template-era thumbnails that shared one composition: a character hiding from a giant figure. He says this is what the successful mutation abandoned. [speaker anecdote]
- In his own example, a game called Hack of Business used a thumbnail "heavily inspired" by a thumbnail from another game (Be a YouTuber). He reports that the fully original thumbnail performed better in testing. This is one data point from one developer. Treat it as a direction, not as evidence that originality always wins. [speaker anecdote]
- The official guidance treats thumbnails as part of the uniqueness signal, not only as a conversion tool. [official]

### 1.4 The template market is real income, but a short one

The speaker says template sellers make a few dollars and that he does not advocate templates. This is an opinion. The mechanism is not controversial: a template buyer competes against every other buyer of the same template, on the same platform, for the same audience. Income can be real and short-lived at the same time. When you describe this to a developer, say that the income may be real, and then describe the discovery ceiling. Do not say that templates earn nothing.

## 2. Detecting clone and template risk

### 2.1 Ask the developer for evidence

Claude usually cannot browse Roblox search results from the repository. Ask for the following before you classify the game as a clone:

- The developer's current title, description, genre, icon and every thumbnail they have tested. [user]
- Search screenshots for the core fantasy: what the top results look like, and where their own game would appear beside them. [user]
- A competitor list of the five to ten closest games the developer believes they compete with. For each, ask for the active players, visits, favorites where visible, and created and updated dates from the game page. [user]
- Where the design started: their own idea, a published free kit, a tutorial project, a template bought or downloaded, or a game they played and then rebuilt. [user]
- Their own discovery numbers if they have them: impressions, play-through rate (PTR), first-play bounce rate, and play days per user. [user]

The speaker's advice to "type the fantasy into Creator Exchange" does not match any official Roblox tool found in research. The equivalent in practice is Roblox search (including exact-match quotes), charts and genre sorts, game pages, playing the competitors, and third-party public-data trackers. Label any third-party number as third-party and verify it before relying on it. [official, research note]

### 2.2 Read the repository for template signatures

Phrase every finding generically. Describe the category of signature. Do not name specific third-party kits or packages in the output unless the developer names them first.

Look for:

- **Shared system names.** Folder, script or module names that match the generic names used by widely distributed free kits in the same genre. Many developers use generic names legitimately. The signal is a cluster of several shared names together. [code]
- **Unchanged defaults.** The starter place name, default spawn or location names, default tool or item names, default project or folder names, or default asset names that a starter package ships with and that the developer never renamed. [code]
- **Leftover credit text.** Author, kit or contributor credits in scripts, GUI labels, comments or configuration. Credits can indicate a license condition, which is covered in section 6.3. [code]
- **Generic asset names.** Models, sounds, images or UI pieces still carrying their original file names from a shared library. [code]
- **Kit documentation.** A readme, settings file or changelog that describes a packaged system rather than the developer's game. [code]
- **Structural similarity.** A codebase whose layout and system boundaries match a well-known shared kit, even after renaming. This is hard to prove from a repository. Label it [inferred] and state your confidence. [inferred]

Presence of a kit is not a verdict. Many developers build on a framework or starter kit for tooling and then diverge a great deal. What matters for discovery is what players see: the title, thumbnails, first minute, place layout and loop. If those still look like the kit's default presentation, treat it as a template. If they are the developer's own, the kit is just a foundation.

### 2.3 Classify the project

State one class and the evidence for it.

| Class | Typical signals | Discovery risk from this lens |
| --- | --- | --- |
| Original | Own names, own art, own place layout, own loop | Low |
| Kit-based and diverged | Kit code present, names and place renamed, loop and first minute changed | Medium, depends on packaging |
| Template clone | Default names, shared thumbnail style, same loop and title pattern as a current hit | High |
| Mutated hit | Same or similar loop to a hit, but new title, thumbnail and a meaningful twist | Medium, depends on the twist |

If the classification is uncertain, say which two classes you are choosing between and what single piece of evidence would decide it. Then ask for that evidence.

## 3. When following a trend is legitimate

### 3.1 The official line

Roblox guidance says creators can still follow trends if they add differentiated value with unique content and accurately represent that uniqueness in the title, images, description and place files. [official]

The guidance is permissive, not prohibitive. Trends are allowed. Copying is what gets penalized. Use this framing with the developer so that the advice is not "never follow a trend" but "follow it with something that is actually different and describe it accurately."

### 3.2 The four-question test

Ask these questions in order. Record the answer to each with a label.

1. **What does a player get here that the trend leader does not give?** The answer must be concrete: a new mechanic, a new decision, a new setting, a new progression layer, a new social feature or a new audience. "Better graphics" and "more content" are not enough on their own. [user, inferred]
2. **Is that difference in the place files, not only in the marketing?** The official guidance refers to place files, so a difference that exists only in the thumbnail does not count. [official, inferred]
3. **Do the title, thumbnail, description and genre describe that difference accurately?** Misleading metadata breaks the conduct rules, and an inaccurate thumbnail is also a risk for the official thumbnail guidance, which requires that thumbnails accurately reflect the experience. [official]
4. **Does a player who has just played the trend leader feel they got something new within the first minute?** This is the first-minute promise test. If the answer is no, the discovery signal (play-through and bounce) will show it. [inferred]

Reading the results:

- All four yes: the trend is legitimate for this developer.
- Only question 1 yes: the developer has a design but no packaging. Fix the place files and the first minute before worrying about the thumbnail.
- Question 1 yes and question 2 no: the difference is marketing only. Do not proceed as a trend follower until the place changes.
- Questions 1 and 2 no: the project is a clone. Move to section 8.

### 3.3 Trend timing

Timing depends on the trend's phase, which you must estimate from evidence, not from feeling.

- **Early trend** (few games, demand visible, growing search results): following is a reasonable bet if the developer can build a distinct version quickly. The main risk is that the trend ends before they finish. [inferred]
- **Middle trend** (many games, many similar titles, the top results share a title pattern): follow only with a clear, visible twist. The default is to mutate, not to copy. [inferred]
- **Late trend** (saturated, the top results are old, declining active players are visible): do not enter with a copy. Enter only with a meaningfully different execution, a new audience, or a twist that the top results do not offer. [inferred]

Trend phase is also a question for the developer's own data. Ask for the active players and created dates of the top five games in the fantasy. A fantasy with many recent creations and falling active players per game is in a later phase than the search volume alone suggests. [user, inferred]

## 4. Speed versus quality in trend chasing

Trend chasing has a real trade-off. A fast copy can ship in days and catch the tail of demand. A slow, well-built variant ships later and has its own identity. The mistake is to measure both by calendar time instead of by trend phase.

| Approach | Time to ship | Discovery risk | Ceiling | Good when |
| --- | --- | --- | --- | --- |
| Direct clone (same title pattern, same thumbnail, same place) | Fastest | High | Low | Almost never for a long-term game. Only as a short income test, with the risk stated |
| Repackaged clone (new title and thumbnail, same place and loop) | Fast | High, because the place files still resemble the original | Low to medium | Not recommended. The speaker's own example shows packaging can matter, but it is an anecdote, and the official rule covers place files too |
| Mutation with packaging and a small twist (new theme or setting, same core verbs) | Fast to medium | Medium | Medium | The loop is proven and the twist is small but real and visible in the thumbnail |
| Mutation with a loop twist (new decision or constraint) | Medium to slow | Lower | Higher | The developer has design capacity and the twist is clear in the first minute |
| Original fantasy with demand but weak execution | Slowest | Varies | Varies | Demand is high, the top results are weak, and the developer can execute better |

The speaker reports that "Don't Steal the Bobo" kept the same core loop as the "Don't Wake" clones, changed the title and thumbnail, and still had about 9.5K concurrent users at the time of recording. He reads this as a packaging story. [speaker anecdote] This is one example, it is not a general rule, and the claim that it is "exactly the same game" is his reading. Do not repeat it as a finding. Use it only to show that packaging can change the outcome, and that a packaging-only change still carries the official discovery risk if the place files resemble the original.

Designers disagree about speed. Lieberman and Montgomery's research says followers can free-ride on market development and learn from the pioneer's mistakes, so fast following can beat first-mover entry. Fast followers with complementary assets often do well. But a fast follower with no distinct product is just a copy. Default: follow fast only when the twist is visible and real. Deviate when the developer has an existing audience or a distribution advantage that makes a fast copy less risky.

## 5. Entering a trending fantasy late: mutation

Mutation keeps what players already understand (the fantasy, the basic verbs, the general loop) and changes what discovery and players compare (title, thumbnail, first minute, and one meaningful twist in the loop). The goal is not a new genre. The goal is a game that a player can tell apart from the top results in one glance.

### 5.1 Mutation levels

Each level includes the one before it.

1. **Packaging.** New title, new thumbnail, new icon. Minimal build effort. Works only if the place and loop are not themselves a near copy. Official discovery risk remains. [official, inferred]
2. **Theme twist.** A modifier on the fantasy that changes setting, art and a few rules. The speaker's examples are ice fishing, fish tank and cage fishing, which he says survived while generic fishing games fell in player counts. [speaker anecdote]
3. **Loop twist.** A new decision, constraint or resource that changes the minute-to-minute choice. This requires gameplay work. Use the roblox-core-loop skill for the design review. [inferred]
4. **Audience twist.** The same or a similar game designed for an audience that the market does not serve well. The speaker reports that the game Emergency Roleplay is played by adults who are first responders, and that no other platform serves that need as well. This is secondhand and unverified. [speaker anecdote] The jobs-to-be-done lens (Christensen) is the right tool here: ask what job a player hires this game to do, and whether the top results do that job.

Rule: a mutation must be describable in one short sentence that a player understands from the thumbnail. "Ice fishing" passes. "Fishing, but better" fails, because it names no difference.

### 5.2 Find demand with poor execution

The speaker's term is a "purple ocean": high demand, poor execution. It is an informal business term, not an academic framework. Use it as a working label and say so.

Method:

- Search the fantasy on Roblox. Record the top results, their titles and their thumbnails. [user, or Claude with web tools if available]
- Play three to five of the top results. Write down what each does badly in the first minute and in the loop. The speaker's advice is to find a way to make the game ten times better. Treat "ten times" as rhetoric. The useful part is the list of specific weaknesses. [speaker anecdote, inferred]
- Ask whether the weaknesses are the kind a twist can fix. A poor thumbnail is fixed by packaging. A shallow loop is fixed by a loop twist. A market with strong, well-executed incumbents is not fixed by either, and that is a reason to pick another fantasy.

The speaker's examples are of his reading at recording time, so do not repeat them as current facts. He cites an airport fantasy with demand and few strong games, a firefighter fantasy with one dominant game, and the hide-and-seek genre, where a developer he cites (Cole) took share with Hide or Die by seeing demand and poor execution. [speaker anecdote]

### 5.3 Use the Blue Ocean method to choose the twist

Kim and Mauborgne's Blue Ocean Strategy (2005) gives two tools that fit this problem:

- **Strategy canvas.** List the factors the market competes on (for example: first-minute clarity, progression depth, social play, art style, session length, cost of entry). Plot the top results and the proposed game on each factor. The factors where every top result scores high are the red ocean. The factors where nobody is strong are the open space.
- **Four Actions Framework.** Eliminate, reduce, raise or create factors. Use it to pick the twist. The factor you raise or create should be one that no top result competes on. The factor you eliminate or reduce should be one players in this fantasy do not value. Value innovation means differentiating and cutting cost at the same time.

Output of this method is a short list of one to three candidate twists, each with its canvas position and the factor it changes. Do not produce more than three in a first pass. Too many options dilute the choice.

### 5.4 Whether to enter a new market

The speaker warns that entering a brand-new fantasy with no existing demand is risky. The research supports the warning: pioneer advantage is contingent, pioneers face higher uncertainty, and first-mover advantage does not guarantee success. Default: enter a fantasy where demand already exists. Deviate only when the developer has evidence of demand the search does not show (a community, a known audience, a creator following) and can name it. [inferred, Lieberman and Montgomery]

## 6. IP, copyright, trademarks and impersonation

These limits apply regardless of how much the developer wants to copy. Claude must enforce them. Claude does not decide them for the developer, and does not provide legal advice.

### 6.1 Hard limits

- Never use another game's name, logo, title lettering, branding, characters, art, models, audio, UI or screenshots in the title, description, thumbnails, icon, keywords or shipped product. This includes keyword stuffing with another game's name.
- Never use trademarked names of brands, franchises, shows, public figures or other products in a title or thumbnail to suggest affiliation or endorsement.
- Never design a title, thumbnail or icon that looks like an official Roblox interface, a platform badge, or another developer's game page.
- Never copy another developer's scripts, modules, UI or assets into the game unless the license for that material allows it, and the developer has checked that license.
- Never present a copy as an official sequel, continuation or version of another game unless the rights holder has authorized it.

### 6.2 What is generally free to reuse

General principle, not legal advice: game ideas, genres, mechanics, verbs and fantasies are generally not protected by copyright. Specific expression is protected: code, art, audio, names, characters, logos and written text. The speaker's examples about "the same core loop" concern mechanics, which are not in themselves a copyright violation, but they are still a discovery problem under section 1. [inferred]

Tell the developer clearly that "the mechanic is free to use" and "the thing the mechanic is wrapped in is not free to copy" are different statements. Where a name or asset is close to a real trademark, recommend that the developer check with a lawyer before shipping. Do not assert that a specific name is or is not a trademark.

### 6.3 Free kits, free models and credits

- Check the license or terms of every free model, plugin, kit, sound or script the repository uses. Do not assume that free means unrestricted. [inferred]
- Leftover credit text may be a license condition. Do not remove credits from a licensed asset to hide the source. Check whether the license requires attribution. If it does, keep the attribution where the license says. [inferred]
- Do not describe a kit-based game as wholly original in the store description. Under the accurate-representation rule, the description should match the work. [official, inferred]
- If the license forbids commercial use, or requires a separate agreement, the game cannot ship with that material until the developer has the right to use it. Flag it as a blocker, not a polish item. [inferred]

### 6.4 Impersonation

Impersonation is different from copying. A thumbnail or title can impersonate a real company, brand, creator, official Roblox product or another developer's game even if no asset is copied, by matching the typography, colors, layout or name closely enough that a player would believe there is a connection. Treat it as a hard limit.

## 7. Ethics

- The metadata must describe what the game does. The Roblox Rules of Conduct prohibit misleading metadata used to drive discoverability. Ethics and policy point the same way here. [official]
- Do not use clickbait thumbnails. Staff have warned that clickbait can trigger low-quality warnings. [official]
- Do not copy another developer's work and present it as original. The original developer loses players and the platform loses trust in its recommendations. The developer doing the copy also loses, because copies are deprioritized. [official, inferred]
- Income from templates is a real choice. The developer decides what they build. Claude's job is to state the risks accurately, to refuse the parts that cross the hard limits, and to offer a better path. Claude should not lecture, moralize or pretend the copy is impossible to ship.

## 8. Responding when a developer wants to clone a hit

Follow this sequence. Do not skip the risk statement, and do not skip the alternative.

1. **Classify the request.** Which of these is it?
   - (a) Reproduce the hit's loop, title pattern and thumbnail.
   - (b) Reuse the hit's name, assets, branding or characters.
   - (c) Follow the trend with a twist.
   - (d) Start from a free kit or template.
2. **Refuse the hard-limit parts plainly.** For (b), say that the name, assets and branding cannot be used, and say why in one sentence (intellectual property and impersonation, plus the conduct rules). Then offer to build the same design space with original names, art and a distinct place.
3. **State the risks in plain language.** For (a) and (d), give three to five bullets, for example:
   - The official guidance says metadata and place files that closely resemble existing experiences are deprioritized in recommendations and search. [official]
   - The copy competes on the same search results as the original, and the first-session comparison is with the original. [inferred]
   - The ceiling of a copy is set by the hit's loop, and the hit already has the early players. [inferred]
   - Trend phase matters. A copy that ships after saturation enters the phase where clones die. [speaker anecdote, inferred]
   - Time spent on the copy is time not spent on the differentiating part. [inferred]
4. **Offer the mutation path.** Ask three questions:
   - What is the one loop decision in the hit that you would change to make it a different game?
   - Who would play yours and not the hit? Describe the player.
   - What would a player see in your thumbnail that they cannot see in the top results?
5. **Ask for the data in section 2.1** before recommending a specific twist. Do not pretend to know the market.
6. **Offer the mutation levels in section 5.1**, from packaging to loop twist, and say which level the developer's answers point to.
7. **Respect the decision after the risks are stated.** If the developer still wants a near copy as an income test, help with the parts that are legally fine and differentiated (original names, original art, a distinct place), keep the discovery risk stated in the plan, and do not help with the hard-limit parts.

Sample wording, paraphrase it to fit the case:

> Copying the hit's loop is not illegal, but the way it is packaged matters. Roblox's discovery guidance deprioritizes games whose metadata and place files closely resemble existing ones, and a copy of a hit will be compared with the hit by every player who sees it. The name and branding cannot be used at all. If you want to build in this space, the stronger path is to find the one decision in the loop you would change, make that the centre of the game, and package it with your own title and thumbnail. I can help with that: tell me what the hit does in its first minute, and what you would change.

## 9. Common mistakes

- Treating a clone as a thumbnail problem. The official rule covers metadata and place files.
- Assuming a template is safe because it was published or passed review. Review and discovery are separate systems.
- Removing credits from a licensed asset to hide its source. This is a license problem and a misrepresentation.
- Repeating the speaker's player counts or the "exact same game" claim as data. They are anecdotes from the recording date.
- Recommending a mutation without knowing the trend phase.
- Calling a name change a twist. A twist changes a decision the player makes.
- Treating every kit-based project as a clone. A diverged kit-based game can be original in every way players see.
- Stating copyright or trademark conclusions as settled law. Use the general principle and recommend a lawyer for anything close to a real trademark.
- Refusing the whole request when only the hard-limit parts need refusing. Offer the legal parts.
- Giving the developer a list of ten options. Three is the default.

## Output Claude should produce

When applying this file, Claude's critique and plan should contain, in this order:

1. **Classification** of the project (original, kit-based and diverged, template clone, mutated hit), with the signals that support it and their labels. Include the confidence level and the single piece of evidence that would change the class.
2. **Trend phase statement** for the fantasy, with the evidence and the data still missing.
3. **Discovery-risk statement** tied to the official uniqueness guidance, naming the specific metadata and place elements that resemble existing content, if any.
4. **Hard-limit findings**: every name, asset, credit or branding item that crosses an IP, license or impersonation limit, with the file or field where it appears and the required fix.
5. **Mutation options**: at most three, each with the mutation level, a one-sentence description the thumbnail could carry, the Blue Ocean factor it changes, and the speed-versus-ceiling trade-off from section 4.
6. **Data requests**: a numbered list from section 2.1, so the developer knows exactly what to bring.
7. **Numbered change plan** items for renaming, repackaging, replacing or removing assets, and for any gameplay twist. Gameplay items point to the roblox-core-loop skill and to the code file in the references folder, if one is relevant. Do not write Luau in this file's output.
8. **Risk statement** for any path the developer chooses that keeps a near copy, with the parts that are still blocked.
