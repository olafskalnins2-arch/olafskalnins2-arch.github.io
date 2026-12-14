# Metrics and the Home algorithm: PTR, first-play bounce, and what Roblox counts

When to read this: read it when a developer asks why their game gets little Home traffic, what PTR or bounce rate means, how to read Creator Analytics for discovery, whether a change helped, or before recommending any change whose goal is more Home impressions. Read it before quoting any number from this skill.

## 1. What changed and why it matters

- Before June 2026, the discovery signal most developers discussed was qualified play-through rate (QPTR). The source transcript describes it roughly as how many people who clicked a game actually played it.
- In June 2026 Roblox removed QPTR and replaced it with two metrics: play-through rate (PTR) and first-play bounce rate. The same update extended the retention view used in discovery from 7 days to 28 days.
- The transcript gives June 15, 2026 as the removal date. The research notes confirm the update was announced in June 2026 (DevForum post and Roblox newsroom) but could not confirm the exact day. When you quote a date, write "June 2026" unless the developer's own documentation gives the day.
- Older advice still circulates: "a player only counts if they play three to five minutes", "QPTR is the number to chase", "bounce doesn't matter". All of it predates the change. When a developer quotes any of it, tell them it is out of date and check the current Roblox documentation.

Why it matters: the old metric rewarded players who stayed a few minutes. The new bounce metric looks at the first three minutes directly, so the first session is now part of discovery, not just a retention concern.

## 2. PTR and first-play bounce: exact definitions

| Metric | Question it answers | Definition | Direction | Where to find it |
|---|---|---|---|---|
| Play-through rate (PTR) | Do people click when they see you on Home? | The share of users who saw the game in Recommended for You on Home and started playing it | Higher is better | Creator Analytics, Acquisition, Home Recommendations |
| First-play bounce rate | Do the new players stay? | The share of new players who leave during their first session, reported in two windows: left within 60 seconds, and left between second 61 and second 180 | Lower is better. It is a negative signal | Creator Analytics, Acquisition, Home Recommendations |

Rules for Claude:

- Treat PTR as a packaging metric. The transcript frames it as "do they click?", answered by the thumbnail, icon and title. The research notes agree that it is driven by what the player sees before joining.
- Treat bounce as a first-three-minutes metric. "Do they stay?" is answered by what happens after the join.
- Always report the two bounce windows separately. A high under-60-second bounce and a high 61-to-180-second bounce point at different causes (see `02-diagnosis-why-players-leave.md`). Reporting one blended number hides the cause.
- Do not invent a target. Roblox publishes no threshold for "good" bounce. The 15% to 7% change in the transcript is one game's result, not a benchmark.
- Do not describe PTR and bounce as the whole ranking. They are the top two of several signals (section 4).

## 3. Who is counted

Only one kind of traffic counts toward the ranking signals:

| Traffic source | Counts toward PTR, bounce and the ranking signals? |
|---|---|
| Organic join from Recommended for You on Home | Yes |
| Ads | No |
| Curation and sponsored placements | No |
| Friends | No |
| Search | No |
| Social media and other external links | No |
| Charts | Not counted as a ranking signal (the research notes list only organic Home RFY) |

Additional rules:

- Bounce counts only the first session of each new player. A player who comes back on day two does not change the bounce figure, but does change D1 and later signals.
- Never tell a developer that ad spend will improve discovery. Ad-driven players do not feed the Home signals. A campaign can still be worth running for other reasons, but Claude must not present it as a ranking fix.
- If a developer's Home numbers fell after they started running ads or promoting through social media, the drop is not explained by the Home signals. Check whether their organic Home traffic changed.
- Per-user averages mean that a single source's visitors are counted in the same way as anyone else's. If a developer mixes in non-Home traffic, it will not appear in the bounce figure, so the Home dashboard and the overall player count will disagree. That is expected.

## 4. The official signal tiers

The research notes summarize Roblox's discovery documentation as the following tiers. Roblox publishes no exact weights.

| Tier | Signal | Notes |
|---|---|---|
| Most important | Play-through rate (PTR) | Organic Home RFY only |
| Most important | First-play bounce rate | A negative signal. Lower is better |
| Most important | Play days per user (Day 1, Days 2 to 7, Days 8 to 28) | Measures return visits |
| Most important | Playtime per user | Capped at 60 minutes per user per day |
| Important | Intentional co-play days per user | Named by Roblox; no further detail in the research notes |
| Important | Qualified play sessions per user | Named by Roblox; no further detail in the research notes |

Rules for Claude:

