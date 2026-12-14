# Measurement and the Jimmy test

When to read this: read when the developer asks where to find first-minute numbers, how to build an onboarding funnel, how to read tutorial completion, how to run a playtest with a young player, how to compare two tutorial versions, or what to do first on a game with a bad first minute. Read it before adding any analytics events for onboarding.

## Sources and confidence

- The speaker's numbers come from his own games and from developers he knows. Repeat each one as an anecdote from that game. Never present them as a benchmark.
- Clean Your ASMR retention (96% at 30 seconds, 93% at one minute, 68% at five minutes) is one game's chart. The speaker says some developers send charts where only 20 to 30% remain. That is not a benchmark either. The only useful comparison is the developer's own chart over time.
- Be a Termite's 26% tutorial completion is one game, with one identified cause (a forced stand-still step).
- Discrepancy: the transcript says "almost 40% of verified players are 13". The research notes conclude this is a mis-speak for under 13. The research figure is about 39.7 million daily active users under 13 in Q2 2025, roughly a third of daily active users. Use "under 13, roughly a third of players" when you cite it, and do not repeat "almost 40% are 13".
- The transcript says the average player is a nine-year-old on an iPad. That is the speaker's unsourced estimate. Do not state it as fact. Use Jimmy as a worst-case young-player persona, not as the average player.
- The transcript's "set a 5-minute timer on Google" is a generic timer. Any phone stopwatch works.

## 1. Where to read the numbers

### Home Recommendations

- Location: Creator Hub, then Analytics, then Acquisition, then Home Recommendations.
- The two first-session numbers that matter here are play-through rate (PTR) and first-play bounce rate. Bounce is reported in two windows: players who leave within 60 seconds, and players who leave between 61 and 180 seconds.
- Bounce counts only players who joined from Recommended for You on Home, and only their first session. Players from ads, friends, search or social media do not count toward it. A bounce number that looks wrong is often a traffic-mix change, not a game change.
- Bounce is a negative signal. Lower is better. Roblox lists four "most important" ranking signals: PTR, first-play bounce rate, play days per user, and playtime per user. Roblox publishes no weights (research notes).
- Benchmarks and "similar experiences" shown in analytics do not affect ranking. Use them for comparison only.
- Order of priority (research notes): fix the first session (PTR and bounce), then Day 1, then Days 2 to 7, then Days 8 to 28. A new game does not wait 28 days to be recommended, and Roblox states it is unlikely to earn strong Days 8 to 28 if Day 1 and Days 2 to 7 are poor. So the first minute comes before retention work.
- Measurement change: on October 12, 2026, Roblox changed how impressions, clicks and plays from Home, Search and Charts are recorded. Counts rose and PTR looks slightly lower. Compare a number before October 12 with a number after it only with a clear caveat, and never as a before-and-after result for a change you made.
- PTR often dips for a while when impressions rise, because the audience becomes wider and less targeted. Do not treat a PTR dip after a visibility increase as a regression in the first minute.

### Engagement: new-user first-session retention

- The chart shows how many new players are still in the game at 30 seconds, one minute and five minutes.
- Use it to locate the drop, not to judge the game. A drop in the first 60 seconds points toward performance (lag, memory, loading). A drop a few minutes in points toward onboarding. A good first session with a bad Day 1 and low playtime points toward the core loop.
- This diagnostic map is the speaker's heuristic. It is consistent with the bounce windows, but Roblox does not publish it as a rule. State it as a working hypothesis and test it on the developer's data.

### Funnels

- Funnels are the only way to see which tutorial step loses players. Build them (section 2) and break them down by device and by acquisition source (section 5).

## 2. Funnel design rules

Build funnels from these rules. The research notes list the Roblox APIs; check the current API reference before writing code, because argument lists can change.

