# Mutation and meaningful twists

When to read this: when the market scorecard places a game's fantasy in a crowded market (a red ocean, or a purple ocean that needs a differentiator), when the developer asks how to stand out from clones, or when Claude must propose, score or choose a twist that changes the game's title, thumbnail, theme, audience or loop.

## 1. The core idea: mutate to survive

The source transcript argues that copies of a successful game die out once a market saturates, and that the survivors are the ones that "mutate": they change the title and the thumbnail, and often the theme, while keeping a similar core loop [speaker anecdote]. The speaker's examples are a trend in which a "Don't Wake the..." template spread, the copies fell to low active-player counts (cited as 31, 112 and 712), and a game that changed its title to "Don't Steal the..." and its thumbnail kept players (about 9.5K at recording, as spoken) [speaker anecdote].

The reasoning behind the idea comes from Blue Ocean Strategy (W. Chan Kim and Renee Mauborgne, 2005). That book argues that a firm should not compete head-on in a crowded market. It should make the competition irrelevant by offering a different value, which the authors call value innovation: pursuing differentiation and low cost together. Their tools are the Strategy Canvas, which plots the factors an industry competes on, and the Four Actions Framework (Eliminate, Reduce, Raise, Create), often shown as an ERRC grid (academic reference, cited in the research notes).

Rules for Claude:

- Treat "mutate" as a requirement to change what the player is offered. Changing words on the title is not enough on its own.
- A mutation must keep the demand the game is already drawing and change at least one thing the competitors all share.
- A mutation that the player cannot see in the title, the thumbnail, the first ten seconds and the loop is not a mutation. It is a promise problem (section 3).
- Use the speaker's examples as illustrations of the pattern, not as proof that any particular twist will work [speaker anecdote].

### 1.1 Why copying is penalized, not only ignored

The speaker's sequence is: a game is first to market (his example is "Don't Wake the Brainrots", cited as roughly nine or ten months before the video), template sellers flood the market with "Don't Wake the [X]" clones, and the clones die out [speaker anecdote]. He says the first mover's game also suffers, because copies crowd the same thumbnail and title. Treat the sequence as a pattern to test, not a measured result.

The official rules make the penalty concrete [official, research notes]:

- The Roblox discovery documentation says to "use unique metadata," to focus on "original imagery and naming," and to avoid "repetitive titles and images that have been previously published" (quoted in the transcript).
- Under issues that limit exposure, the transcript quotes the documentation: "Experiences with metadata and place files that closely resemble existing experiences on Roblox are no longer prioritized for recommendations and might rank lower in search results."
- Roblox staff say that even a game built from scratch can be treated as non-unique if it is very similar to existing content, and that updating the experience can trigger a re-review. No official similarity threshold is published, so Claude must not state one.
- Roblox also says creators can follow trends when they add differentiated value and represent that value accurately in the title, images, description and place files [official, research notes].

Consequence for mutation: a copy is penalized twice, once by the market (the same players are already served) and once by the platform's discovery rules. A mutation has to be different in substance and in presentation. The platform rules do not bless a name-only change.

The speaker also cites a case from his own team, Hack of Business, whose thumbnail was "heavily inspired" by the Be a YouTuber thumbnail. He reports that the fully original thumbnail performed best [speaker anecdote]. Use it as a reason to prefer an original thumbnail composition over a near-copy, even when the copy is a good example of a successful thumbnail.

## 2. Meaningful twist versus cosmetic reskin

### 2.1 The test

A twist is meaningful when a player who has played the original game would describe the new game as a different game with the same underlying appeal. A reskin is cosmetic when that player would describe it as the same game with new words or pictures.

Apply this three-part test to every proposed twist:

1. The one-sentence test. Write the game as "It's [original fantasy], but [changed element]." The changed element must alter a verb, an object, a stake, a place, an audience or a social rule. If it only alters a noun in the title, the twist is cosmetic.
2. The swap test. Remove the twist and see what remains. If the remaining game would still work as a competitor's game, the twist did not change the value offered.
3. The loop test. Describe the core loop before and after the twist in one line each. If the verb the player repeats is the same and only its setting changes, the twist is shallow. It can still be meaningful if the setting changes what players decide, for example what they risk or where the reward comes from.

