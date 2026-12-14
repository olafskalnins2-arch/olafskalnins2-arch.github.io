# Pivoting, repositioning and relaunching a game

**When to read this:** Read this when a live game underperforms because its title, thumbnail, icon, description or first-minute promise no longer matches what players get; when the developer proposes changing the theme, genre or core loop of a game that already has players; when the developer asks whether to relaunch; or when a pivot is already underway and needs measuring.

## Purpose and evidence labels

This file covers how to decide what kind of change a game needs, which parts to keep and which to change, the order in which to ship changes, how to protect existing players, how to measure a pivot without fooling yourself, how to personalize thumbnails during a pivot, when to stop and start a new game, and a week-by-week relaunch plan.

Tag every claim with one of these labels:

- **[code]**: read from the repository (place name, README, scripts, asset names, data-handling code, existing marketing files).
- **[user]**: stated by the developer or supplied as data (dashboard values, screenshots, player feedback, release history).
- **[official]**: Roblox documentation or staff statements. Name the source.
- **[inferred]**: your reasoning from the evidence. State the reasoning and your confidence.
- **[speaker anecdote]**: observations from the speaker in a developer-business video. Unverified, and often about specific games at the time of recording.

Claude usually cannot see live discovery metrics from the repository. Ask for them. Do not infer a metric from a feeling about the game.

## 1. Diagnose before you pivot

A pivot is a remedy. Choose the remedy after you know the disease. Each common symptom points to a different class of fix.

| Symptom in the data | Likely problem | Where the fix lives |
| --- | --- | --- |
| Impressions present, PTR (play-through rate) low | Packaging: players see the game and do not click or do not play it | Title, thumbnail, icon, genre, description |
| PTR acceptable, first-play bounce high | Promise: players click, then leave in the first session | First minute, spawn, first goal, first reward, guidance |
| Packaging and first minute look fine, but players try the game and do not return (low play days, low playtime per user) | Retention: the core loop or progression does not hold | Core loop, progression, economy. Use the roblox-core-loop skill |
| Players who try it like it, but the fantasy has many stronger competitors that take the clicks | Market: the game is in a red ocean with a weak position | Twist or reposition. See file 07 |
| Impressions falling sharply after a change, with no clear cause | Discovery: the game may have been deprioritized or re-evaluated | Uniqueness, metadata accuracy and re-review. See section 5 |

Rules:

- Never pivot a theme to solve a retention problem. A new theme will bring new players who leave the same way. [inferred]
- Never change metadata alone to solve a promise problem. Metadata that promises what the first minute does not deliver raises bounce and violates the accuracy guidance. [official, inferred]
- Diagnose in this order when several problems are present: packaging and promise first (cheap to test), then retention (the loop), then market position (the pivot). [inferred]
- Write the diagnosis down with labels before you propose any change. The plan that follows must cite it.

## 2. The options ladder

Pick the lowest level that addresses the diagnosed problem. Escalate only with evidence that a lower level was tried and measured, or when the lower level cannot fix the problem by design.

| Level | What changes | Effort | Risk to existing players | Fits when |
| --- | --- | --- | --- | --- |
| 0. Metadata only | Title, description, genre, icon and thumbnails, with no change in the game | Low | Low | Packaging problem; the game already delivers what the new packaging describes |
| 1. Metadata plus first-minute promise | Level 0, plus intro, spawn, first goal and first reward changed so the first session shows the promise | Low to medium | Low to medium | Promise problem; the core loop already retains |
| 2. Theme reskin | Art, names, setting, sounds and UI change; mechanics stay | Medium | Medium | The mechanics work, but the fantasy looks generic or stale |
| 3. Loop twist | One new decision, constraint or resource changes the repeated choice in the core loop, on top of the reskin if needed | Medium to high | Medium to high | Market is crowded; retention data says the loop is sound but undifferentiated |
| 4. New game | A new experience, or a new core design replacing the old one | High | High; existing players may not follow | The core loop does not retain, or the twist would rebuild most of the game |

Notes on the ladder:

- Level 0 can be the entire answer. The speaker describes a game that kept the same core loop, changed only its title and thumbnail, and continued to earn at about 9.5K concurrent users at recording. This is a single anecdote, and it does not prove the outcome generally. [speaker anecdote]
- Levels 2 and 3 are where the pivot carries the most risk to existing players and to the game's identity. Treat them as design decisions, not marketing decisions.
- Level 4 is a different product. Its discovery history, metadata history and player base start again. See section 9 before choosing it.