- Step 1 is always "Joined". It gives a denominator for every later step, and it lets you see how many players never reached the first action.
- Split steps small. "Opened the gear shop, bought a bat, closed the shop" is three steps, not one. A single step hides which action lost the player.
- Use consistent names. The same step has the same name in every version of the tutorial. If you rename a step, create a new funnel instead, so the old and new data are not mixed.
- Keep a single table of funnels in the project: funnel name, step number, step name, the server event that fires it, and the tutorial version it belongs to.
- Log onboarding funnels on the server with AnalyticsService:LogOnboardingFunnelStepEvent, which takes the player, the step number, the step name and optional custom fields. It is a one-time ordered funnel, and it logs once per step per user. Call it after the server has confirmed the step, not when the client reports a click.
- Log recurring funnels (for example, a shop flow that repeats) with AnalyticsService:LogFunnelStepEvent, which also takes a funnel name and a funnel session id. Create a new session id for each flow instance with HttpService:GenerateGUID().
- A recurring funnel step expires if no events arrive for that funnel for 180 days. Re-check recurring funnels that are meant to run all year.
- Custom fields must be low cardinality. Good fields: device type, cutscene variant, tutorial version, acquisition source. Bad fields: user ids, timestamps, random values, anything unique per player. Roblox computes cardinality limits daily, and an unbounded field can break a breakdown for everyone.
- Step numbers are sequential and never reused. Adding a step in the middle means renumbering, which means a new funnel.

### Worked example from the transcript

The speaker's Magic Fly for Eggs onboarding funnel, in order:

| Step | Name | Notes |
| --- | --- | --- |
| 1 | Joined | Denominator |
| 2 | Took off | First flight input |
| 3 | Grabbed the first egg | The biggest drop in the speaker's game; nothing on screen pointed at it |
| 4 | Flew back to the plot | |
| 5 | Equipped the egg | Later automated (see file 09) |
| 6 | Placed it | |
| 7 | Hatched it | |

Use this shape as a template, not as the funnel for another game. Each game needs its own steps, taken from its own tutorial.

## 3. Reading tutorial completion

