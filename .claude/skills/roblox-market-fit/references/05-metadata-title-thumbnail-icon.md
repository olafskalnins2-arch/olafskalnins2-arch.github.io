# Packaging under Roblox rules: title, thumbnail, icon, genre, description, age rating

When to read this: read this file whenever the critique or the approved plan touches the game's title, thumbnails, icon, genre setting, description, age rating, or any other text and image a new player sees before they press play. Also read it when the developer says their click-through or play-through is weak, when they are about to launch a new thumbnail test, or when the game is a clone, a template build, or a close relative of a popular trend.

## 1. Evidence labels

Every claim in your critique and plan carries one of these labels. Use them consistently so the developer can see what is proven and what is a guess.

- [official] Roblox's own documentation, DevForum announcements, or statements by Roblox staff. Quote or paraphrase closely and name the source type.
- [staff] Informal but Roblox-employee statements, for example staff replies on DevForum threads. Weaker than [official] because they are not formal policy.
- [code] Something you read in the repository: place name, README, asset names, UI strings, scripts, marketing files, thumbnail or icon files that already exist in the repo.
- [user] Something the developer told you or showed you: screenshots, their own metrics, competitor lists, their stated genre, their target player.
- [inferred] A conclusion you reached by combining the above. State the inputs.
- [speaker anecdote] A story from the source transcript or another creator's talk. The speaker's numbers and stories are unverified. Never present them as data.
- [third-party] Public trackers or community sites. Treat as approximate and say so.

Never upgrade a label. A [speaker anecdote] does not become [official] because it sounds right.

## 2. Why packaging decides discovery

The source transcript argues that a game that is not getting players is often a packaging and market problem, not a gameplay problem. The argument has three parts, and each part is tied to a rule in the official docs.

1. Players decide from a small set of signals before they play. The title, the thumbnail, the icon, the genre, and the first lines of the description are most of what a player sees while scrolling Home, Charts, or search results. Roblox's discovery documentation frames the first-session signals (play-through after seeing the game in recommendations, and first-play bounce) as the measures that matter early. Packaging drives the first of those: a player who has just seen a similar game three times this week will not click a fourth one that looks the same.
2. The platform penalizes resemblance. Official guidance says that experiences whose metadata and place files closely resemble existing experiences are no longer prioritized for recommendations and might rank lower in search. This is [official]. It means a weak thumbnail is not only a weak click; it can also reduce how often the game is shown at all.
3. Saturated markets are punished for copying. A demand spike brings many near-identical games. The transcript's argument is that the copies usually die, and the survivors are the ones that change the title and the thumbnail and add a meaningful twist to the core loop. This is a [speaker anecdote] pattern supported by the platform rule above. It is consistent with general competitive strategy: the Blue Ocean Strategy framework (W. Chan Kim and Renee Mauborgne, 2005) argues that competing head-on in a saturated market is a poor use of effort compared with creating an uncontested space. Use it as a framework, not as proof about any single game.

Diagnostic rule: when a game has weak click-through or weak play-through, check packaging first, then check whether the market it sits in is saturated, and only then judge the gameplay. Do not tell the developer to "improve the thumbnail" without also checking the title, the genre setting, and the competitive set around the thumbnail.

## 3. Roblox's official uniqueness guidance

Apply these rules exactly as written. Do not soften them into general advice.

### 3.1 The best-practice line

Official discovery best practices tell creators to:

- Use unique metadata. Focus on original imagery and naming that the creator or their teammates made.
- Avoid publishing content with repetitive titles and images that have been previously published.
- When using thumbnail personalization, make sure all thumbnails accurately reflect the experience.

[official] Treat these as requirements for the developer's packaging, not as tips.

### 3.2 The reduced-exposure rule

Under issues that limit exposure, official guidance says experiences with metadata and place files that closely resemble existing experiences are no longer prioritized for recommendations and might rank lower in search results. [official]

What this means in practice:

- "Closely resemble" covers the title, the thumbnail, the description, and the place files. A game can be penalized because its title copies a trend and its thumbnail copies a competitor even if the gameplay is its own.
- The rule is about prioritization. It is not a ban. A reduced-exposure game still exists and can still be found by people who search for it directly. The damage is to recommendations, which is where most new players come from.
- Roblox's stated position is that creators can follow trends if they add differentiated value and represent that value accurately in the title, images, description, and place files. [official] This is the default position you should give the developer. Following a trend is allowed. Copying the packaging is what gets penalized.