Designers disagree about whether a theme reskin is worth doing without a loop twist. Default: a reskin without a loop change is worth doing only when the packaging problem is clearly about the fantasy looking generic. Deviate when the developer has a strong reason to believe the audience is misunderstanding the genre, which is a metadata question first (Level 0 or 1).

## 3. What to keep and what to change

Before changing anything, list the parts of the game and label each keep or change, with a reason.

### 3.1 Keep

- **The core loop that retains.** Identify it from the data, not from the developer's pride in it. Use play days per user (D1, D2 to 7, D8 to 28), playtime per user, and co-play days and qualified sessions if the developer has them. The official discovery documentation lists play days and playtime per user as the most important signals. [official] The loop that players return to is the one to keep. [inferred]
- **Progression and save compatibility.** Existing players have progress. Changing what that progress means is a change to the game's history, not only its content.
- **The verbs players use.** The actions the player repeats (collect, build, fight, deliver, cook, sell) are the game's vocabulary. A pivot that keeps the verbs and changes the setting is far less disruptive than one that changes the verbs.
- **The economy's core balance,** unless the pivot is about it. Changing currency sources or sinks alters what players have already earned. [inferred]
- **Anything the existing community cites as the reason they play.** Ask for this directly. [user]

### 3.2 Change

- **The promise.** Title, thumbnail, icon, description, first-minute message. These are the parts the pivot is usually about.
- **The fantasy skin.** Names, art, setting, sound. Reskinning is a presentation change that keeps mechanics.
- **The genre tag.** Genre changes take a few days to reflect in Discovery systems, including genre sorts in charts. [official] Plan for that lag.
- **The twist,** if the diagnosis calls for one. Each change to a repeated decision is a change to the game's identity. Write the reason in one sentence.

### 3.3 Method

1. List the core verbs and the minute-to-minute decision the player makes most often. [code or user]
2. For each, mark keep or change. A change needs a reason the data supports.
3. Mark every promise item (title, thumbnail, description, first minute) that the change affects. These must all be updated together or in a deliberate sequence (section 4).
4. Mark every save-affecting item. These need a migration plan (section 6) before any change ships.

The result is the keep and change table. It goes into the plan. Do not start building until the developer has seen and agreed to it.

## 4. Sequencing

Principle: the promise must be true in the game before the metadata says it is. Metadata that describes a feature the game does not yet have is a conduct risk and a bounce risk. [official, inferred]

Sequence by pivot type:

- **Level 0 (metadata only).** Change metadata only when every element describes content that already exists in the game. Otherwise do not change it.
- **Level 1 (promise alignment).** Ship the first-minute change and the metadata change in the same content update. Shipping metadata first means the new title or thumbnail brings players into an old first minute. Shipping the first minute first, with the old metadata, means the change is invisible to the audience that matters for discovery. The update is the unit of change.
- **Level 2 (theme reskin).** Ship the art, names and setting first, then change the thumbnails and icon in the same update or after the reskin is live. Do not swap thumbnails to a reskin that is not yet in the place.
- **Level 3 (loop twist).** Build the twist, internal-test it, and ship it behind a clear, visible entry so new and returning players can find it. Then change the title, thumbnail and description to show the twist as it appears in the game. The metadata change goes live with the update or immediately after, not weeks later.
- **Level 4 (new game).** Follow the relaunch plan in section 10.

Rules that apply to every level:

- Change one major variable at a time where you can. A title change, a thumbnail change and a twist in the same update cannot be attributed. [inferred]
- Separate the content update from the thumbnail test. The official thumbnail guidance says to wait at least seven days, or until the next content update, before changing thumbnails. [official] The content update is the clock. Do not start thumbnail rotation in the same week you ship the twist.
- Give the update a clear changelog that matches the metadata. A changelog that describes the new thing is evidence the metadata is accurate. [inferred]

## 5. Re-review trigger after updates

