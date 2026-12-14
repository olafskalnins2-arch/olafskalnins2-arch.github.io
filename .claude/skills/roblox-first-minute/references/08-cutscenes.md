# Opening cutscenes: when to use one, how to build it, how to test it

When to read this: the developer asks whether to add an opening cutscene, a cutscene already exists and players still leave, or you are building or testing one. Also read it when a cutscene is blocking join or when skip is missing.

Sources: section 8 of the source transcript (one speaker, one game with numbers, and several opinions), the research notes, and Roblox's Configs and Experiments documentation as summarised in those notes. The speaker's numbers are anecdotes. This file does not treat any of them as a rule.

## Where the evidence stands

The transcript is explicit that the developers disagree. Before you advise anyone, be clear about how weak the evidence is.

| Position | Claim | Evidence offered | Strength |
|---|---|---|---|
| For | Become an Animal's bounce rate fell from about 21% to about 15% after an opening cutscene was added | One game, one before-and-after comparison | Weak. One data point, no control group, no sample sizes, no date for the change. |
| For | Many top games open with a cutscene, and in October 2026 "all these games start with cutscenes now" | The speaker's observation. Grow a Garden 2 is cited as opening with a cutscene of about 15 seconds. | Observation only. Not counted. Not verified in this skill's research. |
| Against | Kids want to move. Nothing should happen in the first five seconds: no logos, no cutscenes, no dialogue. An intro you cannot skip is like a YouTube ad. | An argument, not data. | Reasonable, consistent with the transcript's own first-minute rules, and also unmeasured here. |

Evidence quality notes for Claude to pass on to the developer:

- There is one data point for the cutscene's benefit, and it is the speaker's own game. The transcript does not say whether the cutscene was the only change in that window. Ask. If it was not, the 21 to 15 drop cannot be credited to the cutscene alone.
- The transcript does not give the date of the Become an Animal change. Roblox changed how it measures impressions, clicks and plays on October 12, 2026, and the research notes say compare numbers from before and after that date with care. If the cutscene change and the measurement change overlap, the comparison is unreliable.
- Bounce is measured only for players who came from Home recommendations. A cutscene that changes who stays may also change who is counted in the Home cohort. Keep this in mind when you interpret a single before-and-after chart.
- The research notes found no independent evidence on opening cutscenes. Do not claim that cutscenes improve bounce as a general fact. Say that one developer reported an improvement and that the claim has not been tested in a controlled way in this skill's sources.
- The transcript's "almost 40% of verified players are 13" is a mis-speak. The research notes put under-13 users at about 39.7 million daily active users in Q2 2025, roughly a third of DAU. When you talk about "kids" in a cutscene argument, use "roughly a third to 40 percent of players are under 13" and cite that the figure is approximate.

Default: treat the cutscene as a hypothesis to test in the developer's own game, not as a fix to ship because a video said so.

## The case for a cutscene

Use these arguments when the developer wants a cutscene and you need to explain the reason.

- A good cutscene sets the goal in a few seconds, and then the tutorial starts. The player arrives at the first action already knowing what they want. This is the speaker's reasoning and it is consistent with the "why should I care" rules in the motivation file.
- The first minute is the cutscene's time. The speaker's framing is that people who watch something visual often watch it to the end, so the cutscene is a way to use the first minute to give a reason to play.
- A cutscene can replace text. The transcript's example: a capture-the-flag game where a camera move to the enemy flag, with the line "capture their flag and bring it back", saves what would otherwise be a minute and a half to two minutes of finding the objective. This is the strongest argument, because it is a specific problem the cutscene solves. Domino Incremental used the formula: focus the camera, show the thing, name it.

## The case against a cutscene

- The transcript's one view: in the first five seconds, nothing should block the player. No logos, no cutscene, no dialogue. Kids want to move. An intro the player cannot skip is an ad in front of the content.
- The transcript's own first-minute rule (section 3) says the player spawns in the world, not in a menu or on a logo. A cutscene that is a separate screen before spawn breaks that rule. Resolve this conflict as described below, not by ignoring it.
- A cutscene adds load. Assets for the cutscene have to be present before the player can see the world, which is a lag risk on low-end phones. The transcript's Asylum Life story is about lag, not cutscenes, but the same mechanism applies: heavy assets on a cheap phone cause quits.
- A cutscene that does not deliver on its promise hurts more than none. The rule "gameplay lives up to it" below exists because of this.