- When listing the signals for a developer, give the full tiers. The transcript says Roblox has "four most important signals" (PTR, bounce, days played, minutes played). That matches the top tier, but it leaves out the second tier. Do not present the four as the whole list.
- Do not assign numeric weights to any signal. Say "Roblox ranks these as most important" and stop.
- Treat the 60-minute daily cap as a fact. Pushing average playtime above 60 minutes per user per day does not add to the playtime signal. When a developer wants to lengthen sessions artificially, point out the cap.
- Remember that signals are per-user averages, not totals. The research notes say small games with engaged users are not disadvantaged. The practical consequence: retention and engagement quality per visitor matter more than raw visit counts. The "averages dilute with bad-fit visitors" effect is an inference from the averaging rule, not a Roblox statement. Label it as inference if you use it.
- Genre is not an explicit ranking factor. If a developer thinks their genre is "not allowed" on Home, say so plainly.

## 5. Benchmarks and "similar experiences" do not rank you

- The analytics dashboard shows comparisons with similar experiences. These are for context only. The algorithm does not use them to rank a game.
- Do not tell a developer that matching a similar game's bounce will raise their ranking. Do not tell them that being worse than similar games will lower it. Benchmarks are a sanity check on whether their number is unusually high or low for their kind of game.
- When a developer is worried about being "behind" a similar game, ask what the comparison is for. If the answer is "to know whether our onboarding is worse than average", the comparison helps. If the answer is "to get ranked above them", explain that the comparison has no ranking effect.

## 6. The funnel and the order of fixing

The funnel, from top to bottom:

1. Impression: the game is shown to a player on Home.
2. PTR: the player starts playing.
3. First-play bounce: the player leaves in the first 60 seconds, or between 61 and 180 seconds.
4. D1: the player returns the next day.
5. D2 to D7: the player plays on days two to seven.
6. D8 to D28: the player plays on days eight to twenty-eight.

Rules for Claude:

- Fix in this order: packaging (PTR) and the first three minutes (bounce) first, then D1, then D2 to D7, then D8 to D28. The research notes say Roblox's guidance is that D8 to D28 is very unlikely to be strong if D1 and D2 to D7 are weak. Working on late-retention features first is the most common waste of effort.
- Do not wait 28 days to start improving. A new game does not need to age before it can be recommended. Measure, change, and measure again on a short cycle.
- The transcript's view is that bounce "sits almost at the very top" of the funnel, so a player who leaves in a minute never sees later content. That is a sound reasoning principle, and it is the speaker's framing.
- The transcript quotes a well-known developer saying that D1 is "almost entirely about your tutorial and your first minutes". Treat this as an opinion. It is a good default for diagnosis, not a proven rule. If D1 is poor while bounce is good, the cause is probably the loop itself, not the tutorial.
- The transcript's developer friend says leaving a Roblox game is cheap: "Two clicks and you never have to see that game again." Use this to explain why the first minutes carry so much weight. The estimate in the same passage, that "more than half of new players never come back on day two", is one developer's estimate. Do not present it as Roblox data.

## 7. Case: Clean Your ASMR (one game's reported result)

Label this as one developer's anecdote, not a rule and not a benchmark.

Reported facts from the speaker:

- Bounce rate was about 15%. The speaker says the first seconds were confusing and that they focused on this one metric.
- Bounce was brought down to about 7%.
- Player count (concurrent users) went from 2,500 to 3,000, then to 4,000.
- First-session retention: 96% still playing at 30 seconds, 93% at one minute, 68% at five minutes.
- Tutorial completion: 76% overall, but about 30% on console. The speaker found a bug with a device filter.

What the transcript does not say, and what Claude must note if it cites the case:

- No dates are given for the bounce change or the player-count changes. Without dates, it is impossible to know whether the June 2026 metric change or the October 12, 2026 measurement change affected the numbers.
- No breakdown of traffic sources is given. The growth may have come from other channels.
- Other changes made during the same period are not listed.
- The speaker's claim "improve even one stat and you can get almost twice the impressions" is not supported by the research notes and should not be repeated as a rule.

How Claude should use it: say that one developer reported bounce falling from about 15% to 7% alongside growing player numbers, that the report is one game's account with no dates or confounds listed, and that the team should measure their own bounce change. Do not say that a similar change will double a developer's impressions.

## 8. The October 12, 2026 measurement change

What changed: Roblox changed how it records impressions, clicks and plays from Home, Search and Charts. The new pipeline is more reliable and loses fewer events when the app closes or crashes.

Effects reported in the research notes:

- Recorded counts rose.
- PTR looks slightly lower after the change.
- Roblox says relative rankings and Recommended for You are unchanged.

The research notes do not give the size of the PTR shift. Do not quantify it.

How to compare before and after October 12:

1. Split every time series at October 12, 2026. Never draw one line through that date.
2. Compare numbers only within the same side of the split. A "before" value and an "after" value are not directly comparable for impressions, clicks, plays or PTR.
3. For a before-and-after test of a change, choose baseline and test windows that are both after October 12 if the developer has enough data. Today's date is December 14, 2026, so most developers can do this.
4. If the change happened near October 12, say the result is confounded and state the exact window used.
5. If PTR dipped slightly around October 12 with no game change, say that the measurement may explain it. Do not rework packaging for a dip the measurement change can explain.
6. Bounce is not stated to be affected in the research notes. Treat bounce comparisons across the date with the same care, and note the uncertainty.

## 9. PTR often dips when impressions grow

- When Roblox shows a game to a wider, less-targeted audience, PTR often drops temporarily. The research notes state this as a general pattern.
- So a PTR dip that coincides with an impression rise is not, by itself, evidence of a packaging problem.
- Check three things before changing the thumbnail or title: whether impressions rose, whether bounce stayed stable, and whether D1 stayed stable. If bounce and D1 are steady, the dip is probably audience mix.
- If PTR keeps falling while impressions are flat, the packaging is more likely the cause. Run the promise-match audit in `02-diagnosis-why-players-leave.md`.

## 10. Where to find each metric in Creator Analytics

| What the developer wants | Where to look | Notes |
|---|---|---|
| PTR | Creator Hub, Analytics, Acquisition, Home Recommendations | Confirm on screen that PTR is in this tab; the research notes place the tab but do not list every chart in it |
| First-play bounce, under 60 seconds | Same tab | The transcript places bounce here |
| First-play bounce, 61 to 180 seconds | Same tab | Read the second window separately |
| Similar-experience comparison | Same tab | Context only; does not rank |
| Impressions, clicks and plays from Home | Same tab | Affected by the October 12, 2026 change |
| New-player first-session retention (30 s, 1 min, 5 min) | Engagement, new-user first-session retention chart | The research notes confirm this chart exists |
| Custom onboarding funnels | Creator Analytics funnels | Can be broken down by platform, device and other dimensions |
| D1, D2 to D7, D8 to D28 play days; playtime per user | Analytics retention and engagement views | The research notes do not confirm the exact tab. Ask the developer to read the label on screen rather than guessing |

Rules for Claude:

- Never state a menu path you have not confirmed in the research notes. If a tab name is uncertain, say "in the Analytics retention views, look for play days per user" and ask the developer to confirm.
- Ask the developer for a screenshot of the relevant tab with the date range visible when you need to interpret numbers. Dates matter because of the October 12 change.

## 11. Reading bounce against similar games

Follow these steps when a developer asks "is my bounce bad?":

1. Read the two bounce windows separately.
2. Check the date range, and whether it crosses October 12, 2026.
3. Look at the trend over several weeks, not one day. Single-day figures are noisy at low traffic.
4. Compare against similar experiences only as context. Say the comparison does not affect ranking.
5. Split by platform where possible. A high bounce that is concentrated on cheap phones or console is a different problem from a uniform one. The transcript's console case (tutorial completion about 30% on console against 76% overall) shows how a single device problem can hide in an average.
6. Check whether the traffic mix changed. If impressions rose sharply, the audience may have widened (section 9).
7. Only then decide whether the number is a problem for this developer. A high bounce in a game whose audience changed is not the same as a high bounce in a stable game.

## 12. Myths and corrections

| Myth or claim | Reality | Source |
|---|---|---|
| "A high bounce rate is fine, even good." | No. Bounce is a negative signal. Lower is better. High bounce reduces Home exposure. | Transcript (quoting social media) and research notes |
| "A player only counts if they play for three to five minutes." | That was the QPTR-era view. Bounce counts exits in the first 60 seconds and between 61 and 180 seconds of the first session. | Research notes; the transcript calls it out of date |
| "Ad traffic counts toward discovery." | Only organic Home Recommended for You joins count. Ads do not. | Research notes; transcript |
| "Friends, search and social traffic count." | They do not count toward these ranking signals. | Research notes; transcript |
| "Benchmarks and similar games affect ranking." | They are for comparison only. | Research notes; transcript |
| "Genre is a ranking factor." | Genre is not an explicit ranking factor. | Research notes |
| "A new game has to wait 28 days before it is recommended." | No. The 28-day view is for retention signals; new games are not held back. | Research notes |
| "Improve one stat and you get almost twice the impressions." | One developer's anecdote. Not confirmed by Roblox. Do not repeat as a rule. | Transcript (speaker's claim) |
| "Bounce only tells you about the tutorial." | Bounce covers the whole first session. Sub-60-second exits often come from performance, a broken promise or a startling moment, not the tutorial. | Transcript and research notes; see file 02 |
| "More playtime always helps the signal." | Playtime per user is capped at 60 minutes per user per day. | Research notes |
| "A high tutorial completion rate means the tutorial works." | The transcript says a high completion rate is not a win on its own, because players can finish a tutorial without understanding the game. | Transcript (speaker's view) |
| "Almost 40% of verified players are 13." | The research notes identify this as very likely a mis-speak for under 13. Roblox's Q2 2025 figure is about 39.7 million daily users under 13, roughly a third of daily users. Say "roughly a third to 40% of players are under 13" if the number matters. | Research notes correct the transcript |
| "The average player is a nine-year-old on an iPad." | The speaker's unsourced estimate. Do not state it as a fact. Use it only as a design prompt for a young-player test. | Transcript (speaker's estimate) |
| "Around 80% of players are on phones." | Roblox's 2024 annual report gives about 80% mobile, about 17% PC and about 3% console. Later 2026 sources cite 80 to 83% mobile. | Research notes; the transcript's dev gave no source |
| "The removal was on June 15, 2026." | The transcript gives this date. The research notes confirm June 2026 but not the exact day. | Research notes |