- The official guidance on reduced exposure says that experiences which closely resemble existing content are no longer prioritized, and that updating the experience triggers a re-review. [official]
- Therefore, a pivot that changes the experience materially should ship as a real content update. [official, inferred]
- Metadata-only edits are not clearly documented as triggering a re-review. Do not promise the developer that a title change alone will restart evaluation. Say it is unclear from the published guidance and that a content update is the documented route. [inferred]
- No timing is published for re-review. Do not give a number of days. Plan the measurement window to start after the update is live and allow for lag. Do not judge the pivot in its first days. [inferred]
- New search keywords and new relevance may take a few days to surface, and search ranking is dynamic. [official] Genre changes take a few days to reflect in Discovery. [official]
- Do not add version text, "UPDATE", "v2" or "NEW" to the title. Text unrelated to the core name can hurt discovery and recognition. [official]
- Re-review is not recovery. It is a chance for the game to be evaluated again on its current form. The evaluation still depends on the packaging, the first minute and the loop.

## 6. Protecting existing players

Existing players are the most valuable asset a pivot can damage. Protect them in this order.

### 6.1 Keep progress

- Do not reset player data as part of a pivot unless the developer has a documented, announced reason and a migration plan. Data loss is the worst outcome a pivot can produce. [inferred]
- Do not rename or repurpose fields that existing saves depend on. If the twist changes what an item, currency or stat means, write a migration that converts old values and tell players what changed. [code, inferred]
- Test the migration with a save file from before the update, not only with a fresh profile. A fresh profile hides save-compatibility bugs. [inferred]
- For persistence design, see the roblox-dev:roblox-datastores skill. For the code plan, see 11-deliverables-and-code.md in this references folder, if it applies.

### 6.2 Announce the change

- Tell players before the update, in game if possible, and again after it ships. Say what changes and what stays. [inferred]
- Keep the announcement accurate. Hype that promises more than the update delivers creates the bounce problem the pivot was meant to fix. [official, inferred]
- Use the changelog on the game page or in the developer's community channels, whichever the developer already uses. Do not invent channels the developer does not run. [user]

### 6.3 Name change confusion

When the title changes, existing players and their friends still search the old name, bookmark the old page and refer to the old name in chat. Mitigations, in order of how well they are supported:

- A clear in-game message that gives the old and new names once, at the start of the update. [inferred]
- A short, accurate description sentence that mentions the previous name for a transition period. This is a judgment call, not an official recommendation. Keep it to one sentence. Do not stuff keywords, because repetitive or irrelevant keywords can cause demotion. [official, inferred]
- Do not write "formerly" or "previously" into the title. That is unrelated text in the title and can hurt discovery. [official]

### 6.4 Monetization and promises

- Do not remove a benefit that players have already bought without a replacement and a clear announcement. [inferred]
- Do not change prices or paywalls in the same update as the pivot unless the developer has a specific reason and can explain it. Two large changes at once confuse both players and the measurement. [inferred]
- If a pivot makes a gamepass or product no longer relevant, say so in the announcement and keep the purchase working. [inferred]

### 6.5 Keep the old experience, or not

- If the twist is optional, consider an option that keeps the original mode available. This protects players who valued the old loop. [inferred]
- If the pivot replaces the whole experience, do not keep two different games in one place without a design reason. Mixed identity damages both metrics and players' understanding of the game. [inferred]
- Ask the community which parts they value. This is the cheapest way to avoid removing the reason people stayed. [user]

## 7. Measuring a pivot

### 7.1 Metrics and what they tell you

| Metric | What it measures | Pivot caveat |
| --- | --- | --- |
| Impressions (organic Home recommendations) | How often the game is shown | Growth brings in new audiences, who may not match the old ones. Impressions growing is not a success signal on its own |
| PTR (play-through rate) | The share of users who play after seeing the game in Home recommendations. Official discovery docs say PTR replaced QPTR in June 2026, and that it is a first-session signal | PTR tends to dip when impressions grow. PTR is mainly packaging plus market fit: does the player want this game more than the alternatives shown beside it? [official] |
| First-play bounce rate | Whether players leave in the first session | Best single signal for whether a promise change worked. Watch it after a Level 1 or Level 3 change |
| Play days per user, D1 | Share of players who return on day one | Official: play days per user are among the most important signals. [official] |
| Play days per user, D2 to 7 and D8 to 28 | Return behaviour over the first month | Same. Use these to judge whether the pivot changed retention, not only the click |
| Playtime per user | Time spent | Official: among the most important signals. [official] |
| Co-play days and qualified sessions | Social and sustained play | Official: important signals. Use them when the pivot changes the social loop |

