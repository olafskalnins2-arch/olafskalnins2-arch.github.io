# Audiences and underserved markets: finding blue ocean by who plays, not only by genre

When to read this: read this file when the critique must decide who the game is for, when the developer's audience assumption is untested, when the game could serve a group other than the default "young Roblox player", when a fantasy is crowded and the question is whether a different audience is under-served, or when the plan touches art style, pacing, monetization, social features, age rating, or metadata tone in a way that depends on who is playing.

## 1. Evidence labels

Use the same labels as the packaging file. Every claim in the critique or plan carries one.

- [official] Roblox documentation, DevForum announcements, or formal investor material such as shareholder letters.
- [staff] Informal Roblox-employee statements.
- [code] Something read in the repository: place name, README, UI strings, dialogue, asset names, mission text, marketing files.
- [user] Something the developer told you or showed you, including their own analytics.
- [inferred] A conclusion you reached by combining inputs. State the inputs.
- [speaker anecdote] A story from the source transcript or another creator's talk, including second-hand stories. Unverified.
- [third-party] Public trackers, community data, or outside estimates. Approximate; verify before relying on them.

Never upgrade a label. A second-hand story does not become a fact because it is specific.

## 2. Why audience is a market dimension

Most Roblox market discussion sorts games by genre or fantasy: fishing, airport, firefighter, hide-and-seek. The source transcript argues that this is only half the picture. Its key line is that a blue ocean "doesn't necessarily just mean a genre. It could also be an underserved audience." [speaker anecdote]

Blue Ocean Strategy (W. Chan Kim and Renee Mauborgne, 2005) describes market space in terms of the buyers and the value they receive, not only the product category. Its tools (the strategy canvas, the four actions framework of eliminate, reduce, raise, and create, and the ERRC grid) can be applied to audience as well as to genre: which buyers are not being served, what they would value, and which factors the current market over-invests in. Use this as the framework, and label audience-based conclusions [inferred].

The practical point for Claude: the same fantasy can be a red ocean for one audience and a blue ocean for another. A crowded fishing fantasy aimed at young players can still leave a different group entirely unserved. The question to ask is "who is not being served by the current games in this space?", not only "is this space crowded?"

Diagnostic rule: before you judge a fantasy's market, ask who plays the top games in it and who does not. If the developer has not identified a specific audience, the plan must include that as a gap.

## 3. Roblox's audience facts, and their limits

Use these figures only as platform context. They describe the whole platform, not any single game. Never assume a specific game shares them. The game's own analytics govern.

### 3.1 Age-checked audience, Q1 2026

[official, shareholder letter] Of age-checked users:

| Band | Share |
|---|---|
| Under 13 | 36% |
| 13 to 17 | 38% |
| 18 and over | 26% |

### 3.2 Age-checked audience, Q3 2026