### 2.2 Worked comparisons from the transcript

These come from the speaker's discussion of the fishing fantasy [speaker anecdote]. The labels are Claude's reading.

- "My Fishing Tycoon" [cosmetic]. The speaker says the thumbnail is the first problem: it resembles many others, and another game has exactly the same title. The name is a plain statement of the fantasy plus a template word. The one-sentence test fails: it is "fishing, but a tycoon," and the tycoon is a common loop. The speaker says this fails on clicks [speaker anecdote].
- Ice fishing [meaningful, setting]. The changed element is the setting and the conditions it creates. The one-sentence test passes: it is "fishing, but on frozen water, with the cold as part of the play." The loop may stay the same, but the setting changes what the player sees, what they do with time, and what they are competing against. Check that the setting changes a decision, not only the sky.
- Cage fishing [meaningful, stakes and object]. The changed element is the object the player fishes with, and the risk attached to it. The one-sentence test passes: it is "fishing, but the catch fights back" or "fishing from a cage in dangerous water," depending on how the design develops. The stakes change what the player decides.
- Fish tank [meaningful, perspective or scale]. The changed element is the position of the player. A fish tank can mean managing a closed environment rather than catching from the outside. The one-sentence test passes when the player's role changes from angler to keeper. Check that the role changes the actions, not just the camera.
- "Steal a Fish" [cosmetic unless the loop changes]. The name follows a template ("Steal a X"), a naming pattern the speaker groups with other generic names. A name-only version is cosmetic. The speaker notes lower active-player counts for generic names like this [speaker anecdote]. If the game's loop includes stealing as a new verb that changes what the player does, the twist can be meaningful, but the name must then say so.
- "Don't Steal the Bobo" [packaging mutation on a same loop]. The speaker says this is the same game as the "Don't Wake" clones, with a new title and a new thumbnail, and it survived [speaker anecdote]. This is a packaging mutation on an unchanged loop. It is cheaper than an experience mutation and can work when the trend's packaging has saturated. It is weaker for retention, because the experience did not change. Label it as a packaging-only mutation when you cite it.

Rule: a twist that appears only in the title or thumbnail is a packaging-only mutation. Name it that way. It is valid as a step, but the critique must say whether the experience also needs to change.

### 2.3 Two levels of mutation

Every mutation works at one or both levels. Name the level in the plan.

| Level | What changes | Affects | Typical risk |
|---|---|---|---|
| Packaging | Title, thumbnail, icon, description, genre setting | Clicks: impressions to plays (PTR) | Promise mismatch if the game does not deliver the packaging |
| Experience | Theme, core verb, stakes, audience, social structure, scale, perspective | Retention, bounce, play days, playtime | Breaking the core loop; developer time; code change |

Reading the levels with the developer's analytics (file 03, section 7, rule R3):

- Low impressions point to packaging and to visibility; Roblox's discovery rules penalize metadata that looks like existing experiences [official, research notes].
- Healthy impressions with low PTR point to packaging or to market fit: the player does not prefer this game over the alternatives shown beside it.
- Healthy PTR with high first-play bounce or low D1 point to the experience, or to a promise mismatch.

Default: change the packaging first, because it is cheaper and can be tested, then change the experience if the bounce or D1 numbers say the game does not hold the players it attracts. Deviate to experience-first when the twist is the reason the game exists, for example when the current game is a clone with no unique loop.

## 3. Where the twist must appear

A twist must be visible in four places. If any one of them shows the old game, the player arrives with the old promise and leaves when the game does not match it.

| Place | What it must show | Failure if missing |
|---|---|---|
| Title | The fantasy and the twist in a few words. The title must not add version numbers or "UPDATE" text. Research notes say such text can hurt discovery and recognition [official, research notes]. | A search or Home card reads as the generic fantasy. The player does not see why this game is different. |
| Thumbnail | The twist in a one-second glance: a character, an object, a setting or an action that only this game has. Use the thumbnail test in section 5. | The clickable test fails. Players scroll past. |
| First 10 seconds | The twist's verb or setting appears on the first screen and in the first action. | Bounce. The player leaves before the twist is experienced. |
| Loop | The twist changes or sits inside the repeated action, so it is present every few minutes, not only at the start. | Promise decays. The player understands the twist once and then finds the game is generic. |

