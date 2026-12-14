# Core fantasy and adaptation: turning an outside game into a Roblox game

When to read this: the developer has an idea that already exists off-platform (a browser game, a console or PC game, a mobile hit, a Flash classic, an adult title) and wants to know what to keep, what to change, and how to pitch the adaptation. Also read it when an idea is "a game like X" and you need to decide whether the copy is about the fantasy, the loop, or the theme.

This file covers three things: how to state the core fantasy of an idea in one sentence and test it, how to separate fantasy from loop from theme, and a playbook for adapting an off-platform game to Roblox. It ends with an adaptation spec template. It does not cover where to find ideas (see `01-idea-sources-off-platform.md`), how to score demand (see `02-demand-signals-and-scoring.md`), or IP and ethics rules in depth (see `05-ip-originality-and-ethics.md`). Trend-based minigames are in `04-trends-challenges-and-minigames.md`. Code is in `11-luau-prototype-kit.md`.

## 1. Evidence labels used in this file

Use these labels in every critique, plan and spec you write for the developer:

- `[user]`: something the developer told you, showed you, or gave you as a number (screenshots, play counts, their own notes).
- `[web]`: something you checked online in this session. Record the source. If you cannot browse, do not use this label.
- `[inferred]`: your own reasoning from the evidence. State the reasoning in one line.
- `[speaker anecdote]`: a claim from the source transcript (a creator who paid $300 for a consultation, describing his own method and games). Treat every figure as unverified.
- `[code path:line]`: a fact you read in the developer's repository. Use this when you judge reuse.

Never invent a visit count, download number, date, or claim about a real game. If you do not have a number, say "no number yet" and write down what number would settle the question.

## 2. Core fantasy: who the player gets to be

### 2.1 Definition

The core fantasy is the role, identity, or power the player gets to occupy while playing. It answers "who am I, and what do I get to do that I cannot do in real life?" The answer is usually a job, a character type, or a situation with stakes.

Examples of core fantasies, stated generically:

- a person who runs a small business and watches it grow
- a stealth agent who must not be seen
- a pilot or driver who must do something fast and precise
- a monster or animal that grows and dominates a space
- a judge, referee or authority figure who makes calls under pressure
- a survivor who must get through a dangerous place with limited resources

These are illustrations only. The fantasy is specific to the game in front of you; do not reuse them as a template.

### 2.2 Why the fantasy matters for clicks and retention

The core fantasy is the thing a player can understand in one glance. That matters at two points in the funnel.

- Clicks (discovery): The thumbnail, icon, and first line of the description have to communicate the role. A player scrolling a feed decides in a second or two whether the role appeals to them. If the fantasy is not visible in the thumbnail, the game is asking the player to read the description before they care. See `roblox-market-fit` files `05-metadata-title-thumbnail-icon.md` and `15-off-platform-demand-signals.md` for how to show it.
- Retention (coming back): The loop gives the player something to repeat. The fantasy gives them a reason to want to repeat it. A loop without a fantasy feels like chores; a fantasy without a loop feels like a costume. Both are needed. When the first-session playtime is short, check whether the fantasy was felt in the first minute (see `roblox-first-minute`).

Rules for Claude:

- Write the core fantasy as one sentence before you critique anything else. If you cannot, the idea is not ready. Say so.
- Check that the fantasy is visible in the first screenshot, the first 10 seconds of footage, and the first sentence of the description.
- Do not accept "it's a fun game" as a fantasy. Ask what the player becomes.

### 2.3 The one-sentence statement

Use this template. Fill every slot, then read it aloud.

> You are a [role or identity] who must [core action] [against or within a constraint], and the moment that matters is [the moment of mastery, reveal, or expression].

Rules:

- The role must be a specific person or thing. "A player" and "a hero" fail. "A night-shift parking attendant" passes.
- The constraint must create stakes. "Against a clock," "without being seen," "with limited money" are constraints. "In a fun world" is not.
- The moment slot must name something the player will show to a friend or repeat for. This is the bridge to the clippable-moments discussion in section 3.

Worked generic example (illustrative, not a real game):

> You are a tow-truck driver who must pull stranded cars off a busy highway before the next one crashes into them, and the moment that matters is the perfect hook-up under pressure.

Test the sentence:

- Could a 10-year-old repeat it back? If not, it is too abstract.
- Could a thumbnail show it? If not, it is not visual enough.
- Does the loop serve the sentence? If the loop is "click to earn coins" and the sentence is about a tow-truck driver, the loop does not express the fantasy. Flag it.

### 2.4 The airport TSA agent example [speaker anecdote]

The source transcript uses an airport security game found on CrazyGames as a worked example. The speaker reports:

- about 85,000 votes on the browser portal, which he calls modest;
- a large YouTuber played it years earlier, reported at 6.2 million views, roughly four years before the talk;
- the speaker reads this as demand for either the core fantasy (being an airport TSA agent) or the clippable, funny moments, and says the reader must "look for actual data that backs up the idea";
- the next step he describes is to check Roblox: which airport security games exist, what genres they are, and whether they actually deliver the same fantasy.

What Claude should take from it:

- The speaker's own check is right: a popular browser game is not enough. Check whether the fantasy is already served on Roblox and whether the existing Roblox games deliver it.
- The fantasy question and the clippable-moments question are different (section 3). The speaker does not separate them cleanly, and the 6.2M-view figure alone does not tell you which one drove it.
- Four years of age on a video is a weak demand signal on its own. Look for recent creator activity and recent Roblox demand (see `02-demand-signals-and-scoring.md`).

## 3. Separating fantasy, loop and theme

Most idea arguments blur three things. Separate them before you judge the idea.

| Layer | Question it answers | Example of changing it | Effect on the game |
|---|---|---|---|
| Core fantasy | Who am I? | tow-truck driver to parking attendant | changes what the player wants to be and what the thumbnail shows |
| Core loop | What do I repeat, minute to minute? | hook-up cars to clear a road to tap-to-collect | changes what the player does, and the skill and feedback |
| Theme and skin | What does it look like and what is it called? | highway and tow trucks to a fantasy city and a trolley | changes the look, name and cultural signal; does not change the rules |

Rules for Claude:

- Ask the developer which layer they are copying. Most copies are of the loop, and the theme is changed. Some copies are of the fantasy, and the loop is changed. Both can work; they lead to different adaptation plans.
- If the developer changes only the theme, the adaptation is probably a reskin. Reskins carry the highest IP and clone risk (section 6.4), and the lowest originality.
- If the developer changes only the loop but keeps the fantasy, check whether the new loop still produces the fantasy. A tow-truck fantasy with a tap-to-collect loop has lost its fantasy.
- If the developer keeps everything but the platform, the adaptation is mostly technical (section 4). Check the originality issues (section 6).

### 3.1 The "demand for the fantasy OR clippable moments" ambiguity

The speaker says a big creator video on an airport game shows demand "for either the core fantasy or for hilarious, clippable moments." He does not say how to tell which. This matters because the two need different designs.

- Demand for the fantasy is durable and spreads across many games. The player wants to be the role, and any game that delivers the role gets played.
- Demand for clippable moments is a spike around specific events (a physics fail, a reveal, a funny reaction). It spreads through clips, and the game is only the stage for the clip.

Diagnostic checks Claude should walk through with the developer:

1. Read the creator's video title and thumbnail. Does it promote the role ("I became an airport agent") or the event ("this went wrong")? A title that names the event is evidence of clippable demand.
2. Look at the comments under the video or clip. Comments that talk about the role, the job or wanting to do it are fantasy evidence. Comments that quote a specific funny moment, or ask "how did that happen," are clippable-moment evidence. Quote the comments the developer shows you; do not invent them.
3. Check whether the video's watch pattern is about the role or the fail. You will not have analytics. Ask the developer to watch two videos and note where the viewer's interest seems to peak. Ask them to note whether the creator spends the video playing normally or reacting to a fail.
4. Search Roblox for the role. If many Roblox games deliver the role and get play, the fantasy has demand on-platform. If the role exists only in browser games and in clips, the demand may be for the moments.
5. Run a stripped test. Remove the funniest possible failure (the physics chaos, the dramatic reveal) from a greybox build. Ask: is the role still satisfying to perform? If yes, the fantasy carries it. If no, the clip was carrying it (see `06-scope-feasibility-and-prototyping.md` for greybox rules).