### 3.3 Similar-from-scratch still counts

Roblox staff have said on DevForum that an experience built from scratch can still be considered non-unique if it is very similar to existing content on the platform. [staff] Do not tell a developer "we built it ourselves, so we are safe." Test the game against the competitive set, not against their intentions.

No official similarity threshold is published. Do not invent one. Your judgment is a comparison of the game's core loop, title, thumbnail, and description against the top existing results for the same core fantasy. Label that judgment [inferred].

### 3.4 Update to trigger re-review

Staff advice on the reduced-exposure thread is to update the experience to trigger a re-review after changing it. [staff] So when the developer changes the title, thumbnail, or place files to differentiate, they should publish an update so the change is actually evaluated. A thumbnail or title change without a publish may not be the same event for review purposes. Say this as [staff] guidance and suggest the developer confirm the current behavior with Roblox documentation before relying on it.

### 3.5 Misleading metadata is a rules issue

The Roblox Rules of Conduct, in the spam section as summarized in the research notes, prohibit deceptive, sensational, or otherwise misleading content or metadata used to drive discoverability or engagement. [official] Two consequences:

- A title, thumbnail, or description that promises content the game does not have is not a clever marketing choice. It is a rules risk, and it also hurts retention, because players who click and leave lower the signals the platform uses.
- Clickbait thumbnails can trigger low-quality warnings. Staff have advised avoiding them. [staff]

When you see a mismatch between the packaging and the game, classify it as one of: an honest but weak packaging choice (fix the wording or image), an unclear representation (fix so the packaging describes the real game), or a misleading representation (stop and tell the developer it needs to change before any other optimization, and explain the rules risk).

### 3.6 Accuracy is a ranking input

Official DevForum guidance says experiences whose title, thumbnail, genre, description, or age rating do not accurately match the experience will not be recommended on Home or Charts and will show less in search. Avoid irrelevant keywords. [official] Each of the five fields must be checked for accuracy, not only the thumbnail.

## 4. Thumbnails

### 4.1 Requirements

- A custom thumbnail is required for Home recommendation eligibility. Default-only thumbnails are not featured on Home recommendations. The Continue sort is unaffected. [official, DevForum announcement 2026]
- The experience can have up to five thumbnails. [official]
- Format: 16:9, ideally 1920 x 1080. [official]
- Every thumbnail must accurately reflect the experience. [official]

If the game has no custom thumbnail, that is a blocking item in the plan. It is cheap to fix and it removes the game from a whole recommendation surface.

### 4.2 How thumbnail personalization works

Thumbnail personalization is a multi-armed bandit, not a classic A/B test. [official] The system tries the thumbnails it has, finds which ones perform best for each audience segment, and shifts traffic toward the better performers over time. Historically the signal was QPTR. QPTR was replaced by PTR in June 2026, and the most recent measurement change (October 12, 2026) made impressions, clicks, and plays more reliably measured, so PTR reads slightly lower than before. PTR tends to dip when impressions grow. [official]

Staff guidance for running it: [staff]

- Wait at least seven days, or until the next content update, before changing thumbnails. Changing them constantly stops the model from identifying winners.
- Include your best existing thumbnail when you start a new test. Otherwise you have no baseline.
- Personalization now remembers winning thumbnails. A new thumbnail does not start from zero in the same way it used to.
- Do not restart the test on a whim. Each restart discards the learning.

Implications you should write into the plan:

- A thumbnail test is a sequence. Plan it: which thumbnail is the baseline, which challenger replaces which, and when the next evaluation falls.
- Because the system optimizes per segment, one thumbnail can win with one audience and lose with another. Do not declare a universal winner from a short window.
- If the developer has only one thumbnail, the first priority is getting a second original thumbnail that tests a different promise, not a near-copy of the first.

### 4.3 Thumbnail brief template

Use this template for every thumbnail you propose. Fill every field. If a field cannot be filled from the game, that is a question for the developer, not a gap to hide.