[official, shareholder letter] The 18-and-over cohort (Roblox's "O18" label):

- 29% of global age-checked daily active users.
- 37% of US age-checked daily active users.
- Up from 27% globally and 33% in the US in Q2 2026.
- Described by Roblox as its fastest-growing cohort.
- US users aged 18 to 34 daily active users grew 26% year over year, according to the same letter.

### 3.3 Earlier data, different band

[official, shareholder letter, Q4 2025] The letter said the US 18-to-34 cohort was growing more than 50% and monetizing about 40% higher than under-18 users. This is a different period and a different age band from the 2026 figures. Do not combine it with them in a single number or a single trend line. Cite it only as context, and label it as a prior-period claim.

### 3.4 Device context

[official, Roblox 2024 annual report, as summarized in the research notes] Around 80% of users are on mobile. Mobile context shapes session length, control design, and thumbnail viewing, which connects to the packaging file.

### 3.5 Limits of these figures

- The age shares cover only users who completed age checks. They are not a census of every account. Say so every time you cite them.
- Shares are not counts. A cohort can grow in share while the total grows or shrinks. Ask for the absolute number only if it is available, and label it.
- The platform trend does not tell you about a specific game. A game for adults and a game for children can both sit inside a platform that is growing older. The developer's own analytics, cut by age where the developer can see it, outrank any platform average.
- Do not infer legal or safety conclusions from these figures. Child-safety, age-rating, and commerce rules are governed by Roblox's policies, not by this file. Check current Roblox policies before designing for any particular age band.

## 4. Jobs-to-be-done

The jobs-to-be-done framing, associated with Clayton Christensen, says a customer "hires" a product to do a job for them. The job is the underlying need, not the product category. Useful for audience work because two players in the same genre can hire the game for different jobs.

The transcript's clearest example is an anecdote: a role-play game reportedly played by adult first responders, who want to role-play what they do for a living, and who the speaker says do not feel served elsewhere on any platform. [speaker anecdote, second-hand] Treat it as a picture of how jobs-to-be-done can reveal an audience, not as a verified fact about that game's player base.

Apply the framing this way:

1. State the job in one sentence: "When I [situation], I want to [action], so that I can [outcome]."
2. Name the audience that has this job.
3. Name the alternatives they use today: other games, other platforms, other activities. Include non-game alternatives such as real-world training or hobby communities.
4. Name what they currently tolerate that they dislike. Those are the factors the new game can raise or eliminate.
5. Only then propose a game or a feature.

If you cannot name a job, you do not yet have an audience. Say so in the critique.

## 5. How to find underserved audiences

Work through these sources in order. For each, record what you found and label it. The goal is a shortlist of two to four candidate audiences, each with an evidence trail, not a single answer.

### 5.1 Interest communities

- Look for the communities that already discuss the game's fantasy outside Roblox: subreddits, Discord servers, fan wikis, forums, YouTube channels, TikTok hashtags. [user] or [inferred]
- Note what the community asks for that existing Roblox games do not provide. Their complaints are the cleanest signal of an unmet need.
- Separate "large community, small Roblox presence" (a gap) from "large community, many Roblox games" (a crowded space). The first is more promising if the community has the means and time to play.

### 5.2 Professions and real-world roles

- Ask whether the fantasy is a real job or training activity. Jobs that players already do or want to do are a reliable source of adult audiences.
- Check whether the existing Roblox games in the fantasy are aimed at children or adults, based on the game pages and the play style. Mismatch between the fantasy's real audience and the games' audience is a gap.
- Check the job's realism needs. Adults who know the job will notice inaccuracy quickly. The developer needs domain knowledge or a consultant, and the critique should say so.

### 5.3 Hobbies

- Hobbies with a practical loop (building, collecting, cooking, gardening, animals, sports, cars, music) often map to a Roblox fantasy with a twist. Pair the hobby with the game's core loop to see whether they fit.
- Hobby audiences tend to share vocabulary. If the game's language matches the hobby, the packaging can speak to the community directly. If it does not, the community will not find it.

### 5.4 Older players

- The 18-and-over cohort is the fastest-growing cohort according to Roblox's Q3 2026 letter. [official] This is a reason to check whether the game's current audience is missing adults, not a reason to make the game adult-only.
- Adult-oriented design is not only mature content. It can be more complex systems, longer sessions, social features built around schedules, or realistic professional scenarios. Ask which of these the game could offer.
- Any move toward adult audiences must keep the age rating, the description, the thumbnails, and the moderation posture consistent with the target. A mismatch costs recommendations (see the packaging file, section 3.6).

### 5.5 Regional and language markets

- The games a player sees depend on their language and region. If the game is in one language, the description and title reach only that market. A second-language version is a separate audience decision, not only a translation.
- Check which competitors are strong in each language or region. A fantasy that is crowded in one language may be under-served in another. Label this [third-party] or [user] unless you have confirmed it on the platform.
- Do not assume a region's culture. Ask the developer whether they have a community in that region before proposing a localization.

### 5.6 Accessibility and comfort

- Players with specific accessibility needs are often under-served by games designed for default input, default pacing, or default colour. Check the game for captions, colour contrast, remappable controls, adjustable pacing, and reduced-motion options. [code] for what exists, [inferred] for what is missing.
- Accessibility is not a niche. It is a design requirement that can also differentiate the game in a crowded fantasy, because most competitors do not advertise it.
- Do not claim accessibility features in the description or the thumbnails unless the game has them. Inaccurate claims are an accuracy problem under the packaging rules.

### 5.7 Shared-experience and group play

- Some audiences want to play with a known group: families, friend groups, classes, clubs, or teams. The job is social, not individual. Ask whether the game supports that job with group roles, shared goals, or session scheduling.
- Check whether the game's social features match the audience. A solo-progression game is poorly suited to a group job, and the reverse is also true.

## 6. Scoring a candidate audience

For each candidate audience, score the following and record the evidence for each score. Use a simple scale (low, medium, high) and say what evidence moved the score.

| Factor | Question | Evidence to look for |
|---|---|---|
| Demand | Is there a visible group with this job? | Community size, search interest, forums, creator content |
| Execution gap | Are the current games for this group weak? | Competitor reviews, play style, their complaints, their age and design |
| Fit | Can the team build for this group? | Team skills, content needs, age and moderation needs |
| Reachability | Can the group find the game? | Packaging that speaks their language, community channels |
| Monetization fit | Will they spend, and is that spending allowed? | Platform commerce policy, the game's current economy |
| Risk | What can go wrong? | Moderation, content rules, age, accuracy, small audience size |

Apply the purple-ocean test from the transcript: high demand with poor execution. [speaker anecdote] A candidate audience is strong when demand is medium or high and the execution gap is high. It is weak when demand is unknown, even if the gap looks large.

Be honest about the risk of a small audience. A blue-ocean audience can be real and still be too small to sustain the game. Say the size estimate, label it, and state the threshold the developer must see to continue.

## 7. How audience changes the design

Once the audience is chosen, several parts of the game change. Check each one and propose changes only where the audience requires them.

| Area | Changes by audience | Questions to ask |
|---|---|---|
| Art style | Younger audiences often respond to bright, simple shapes. Adult audiences often expect detail, realism, or a specific professional look. Match the look to what the job needs, not to a default. | Does the art show the job's world accurately? Is it readable at phone size? |
| Pacing | Adult players with limited time often want short, complete sessions and clear progress. Players with a social job want shared time and scheduling. Younger players may want fast feedback. | How long is a typical session for this group? Where is the first meaningful reward? |
| Monetization | Spending rules, parental involvement, and platform commerce policies differ by age. Design monetization only within Roblox's current policies. Never design pressure aimed at children. | What does the audience buy, and is it allowed? Does the spend feel fair to the job? |
| Social features | Group jobs need roles, shared goals, and scheduling. Solo jobs need low friction and private progress. Reporting and moderation needs also change with age and group size. | Does the social design fit the job? What does the moderation plan look like? |
| Age rating | The rating must match the content and the audience. A mismatch costs recommendations. | Does the rating match the content? Does the audience match the rating? |
| Metadata tone | The title, description, and thumbnails must speak the audience's language. A professional audience needs accurate terminology. A younger audience needs clear, direct language. | Does the packaging use the words this group uses? Would they notice an inaccuracy? |

Propose a change only when you can name the audience reason for it. A change without a reason is a preference, and the critique should say so.

### 7.1 Monetization caution

The research notes say adult cohorts can monetize at a higher rate, but the figure is from a different period and band. Do not use it to justify aggressive monetization. Any monetization change must be checked against Roblox's current policies for minors and commerce, and against plain fairness: a purchase must not be the only route to a job the audience wants. [inferred]

### 7.2 Age rating and the target audience must agree

If the audience is adults, the age rating and the content must match that. If the audience includes children, the content, the rating, the moderation, and the monetization must also match. Never design around a rating the game does not hold. Tell the developer to check the current content maturity guidelines before changing the rating, because the sources in this reference do not list the exact categories.

## 8. Cole's checklist applied to audiences

The transcript quotes the second item of a checklist attributed to a creator named Cole: is the idea clickable, relatable, or does it already have a passionate fan base? [speaker anecdote] Apply it to each candidate audience, not only to the game idea.

- Clickable: would this audience click the game in a feed or search result? Test with the packaging brief in the packaging file. If the audience does not recognize its own job in the thumbnail, it will not click.
- Relatable: does this audience see its own life, work, or hobby in the game? Relatable audiences share vocabulary and can recognize inaccuracy quickly. Check the game's language against the audience's.
- Passionate fan base: does this audience already have a community that talks about the fantasy? Passionate communities recommend games to each other and forgive small gaps. Check for the community before building.

Score each candidate audience on the three items. A candidate that fails all three is not a blue ocean. It is an idea without a market.

## 9. Risks

- Small audience. An under-served audience can be small. Estimate the size from the community, not from wishful thinking. Set a threshold for continuing.
- Content maturity rules. Adult-oriented themes, realistic violence, or mature language are governed by platform rules. Check current maturity guidelines before designing for them, and keep the age rating and description consistent with the content.
- Child safety. Any design that reaches or involves children must follow Roblox's current child-safety policies. This file does not list those policies. Check them before proposing features that involve communication, commerce, or personal information.
- Realism errors. An audience that knows the job will spot inaccuracies. Inaccuracy costs trust and retention.
- Misleading packaging. Promising a feature for an audience that the game does not have is an accuracy and rules risk. See the packaging file.
- Over-correction. A game that changes its audience every time a number moves will lose its core players. Change audience only with evidence that holds across more than one measure.
- Trend chasing. Copying an audience that another game already serves well is the same red-ocean problem as copying a title. Test for it.

## 10. Where designers disagree

- Broad versus narrow audience. Some designers say to aim at everyone to maximize reach. Others say to target one audience deeply. Default: name a primary audience and a secondary audience, and design the packaging for the primary. Deviate when the game has evidence that a broad audience is already engaged.
- Adult versus child audience. Some designers see the adult cohort as the growth target. Others warn about the risks of adult-oriented design on a platform with many children. Default: follow the current Roblox policies and the game's content. Do not change the audience toward adults or children on growth numbers alone.
- Niche versus community. Some designers say a niche with a passionate community is the safest entry. Others say a niche can be too small. Default: pick a niche only if its size is estimated and the threshold is set. Deviate when the niche is large enough on its own platform signals.
- Demographic data versus instinct. Some developers trust their gut about their audience. The platform averages are not a reason to ignore the game's own numbers. Default: use the game's analytics first, the platform figures second, and the developer's instinct last, and label each.

## 11. Audience persona template

Create one persona per candidate audience. Keep each persona short and checkable. Label every fact in the persona.

```
Persona: [short name, e.g. "shift worker who wants a practical job loop"]
Who they are: [age band if known; role or hobby; time they have to play; device]
Job to be done: [one sentence, in the form "When I..., I want to..., so that I can..."]
Alternatives they use today: [games, platforms, real-world activities]
What they tolerate that they dislike: [two or three items]
What they would pay for, if anything: [only if the game's economy and platform policy allow it]
Where they gather: [communities and channels, with evidence label]
Language they use: [three to five words or phrases they use for the job]
Clickable test: [would the thumbnail show their job at a glance? yes | no | unknown]
Relatable test: [would they recognize the job's accuracy in the game? yes | no | unknown]
Fan base test: [is there a passionate community? yes | no | unknown, with evidence]
Demand evidence: [label, source, date if known]
Execution gap evidence: [what current games fail at for this persona]
Risks specific to this persona: [maturity, child-safety, realism, small size]
Evidence labels used: [list]
```

## 12. Diagnostic questions to ask the developer

Batch these. Do not ask for anything you can read from the repository.

1. Who do you think plays the game today? Who do you want it to serve?
2. Do you have age-cut or region-cut analytics you can see? Share the numbers and the window.
3. Are there any groups who have written to you, messaged you, or joined a community around the game? Who are they?
4. Is the game's fantasy a real job, a hobby, or a pure fantasy? Do you have domain knowledge of the real job or hobby?
5. What languages is the game in, and which markets do you see players from?
6. Does the game have captions, colour options, remappable controls, or adjustable pacing?
7. Is the game meant for solo play, friends, families, or a group with a shared goal?
8. What would you change if the audience were adults, or if it were younger players? Which changes are you willing to make?

## 13. Evidence to request from the developer

- Their age-cut and region-cut analytics for the game, with the window and the sample definition.
- Any community posts, feedback, or support messages that name a group of players.
- A list of competitors and their stated or observed audiences, with the developer's observations labelled [user].
- Any domain-expert contact who can check realism for a job or hobby fantasy.
- The current age rating and the content that supports it.

From the repository you may read: the place name, the README, dialogue, mission text, UI strings, asset names, and any marketing files. These show the intended audience and the job, and whether the language matches the audience. Label the conclusions [code] and [inferred].

## 14. Persona-to-packaging link

The audience persona must drive the packaging, not sit beside it. Check the packaging file's checklist against the persona:

- The title uses the language of the job (persona's "language they use").
- The thumbnail shows the job at a glance (the clickable test).
- The description's first 160 characters say who the game is for and what job it does, using the same vocabulary.
- The age rating matches the persona's age band and the content.
- The icon reads for the audience, not only for a general viewer.

If the persona and the packaging disagree, the disagreement is a finding for the critique.

## 15. Common mistakes

- Choosing an audience by its size alone, without checking the execution gap.
- Treating the platform's age shares as the game's audience. They describe the platform.
- Quoting the Q4 2025 figure next to the 2026 figures as one trend. Different periods and bands.
- Forgetting that the age shares cover only users who completed age checks.
- Designing monetization around an audience's spend without checking current commerce and child-safety policies.
- Promising accessibility, professional realism, or features in the packaging that the game does not have.
- Calling an audience "blue ocean" with no evidence of demand.
- Assuming an adult audience means mature content. Adult audiences also need complex systems, realism, or social design, and they still follow platform rules.
- Ignoring the age rating when the audience changes.
- Writing the persona from the developer's hopes instead of the evidence.
- Using a speaker's second-hand story as a fact about a specific game's players.
- Treating the purple ocean as an academic term.

## 16. Output Claude should produce

When this file is applied, the critique and plan must contain:

1. An audience statement: the audience the game serves now (as evidenced), and the audience it could serve. Label each.
2. A short list of two to four candidate audiences, each with its job to be done, its scores on the factors in section 6, and its evidence labels.
3. The persona for the primary candidate, using the template in section 11.
4. A check of Cole's checklist items (clickable, relatable, passionate fan base) for each candidate.
5. A design-change table showing which of the areas in section 7 change for the primary audience, and the reason for each change. Mark changes that are preferences rather than audience-driven.
6. Risks for the primary audience, including maturity, child-safety, realism, and small-size risks, each with what would reduce it.
7. A link from the persona to the packaging: which packaging decisions in the packaging file the persona changes.
8. A numbered list of the questions in section 12 and the evidence in section 13 that would confirm or reject the audience choice.

Do not commit the developer to an audience until they approve the plan. The approval step belongs to the main workflow.