Default when the evidence is mixed: treat it as clippable-moment demand first, because it is cheaper to test, and require the fantasy test (step 5) before committing to a build. When the answer is clearly fantasy demand, build around the role and make the moments a bonus. When it is clearly clippable demand, design the moments on purpose (section 5), and accept that the game may need a short shelf life unless the moments are repeatable.

Anti-pattern: treating the view count of a single funny clip as proof of demand for the whole game. The clip can be the only good moment in the game.

### 3.2 Speaker's point about "would a kid understand it?"

The speaker says a key skill is taking an adult game (Quarantine Zone: The Last Check is cited, which he describes as obviously M-rated) and simplifying its mechanics so a large Roblox audience can read them quickly. He frames this as: "would a kid understand how to play this?" [speaker anecdote]

Treat the question as a readability test. It is developed further in `roblox-market-fit` `16-readable-proven-mechanics.md`. In this file, apply it at the fantasy level: can a young player tell what role they are playing and what to do within five seconds? If not, the fantasy has to be rewritten, not just the controls.

## 4. The adaptation playbook: off-platform to Roblox

For each dimension below, state the source game's version, the Roblox version, what must be kept, and the risk. Do not adapt on feel alone; each change should have a reason.

### 4.1 2D to 3D

Many browser and Flash games are 2D. The speaker notes that a 2D game such as a fishing game with 3 million ratings "takes some creativity to turn into a working 3D Roblox game" [speaker anecdote]. He also prefers Unity-made browser games because they are often already 3D and easier to translate.

Rules:

- Ask what the 2D game's core readability depends on: the side-view silhouette, the lane layout, the screen-edge feedback. Those do not carry over automatically.
- Decide what becomes the third dimension of play. Options: depth becomes a real lane or vertical axis; the camera follows the player; the world becomes a sandbox the player moves through.
- Keep the one thing the 2D game does perfectly. Usually it is the timing, the aim, or the drop. Make that the first prototype.
- Expect a 3D version to need more art and more camera work. Count this in the scope budget (see `06-scope-feasibility-and-prototyping.md`).
- Check the camera early. A 3D camera that hides the decision the 2D game made obvious is the most common failure.

Anti-pattern: a 2D one-screen game stretched into a large open world. The loop was about a single screen; the world dilutes it.

### 4.2 Single-player to multiplayer and social

Most browser games are single-player or score-based. Roblox is social by default. The speaker's favorite format, challenge minigames, depends on this (see file 04). Options for turning a single-player loop into a social one:

- Co-op: players share a goal (survive, build, deliver). Use when the fantasy is about a team (a crew, a rescue, a shift).
- Versus: players compete on the same loop. Use when the score or the timing is the fantasy (race, duel, reaction).
- Asymmetric: players have different roles in the same match (one hunts, one hides; one sells, one buys). Use when the fantasy has two sides. The Prop Hunt and Hide or Die lineage is asymmetric [speaker anecdote for Hide or Die's 6v6 change; the Garry's Mod Prop Hunt origin is in the transcript].
- Party: many players at once, short rounds, elimination or ranking. Use for quick, low-commitment sessions.

Rules:

- Pick the social shape from the fantasy, not from what is popular. A solo fantasy (a lone survivor) can still be social by putting players in the same space without forcing teams.
- Check the minimum player count. A game that needs six players in the first minute loses players who arrive alone. Design for one player plus bots or a quick-start mode, and for a full server.
- Define what a player does while waiting for others. Empty lobbies drop retention fast; this is a standard multiplayer design concern. Flag it if the adaptation has no answer.
- Check the cost of griefing. Versus and asymmetric games need a rule for team-killing, camping, and disrupting others. Decide it up front.

Anti-pattern: adding multiplayer to a single-player game by putting many players in the same map with no interaction. That gives crowding, not social play.

### 4.3 Long sessions to short mobile sessions

Browser and PC games often assume long sessions. Roblox's audience is largely mobile, and the research notes record about 80 percent mobile use [web-unverified; verify before quoting to the developer]. Short sessions are normal.

Rules:

- Measure the source game's natural session length from its genre and the creator's play footage. A 40-minute strategy match cannot be the first-session experience on a phone.
- Cut the match or run into rounds of 2 to 5 minutes where the fantasy still happens. Keep a bigger story or progression on top (see section 4.7).
- Make the first success happen inside the first minute. See `roblox-first-minute`.
- Save progress between sessions if the game has any progression. Players on mobile leave and return.
- Check the interrupt case. A player who leaves mid-round must not lose everything, and a rejoining player must find the game in a sensible state.

Anti-pattern: keeping a PC session length and calling it "pacing it later."

### 4.4 Keyboard and mouse to touch

Many source games use keyboard keys, precise aiming, or hotkeys. On a phone, every input is a finger target.

Rules:

- List every input in the source game. For each, decide: tap, hold, swipe, on-screen button, or remove.
- Remove any input that needs precise aim. Replace aim with a target that snaps, a lock, or a timing-based action. Only do this if the fantasy survives the change.
- Check the minimum touch target and thumb reach. See `roblox-market-fit` `17-mobile-friction-audit.md`.
- Do not hide actions in gestures the player has no reason to guess. Use visible buttons for the core action.
- Plan for console and PC players too, but design the phone first. Roblox's audience is mostly on phones, so the source game's PC control scheme is the wrong baseline.

Anti-pattern: keeping a keyboard-only hotkey as the only way to do the core action.

### 4.5 Adult and M-rated sources: rework to the target maturity label

This is the most important adaptation rule in this file, and the one most often broken. The speaker is right that adult games can be simplified. He does not say the rework must change the maturity label, and that is required.

Roblox maturity labels (research notes; check the current Creator Hub maturity questionnaire before relying on them):

- Minimal, Mild, Moderate, Restricted.
- Violence depends on the consequence shown. Unrealistic consequences, such as bodies disappearing at zero health or light flashing on a hit, are Mild territory. Implied or off-screen violence is at least Mild.
- Moderate covers non-graphic, realistic-looking violence, light realistic blood, moderate fear, and unplayable gambling content.
- Restricted covers strong violence, heavy realistic blood, romantic themes, alcohol and strong language. It is 18+ and age-verified only.

Age-based accounts (announced April 2026, rolled out globally June 2026) [official, Roblox newsroom + Help Center]: Roblox Kids (ages 5–8) can access only Minimal and Mild games that passed Roblox's selection process; Roblox Select (ages 9–15 per the newsroom, 9–12 per one Help Center page) can access games rated up to Moderate; standard accounts (16+) can access everything except Restricted (18+ age-verified only). Selection/evaluation rules can change — check Creator Hub "Roblox Kids and Select" before a launch decision.

Practical rule: to reach the youngest players (Kids), target Minimal/Mild AND pass the selection process; for 9–15 (Select), Moderate is allowed but Mild keeps both doors open.

What to do with an adult source:

1. Name the source game's rating or its equivalent (if it is rated M, say so). Mark it as `[web]` only if you checked the rating. Otherwise `[user]` or `[inferred]`.
2. Write the target label the developer intends (Minimal, Mild or Moderate). Choose the label before the design, not after.
3. For each element that drives the adult rating, decide the change:
   - blood and gore: remove, or show consequence without realistic blood;
   - fear and horror: reduce to playful tension; avoid jump-scares and dark imagery aimed at children;
   - death: make it unrealistic (the character goes limp and respawns, or the object pops into a sparkle);
   - weapons: keep the fantasy with cartoon or non-lethal effects;
   - language and themes: remove them entirely;
   - gambling-like mechanics: check the Moderate rule about unplayable gambling content and the economy rules in `roblox-monetization`.
4. Re-check the label after the rework. Do not assume the label is still the same.

Anti-pattern: "We'll tone it down later." The label affects who can see the game and what the game can do. Decide it at the start.

### 4.6 Complex mechanics to readable mechanics

Adult and strategy games often have deep systems: many resources, hidden numbers, long rules. Roblox games need to be readable quickly.

Rules:

- Cut the mechanic count to what the fantasy needs. List every system, then keep the ones the core fantasy requires. Everything else is a later unlock or cut.
- Show the consequence of each action on screen. If a player cannot see what happened, they cannot learn.
- Use familiar Roblox conventions where they fit (menus, shop icons, proximity prompts). See `roblox-market-fit` `16-readable-proven-mechanics.md` section 5.
- Test readability with someone who has not played the source game. Watch them for 2 minutes. Count the number of times they ask what to do.

