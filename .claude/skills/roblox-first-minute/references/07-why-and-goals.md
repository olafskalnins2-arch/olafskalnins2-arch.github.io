# Why and goals: motivation, goal visibility and mystery

When to read this: the developer's first minute teaches how to play but not why, players cannot say what they are working toward, or you are designing the first goal, the reward structure, a rebirth or progression unlock, or a mystery hook for the first session.

Sources: section 7 of the source transcript (one speaker's experience across more than 100 games; treat his examples as anecdotes), plus the verified research notes and Roblox's onboarding documentation. Where the speaker and the research differ, this file says so.

## Why this matters

- Onboarding has two halves: how to play and why to play. Most tutorials only teach the how. Players who do not know why they are doing something press the buttons they were told to press and leave when the instructions stop.
- The transcript's audit of 102 games found that 69 had at least one first-minutes problem, and that count includes games where the player could not tell what they were working toward. That is one speaker's audit, not a published study. Use it as a prompt to check, not as a benchmark.
- Roblox's own onboarding guidance gives three goals for first-time experience design: teach the essentials, get to the fun quickly, and leave players wanting more. The "why" work in this file serves the third goal and supports the first two. A player who knows the reason for an action is more likely to keep going through the tutorial.
- Roblox also measures retention and first-session bounce. A player who never forms a reason to stay shows up in bounce, and a player who leaves with no reason to return shows up in D1. The why is not optional polish.

Rule: before you touch any tutorial text, confirm that the first session contains a reason to play, not only instructions for playing.

## The "why should I care" checklist

Use this six-category checklist to see which motivations the game already has and which it lacks. The six categories are a checklist this skill uses for design review. They are not quoted from the source transcript, and they are not a Roblox API or official taxonomy.

| Category | Question the player is asking | Visible signal by 90 seconds | Example from the source |
|---|---|---|---|
| Progression | Will I get further? | A next zone, a number to beat, a tracker | "+1 Keyboard Escape" shows the speed needed for the next zone |
| Power | Will I become stronger than before? | A strong item soon, a visible upgrade | A strong item in 10 minutes, the next in 30 (speaker's pacing rule) |
| Status | Will others see me as good at this? | Other players' large pets or items in view | Steal an Egg: other players' huge pets walk around the map |
| Collection | Can I gather and complete things? | A "new discovered" moment, a visible empty slot | Catch and Tame: "New pet discovered" |
| Story | What is happening and why does it matter? | A goal, a villain, a stake in one sentence | Bacon-hair character saves an animal from villains |
| Social | Who do I know here? | A friend or recognisable player in the world | Lowball and Drive Through Rush (see the friends section below) |

Rules for Claude:

- Ask the developer which categories the first 90 seconds contain. If the answer is "none", the first minute is a tutorial, not a reason to play.
- Require at least one category with a visible signal inside the first 90 seconds. Two or three is better. Do not add a category just to fill the table; a stack of unrelated reasons reads as noise.
- Prefer the category that matches the game's title and core verb. A farming game should lead with progression and collection. A combat game should lead with power and status.
- A category with no signal in the world is not a motivation yet. The signal has to be seen, not described in a menu.

## Emotional investment within 90 seconds

The speaker's rule is to get the player emotionally invested in the first 90 seconds. The first 90 seconds are where the player is most willing to be hooked, and each later minute adds friction if the hook is missing.

The principle behind it is that people keep acting on a goal they already care about. Show the stake; do not describe it.

Examples from the transcript (anecdotes from one speaker, not measured results):

- Magic Fly for Eggs: "fly up and grab an egg" is an instruction. "There is a rare egg up there, and whatever hatches from it is yours" is a reason. The action is the same; the second version gives the player something to want.
- 99 Nights in the Forest: the intro states the purpose: explore and gather. The speaker compares it with a similar game that gives no purpose, where a player can reach day three without leaving camp. The lesson is that a player who never leaves the start area has not been given a reason to leave.
- Run It: based on a TikTok trend with no other context. The speaker's point is that a trend the player does not recognise is a contextless void. "Why am I slamming into this guy?" Recognition of a trend does not replace stakes.
- Nuclear base game (hypothetical example from the speaker): a row of NPC bases with health bars, leading to one huge base at the end. The row is a goal and the big base is a villain.
- Bacon-hair character: a character who mines rocks to save an animal and beat villains. The speaker: "too simple? That's exactly the point."

Rule: simple stories win in the first minute. Reduce the stake to one sentence the player can understand without reading a paragraph. If the developer's story needs three paragraphs, move the detail to later and keep the first sentence.

Rule: when the game is based on a trend, a meme or a genre convention, add one line of context that says what the player is supposed to do and why. Do not assume the trend carries the game.

## Friends as NPCs

The speaker describes two games that use the player's Roblox friends as NPCs. In Lowball, buyers are people from the player's friends list, and sometimes a contact appears as a customer and everyone laughs. In Drive Through Rush, the customers in cars are the player's Roblox friends, and the speaker says players react with "wait, I know that guy."

This is a strong social hook. It also carries privacy and safety requirements that the transcript does not mention. Claude must apply them.

Rules:

- Use only friend data that Roblox provides through official APIs. The usual route is `Players:GetFriendsAsync` for the friend list, and avatar thumbnails from the official thumbnail API (`Players:GetUserThumbnailAsync`). Do not scrape web pages, do not call undocumented endpoints, and do not use a friend list the player did not expose to the game.
- Fetch on the server and pcall the calls. The friend list can be empty, private, or unavailable, and a failed call must not break the join.
- Show only the display name and the avatar of the friend. Never show a user ID, a username if the design does not need it, a friend count, another friend's name, or anything from the friend's profile.
- Send the minimum payload to the player who owns that friend list. Do not broadcast one player's friends to every other player in the server.
- Do not persist friend lists to a DataStore or log them to any place a developer or other player can read. Keep them in server memory for the session. If the design genuinely needs caching across sessions, stop and ask the developer, because that is a data-retention decision.
- Handle the no-friends case. A new account, or one with a private or empty list, must still get a complete first minute. Fall back to generic NPCs with the same role. Test with an account that has zero friends, not only with the developer's own account.
- Default the friend NPC to a neutral or positive role: a buyer, a customer, a passenger, a helper. The transcript's Lowball example makes a friend the joke; the friend has not agreed to be the joke. If the developer wants a teasing role, say so in your output, name the risk (a friend embarrassed in front of others), and let the developer decide. Do not choose a mocking role on your own.
- Do not let a friend NPC say anything personal, mocking or identifying beyond the display name. Dialogue is scripted and generic.

Anti-pattern: a friend NPC who takes money, steals, or loses in a way that makes the friend look bad to other players. This is the fastest way to turn a social hook into a complaint.

## Goal visibility within 30 to 60 seconds

The player should know what they are working toward within 30 seconds to a minute. Text is the weakest way to show a goal. The transcript lists seven non-text techniques, which are the ones to check first.

| # | Technique | Transcript example | Implementation note |
|---|---|---|---|
| 1 | Growth in the world | My Hungry Giant starts small and grows as you feed it | Tie a visible change (model scale, stage model, colour) to the progress value. The change must be in the world, not only in a menu. Use a few clear stages, not continuous tiny changes. |
| 2 | Something you want in front of you | Steal an Egg: other players' huge pets walk around the map | Use the existing gameplay objects. Cap how many are shown; many moving models cost frames on phones, and the performance note in the source says low-end phones lag. |
| 3 | A number to the next zone | +1 Keyboard Escape shows the speed needed to go further | A sign or world UI with a number the server actually checks. The number and the gate must match, or the player is lied to at the gate. |
| 4 | The next island placed close, with a sign | "Save up this much and it unlocks" | Place the next area inside the player's view range early, with a price sign. The price must be read from the same server value that gates the unlock. |
| 5 | A goal stated in the tutorial | "Save up 9,000 for the collector" | This one uses text. Keep it to one line, placed in the middle of the screen next to the action (see the text rule in the tutorial section of this skill). |
| 6 | A tracker on screen | "Train until level 10: 6/10" | A small HUD element that updates from server-confirmed progress. Hide it when the goal is complete, or replace it with the next goal. |
| 7 | Rebirth as an unlock | A new building unlocked by rebirth | See the rebirth subsection below. |

Rules:

- Pick at least two techniques and make sure both are visible within 60 seconds of joining. Prefer one of them to be in the world, not in a UI.
- Check that the goal shown matches the goal that is actually reachable. A sign that says 9,000 and a gate that opens at 9,500 is a broken promise, and the transcript's first reason for leaving is exactly that: the game breaks its promise.
- Do not show a goal that the first session cannot reach. A goal 30 minutes out, shown as the first goal, is a wall. Show it as a teaser only.
- Update the visible goal when it is completed. A stale tracker that still says 0/10 after the player has reached 10 is a bug the player will notice.

### Rebirth as unlock, not multiplier

The transcript says rebirth should be framed as the thing that unlocks a new building, not as a multiplier. The speaker's reasoning is that a multiplier is abstract, while "I would unlock a dining room" is something the player can picture. This is the speaker's framing, not a measured result. It is still a sound default because it gives the player a concrete reward instead of a number.

Rules:

- When the game uses rebirth, read its description. If the only stated benefit is a multiplier, propose a content unlock: a new area, a building, a pet tier, an ability, a cosmetic set. Then show that unlock as a visible model or silhouette in the world.
- Do not explain the rebirth mechanic in the first session. The transcript also says not to explain things that are 30 minutes to an hour away, such as rebirth and the skill tree, because the player will forget them. This is a real tension with the rebirth-as-goal advice. Resolve it this way: show the goal (a silhouette or teaser of the unlock), and explain the mechanic later, when the player is near it. Tell the developer that you made this choice and why.

## Curiosity gap and mystery

Curiosity gap: people are motivated to close a gap between what they know and what they want to know. The information-gap theory of curiosity (Loewenstein) is the basis for this. The transcript gives two examples.

- Animal Farm: the ascend button is not explained in the tutorial. The speaker's view is that the player thinks "I don't know what this means, and I don't need to know. I know it exists."
- Cats vs Dogs: a "?" on wave 10. The speaker calls it a retention hack.

Rules:

- Reveal that something exists, not how it works. The player should be able to name one thing they do not understand yet and want to find out.
- Do not reveal the whole game within 30 seconds. The transcript warns that if the whole game is revealed, there is no reason to come back.
- Keep mystery out of the core action. A mystery hook is an extra. If the player does not understand the core verb, that is an onboarding problem and not a curiosity gap, and the Jimmy test in the testing section will catch it.
- Make the hook honest. A "?" that opens to nothing makes players distrust the game. The hook should lead to something real that the player can reach later.
- Avoid spoilers in cutscenes or intros. The cutscene file covers this in detail. The transcript's example, a cutscene that shows every future gun in +1 Destroy Everything, spends the curiosity in a few seconds.

## Zeigarnik effect and endowed progress

The Zeigarnik effect is the idea that unfinished tasks are remembered more readily than finished ones. The design use is to make an incomplete goal visible so the player wants to return to it. The transcript and the research notes both support visible incomplete goals as a design pattern.

Evidence note: the Zeigarnik effect is discussed in psychology with mixed replication. Treat it as a design heuristic that you test with your own numbers, not as a lever that is guaranteed to work.

Endowed progress is better supported. The car-wash loyalty card study by Nunes and Dreze (2006) found that a card with two stamps already filled in led to more completions than a blank card. The transcript's advice is to start the progress bar after the tutorial at 25 to 30 percent instead of zero, because zero "feels like a mountain". Apply that default. Test it if the funnel shows a drop at the end of the tutorial.

Rules:

- Make the next step visible, and make the one after it visible too, when the player is near the first.
- Start visible progress bars partly filled when the design allows it. This is a default, not a fixed number; the transcript suggests 25 to 30 percent.
- Do not invent fake progress that the server does not track. Endowed progress works only if the progress is real and confirmed.

## The "The player does this because ___" exercise

This is the test for whether the first minute has a why. The developer must finish the sentence for the core action of the first minute. Claude does this exercise with the developer, not for them.

Procedure:

1. Ask the developer for the core action of the first 30 seconds, then ask them to complete: "The player does this because ___."
2. Check the answer. A valid answer names a benefit the player will see on screen within 90 seconds. An invalid answer names a designer intention ("because the tutorial says so", "because the game needs them to", "because it is the first step"). Reject invalid answers and say why.
3. If the developer cannot finish the sentence, do not leave the gap open. Propose three candidate answers. Base them only on what the developer has told you about the game: its title, genre, core verb, rewards and first-minute actions. Do not invent game facts. If the information is thin, ask for it first, or label the candidates clearly as assumptions.
4. Each candidate has three parts: the sentence, the visible signal it relies on, and the moment in the first 90 seconds where that signal appears. Ask the developer to pick one, edit it, or reject all three.
5. Check the chosen answer against the game. If the signal does not appear by 90 seconds, that is the gap to fix first.

Patterns for the three candidates (use only as a template, never as the answer for a specific game): one candidate built on a visible rare or desirable thing; one built on a number that shows the distance to the next tier; one built on a small stake or story line that gives the action a purpose.

If the developer gives two or more answers that differ, ask which one the first session should lead with. The first minute can carry one primary why. Secondary whys can come later.

## Motivation spec template

When the exercise is done, write the result as a motivation spec. Put it in the developer's project notes or in your reply, using this template. Fill every field; write "none" when a field has no content, and say so.

```
# Motivation spec: <game name>

- Fantasy (one sentence, what the player imagines being):
- First want (visible at second 0 to 30; what the player wants right now):
- Short goal (reachable in 1 to 5 minutes; visible by 60 seconds):
- Mid goal (reachable in 15 to 45 minutes; visible in the first session):
- Long goal (hours away; shown as a silhouette or teaser only):
- Visible where (one entry per goal: world object, sign, HUD element, tutorial line):
- Mystery hook (one thing that exists but is not explained; or "none"):
- Why sentence ("The player does this because ___"):
- Check at second 90 (can the player state the why from what they saw? yes / no):
```

Rules for the spec:

- The short goal must be reachable in the first session. If it is not, move it or make it smaller.
- The long goal must not be on screen as a requirement. It can be a silhouette, a teaser or a sign.
- Every goal needs a "visible where" entry. A goal without a visible place does not exist for the player.
- The mystery hook is optional. If it is present, it must not block the core action.

## Common mistakes

- Writing the goal as a menu entry or a quest log line. Players do not open menus in the first minute. Put the goal in the world.
- Stacking six motivations. The player picks none of them. Pick one primary and one secondary.
- Showing a goal the first session cannot reach, and calling it the first goal.
- Explaining rebirth or the skill tree in the first session. Show a teaser; explain later.
- Making the friend NPC the joke, or showing friend data beyond the display name and avatar.
- Using a "?" with nothing behind it, or revealing the whole game in the intro.
- Accepting "because the tutorial says so" as the answer to the why exercise.
- Confusing the speaker's anecdotes with rules. Lowball, Drive Through Rush, Animal Farm and Cats vs Dogs are single games. Use their pattern, not their numbers.
- Treating the Zeigarnik effect as a guarantee.
- Copying a stat from a single game into a target for your own game.

## Output Claude should produce

When you apply this file to a developer's game, write back:

1. The answer to the "why should I care" checklist: which of the six categories are present in the first 90 seconds, with the visible signal for each, and which are missing.
2. The result of the "The player does this because ___" exercise, with the developer's answer or your three candidates, and the one the developer chose.
3. The goal visibility check: which of the seven techniques the game uses, which are missing, and the two you recommend, with the location of each in the world and the first session time it appears.
4. A short list of any friend-NPC or social features, with the privacy checks applied (display name and avatar only, server-side fetch, pcall, no-friends fallback, neutral roles, no persistence).
5. A rebirth note: whether rebirth is framed as a multiplier or as content, and what you propose.
6. The mystery hook, if any, and a check that it does not block the core action.
7. The filled motivation spec, using the template above.
8. Anything you could not determine from the information given, labelled as an assumption, with the question you need the developer to answer.

Keep the write-back plain and specific. Name the file, line or scene where a signal is or should be. Do not write marketing copy about the game.