Roblox's guidance applies here too. The discovery documentation says thumbnails must accurately reflect the experience, and that metadata that is misleading to drive discovery violates the Rules of Conduct (Spam section) [official, research notes]. A twist that appears only in the packaging is not only a clickbait risk. It also fails the accuracy requirement. The research notes also record that staff advise against clickbait thumbnails, which can trigger low-quality warnings [official, research notes].

Rule: before finalizing any twist, write the four lines (title, thumbnail, first 10 seconds, loop) and check that each one names the same twist. If one does not, fix the mismatch before proposing it.

## 4. Twist generation method

Claude proposes five to ten twists, using the steps below. The inputs come from the market scorecard (file 03, section 4) and the developer's game (its code, its current title and thumbnails, and its core loop).

### 4.1 Step 1: Write the baseline

Write the following, in one line each:

- The fantasy as the player names it.
- The core verb: the action the player repeats most.
- The core loop in one sentence.
- The audience the developer's game currently attracts, from the analytics, or [inferred] from the scripts and theme.
- The top five competitors with their one-line twist, if they have one. A competitor with no twist is part of the crowd.

### 4.2 Step 2: Apply ERRC to the competitors

Use the Four Actions Framework from Blue Ocean Strategy (academic reference, cited in the research notes) to check each twist against the crowd:

- Eliminate: a factor the competitors all share that the player does not value. Removing it lowers cost and makes the game simpler to build.
- Reduce: a factor that competitors overbuild, and that players tolerate less than they used to.
- Raise: a factor the competitors under-deliver, where the player would pay more attention or time.
- Create: a factor no competitor offers, which the twist introduces.

Build a short ERRC table with at least one entry in each row. The Create row is where the twist comes from. The Eliminate row often explains why a template clone is cheap and why it is weak. Keep each entry to a single line. Mark every entry [inferred] unless the developer confirms it.

Strategy Canvas: list the factors the competitors compete on (for example, the sense of progress, the setting, the stakes, the social play, the difficulty, the length of a session). Score each competitor on each factor from 1 to 5, then draw the twist's profile against them. A twist is strong when its profile differs from the crowd on at least two factors and matches the crowd on the factor that drives demand.

### 4.3 Step 3: Run the constraint prompts

Run each prompt, write the answer, and keep only the answers that pass the meaningful-twist test in section 2.1.

1. Change exactly one of these, and keep the rest: setting, core verb modifier, stakes or threat, audience, tone or humor, social structure, crossover with a second fantasy, scale, perspective. Write one twist for each of the nine types that passes the one-sentence test. Some types will not fit; say so.
2. What would the player do differently in this twist for the first ten minutes?
3. Which existing system in the game (code [code]) would the twist reuse? A twist that reuses the game's existing loop is cheaper and easier to test.
4. Put the same loop in a place or role where players already spend attention, such as a different job, a different world, or a different team. Check that the role changes a decision.
5. Combine the fantasy with a second fantasy that has demand but weak execution (the purple-ocean crossover). Write the combination as a one-line promise. Check that the second fantasy's audience is not so distant that the title confuses it.
6. Which single word in the title could make the thumbnail readable in one second? Test the word with the clickability check in section 5.
7. Which unmet request do players ask for in the competitors' communities? Make one twist that answers it, if it passes the tests.
8. What would make this twist fail in the first minute? Write the failure, then decide whether the onboarding can prevent it.

Rule: a prompt that produces only a change of name, colors, or a single prop is a cosmetic result. Discard it, or keep it as a packaging-only option and label it.

### 4.4 Step 4: Write the twist cards

For each surviving twist, write a card with these fields:

- Name: a short working name for the twist, not the final title.
- Promise: one sentence, "It's [fantasy], but [changed element]."
- Changed element: the one type from section 4.3, step 1, that the twist changes. Name the primary type and any secondary type.
- Kept element: what stays the same from the original game and the demand it protects.
- Title line: the proposed title with the twist in it, no version or update text.
- Thumbnail idea: one line describing the image, with the element that carries the twist.
- First 10 seconds: what the player sees and does first.
- Loop change: how the repeated action changes, in one line.
- Evidence labels: [inferred], [user] or [code] for each fact.