Ask for the developer's own dashboard values, not from memory. Record which metric the developer is reading, because the names used in dashboards and in older guidance may differ. [user, inferred]

Third-party numbers and search-ranking estimates are context only. Label them as third-party and do not use them as the main evidence for a pivot. [inferred]

### 7.2 The October 12, 2026 measurement change

- From October 12, 2026, impressions, clicks and plays are measured more reliably. As a result, PTR reads slightly lower than before. [official, research note]
- The size of the shift is not published. Do not estimate it, and do not apply a correction factor to old PTR numbers.
- Consequence: PTR before October 12, 2026 is not directly comparable with PTR after it. A before-and-after comparison that crosses that date is invalid for PTR. [inferred]
- Rule: build the pivot baseline from the period after October 12, 2026. If the developer has only earlier PTR data, mark PTR comparisons as not valid for this pivot. Rely on play days, playtime and first-play bounce, and check the developer's dashboard for any notice on whether those are affected. [inferred]
- The date is in the past relative to a plan written now, so a post-change baseline may be short. State how many days of post-change data exist before setting any target. [inferred]

### 7.3 Before-and-after design

- Write the pre window and post window before the update ships. Record the start and end dates, the update version, and every other change made in either window. [inferred]
- The pre window must be after October 12, 2026 for PTR. It should cover at least one full thumbnail test cycle if a thumbnail test ran, which means at least seven days under the official staff guidance. [official, inferred]
- The post window should start after the update is live and after the expected lag (section 5). Do not compare the first few days after an update with the pre window. [inferred]
- Where the dashboard allows, split new players from returning players. A pivot changes both groups differently. A pivot that brings in new players but loses returning ones looks flat in aggregate. [inferred]
- Log confounders: seasonal events, platform-wide changes, featured placements, paid promotion, other updates and any change to the game's price or monetization. [inferred]
- You cannot run a clean A/B test on title or thumbnail in the usual sense. Official thumbnail personalization is a multi-armed bandit that shifts traffic toward better thumbnails per audience segment. It is not a controlled experiment. Use your change log and the segment split, and state the limitation in the report. [official, inferred]
- Set thresholds before the pivot, from the developer's own pre-pivot baseline. Official guidance does not publish benchmark values for PTR, bounce or play days. Do not quote any benchmark. [official, inferred]

### 7.4 Reading the signals

| Pattern | Likely reading | Next step |
| --- | --- | --- |
| PTR up, first-play bounce down, play days up | The pivot is working on packaging, promise and retention | Keep, then iterate on the weakest metric |
| PTR up, play days flat or down | Packaging brought clicks; the loop or first session did not hold them | Work on the first minute and the loop, not the thumbnail |
| PTR flat or down, impressions up | The game is now shown to a less matched audience | Check the new-player segment. Packaging may be attracting the wrong audience |
| PTR down, first-play bounce up | Promise mismatch: the packaging promises what the first minute does not show | Fix the first minute or correct the metadata, whichever is the less disruptive change, and keep the metadata accurate |
| Impressions down sharply after the update | Possible deprioritization or a change in featuring; the cause is not established | Check metadata similarity, check the changelog, and check whether the update shipped as a content update. Do not assume a cause [inferred] |
| Everything flat after a full window | The pivot had little effect on the metrics measured | Consider whether the pivot was the right level (section 2) or whether a different problem is dominant (section 1) |

Do not write numeric thresholds into the plan unless the developer supplies their own baseline and the thresholds are set in writing before the pivot.

## 8. Thumbnail and icon personalization during a pivot

The official thumbnail personalization guidance is the rulebook here. Apply each rule to the pivot.