## 13. Decision table: metric pattern to likely cause to recommendation

Use this table to choose the first recommendation. Confirm the pattern on the dashboard before acting. Each recommendation should be one hypothesis and one change.

| Metric pattern | Likely cause | What Claude should recommend |
|---|---|---|
| Impressions low; PTR and bounce acceptable | Reach problem, not a first-minute problem | Do not rework onboarding for this. Check the trend and the date range. Explain that Roblox does not publish how impressions are assigned, so the developer can only improve the signals that Roblox does publish |
| Impressions fine; PTR low | Packaging does not match the game | Run the promise-match audit (file 02). Change one packaging element (thumbnail, title or icon) and measure over a few weeks |
| PTR fine; bounce under 60 s high | Performance, broken promise, or startling moment | Use the time-of-exit map (file 02). Check the first ten seconds and cheap-phone performance first |
| PTR fine; bounce 61 to 180 s high; under 60 s acceptable | Onboarding or first-few-minutes friction | Use funnels with small steps (file 02). Find the largest drop and fix that step |
| Bounce acceptable; D1 low | Core loop or return reason, not the tutorial | Review the core loop and the first reward. Check playtime per user before blaming onboarding |
| Bounce and D1 acceptable; D2 to D7 low | Mid-term retention loop | Do not change the tutorial. Look at progression pacing and reasons to return |
| PTR dips as impressions rise; bounce and D1 steady | Audience widened; expected dip | Do not change packaging for this. Monitor for two to three weeks |
| PTR dips around October 12, 2026 with no game change | Possible measurement effect | Split the series at October 12 and compare within each side |
| Bounce improved after a change, impressions also fell | Audience mix may have changed | Compare bounce and D1 for the same audience segment before calling it a win |
| Bounce much worse on one platform | Device-specific problem | Filter funnels and bounce by platform. Run performance triage on the weakest device (file 02) |
| Ads raised players; bounce rose; Home signals unchanged | Ad players do not feed Home signals and may have poor fit | Say ads do not count toward discovery. Fix the first session before scaling paid traffic |
| Developer compares bounce with a similar game | Context question | Give the comparison as context only. Explain that it does not affect ranking |

## Common mistakes

- Treating bounce as one number. Always report both windows.
- Drawing one line across October 12, 2026.
- Quoting the speaker's Clean Your ASMR numbers as targets or as proof that one change doubles impressions.
- Presenting the four "most important" signals as the full list.
- Suggesting ad spend or friend invitations as a way to improve Home signals.
- Treating similar-game comparisons as ranking inputs.
- Saying a new game must wait 28 days before it can improve.
- Recommending retention features before fixing bounce and D1.
- Stating a Creator Analytics menu path or chart name that the research notes do not confirm.
- Accepting "almost 40% of players are 13" without the research correction.

## Output Claude should produce

When applying this file to a developer's game, write back:

1. A short metrics summary: PTR, both bounce windows, D1, D2 to D7 and D8 to D28 where available, playtime per user, with the date range and a note on whether the range crosses October 12, 2026.
2. The pattern you matched in the decision table (section 13), and the confounds you checked: audience change, platform split, and the measurement change.
3. One hypothesis and one change to try, with the metric it should move, the window to measure, and the direction you expect.
4. A list of anything you could not confirm, such as a chart that is not visible in the dashboard or a number the developer has not provided. Ask for it rather than guessing.
5. A plain statement of what is known from Roblox and what is a developer's anecdote, if the developer asks for examples.