Quarantine Zone anecdote [speaker anecdote]: the speaker says a Roblox game took the same core loop as an M-rated adult game and made it readable. The transcript gives no detail about what was cut, so do not invent details. Use the anecdote only as an example of the skill, not as evidence about any specific Roblox game.

### 4.7 Premium game to free-to-play loop

Off-platform games are often sold once (a premium price, a Steam or console purchase). A Roblox game is usually free to join, and revenue comes from in-experience spending. Adapting a premium game changes the economics as well as the design.

Rules:

- Identify the source game's progression. A premium game often has a campaign with a fixed end. A Roblox game needs something to return to: progression, a sink for currency, a reason to log in again. Check the core loop (see `roblox-core-loop`).
- Decide where monetization hooks sit. The purchase must be optional and must not block the fantasy. See `roblox-monetization` for products, passes and pricing.
- Watch for pay-to-win in a versus or competitive adaptation. Paid advantage in a fantasy that depends on skill is a retention risk.
- Decide what the free player gets. A fully paywalled fantasy will not be discovered by the young audience described in section 4.5.
- Do not design a monetization model before the core fantasy and loop work. Monetization shapes the loop, but a bad loop cannot be monetized.

Anti-pattern: copying a premium game's campaign and adding a shop on top. The campaign does not replay, and the shop is then the only reason to stay.

### 4.8 Theme reskin with a current trend

The speaker's example is My Singing Monsters, a mobile game with 50 million downloads [speaker anecdote], which is mostly a children's game. Cole's Roblox game, My Singing Brainrot, reskinned it with a theme that was trending at the same time, "brainrot." The transcript reports the game at about 300 million visits [speaker anecdote; unverified].

Lessons Claude should draw, with caveats:

- A reskin is cheap and fast. It is a legitimate way to catch a trend, but it is the easiest to clone and the most likely to be deprioritized if it closely resembles other experiences (see `05-ip-originality-and-ethics.md` and `roblox-market-fit` `07-templates-clones-and-trends.md`).
- The source game's audience and maturity already fit. The speaker says the source was "mostly a kids' game, so there wasn't much to rework." Check the source rating before you assume this (section 4.5).
- A trend term in the title is a legitimate signal if the game delivers the trend. Do not use it if the game does not.

Warnings Claude must state every time a reskin is proposed:

- Trademark risk: naming a reskin close to a famous brand is risky. "My Singing ___" sits next to "My Singing Monsters," and the speaker presents the pattern as smart. Treat it as a risk to flag, not a method to copy. Do not suggest a name that includes another game's brand or a near variant of it.
- Copyright and look-and-feel risk: copying another game's characters, art, music, UI look, or distinctive names can infringe, even if the mechanics are free to use (see file 05).
- Roblox policy: misleading metadata is banned under the Rules of Conduct, and experiences that closely resemble existing ones may be deprioritized. A trend-led title must describe the game accurately.

Anti-pattern: a name that suggests the game is official or affiliated with another brand.

### 4.9 Adding clippable moments for creator content

Creators make content from short, surprising, repeatable moments. Games that produce them get more clips, which can drive discovery. This is the speaker's clippable-moments point from section 3.1, but it can be designed on purpose.