1. **Accuracy.** Every thumbnail must accurately reflect the current experience. [official] Never show a feature that is not in the current build, even if it is planned.
2. **Wait.** Wait at least seven days, or until the next content update, before changing thumbnails. [official] A pivot's content update is the natural point to start.
3. **Stability.** Frequent restarts prevent the model from identifying winners. [official] Do not restart the experience for testing purposes during the test window.
4. **Keep the best existing thumbnail.** When starting a new test, include the best existing thumbnail. [official] Do not start a test with only new thumbnails.
5. **Winners are remembered.** Personalization now remembers winning thumbnails. [official] An old winner can keep serving after the pivot. Audit the set. If an old winner depicts the old game, retire it from the set rather than letting it keep serving. [official, inferred]
6. **Count.** Up to five thumbnails are allowed. [official] Two or three distinct concepts are usually better than five near-duplicates, because near-duplicates split the signal and show little difference to players. [inferred]
7. **Format.** 16:9, ideally 1920x1080. [official]
8. **Custom thumbnails.** Keep at least one custom thumbnail. Default-only thumbnails are not featured in Home recommendations. [official]
9. **No clickbait.** Staff have warned that clickbait thumbnails can trigger low-quality warnings. [official]
10. **Originality.** New thumbnails should use original imagery and naming, not the composition of a similar game. [official]
11. **Icon.** No official icon A/B testing was found in research. Treat any icon change as untested. Change it in the pivot update with the title if the title changes, and state that the icon's effect is not measured separately. [research, inferred]
12. **Title.** No version text in the title. Keep the core name, and put the twist in the description and the thumbnail. [official]

A pivot test plan, in outline:

- Week of content update: no thumbnail change. Measure the update's effect on first-play bounce and play days.
- Seven or more days later: start the thumbnail set. Include the best existing thumbnail, plus one or two new original concepts that show the change as it appears in game.
- Keep the set stable for the test window. Log the start date and the set contents.
- Read the segment results and the PTR for the post-October-12 window only.

## 9. When to give up and start a new game

Starting over is a legitimate decision, not an admission of failure. It is also expensive, and the default is to avoid it. Recommend a new game only when one or more of these hold, and say which.

- **The loop does not retain after tuning.** Play days and playtime per user stay weak after at least two rounds of loop changes, each judged on the metrics in section 7. Pre-agree the number of rounds with the developer. [inferred]
- **The needed twist rebuilds most of the game.** When the twist changes progression, economy, data model and most content, the cost approaches a new game. Compare the two costs in writing. [inferred]
- **The market test fails.** The fantasy is saturated with stronger, well-executed competitors and no twist within reach is meaningful. Use the Blue Ocean test and the purple ocean criteria in file 07. [inferred, speaker anecdote for the framing]
- **The existing audience cannot be kept.** The pivot would remove the reason the current players stay, and the developer cannot offer an optional mode. Consider a new experience for the new direction, and keep the old one running for the old audience. [inferred]
- **Pre-agreed kill criteria were missed.** If the developer wrote kill criteria before the pivot and missed them after the agreed number of update cycles, the decision is made. [inferred]

Important consequences of a new experience:

- It starts with no discovery history, no ratings history and no player base. [inferred]
- Its metadata, thumbnails and place files are judged on their own. The uniqueness guidance applies to it in full. Do not treat a new experience as a way around the rules. [official, inferred]
- Relaunching under a new experience loses the players who stay with the old one. Decide whether to keep the old experience live, archive it, or point players to the new one, and state the consequence for each choice.

Default: keep the same experience and pivot it, unless one of the criteria above holds.

## 10. Relaunch plan template

Use this template when a pivot is approved. Week numbers are planning placeholders, not Roblox timing rules. The only timing rule taken from official guidance is the seven-day thumbnail wait. Adjust the weeks to the team's capacity and state the adjustment.