```
Thumbnail brief: [name, e.g. "T2 - twist in frame"]
Position in test: [baseline | challenger | replacement]
Core fantasy promised: [one phrase, from the title]
Subject: [the one thing the eye lands on: a character, object, vehicle, place]
Action: [what the subject is doing right now; a verb]
Twist visible: [the specific twist that makes this game different from the default version of the fantasy; must be visible in the frame, not only in the description]
Emotion or tension: [what the viewer feels: urgency, curiosity, delight, fear, competence]
Contrast: [the one clash of colour, scale, or situation that separates it from the crowd]
Text on image: [none | exact words, max 3 to 4 words, large]
Safe area: [key subject and text inside the central area with margin]
Accuracy check: [the frame shows something that exists in the current game build]
Originality check: [how it differs from the top three competitor thumbnails for this fantasy]
1-second test result: [what the viewer understands in one second: fantasy, twist, and why to click]
```

### 4.4 The one-second test

Before accepting any thumbnail, run the test. Show the thumbnail at phone size among the top existing results for the same fantasy, then ask:

1. In about one second, can a viewer name the fantasy?
2. Can they name the twist, or at least see that there is one?
3. Does it look like the game on the same page, or does it look different enough to stop the scroll?
4. Does it show something that is true about the game?

If the answer to question 1 is no, the subject or the action is unclear. If the answer to question 2 is no, the twist is not visible and must be pushed into the frame. If the answer to question 3 is no, the thumbnail is part of the red ocean and needs a contrast change. If the answer to question 4 is no, it is a rules risk and must be redone.

Label the outcome [inferred] unless the developer has run it with real viewers, in which case label it [user].

### 4.5 Text and safe areas

- Keep text short. Three to four words in large type is a good default. Long sentences do not survive a thumbnail.
- Put key subject and text inside the central area with margin. Thumbnails are shown at small sizes in grids and on phones, and cropping can remove edges. The exact crop Roblox applies is not documented in the sources, so have the developer preview at phone size and confirm.
- Do not put the game title in the thumbnail if the title already sits beside it in the same surface. Repetition wastes space. Use the thumbnail to show the twist.
- Keep the frame legible in grey and in the smallest size. If it depends on a fine detail, the detail is lost.

### 4.6 Common thumbnail anti-patterns

- The "same as everyone" frame: same subject, same pose, same background as the top competitor. The transcript's example is a bacon-hiding-from-a-giant composition shared by many games in one trend. [speaker anecdote]
- The "inflated promise": showing content that is not in the game, or a far bigger scale than the game delivers. This is a rules risk and also a retention problem.
- The "pretty but empty" frame: a nice render with no subject, no action, and no twist. Players cannot tell what to do.
- The "text soup": several lines of text plus a logo plus a character. The eye has no entry point.
- The "trend copy": using a trend's exact layout with the trend's exact title word swapped in. This is the pattern the official guidance targets.

### 4.7 The Hack of Business anecdote

The transcript describes a game called Hack of Business whose thumbnail was heavily inspired by a popular style, which the speaker compares to a well-known existing title's thumbnail. The speaker says the best-performing thumbnail was the fully original one, not the copied-style one. [speaker anecdote]

How to use this: treat it as a direction, not as data. It is consistent with the official uniqueness guidance, and it is a reason to build the first challenger from scratch rather than from a competitor's layout. Do not quote the performance difference as a number. The developer's own test is the evidence.

## 5. Icon

Official material in the sources does not describe an icon A/B test or an icon-specific ranking rule. Developers have asked for title and icon testing, and no such feature was found in the research notes. [official, absence of documented feature] So the icon rules below are general packaging practice, not Roblox policy. Label them [inferred] or general practice when you cite them.

- The icon is the smallest version of the game's identity. It must read at the smallest size where it appears.
- Use one dominant shape or subject, one or two colours, and no fine text.
- Keep it consistent with the thumbnail's fantasy and colour family, so the player recognizes the game when the icon appears beside the thumbnail or on a repeat visit.
- Do not copy a competitor's icon style. If the trend has a recognizable icon look, deviate on at least one axis: colour, subject, or framing.
- Check that the icon matches the game. An icon that shows a character or feature the game does not have is an accuracy problem under the same rule as the thumbnail.

## 6. Title

### 6.1 Rules