Keep the twist cards short. The critique includes the top two in full, and the rest in a table.

## 5. Scoring rubric

Score each twist card on five criteria. Scores are heuristics [heuristic] and are only as good as the evidence behind them. Use 1 to 5 for each criterion, and multiply by the weight shown.

| Criterion | Weight | What it measures | How to score |
|---|---|---|---|
| Demand retained | 25 | Whether the twist keeps the demand driver: the core verb players already want. | 5: the verb and the reward are unchanged. 3: the verb is kept but the reward changes. 1: the verb players came for is gone. |
| Differentiation | 25 | How far the twist is from the top ten competitors on the title, thumbnail and promise. | 5: no competitor's title or thumbnail shares the twist. 3: a few competitors share an element. 1: a close copy of an existing game. |
| Clarity in a one-second glance | 20 | Whether the thumbnail and title convey the fantasy and the twist together. | Run the clickability check (section 5.1). 5: at least 4 of 5 people name the twist. 3: 3 of 5. 1: 2 or fewer. |
| Feasibility with existing code | 15 | How much of the existing game the twist reuses, from the repository. | 5: a setting, asset or text change. 3: a new system that reuses the existing loop. 1: a rewrite of the core loop. Cite [code] for the system it reuses. |
| Fit with the core loop | 15 | Whether the twist lives inside the loop or breaks it. | 5: the twist makes the existing decision richer. 3: the twist adds a new decision next to the loop. 1: the twist replaces the loop. |

Score = sum of (score times weight) divided by 5, which gives a result from 1 to 5. [heuristic]

Gates. Gates override the total:

- A clarity score of 1 means the twist is rejected, whatever the total. Nobody can click what they cannot read.
- A fit score of 1 means the twist is rejected unless the developer chooses to change the core loop. If they do, the change goes to the roblox-core-loop skill for the loop design, and this skill does not rewrite the loop.
- A demand retained score of 1 means the twist is rejected. It changes the game into a different game that the current players did not come for.

Thresholds for the total [heuristic]:

- 4.0 or higher: a strong candidate. Include it in the top two.
- 3.0 to 3.9: a candidate. Include it with its weakest criterion named.
- Below 3.0: do not recommend it on this scorecard alone.

### 5.1 The one-second glance test

Use this test for clarity, and for the thumbnail in general:

1. Show the thumbnail and title to five people who do not know the game. Show them for one second, then hide them. Use people unfamiliar with the developer's work, where possible.
2. Ask: what is the game about, and what does the player do?
3. Record the answers in the player's words, not as yes or no.

Score the answers against the twist card. An answer that names the fantasy but misses the twist counts as half a pass. An answer that names a competitor's game counts as a fail, because the thumbnail looks like the competitor's.

If the developer cannot run this test, Claude can propose it and label the thumbnail clarity [inferred] until the test is done.

## 6. Mutating an existing game versus a new game

The developer must choose how the mutation is delivered. Claude sets out the two options and the default, and the developer decides.

### 6.1 In-place mutation

The developer keeps the existing experience and changes the title, thumbnails, icon, description and some content.

- Use when the twist is a setting or a skin change, or a new verb that sits inside the existing loop (sections 2 and 4).
- Advantages: the existing players and the existing place are kept. The developer does not restart the discovery history from zero, and the existing loyal players keep their progress.
- Risks: the old title and thumbnail have history, and the change will confuse returning players. The developer cannot easily separate the effect of the twist from the effect of the packaging change, because both change together.
- Practice: change packaging in steps where the platform allows it. Thumbnail personalization allows up to five thumbnails, and staff advise waiting at least seven days, or until the next content update, before changing them, and to include the best existing thumbnail in a new test [official, research notes]. Frequent restarts stop the model from finding a winner [official, research notes]. Plan the test so that one change is not hidden inside another.

### 6.2 New experience

The developer builds a new experience with the twist, and keeps the old one running or retires it.