| Week | Work | Exit criteria |
| --- | --- | --- |
| 0 | Gather the data: dashboard values (impressions, PTR, first-play bounce, play days, playtime), the competitor list, search screenshots, the developer's community notes, and the change log. Freeze other changes. | Baseline written, with the post-October-12-2026 window identified for PTR. Diagnosis written with labels |
| 1 | Choose the level on the options ladder. Write the one-sentence promise the game will make. Check the promise against the top search results | Level chosen and justified. Promise sentence agreed |
| 2 | Build the keep and change table (section 3). Write the save-compatibility and migration plan (section 6). Write the thresholds for each metric from the pre-pivot baseline | Table, migration plan and thresholds signed off |
| 3 | Build the change: reskin, first-minute alignment or loop twist, depending on the level. Keep saves working in a test copy | Changed build runs. Migration tested against an older save |
| 4 | Internal playtest with people outside the core team. Watch the first minute and record where players hesitate or leave. Draft the metadata set: title, description (the first 160 characters carry the most weight), icon, genre, and two or three thumbnail concepts | First minute delivers the promise in internal testing. Metadata drafts pass the accuracy checklist (section 8, rule 1) |
| 5 | Check the metadata against the search results for the new promise. Remove any similarity to a close competitor's title pattern or thumbnail composition. Prepare the announcement and changelog | Uniqueness review done (see file 07). Announcement and changelog match the build |
| 6 | Ship the content update with the pivot. Change the title, description and genre in the same update where the promise depends on them. Announce in game. Keep the old saves working | Update live. Announcement and changelog published. Metadata matches the build |
| 7 | Hold. Do not change thumbnails. Watch first-play bounce, play days and playtime daily. Log every issue and every other change | No critical bugs. Save migration confirmed for real players |
| 8 | At seven or more days after the update, start the thumbnail set: the best existing thumbnail plus one or two new original concepts. Keep the set stable | Thumbnail set logged with start date and contents |
| 9 | Keep the thumbnail set running. Review the segment split (new and returning). Do not change the title again without a new reason | Enough data in the post-October-12 window to read the signals in section 7.4 |
| 10 | Compare the post window with the pre window on the metrics that are valid. Apply the thresholds set in week 2 | Decision recorded: keep, iterate on the weakest metric, escalate the level, or go to a new game under section 9 |
| 11 to 12 | Act on the decision. If iterating, repeat weeks 3 to 10 for the next change only. If stopping or starting over, follow section 9 and write the consequence for existing players | Next plan written, or the new-game decision documented |

Notes on the template:

- If the developer has less data than the template assumes, say so in the plan and shorten the measurement claims. Do not invent the missing values.
- Each week needs an owner. Name the owner in the plan. If the developer is solo, name the developer.
- Do not compress weeks 6 and 7 to save time. A pivot shipped and changed again in the same week cannot be measured.

## Common mistakes

- Pivoting the theme to fix a retention problem. The new theme brings new players who leave the same way.
- Changing the title and thumbnail before the game delivers the promise. This raises bounce and breaks the accuracy guidance.
- Shipping a title, thumbnail and twist in one update, then reading the result as evidence for one of them.
- Comparing PTR across October 12, 2026 without flagging the measurement change.
- Treating growing impressions as success when PTR and play days are falling.
- Changing thumbnails every few days. Official guidance says to wait, and frequent restarts stop the model from finding winners.
- Keeping an old winning thumbnail that shows the old game after the pivot.
- Adding "UPDATE", "v2", "NEW" or "formerly" to the title.
- Resetting or repurposing save data without a migration and an announcement.
- Changing prices or paywalls in the same update as the pivot.
- Starting a new experience to escape a hard problem, without the discovery history cost stated.
- Quoting the speaker's player counts or his "exact same game" reading as evidence for a specific pivot.
- Inventing thresholds, timing numbers or re-review durations that the official guidance does not publish.

## Output Claude should produce

When applying this file, Claude's critique and plan should contain, in this order:

1. **Diagnosis** with labels, using the table in section 1. Name the primary problem and any secondary one, and the data that supports each.
2. **Options placement.** The level on the ladder that the diagnosis supports, why the levels below it are not enough, and what would move the choice up or down.
3. **Keep and change table** from section 3, with a reason for every change, and every save-affecting item marked.
4. **Sequencing plan** from section 4, listing the order of content update, metadata change, thumbnail test and announcement, with the reason for each step.
5. **Re-review note** from section 5, stating what the official guidance documents and what it does not.
6. **Player-protection plan** from section 6: migration, announcement, name-change handling, monetization handling, and whether the old mode stays.
7. **Measurement plan** from section 7: the metrics that are valid for the pre and post windows, the October 12, 2026 note, the segment split, the confounder log, and the thresholds, marked as "to be set by the developer from their baseline" unless the developer has supplied them.
8. **Thumbnail and icon rules** from section 8 applied to this pivot: the set, the wait, the retirements of old winners, and the accuracy check.
9. **New-game decision**: state whether any criterion in section 9 holds, and which. If none holds, say so explicitly.
10. **Relaunch plan** filled from the template in section 10, with owners and exit criteria. Mark any week that depends on data the developer has not supplied.
11. **Data requests**, numbered, for every value that is missing from the diagnosis or the measurement plan.