- Do not put version, update, or patch text in the title, such as a version number or the word UPDATE. Official publishing guidance says adding text unrelated to the core name can hurt discovery and recognition. [official] Put version information in the description or in update notes.
- Do not copy another game's title. Copied titles are the first thing the reduced-exposure rule catches, and they make the game look like a clone to the player. [official]
- Communicate the fantasy and the twist. A title that names only the fantasy is in the red ocean. A title that names the fantasy plus the twist is the purple or blue ocean position the transcript recommends. [speaker anecdote, consistent with the Blue Ocean framework]
- The title must be readable on a phone, at a glance, without context. Count the characters of the shortest recognizable form, not the longest. Test with a screenshot of the title at phone size.
- Avoid words that only make sense inside the developer's head, such as internal codenames, unless they are the game's brand and the brand is already known.
- Do not stuff the title with keywords. Search guidance says to avoid irrelevant keywords because they can cause demotion. [official] A title should contain the core name and the core genre or fantasy, and one unique element if possible.

### 6.2 The fantasy and twist pattern

The transcript's fishing example: the survivors in a crowded fantasy add a twist to the theme, not only a new skin. The examples the speaker gives are ice fishing, fish tank, and cage fishing, compared with generic titles that the speaker says had lower CCU. [speaker anecdote]

The general pattern for titles is:

- Core fantasy word (the thing the player searches for) plus
- Twist word (the meaningful difference) plus
- Optional brand or hook word, only if it is short and clear.

Do not force this pattern if the game's twist is not meaningful. A twist that is only cosmetic is not a twist. Ask the developer: "If a player only read the title, what would they expect to do in the game, and is that what the game gives them?"

### 6.3 Title option template

Propose two to four options per test. Each option must carry its own rationale. Use this shape:

```
Title option: [exact title text]
Fantasy word: [the search term it targets]
Twist word: [the difference it communicates]
Length check: [characters; phone-readable yes/no]
Duplicate check: [exact-match search result count and the top three titles, [user] or [third-party]]
Accuracy check: [the title promises only what the game delivers]
Rules check: [no version text, no copied title, no keyword stuffing]
Evidence label: [official rule | inferred | user test]
```

### 6.4 Searching for title duplicates

Use Roblox search with exact-match quotes to see which experiences already use a phrase. Quotes return experiences containing the terms. [official] A title that is already used by several games is a red-ocean signal. Record the top results with their active players, visits, and created dates. Those values must come from the developer or a third-party tracker and must be labelled as such.

## 7. Genre setting

- The genre setting helps users discover and understand the game. Set it to the genre the game actually is, not the genre with the most traffic. [official]
- Genre changes take a few days to reflect in Discovery systems, including genre sorts in Charts. [official] Tell the developer to change it early in any packaging update, so the effect is not confused with later changes.
- Mismatch between genre and content is an accuracy problem under section 3.6. Check it.
- When the game sits between two genres, choose the one that matches what the player spends most time doing. State the alternative and the reason you did not pick it.

## 8. Description

### 8.1 The first 160 characters

The game descriptions guide (marked experimental, for select creators) says the first roughly 160 characters are the most critical. They are the search snippet and the first thing a new user sees. [official, experimental]

Write the opening as a hook of up to 160 characters that contains:

- The title, once.
- The core genre or fantasy, once.
- The most unique feature of the game, once.
- The primary search term the game should own, if it is not already in the first three items.

Do not repeat keywords. Do not add irrelevant keywords. Repetition or irrelevant keywords can cause demotion. [official]

### 8.2 The rest of the description

- Explain the core loop in plain language: what the player does, what they get, and why they come back. The description is where the core loop from the design critique becomes visible to a new player.
- List the main features only if they are real and current. Do not promise unbuilt content.
- Put version and update information here, not in the title.
- Keep it accurate. Every claim must be checkable in the current build. Under section 3.6, an inaccurate description reduces recommendations.

### 8.3 Descriptions as evidence

The description is one of the five metadata fields that must match the game. A description that describes a different game than the one in the place is an accuracy issue. Check the description against the place file, the README, and the in-game strings you can read from the repository. Label what you verified [code].

## 9. Age rating

- The age rating must accurately match the content. Official guidance lists age rating as one of the fields that, when inaccurate, costs recommendations and search visibility. [official]
- Do not choose a more permissive rating to reach a bigger audience. Do not choose a stricter rating to avoid review. Pick the rating that matches the content the game contains.
- If the game's audience changes, for example a game that adds mature themes, update the rating and the description to match. Tell the developer to check the current content maturity guidelines before making the change; the sources in this reference do not list their exact categories.
- If the developer asks how the age rating affects audience, answer with the audience file (06-audiences-and-underserved-markets.md) and keep the two decisions linked: the target audience and the rating must agree.