- Use when the twist changes the core loop, the audience or the stakes in a way the existing players would not accept, or when the existing game has a title and history that the twist would contradict.
- Advantages: a clean test of the twist, no confusion for returning players, and the title can be built from the start to match the twist.
- Risks: discovery starts from zero, the developer splits their audience, and the old game's history is not transferred. The developer must confirm whether the old experience can be linked or retired. This skill cannot verify how the discovery history of an experience is carried over, so do not claim it is or is not transferred. Ask the developer what they have observed, label it [user], and treat it as unverified.
- Practice: the new experience needs its own title, thumbnails, description and genre, chosen from the twist card.

### 6.3 Default

- Default to in-place for packaging-only and setting-only twists.
- Default to a new experience for loop-changing or audience-changing twists.
- Ask the developer to decide when the twist is between the two.

## 7. Anti-patterns

Each anti-pattern is common, and each one is named in the critique when the proposal contains it.

- Name-only mutation with an identical thumbnail. The title changes and the thumbnail is the same as the competitors'. This is the "My Fishing Tycoon" case in the transcript. Clicks depend heavily on the thumbnail, so the name change does not solve the problem [speaker anecdote].
- Twist that breaks the core loop. The game's repeated action is replaced, and the players who came for the old action leave. The twist has to be built on the loop, not on top of a broken one.
- Twist nobody understands. A twist that needs a long explanation fails the one-second glance. If five people cannot name it, the twist is not ready.
- Promise mismatch. The thumbnail and title show the twist, the game does not deliver it in the first ten seconds. This produces bounce, and the packaging that caused the click becomes the problem. Roblox's accuracy rules also apply [official, research notes].
- Adjective pile. Stacking adjectives onto a fantasy ("Super Ultra Mega Fishing Tycoon 2") adds no meaning. It also brings version-like text into the title, which the research notes flag [official, research notes].
- Copying a surviving twist. Taking another game's twist, such as adding ice to a fishing game because an ice fishing game survives, makes the new game a copy of that game. The twist saturates the same way the template did. The twist must come from this game's audience, theme or loop.
- Overbroad twist. "Fishing, but also a racing game, a shop and a base builder" is not a twist. A twist should change one or two things and keep the rest.
- Twist without a test. A twist proposed without the one-second glance test, or without a first-minute check, is a guess. Label it [inferred] and list the test as a plan item.

## 8. Common mistakes

- Calling a name change a mutation.
- Proposing a twist that changes the title and thumbnail but not the first ten seconds.
- Scoring demand retained high when the twist removes the verb players came for.
- Scoring differentiation from the developer's memory of competitors rather than from the captured top ten (file 03, section 3).
- Recommending a twist that needs a rewrite of the core loop without flagging the loop change, or without routing it to the roblox-core-loop skill.
- Proposing a twist that the code cannot support without a check of [code] evidence.
- Writing a twist name that is also a template ("Don't X the Y", "X Tycoon", "Steal a X").
- Presenting a speaker's example as proof that a twist works.
- Choosing a twist that matches a fantasy the developer does not want to make.
- Forgetting the packaging step: a good twist that appears in the experience but not in the thumbnail will not be clicked.

## 9. Output Claude should produce

When applying this file, the critique and plan include:

1. The baseline (section 4.1): the fantasy, the core verb, the loop, the audience and the top five competitors with their twists.
2. The ERRC table and a short strategy canvas reading (section 4.2), with each entry labeled.
3. The constraint-prompt results (section 4.3), with the cosmetic results marked as discarded or as packaging-only options.
4. Five to ten twist cards (section 4.4), in a table, with the top two in full.
5. The scoring table (section 5), with each criterion, the score, the weight, the gate result and the total. Any gate failure is shown first.
6. The one-second glance test plan (section 5.1), or the test result if the developer has run it.
7. The delivery choice (section 6): in-place or new experience, with the default and the reason, and the open question for the developer.
8. A four-line check for the recommended twist: title, thumbnail, first 10 seconds, loop, each naming the same twist. Mark any mismatch as a blocking issue.
9. Plan items, numbered, for each step that needs developer input, code change, or a test. A code change points to the deliverables file (11-deliverables-and-code.md) and does not contain Luau in this file. A loop change points to the roblox-core-loop skill.
10. The list of evidence the twist still lacks, with the labels from file 03, section 2.1.