Types of moments that tend to produce clips [inferred from the speaker's examples and common game design; not a measured rule]:

- physics chaos: an object or character behaves unexpectedly in a way the player can see;
- reveals: a hidden role, number or outcome shown with a clear beat (the hidden-role format in file 04 is built on this);
- funny fails: a failure that looks silly and is easy to understand;
- sudden comebacks or clutch wins in a round;
- players reacting to each other in a way that is not harmful to others.

Rules:

- Design the moment, then test it in greybox. A moment that only happens by accident is not a feature.
- Make the moment repeatable. A one-off is a clip that cannot be repeated for the next creator.
- Make it short and readable. Viewers need to understand it in the first two seconds of a clip.
- Keep it harmless to others. A clip that shows one player harassing another is an ethics and policy risk, not a discovery win. Check Roblox's community standards before you design a moment around humiliating another player.
- Measure it. Track how often players record or share, if the platform exposes it. If not, ask the developer to track creator videos that feature the moment.

Anti-pattern: designing for clips at the cost of the loop. The clip is a bonus on top of the core fantasy and loop.

## 5. Adaptation spec template

Every adaptation the developer approves gets one spec. Produce it in the output, not as code. Fill every field. If a field is unknown, write "unknown" and list what would resolve it.

```
Adaptation spec: [working title]

1. Source
   - Name of the source game (exact): [name]
   - Platform(s) and format: [browser 2D / browser 3D / PC / console / mobile / other]
   - Rating or equivalent: [rating, or unknown]
   - Evidence of demand: [list each item with its label: [user], [web], [inferred], [speaker anecdote]]
   - Creator videos or comments, if any: [links or quotes, with dates]

2. Core fantasy
   - One-sentence statement (section 2.3): [sentence]
   - Test result: [can a young player say it back? can the thumbnail show it?]
   - Demand type: [fantasy / clippable moments / both / unclear] with reason (section 3.1)

3. What is kept
   - Core loop elements kept: [list]
   - Fantasy elements kept: [list]
   - What the source does perfectly that the prototype must capture first: [one item]

4. What changes (one row per change)
   | Dimension | Source version | Roblox version | Reason | Risk |
   |---|---|---|---|---|
   | Dimension (2D/3D, social shape, session length, input, maturity, complexity, monetization, theme) | | | | |

5. Target maturity label
   - Intended label: [Minimal / Mild / Moderate]
   - Elements that drive the label in the source, and the change for each: [list]
   - Account-tier check: [age tiers the label allows, verified against the current Roblox docs, date checked]

6. Social shape and minimum players
   - Shape: [solo / co-op / versus / asymmetric / party]
   - Minimum players to start: [number, and the bot or quick-start plan]
   - Waiting behavior: [what a player does while waiting]
   - Griefing rule: [what is blocked and how]

7. Input and session plan
   - Input map (every source input and its Roblox version): [table]
   - Target session length: [minutes]
   - Save and rejoin behavior: [description]

8. Monetization hooks (optional, and only after the loop works)
   - Free path: [what a free player gets]
   - Optional purchases: [list; link to roblox-monetization]
   - Pay-to-win check: [pass / fail with reason]

9. IP and naming
   - Name: [working name]; trademark check: [done / not done; reason]
   - Copied assets: [none / list with license]
   - Policy check (misleading metadata, similarity to existing experiences): [result]

10. Validation plan
   - First prototype: [greybox scope; see file 06]
   - Test with: [how many players, what age group, what device]
   - Kill criterion: [what result ends the project]
   - Evidence to collect: [list]
```

## 6. Ethics, IP and originality checks

These checks apply to every adaptation. The full rules are in file 05. This section lists the points that are most often broken in adaptations.

### 6.1 Mechanics and genres are free, expression is not

Copyright in the United States protects expression, not ideas, systems or game mechanics (see file 05). A tower-defense loop is not owned by one studio. Its art, names, characters, sound, UI look and specific level design can be owned. A clone that copies the expressive parts can infringe even when the mechanics are common (the case law summary is in file 05).

Rules:

- Adapt the mechanic. Do not copy the art, the name, the music, or the level layouts.
- Write the new art brief from scratch. Do not reference the source game's screenshots as a style guide for the new art beyond the mood.
- Record the origin of every mechanic in the spec, so the developer can show it was re-expressed.

This is general legal information, not legal advice. When the developer intends to publish a close adaptation, recommend a lawyer.

### 6.2 "Done outside Roblox and worked" raises odds, does not guarantee them

The speaker's first checklist item is "has this game idea been done outside of Roblox before and worked?" [speaker anecdote]. Treat "worked" as a question, not a fact:

- We hear about the hits. Failed browser games and failed mobile games do not get talked about, so the sample is biased toward winners. This is survivorship bias.
- Something that worked off-platform may fail on Roblox because the audience, device, session length, or social structure differs.
- "Worked" needs a definition. Ask the developer what success means for the source (ratings, downloads, revenue, creator attention), and compare it with what they want on Roblox.

### 6.3 Look and feel can be copied by accident

When a developer shows you a reference screenshot, mark which elements they plan to keep. A pixel-level match is a risk even when the mechanics differ.

### 6.4 Reskins carry the most risk

A reskin keeps the loop and changes the look and name. It is the fastest route to market and the one most likely to be treated as a copy. Ask:

- Does the reskin keep any expressive element from the source?
- Does the name suggest a connection to the source's brand?
- Does the Roblox game closely resemble existing Roblox experiences by title, thumbnail, description or place layout?

If the answer to any of these is yes, the developer needs a rework, not just a new skin.

## 7. Common mistakes

- Writing the core fantasy as "a fun game" or "a hero" and moving on. The statement must name a specific role and a specific moment.
- Confusing a popular clip with a popular game. Test the fantasy separately (section 3.1).
- Copying the loop and the theme, then calling it original because the name changed.
- Using "would a kid understand it" as a slogan without changing the maturity label or the controls.
- Keeping an adult game's content and assuming the label will be fine. Check the label after every rework (section 4.5).
- Treating the account-tier rules as settled. They change and the sources disagree. Check the current Roblox docs before any launch decision.
- Designing a monetization model before the loop works.
- Adding multiplayer with no interaction, no waiting plan, and no griefing rule.
- Porting a PC session length to a phone game.
- Using a trademarked or near-trademarked name for a reskin.
- Designing clippable moments that rely on harassing another player.
- Trusting the speaker's figures. Every number in the transcript is an anecdote unless the developer confirms it.
- Writing an adaptation plan with no kill criterion. Every spec ends with a cheap validation step (section 5, field 10), not a long build.

## 8. Disagreements and defaults

- Fantasy first or loop first? Designers disagree. Default: state the fantasy first, because it drives the thumbnail and the reason to return, then build the loop that expresses it. Deviate when the developer has a strong loop and no fantasy yet; then find the fantasy that fits the loop before the adaptation is approved.
- Copy the loop, or copy the fantasy? Default: copy the loop only when the fantasy stays the same and the loop is a mechanic. Deviate when the fantasy is the reason the source game has demand; then keep the fantasy and build a new loop.
- Reskin or original theme? Default: prefer an original theme, because the reskin carries the highest IP and clone risk. Deviate when the trend is strong and the developer has checked the trademark and copyright risks and is making an original-looking game, not a copy.
- Adult source or kids' source? Default: adapt adult sources only with a clear target label and a real rework. Deviate never on the label itself. Deviate on the amount of rework when the source is already Minimal or Mild.

## 9. Output Claude should produce

When this file is applied to a developer's idea, Claude writes the following into the critique and plan (`14-analysis-and-critique.md` gives the full format):

1. The core fantasy in the one-sentence form (section 2.3), with the test result.
2. A table splitting the idea into fantasy, loop and theme, with the layer the developer is copying marked.
3. The demand-type diagnosis (fantasy, clippable moments, both, or unclear), with the checks from section 3.1 and the evidence each check used, labeled.
4. An adaptation table covering each dimension in section 4 that applies, with the change, the reason and the risk for each.
5. The target maturity label and a note on the account-tier check, with the source of that check and its date. If the check was not done, say so.
6. The IP and naming risks from section 6, with the specific element that carries each risk.
7. A numbered list of open questions the developer must answer before the adaptation spec can be finished (section 5).
8. One cheap validation step the developer can run this week, with the kill criterion (see `07-idea-validation-pipeline.md`).

When the developer approves, Claude writes the full adaptation spec from section 5. Claude does not write Luau here; code goes to `11-luau-prototype-kit.md`.

## 10. Cross-references

- `01-idea-sources-off-platform.md` for where to find source games.
- `02-demand-signals-and-scoring.md` for turning demand evidence into a score.
- `04-trends-challenges-and-minigames.md` for challenge-based and party formats.
- `05-ip-originality-and-ethics.md` for copyright, trademarks and Roblox policy in depth.
- `06-scope-feasibility-and-prototyping.md` for greybox tests and scope budgets.
- `07-idea-validation-pipeline.md` for the validation steps and kill criteria.
- `11-luau-prototype-kit.md` for prototype code.
- `14-analysis-and-critique.md` for the critique format.
- `roblox-market-fit` files `05`, `07`, `15`, `16`, `17` and `18` for metadata, clones and trends, off-platform signals, readability, mobile friction, and remixing.
- `roblox-core-loop` for loop design and progression.
- `roblox-first-minute` for the opening experience.
- `roblox-monetization` for purchase design and economy safety.