## 10. Searching for the fantasy

The transcript recommends that a developer type the fantasy into a marketplace and "look at what's there", then play some games and see how they could be made ten times better. It calls the tool Creator Exchange. [speaker anecdote] Research found no official Roblox experience-research tool with that name. [inferred] The speaker probably means Roblox search or a third-party site. Do not tell the developer that Creator Exchange is the official research tool.

Use these sources instead, and label them:

- Roblox search, including exact-match quoted phrases. [official]
- Charts and genre sorts for the fantasy's genre. [official]
- Game pages for each competitor: active players, visits, favorites, and created or updated dates, if visible. [user] or [official]
- Playing the top competitors yourself, to see what they do well and where they fall short. [user]
- YouTube and TikTok search for the fantasy, to see how the audience talks about it. [user]
- Third-party public-data trackers (for example, sites in the RoMonitor style). Label them [third-party] and verify before relying on them.

## 11. Blue, purple, and red oceans applied to packaging

The transcript uses three terms. The first two come from the framework. The third is the speaker's own term and is not an academic one.

- Blue ocean: an uncontested market space. Few competitors. Packaging can be original because there is little to copy. The risk is that demand is unproven.
- Red ocean: a saturated market. Many near-identical games, copied titles and thumbnails, and high competition for the same recommendation slots. Packaging must differentiate strongly or the game is invisible.
- Purple ocean: the speaker's term for high demand with poor execution. Blue Ocean Strategy does not use this term; treat it as an informal business label. The useful idea is that the best opening is often a fantasy with proven demand where the current games are weak. [speaker anecdote]

For packaging, the three zones imply different strategies:

| Zone | Packaging strategy | Evidence needed |
|---|---|---|
| Blue | Original title and thumbnail; teach the new fantasy in the first frame | Proof of demand from adjacent games or search volume |
| Purple | Title that names the fantasy and the twist; thumbnail that shows the twist in the first frame | Competitor list with weak execution, and the developer's own weak-spot notes |
| Red | Differentiate hard, or change the fantasy. Copying does not work | Competitor thumbnails, titles, and active players |

Use the transcript's fishing example as the illustration: a generic fishing title with a generic thumbnail sits in the red zone; a fishing title that adds a twist sits in a purple zone. [speaker anecdote] Do not declare the zone without evidence. Label it [inferred] until the developer's search results and competitor numbers confirm it.

## 12. Where designers disagree

- Testing speed. Some designers want fast iteration on thumbnails. The staff guidance says to wait at least seven days and not restart constantly. Default: follow the staff guidance. Deviate only when the test is clearly broken, for example when the thumbnail is inaccurate and must be replaced for rules reasons.
- Original versus proven. Some designers say to copy the proven layout because it works. The official guidance and the transcript's Hack of Business example point the other way. Default: build the challenger from scratch. Deviate only when the developer has evidence that a near-copy outperforms an original on their own game, and even then keep the title and the accuracy rule.
- Title length. Some designers want long descriptive titles. Phone-readability and the no-keyword-stuffing rule point to short titles. Default: short title with the twist. Deviate when the brand is already known and the longer title is the brand.
- Text on thumbnails. Some designers put a lot of text on thumbnails. Default: three to four words at most, and the twist should be visible in the picture.

## 13. Diagnostic questions to ask the developer

Ask these before writing options. Batch them. Do not ask for things you can read from the repository yourself.

1. What is the genre setting, and why did you choose it?
2. What exact title, thumbnail, and icon are live now, and when did each last change?
3. Which trend or competitor did you think of when you designed the game? Name one or two.
4. What are the top five results when you search the core fantasy term, with their active players, if you can see them?
5. What do your own discovery metrics show for impressions, clicks, PTR, and first-play bounce, and over what window?
6. Have you ever run a thumbnail test? For how long, and what was the baseline?
7. Does the game have a feature that no top competitor has? Name it in one sentence.
8. Is the age rating what you intended? Does the content match it?

## 14. Evidence to request from the developer