- A high completion rate is not a win. The speaker's point: a player can finish the tutorial and still not care about the game. Completion is a necessary signal, not a sufficient one.
- A low completion rate is a signal. Find the step where players leave before you change anything.
- Be a Termite (speaker's anecdote): 26% finished the tutorial. The cause was one step that forced the player to stand still while digging something out. The speaker's reading: that step removes the player's agency and makes them impatient.
- Rule: when a tutorial has a step where the player cannot act (a wait, a forced animation, a locked control), treat it as a suspect. Remove the wait, let the player skip it, or move the action to where the player can do something.
- Interpret completion by step, not only by the final rate. The final rate hides where the drop is.
- Check completion by device before deciding a tutorial is broken. The console example in file 09 showed 76% overall and about 30% on console, which one device filter exposed.

## 4. Timer hack for a drop at time T

Use this when the chart shows a sharp drop at a specific time, such as 2 minutes 30 seconds.

1. Open a fresh account on a phone.
2. Start a stopwatch or a timer set for a bit longer than T.
3. Play the tutorial exactly as a new player would, without skipping anything.
4. Write down what is on screen at the moment the timer reaches T. Note any prompt, pop-up, wait, or dialogue that appears at that moment.
5. Repeat at least three times, because one run can be misleading.
6. Compare what happened at T with the chart. If the drop coincides with a prompt or a wait, that is the candidate cause.

## 5. Device and traffic slicing

- Slice every onboarding funnel by device type. The console bug in file 09 was found this way. Do not stop at the all-device number.
- Slice by acquisition source. Bounce only counts Home traffic, so a bounce number that mixes sources is hard to read. For onboarding funnels, compare Home-only numbers with all-source numbers, and say which one you are reading.
- Compare the same device and the same source before and after a change. A change in traffic mix looks like a change in the tutorial.

## 6. The Jimmy persona

The speaker's test uses a seven-year-old named Jimmy. The persona is defined by his situation, not by his age alone.

- Jimmy is seven, on an iPad, and his mother has just called him to dinner. He will not wait.
- Jimmy does not read. He presses things and watches what happens.
- Jimmy does not look for hidden UI. If a control is off screen or in a corner, Jimmy does not find it.
- Jimmy leaves when he is confused, because he has somewhere else to be.
- Under-13 players are roughly a third of players (research notes), so Jimmy is a real and frequent worst case. He is not the average player. The speaker's "average player is a nine-year-old" is unsourced.

Persona rule: use Jimmy as a test of clarity, not as a target audience. If Jimmy gets it in a minute, older players will too (the speaker's final line for this section).

## 7. The Jimmy test protocol

Run these five steps in order. Keep the notes in one plain text file per test, with the date, the device, the build version and the tutorial version.

1. Fresh account, phone, sound off. A fresh account matches a new player. Sound off matches the players who do not hear your sounds (file 09 covers sound-off design).
2. Play as Jimmy. Each time you think "now what?", write down the second on the timer. Do not explain anything to yourself while you play. Write the second, the screen, and the action you were trying to take.
3. Let a child play. A sibling or cousin, with a parent's permission, plays the game. Do not explain anything, and stay quiet while you watch the phone. The speaker calls this the biggest hack there is. Record only what is needed for your notes, and only with a parent's permission. Do not record a child's face or voice without that permission.
4. Search your game on YouTube, sorted by upload date, today. Look for screen recordings by young players, often with few views. Watch where they stop, retry, or leave. These videos are other people's work. Use them as data about where players get stuck, and do not copy them.
5. Build a funnel for every small step (section 2). The biggest hole is where Jimmy left. If the funnel does not show a hole, the funnel steps are too large.

## 8. The voice-chat warning sign

- If you can explain the game to a friend in voice chat and everything makes sense, the tutorial has failed. The speaker's example: "I would have never known about any of this if you weren't here in the VC with me."
- The explanation you give out loud is the information the tutorial should have given. Count each thing you had to say out loud as a tutorial failure, and move it into the game.
- The test person must not have heard your explanation before. A friend who knows the game is not a new player.

## 9. Studying the first minutes of other games

- Record the first minutes of top games on alt accounts. Keep a library by genre, device and date, with the time of each prompt, pop-up, and first reward. The speaker keeps a library this way.
- Use the library to compare: where the first reward lands, how many prompts appear before it, and how long before the first action. Do not copy art, sounds, or layouts.
- Treat other games' onboarding as one data point. It is not proof that a pattern works. A game that is still growing may have a poor onboarding and a strong core loop.

## 10. The iteration loop

The speaker's loop (Magic Fly for Eggs): publish a new tutorial version, check the funnel a day later, roll it back if it is not better, and try the next one.

Make the loop strict:

1. Write one hypothesis before the change. Use this form: "If we change X at step Y, metric Z will rise, because the player does W." A hypothesis with no metric is not testable.
2. Make one change per version. Two changes in one version cannot be separated.
3. Check the metric a day later, on the same device and traffic source as the baseline.
4. If the metric is worse, roll back. If it is better, keep it and make the next change.
5. Fix one metric at a time. The speaker's rule: until bounce improves, focus only on bounce. Do not chase Day 1 retention while bounce is still bad.
6. Record each version in the library of changes: version, hypothesis, change, date, metric before, metric after, decision.

### Experiments for a true A/B test

Use Experiments when the traffic allows it. Research notes describe the tooling:

- Create the config key in Creator Hub first, then set up an In-Experience experiment. In-experience experiments run for 14 to 60 days.
- Use ConfigService:GetConfigForPlayerAsync(player) on the server for per-player values. Use ConfigService:GetConfigAsync() for a global snapshot. A player snapshot needs GetValue to enroll the player for that key, so call GetValue only at the point where the player actually sees the variant.
- Test tutorial variants this way. Keep the control and the variant identical except for the one change under test.
- For local tests, ConfigService:SetTestingValue and ClearTestingValue affect only the current server or Studio session.
- The transcript recommends an A/B test of the cutscene in Experiments. Use the same method for any tutorial change that matters.

### Caveats that stop false conclusions

- Day-over-day noise: one day's bounce can move a lot for no reason. Compare on a window, not one day.
- Weekends and holidays: traffic mix changes. Compare weekend with weekend, weekday with weekday.
- Traffic source mix: a new ad or a visibility change changes who arrives. Compare Home-only numbers for bounce.
- Small samples: a working rule, not a statistical test, is not to conclude anything from fewer than a few hundred new organic users per variant. Below that, the result is noise. Say so in the report and wait for more data.
- Measurement changes: do not compare across the October 12, 2026 change without a caveat (section 1).

## 11. "What to do today" checklist

This is the speaker's nine-step list, rewritten as instructions. Each step says where to look, what to record, and what to decide.

1. Open Creator Hub, Analytics, Acquisition, Home Recommendations. Record the bounce rate for each window (60 seconds, and 61 to 180 seconds) and the PTR for the last 7 days. Compare with the developer's own earlier numbers first. Use similar-experience benchmarks only as a secondary reference.
2. Open Engagement, then the new-user first-session retention chart. Record the retention at 30 seconds, one minute and five minutes. Decide the diagnosis with the map in section 1: a first-minute drop means check performance; a drop a few minutes in means check the tutorial.
3. Join on a fresh account, on a phone. Start a stopwatch. At 10 seconds, write down whether the player is already doing what the game's title promises. If not, the first action is the first fix.
4. Count the pop-ups and prompts that appear on join. Record the number. Zero is the target and one is the maximum (file 09).
5. For every line of tutorial text, ask: could a corridor, an arrow, the camera, or a highlighted object say this instead? Write the replacement next to each line.
6. Finish this sentence and write it on the top of the tutorial document: "The player does this because ___." If you cannot finish it, the first thing to add is the reason.
7. Split each tutorial step into smaller funnel steps, add the names to the funnel table, and turn on the device filter in the funnel breakdown.
8. Let a child play the game with the sound off, and stay quiet while watching. Write down each place they stop.
9. Make one change. Write the hypothesis first. Check the funnel and the chart a day later, then keep or roll back.

## 12. Playtest report template

Claude writes this report after each playtest or Jimmy test. Fill every field, even when the answer is "none".

```markdown
# Playtest report: <game name>, <date>

- Build / tutorial version: <version>
- Device, OS, sound on or off: <device>
- Account state: fresh or returning
- Tester: <role only, for example "adult developer" or "child, with permission">
- Session length: <mm:ss>

## Timeline (first 5 minutes)

| Time | Screen / action | Player said or did | Prompt or pop-up shown | Notes |
| --- | --- | --- | --- | --- |
| 0:00 | Spawn | | | |

## "Now what?" moments
- <mm:ss>: <what the player was trying to do, and what was on screen>

## Pop-ups and prompts on join
- Count: <n>  (target 0, max 1)
- List: <name, category, timing>

## Funnel check
- Steps reached: <step number and name for the last step reached>
- Biggest drop in this session: <step>
- Matches the live funnel drop: yes / no / not checked

## Diagnosis
- Drop window: <0 to 60 s / 61 to 180 s / later>
- Likely cause: performance / onboarding / core loop / unknown
- Evidence: <one line>

## Recommended change (one only)
- Hypothesis: "If we change <X> at <step>, <metric> rises, because <reason>."
- Change: <exact change>
- Metric to check, and when: <metric>, <date a day later>

## Things not tested
- <item, and why not>
```

## Common mistakes

- Treating the speaker's retention chart, or the 20 to 30% charts he mentions, as a benchmark.
- Reading bounce without filtering for Home traffic.
- Comparing bounce across the October 12, 2026 measurement change without a caveat.
- Building a funnel with one big step, which hides the drop.
- Putting user ids or timestamps in custom fields.
- Logging a funnel step from the client before the server confirms the step.
- Renaming a funnel step and merging old and new data.
- Concluding from one day's numbers or from a few dozen players.
- Changing several things in one tutorial version and then not knowing which one helped.
- Judging the tutorial by its completion rate alone.
- Testing the tutorial only with a developer who already knows the game.
- Running the Jimmy test with a child without a parent's permission, or recording a child without permission.
- Copying another game's onboarding material instead of the rules behind it.
- Treating "a player who gets it in a minute" as proof of a fixed target. It is a clarity test, not a measurement.

## Output Claude should produce

When applying this file to a developer's game, Claude writes back:

1. The bounce and PTR numbers from Home Recommendations, with the date range, the traffic filter used, and a note on the October 12, 2026 change if the range crosses it.
2. The new-user first-session retention at 30 seconds, one minute and five minutes, with the drop window identified and the likely cause stated as a hypothesis.
3. A funnel table for the onboarding: step number, step name, server event, and the observed completion, with the largest drop marked.
4. A list of custom fields used in the funnels, each checked for low cardinality, with any unbounded field removed.
5. A tutorial completion table by step and by device, with each forced-wait step flagged.
6. The timer-hack result for any drop at a specific time T, with the on-screen cause written down.
7. A completed Jimmy test protocol (sections 7 and 12), with the playtest report filled in.
8. A short list of "now what?" moments, each tied to a tutorial step.
9. One hypothesis and one change, the metric to check, and the day to check it. Do not propose a second change until the first has been read.
10. A note on any numbers that are anecdotes, labeled as the speaker's or one game's, so the developer does not treat them as targets.