## Points that hold on either side

These points follow from the transcript on either side of the debate. Apply them without re-arguing the cutscene question:

- If the first minute is slow, clear and fast without any cutscene (the transcript's example is Clean and Guess), do not add one.
- If players still leave after a cutscene, the problem is lag or onboarding. A cutscene is not a fix for either. Check performance and the tutorial first (see the performance and funnel sections of this skill).
- A cutscene has to be skippable. Even the fans in the transcript list a skip button as the first rule.

## The eight rules from the cutscene fans

The transcript lists eight rules from developers who use cutscenes. Apply them when you review or write one. Each rule has the speaker's example, and each example is an anecdote from one game.

1. **Provide a skip button.** The transcript: some people do not like cutscenes. Skip must be available on every platform (see implementation notes). Do not make the player watch a cutscene to unlock the skip.
2. **The cutscene sets the stakes and the reason to play.** A cutscene that only looks good is decoration. The cutscene must state the goal. Link to the motivation spec: the cutscene should show the first want or the short goal, and say why.
3. **Hook with curiosity and humour.** Drive Through Rush opens with one line: "Don't open the freezer." The player now has to know what is in the freezer. Dig for Treasures uses a news anchor in Bloxburg style as host, which the speaker calls one of the best intros. The rule is that the hook is a question the player wants answered, delivered in one or two lines.
4. **Do not spoil the game.** +1 Destroy Everything's first cutscene shows every future gun, up to a black hole. The speaker says he will never wonder what the orbital cannon looks like. Curiosity was the engine of the game, and the cutscene gave it away in a few seconds. Show the first thing and leave the rest for later. The curiosity-gap rule in the motivation file applies.
5. **The gameplay must live up to the cutscene.** Wash Your Friends has a strong cutscene, but then the tornado does not feel dangerous. A cutscene promise that the first action does not keep is a broken promise, which is the first reason for leaving in the transcript's list. Check the first 30 seconds of play against what the cutscene shows.
6. **Not too scary.** A monster rolling at the camera is too much for a first impression, especially on a phone, and especially with the transcript's "kids" audience in mind. Keep the first visual calm; save the scary part for the game.
7. **Not one second.** A one-second cutscene does nothing. It is a flicker that the player cannot read. The minimum useful length is long enough to state the goal, which is more than a second. This skill's duration default (below) gives the upper bound.
8. **A cutscene can replace an explanation.** The capture-the-flag example: the camera flies to the enemy flag, and the text says what to do. Without it, the speaker says, players spend a minute and a half to two minutes figuring out where to go. Domino Incremental's formula: focus the camera, show it, name it. Use this rule when the first minute has a text explanation you can replace with a camera move. Do not add text to a cutscene that already has a single clear line.

## When not to use a cutscene

- The game is already fast and clear in the first 10 seconds (Clean and Guess is the transcript's example). Adding a cutscene adds time between the player and the action with no gain.
- The first action is the title's core verb, and the player can do it in the first 10 seconds without being told. A cutscene in front of that adds friction.
- The game has heavy assets and the join already lags. Fix the lag first. A cutscene increases the time-to-first-action on exactly the devices that already struggle.
- The developer wants the cutscene because "the top games have one". That is not a reason; it is a pattern. Ask what the cutscene does that the first 10 seconds of gameplay does not.
- The cutscene would hide the core verb or the first reward. Those must be visible within the first 30 seconds; the transcript's timeline rule applies.

## The compromise default

When the developer asks for a cutscene and the evidence is weak, apply this default. It is a compromise between the two positions. It is the skill's default, not a value from the sources. Deviate only with a reason you can state.

- Length: about 15 seconds or less. The transcript's Grow a Garden 2 example is about 15 seconds. Do not go longer without a test that shows a gain.
- Skip: available after about 1 to 2 seconds, so an accidental tap from the previous screen does not skip it, and available for the whole cutscene after that.
- Content: the cutscene states the goal or the why, using one of the eight rules above.
- Ending: the cutscene ends by handing control to the player at the first action, with the camera returning to the character within a second or two. The cutscene ends with the player taking an action, not with a logo or a title card.
- Loading: assets for the cutscene load during the cutscene, not before it. The cutscene never blocks join on loading. If the assets are not ready when the cutscene is due to start, skip the cutscene and go straight to the world.
- Frequency: shown once per player, tracked with a saved flag. Returning players never see it.
- Placement: the cutscene happens in the world at the spawn point, with the camera over the real world and the character present. It is not a separate logo or menu screen. This resolves the conflict with the transcript's "no logos, no intro" rule. The world is the first thing the player sees, and the camera move is the intro.
- Test: run the cutscene as an A/B test in Configs and Experiments before you ship it. Section below.

Deviations: a game with a strong, very short story hook may reasonably be a bit longer; a game with a crowded first screen may reasonably skip the cutscene entirely. Say the deviation and the reason in your write-back.

## Implementation notes

The point of this section is what to check and what to avoid. For code, see `11-luau-implementation.md`. Do not write a cutscene from these notes alone without reading that file.

Camera:

- Set the camera to scriptable for the cutscene. Move it with TweenService on the camera's CFrame. Keep the tweens short and within the duration default.
- Restore the camera to the default control mode at the end, and reset it to the character's view. If the restore is missed, the player gets a stuck camera. This is the most common cutscene bug.
- Do not use a camera move that a phone player cannot see the end of. Keep the framing wide enough to show the goal on a small screen.

Skip input on all platforms:

- Touch: a visible skip button, placed inside the safe area (see below). A gesture-only skip is not discoverable.
- Keyboard: a clear key (for example a bound key shown on screen). Do not require a hold.
- Gamepad: a button bound through a context action, with the button label shown on screen.
- Do not make skip depend on a platform the developer does not test. The transcript's console example, where tutorial completion was about 30 percent on console against 76 percent overall, shows that a platform-specific bug can hide for a long time. Test skip on every platform the game supports.

Safe areas and UI:

- Place the skip button and any text inside the device's safe area. On phones, the top bar, the notch and the rounded corners can cover a control placed at the edge. Use the screen's safe-area setting (ScreenGui's ScreenInsets property, set to the device safe insets) and respect the top bar inset from GuiService:GetGuiInset(). Confirm both names against the current Roblox API reference before you write code, because safe-area behaviour has changed over time.
- Place cutscene text in the middle of the screen, next to the action, not in a corner. This is the same rule the transcript gives for tutorial text.
- Verify on a small phone screen, not only on the developer's monitor.

Once-per-player flag and returning players:

- Store a "cutscene seen" flag with the player's saved data. Use the DataStore practices in the roblox-datastores skill: retry with backoff, do not block join on a slow store, and do not lose the flag on a failed save.
- If the flag cannot be read in time, default to skipping the cutscene. Do not delay the join to wait for an optional intro.
- Set the flag when the cutscene starts or ends, not only on completion. The developer chooses; say which in your write-back. A player who quits during the cutscene should not see it again if the design says once per player.
- Returning players never see the cutscene. This is a basic test: create a new account, watch the cutscene, leave, and rejoin.

Loading:

- Preload the cutscene assets in a background task, using the official content-loading call (ContentProvider:PreloadAsync) inside a spawned task, so the join does not wait for it.
- If the preload is not done when the cutscene should start, skip the cutscene. Do not show a black screen while assets load.
- Use task.wait or the task library for all timing. Do not use the old global wait.

Comfort:

- Avoid fast camera shakes and quick cuts in the first cutscene. A fast camera move on a phone can make players feel sick and leave. This is a general comfort default, not a source claim.

## A/B test plan with Configs and Experiments

Use this plan to check the cutscene against no cutscene. The research notes say in-experience experiments run 14 to 60 days, so plan for at least 14 days. The transcript does not give a sample size and this file does not invent one. Calculate it from the developer's current numbers before the test starts.

Setup:

1. Create a config key in the Creator Hub for the cutscene on or off (a boolean is enough). Create it before the experiment, as the research notes say.
2. Create an in-experience experiment under Experiments, with two arms: control (no cutscene) and variant (cutscene with the chosen duration and skip rules).
3. On the server, read the config for a player with ConfigService:GetConfigForPlayerAsync, then read the value with snapshot:GetValue. The research notes say that calling GetValue on a player snapshot enrols that player in the experiment for that key. Therefore, call it only at the decision point, once per player, and only for new players who would actually see the cutscene decision. Do not call it for returning players, because that enrols them and dilutes the sample.
4. Log the arm as a bounded custom field, or as a funnel step, so you can filter by arm in analytics. Check in Creator Analytics that the dashboards support the breakdown you need before you rely on it.

Metrics:

- Primary: first-play bounce rate in both windows (left within 60 seconds, and between 61 and 180 seconds). Remember that Roblox counts bounce only for players who came from Home recommendations, so read this from the Home Recommendations view, or confirm that the experiment's metric is restricted to that traffic. Do not count bounce from ads, friends or search as the signal.
- Secondary: D1 retention. A bounce gain that costs D1 is not a win.
- Tutorial completion: log the onboarding funnel with AnalyticsService:LogOnboardingFunnelStepEvent for each tutorial step, so the completion rate for each arm is visible.
- Cutscene skip rate: log a skip event with a fixed name and no unbounded values (no user IDs, no timestamps in custom fields).
- Guard metrics: join time, frame rate and performance on a low-end phone for each arm. The cutscene must not add lag. Also check PTR. PTR is about the decision to play from Home, before the cutscene. A PTR change between arms suggests a confound (for example, a change in the thumbnail or title) and should be investigated before you read the bounce result.
- Segment by platform. Mobile is the majority of the audience in the research notes, but console and PC behaviour can differ, and the transcript's console bug is an example of what can hide in an average.

Reading the result:

- Run both arms in the same window. Do not compare the test arm with pre-October-12-2026 numbers, because of the change in how Roblox measures impressions, clicks and plays.
- Decide the sample size and the minimum difference you care about before the test starts. Do not stop early when the first days look good, and do not extend the test until it looks good.
- Check the two bounce windows separately. A cutscene that moves players from the 61 to 180 second window into the 60 second window is not a clear win.
- Check the arms are balanced by platform and traffic source. An imbalance means the arms are not comparable.
- Watch for novelty. A cutscene can get attention in the first days and lose it later. Look at the later days of the test, not only the first week.
- Use the one-day funnel check from the transcript for broken tutorial steps. That is a bug check, not a significance test. Do not call a winner on a one-day check.

Decision rules (defaults):

- Ship the cutscene if bounce improves in the primary window, D1 and tutorial completion do not drop, guard metrics are unchanged, and the effect holds across platforms.
- Do not ship the cutscene if bounce improves but D1 or tutorial completion drops. The player arrived, saw the intro and left later, which is not a gain.
- Keep the simpler default (no cutscene) if the result is flat. The transcript and the research notes both support keeping the first minute fast when there is no evidence the cutscene helps.
- If the result is inconclusive, change one thing (the duration, the hook, or the skip timing), and run the test again. The transcript's advice applies: fix one metric at a time, and roll back a change that does not help.

## Common mistakes

- Shipping a cutscene because one developer reported a gain, without a test in the developer's own game.
- Writing a cutscene longer than the duration default without a reason or a test.
- Putting the skip behind a gesture or a hold, or making it available only on one platform.
- Blocking the join while the cutscene's assets load.
- Forgetting to restore the camera. The player is stuck in a fixed view.
- Showing the cutscene to returning players.
- Enrolling returning players in the experiment by calling GetValue for everyone.
- Comparing bounce from before and after the October 12, 2026 measurement change.
- Calling the test result on a one-day check.
- Treating "all top games do it" as a reason. It is an observation.
- Spoiling the game in the first shot, or showing a monster at the start.
- Using a cutscene to hide lag. Check performance first.

## Output Claude should produce

When you apply this file to a developer's game, write back:

1. Whether a cutscene is recommended, and the one-sentence reason. If you recommend against it, name the alternative (for example, a camera move in the world, or no intro).
2. The state of the existing evidence, in two or three lines: one game, no control, the date and confound check, and the note that the numbers are anecdotal.
3. The cutscene design against the eight rules, one line per rule, marked pass, fail or not applicable, with the change you propose for each fail.
4. The compromise checks: length, skip timing, goal stated, ends with action, loads during, never blocks, shown once, placement in the world.
5. The implementation checklist: camera restore, skip on each platform, safe areas, flag and DataStore handling, preload and fallback, and comfort.
6. The A/B test plan for this game: config key name, arms, the decision point where GetConfigForPlayerAsync and GetValue are called, the primary and secondary metrics, guard metrics, the platform split, the minimum sample size to calculate from the developer's numbers, and the decision rules above.
7. The funnel check: which tutorial steps to log with LogOnboardingFunnelStepEvent before the test starts, so the test is readable.
8. Anything you could not determine from the information given, labelled as an assumption, with the question you need the developer to answer.

Keep the write-back short and specific. Name the scene, the file or the config key. Do not present the speaker's numbers as the expected result for this game.