- Screenshots of the search results for the core fantasy term, at phone size if possible.
- A list of competitors in the same fantasy with active players, visits, favorites, and created or updated dates, labelled as their observation or a third-party tracker's.
- Every thumbnail and icon the game has used, with dates.
- Their own discovery numbers, with the window and the segment.
- Any user comments, support messages, or Discord feedback that mention the title, the thumbnail, or the description.

From the repository you may read: the place name, the README, UI strings and mission text (which show the actual fantasy and twist), asset names (which often reveal the theme), any existing marketing or thumbnail files, and the genre-related content in the scripts. Label what you read [code].

## 15. Checklist for submitting metadata

Run this checklist before the developer publishes any change to title, thumbnail, icon, genre, description, or age rating. Each item is pass, fail, or unknown. Do not pass an item you could not verify.

- [ ] The title contains no version, update, or patch text.
- [ ] The title is not a copy of another game's title.
- [ ] The title is readable at phone size in under a second.
- [ ] The title names the core fantasy and, if the game has one, the twist.
- [ ] The title contains no irrelevant keywords.
- [ ] The genre setting matches what the game is.
- [ ] The description's first 160 characters contain the title, the core genre or fantasy, and the most unique feature, with no repetition.
- [ ] The description does not promise content that is not in the current build.
- [ ] The description contains the version or update information, not the title.
- [ ] The age rating matches the content.
- [ ] A custom thumbnail exists, in 16:9, ideally 1920 x 1080, and at most five thumbnails are live.
- [ ] Every thumbnail shows something true about the game.
- [ ] No thumbnail is a near-copy of a top competitor's frame.
- [ ] Each thumbnail passes the one-second test.
- [ ] Text on each thumbnail is three to four words or fewer, and large enough to read on a phone.
- [ ] Key subject and text sit inside the safe area.
- [ ] The icon reads at the smallest size and matches the game.
- [ ] If a thumbnail test is running, the baseline is included and the test has not been restarted within the last seven days.
- [ ] A publish is planned after the change so the review is triggered, following staff guidance.

## 16. Common mistakes

- Treating a thumbnail as the whole problem. The title, genre, description, and competitive set matter too.
- Copying the packaging of a trend and expecting it to rank. The reduced-exposure rule targets exactly this.
- Believing that "we built it from scratch" protects a game from the uniqueness rule. Staff say it does not, if the game is very similar.
- Changing the thumbnail every day. The bandit needs time, and restarts discard learning.
- Putting version text in the title.
- Stuffing the title and description with keywords. Repetition and irrelevant terms can cause demotion.
- Writing a thumbnail that shows content the game does not have. This is a rules risk and a retention risk.
- Using a speaker's CCU numbers as evidence. They are anecdotes.
- Presenting Creator Exchange as an official tool. Research did not confirm it.
- Presenting the icon or the title as something Roblox tests. No official icon or title A/B feature was found in the research notes.
- Quoting QPTR as a current metric. QPTR was removed in June 2026 and replaced by PTR. Use PTR and mention QPTR only when quoting the transcript.
- Calling the purple ocean an academic term. It is the speaker's informal term.
- Choosing a genre for traffic instead of accuracy.
- Choosing an age rating for reach instead of accuracy.

## 17. Output Claude should produce

When this file is applied, the critique and plan must contain:

1. An evidence summary: what the developer supplied, what you read from the repository, and what remains unknown. Use the evidence labels from section 1.
2. A packaging audit table with one row per field (title, genre, description, age rating, thumbnails, icon). Columns: current value, rules status (pass, fail, or unknown), accuracy status, competitive status (distinct, similar, or copied), and the fix.
3. A numbered change plan. Each item names the field, the change, the rule it satisfies, and the evidence label. Put blocking items first, such as a missing custom thumbnail, a copied title, or an inaccurate age rating.
4. Title options using the template in section 6.3, two to four of them, each with its rationale.
5. Thumbnail briefs using the template in section 4.3, one per challenger, with the test sequence and the seven-day rule written in.
6. An icon note, if the icon fails the checks in section 5.
7. A description opening of up to 160 characters, using the rules in section 8.1, marked as a proposal.
8. The checklist from section 15 with each item marked pass, fail, or unknown.
9. A list of the questions in section 13 that the developer still needs to answer, and the evidence in section 14 that would change the plan.

Do not write final copy for the developer until they approve the plan. The approval step belongs to the main workflow.
