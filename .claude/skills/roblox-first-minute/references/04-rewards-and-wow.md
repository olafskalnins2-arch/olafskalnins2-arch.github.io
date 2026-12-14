# Rewards and the wow moment in the first minutes

**When to read this:** when designing or auditing the first reward, the first-time moment that makes a new player say "whoa," the juice around it, the pacing of the first upgrade, early-purchase tricks, free trials, the reward schedule for the first ten minutes, or how to check any of this with data. Read `03-first-minute-timeline.md` first for the second-by-second structure these rewards sit inside.

## How to use this file

- Every number here is either a principle from established psychology or game design, a figure from the verified research notes, or a default from the source transcript. The source transcript is one experienced designer's practice across "over a hundred games." Label speaker anecdotes as one game's experience, not as rules.
- Where the transcript and the research disagree, the research wins. The main case here is the audience figure, handled in `03-first-minute-timeline.md`, section 2.
- The windows and thresholds in this file (first reward before second 30, first upgrade affordable within 5 minutes) are defaults. Confirm them in your game with the data described in section 10.

## 1. Peak-end rule

Players judge an experience mostly by its peak moment and its end (the peak-end rule, from Kahneman's work on remembered experience). The transcript applies it to the first session: "even if a player leaves at second 40, something should stick in their head."

Rules:

- Give every first session one peak in the first 30 seconds. The reward should be the peak, not a menu or a pop-up.
- Design the end of the first session too. A session that ends on a visible reward and a visible next goal leaves a better memory than one that ends on a shop or a tutorial text box.
- Check whether the peak is visible to the player. A peak only the designer knows about is not a peak.

Example from the transcript (one game's anecdote): in Grow a Garden, the peak is the first sale. The player plants a seed, grows a carrot, sells it, and thinks "I sold my first crop and earned coins." The sentence is small, but it is the player's first deal in the game.

Why it matters: a player who leaves at second 40 still forms a memory. Make sure the memory is about the core verb, not about the tutorial.

## 2. First-time-is-louder

The first time a player does the core verb should feel bigger than every later time. The transcript's example from Clean Your ASMR: the very first clean is huge on purpose. One swipe removes far more dirt than normal, so the player understands the core loop at once ("you swipe and it's clean").

How to build it:

- Boost the first instance of the core action by a visible amount. The boost should be large enough to notice on a phone with the sound off.
- Make the boost readable. Pair the boost with a number pop-up or a short line such as "first clean bonus." A boost the player cannot perceive does nothing.
- Taper the boost to normal over the next one to three uses, so the economy returns to its designed pace. Record the boost as a tuning parameter, not as a hard-coded value.
- Bound the boost. A first-time bonus that is larger than the first upgrade removes the reason to buy it.
- Log the first-time event as a custom event (section 10) so the effect is measurable.

Anti-patterns:

- A first-time boost that the player cannot see, such as a multiplier applied to a value shown nowhere.
- A first-time boost that disappears on reload because it was stored only in memory and never persisted. A returning player should not get a second "first time" unless the design says so. Use the data store rules in the datastores skill.

## 3. Juice checklist for the wow moment

"Juice" is the set of feedback effects that make a single action feel rewarding. Apply the checklist to the peak moment from section 1 and the first-time moment from section 2, not to every action in the game. Overuse trains players to ignore the effects.

| Element | Required at the peak? | What to check |
|---|---|---|
| VFX (particles, glow, a burst) | Yes | Placed on the object that changed, not in a screen corner. Brief, not looping. |
| Sound | Yes, with a visual fallback | The transcript: some players play with sound off, and "a hint that's only a sound won't reach them." Every sound cue needs a visual cue too. |
| Camera shake or zoom | Optional | Short, once, first-time only or at a clear milestone. Offer a way to reduce it. |
| UI banner | Yes | For a new collectible or milestone, e.g. "New pet discovered!" in the transcript's Catch and Tame example. Keep it short and at the top or centre, not in a corner. |
| Number pop-up | Yes | Show the amount at the source (coins appear above the thing that gave them), not only in the HUD total. |
| Visual growth or change | Recommended | The object changes size or state. Transcript example: a giant that starts small and grows as you feed it. |

Implementation rules:

- Show the client-side effect at once. The server still decides what the player gets. The usual pattern is to show the visual immediately and confirm the grant on the server. Never grant the reward on the client. For the trust model, use the roblox-security reference, and for tweens and particles, use the roblox-ui reference.
- Keep the effect cheap on low-end phones. A particle burst that drops frame rate at the peak undoes the peak. Use the performance reference for budgets.
- Do not stack all effects on the first reward and then none on the second. Each one should match the reward's size.

## 4. Early win before difficulty

The transcript describes an obby built for the sweatiest players. Its designer made the start very hard because he is good at it. The advice: let the player win first, then ramp up.

Rules:

- The first challenge must be one a new player can beat on the first or second try. Measure this on new accounts, not on the designer's skill.
- Put the win before the first failure. A new player's first experience of the game should not be a death or a loss.
- When a combat or obby game has a difficulty ramp, the ramp starts after the first win, not at second 5.

Anti-pattern: "I'm good at this, so this is easy." The designer's skill is not the new player's skill. The transcript's analysis is that the difficulty was set by the wrong person.

## 5. The first reward must be reachable

The transcript: in one fighting game, the first weapon cost five knockouts. "Most new players will never get that many. One or two is better."

Rules:

- The first reward should come from one or two successful core actions. If the first reward needs five, treat it as a bug in the onboarding pacing, not as a long-term goal.
- If the first reward is a paid item or a long grind, the new player never sees the reward. Keep the first one free and fast.
- Count the actual successes a new player needs to reach the first reward, using the data in section 10. Compare the observed number with the target.

Common failure: a reward that is only reachable by players who already know the game. Reachability is measured in new-account playtests, not in the developer's test runs.

## 6. Pacing targets

- Default target: the first upgrade is affordable within 5 minutes of play. This is the transcript's target. Treat it as a default to test.
- The transcript contrasts two games. In one, the player wants a flamethrower and a couple of upgrades in the first minute and a half, but the first upgrade costs 12,000. That is the counterexample. In Roll a Cookie Ball, the player quickly gets a new cookie and the first egg, and the transcript calls the pacing "good pacing for onboarding."
- Work the pacing backwards. Required average income per second = cost of the first upgrade divided by the target time in seconds. For the default target: a 12,000 upgrade needs 12,000 divided by 300 seconds, which is 40 per second on average from the start. If the game's first-minute income is far below that, the upgrade is out of reach for the target window whatever else you change.
- Check the first income in seconds, not per minute. The income a new player actually earns in the first few minutes sets the real pace.

Rule of thumb for Claude: when a game's first upgrade costs far more than the first five minutes of income, either lower the cost, raise early income, or move the first upgrade later and make the first reward the thing that is affordable. Do not change the core economy without checking the other rewards.

## 7. The +15% trick: the math and the risk

The transcript's trick: make everything 15% more expensive, but let the player buy a +15% money upgrade right away. The speaker says this gives "the same economy, but the player already made their first purchase."

Here is the math, worked honestly:

- Original design: an item costs 100 coins, income is 10 coins per second. Time to afford the item is 100 / 10 = 10 seconds.
- Trick, before the upgrade: all prices rise 15% to 115. Income is still 10 per second. Time to afford an item is 115 / 10 = 11.5 seconds. The player is 15% slower.
- Trick, after the upgrade: the player buys the money upgrade for 115 coins, which takes 11.5 seconds. Income is now 11.5 per second. Time to afford an item priced at 115 is 115 / 11.5 = 10 seconds, the same as the original design.

So, once the upgrade is bought, the pacing matches the original design. Before the upgrade, the player is slower by 1.5 seconds per purchase. That cost is the price of the trick.

Conditions for the trick to work as described:

- The +15% upgrade must be multiplicative on all income sources. If it only adds to one source, the pace after the upgrade will not match the original.
- Every price in the game must rise by the same 15%. If some prices rise and others do not, the pacing shifts unevenly.
- The money upgrade must be affordable early. If it costs much more than the first five minutes of income, the slower pre-upgrade period lasts longer than the trick intends.
- The upgrade must be worth buying on its own terms. A player who buys it only because it is the only affordable thing has been steered, not offered a choice.

Risks:

- The player may see prices rise and feel the game is stingy, especially if there is no explanation. Say plainly, in the first session, why the prices are what they are, or do not raise them at all.
- If the +15% upgrade is presented as a free or early bonus while it actually costs a purchase, it is misleading. Do not present a purchase as a gift.
- The trick does not change the number of decisions the player makes. It only moves the first decision earlier. It is a pacing tool, not a retention tool.

Default: do not use the trick unless the economy is simple and multiplicative, the upgrade is genuinely useful, and the first-session explanation is honest. Test it against the baseline with an experiment (section 10).

## 8. Free trial with a buy button

The transcript: one developer lets the player use a minigun for free for 30 seconds, with a button next to it to buy it.

What works, from the transcript and the principle behind it:

- Let the player feel the item for a short, clearly-ended period. The trial shows the item's feel, which the player cannot get from a shop listing.
- Show the price and what it gives next to the trial. The player should not have to search for the purchase.
- Give the trial after the first reward. The transcript places shops and purchase offers after onboarding, not in the first 30 seconds.

Ethics and policy rules, for every audience and especially for under-13 players (roughly a third to 40% of players, see `03-first-minute-timeline.md`, section 2):

- No dark patterns. Do not use false urgency, fake countdowns, hidden costs, or a buy button placed next to a close button where a child will tap it by accident.
- No misleading offers. A trial must not be presented as a permanent free item, and a purchase must not be presented as a gift.
- Do not use the "taste of premium" moment to pressure a child into a purchase. The transcript describes the boost running out as the moment the player "might actually pay." Keep the moment honest: the boost ends, the item is shown with its price, and the player decides with no time pressure.
- Check current Roblox policy before shipping any paid item, offer or trial aimed at young players. Policies on developer monetization and child safety change. Do not assume that a pattern which was allowed before is allowed now.

Anti-patterns to flag in an audit:

- A timed trial that restarts only after a purchase prompt.
- A "limited time" offer on a timer that resets on reload.
- A paid boost or currency pack shown on the first screen after join.

## 9. Reward schedule for the first ten minutes

The table below is a template. Fill it in for the game and check each row against the timeline in `03-first-minute-timeline.md`. The examples are from the transcript and labeled as one game's anecdote where they are the speaker's.

| Time | Reward or feedback | Type | Trigger | Rule |
|---|---|---|---|---|
| 0 to 10 s | Immediate feedback on the core verb | Feedback, not a reward | The player's first action | Must be visible without text. |
| 10 to 30 s | First reward (seed, first pet, first steal, first sale) | First-time, guaranteed | Completing one or two core actions | Reachable in one or two successes. The title's promise is delivered by second 30. |
| First-time peak | Boosted first action (e.g. Clean Your ASMR's first clean) | First-time | The first core action | Tapered after one to three uses. |
| 30 to 45 s | Visible next goal (not a reward yet) | Goal | Spawn and first reward | Close, not "3 hours away." |
| 45 to 60 s | Free wheel spin or short boost | Gift | Time-based, unconditional | Gift before ask. No purchase prompt in the same moment. |
| About 2 min | Time-based playtime reward | Time-based | Playtime | Pet Simulator cadence as described by the speaker: 2, 3, 4, 10, 30 and 60 minutes. One game's schedule. |
| 2 to 5 min | First upgrade affordable | Progression | Accumulated currency | Affordable within 5 minutes (default). |
| 5 to 10 min | Contextual tip with a reward when the player acts on it | Trigger-based | A specific action, e.g. first 1,000 coins | Teaches the next system at the moment it is needed. |
| End of tutorial | Daily reward | Recurring | Tutorial complete | One prompt at most. Not at join. |

Rules for the schedule:

- Do not place two rewards in the same second. The transcript's one-mechanic principle applies to rewards too.
- Front-load the rewards in the first minute and space them out after that. The Pet Simulator cadence shows the shape: short gaps early, longer gaps later.
- Do not add a reward that the player cannot see. A reward the player does not notice is not a reward.
- Audit the schedule for gaps. An empty row in the schedule is a period where the player has nothing to look forward to.

## 10. Tuning with data

The first minute is measured with a funnel and a custom event. Do not tune by intuition alone.

### 10.1 Track time to first reward

- Record a custom event when the first reward is given, with the value set to the number of seconds from join to first reward. Use `AnalyticsService:LogCustomEvent` on the server, with an event name such as `first_reward` and the seconds as the value.
- Keep custom fields bounded. The research notes say cardinality limits apply, and they are computed daily. Do not put user IDs, timestamps or unbounded text in custom fields. Use a small set of fixed labels, such as which reward type was given.
- Look at the spread of the values, not only the average. A game where half the players get a reward at 15 seconds and the other half never get one can have a reasonable average.
- Also log the event for the first-time boost (section 2), so the boost's effect is visible.

### 10.2 Use the onboarding funnel for ordered steps

- Use `AnalyticsService:LogOnboardingFunnelStepEvent` for the one-time ordered funnel, with steps numbered from 1 and a consistent name for each step. The research notes say it logs once per step per user and should be called after the step completes.
- Split steps small. The transcript's example: opening the gear shop, buying a bat, and closing the shop is three steps, not one. The first step is always "joined."
- Do not reuse step numbers or names across versions. A changed funnel needs new names, or the data cannot be compared.
- Note the expiry rule: the research notes say a user's step expires if they have no events for a funnel for 180 days. This matters for the long tail, not for the first session.

### 10.3 Test changes with per-player experiments

- Use ConfigService for values that change the first reward, the first upgrade cost or the trial length. The research notes say `ConfigService:GetConfigForPlayerAsync(player)` is needed for experiments, and calling `GetValue` on a player snapshot enrols that player for that key.
- In-experience experiments run 14 to 60 days. Create the config key in Creator Hub first, then set up the experiment under Experiments.
- Change one reward variable per experiment. Two reward changes at once cannot be separated.
- Use `ConfigService:SetTestingValue` and `ClearTestingValue` for local tests. They apply only to the current server or Studio session.
- Compare experiment arms on time to first reward, funnel completion and the bounce windows. A change that moves time to first reward but not bounce has not yet proven anything.

Measurement caution: Roblox changed how impressions, clicks and plays are recorded on October 12, 2026. Compare numbers before and after that date only with care, and do not mix pre- and post-change baselines in one comparison.

For implementation code of these calls, see `11-luau-implementation.md`.

## 11. Examples from the transcript (one game's anecdote each)

- **Grow a Garden, first sale.** The player plants a seed, grows a carrot and sells it. The speaker's point: the first sale is the peak that sticks.
- **Clean Your ASMR, first clean.** The first swipe removes much more dirt than normal, on purpose. The speaker's point: the first time, the core loop clicks.
- **Catch and Tame, first catch.** The screen says "new pet discovered." The speaker's point: let the player feel the moment.
- **Stack a Donut Tower.** A giant donut falls from the sky, and the player asks "what other donuts can I bake?" The speaker's point: the wow moment shows the system's possibilities.
- **Two spinning pickaxes.** One game's best feeling is two pickaxes slicing through everything. The advice: give the second pickaxe in the first 30 seconds. The speaker's point: the best feeling should come early, not after a long grind.
- **The sweaty obby.** A designer made the start very hard because he is good at the game. The speaker's point: let the player win first.
- **The minigun trial.** Free use for 30 seconds with a buy button beside it. Apply the ethics rules in section 8.

## Common mistakes

- Putting the wow moment after the first shop or the first tutorial text. The peak must be early and visible.
- Making the first-time boost too large, so the economy breaks or the first upgrade feels pointless.
- Making the boost invisible, so the player cannot connect it to the effect.
- Granting the first reward on the client. The server must grant it. The client shows it.
- Putting sound-only cues in the first minute. The player may have sound off.
- Letting effects run long. A long particle burst at the peak costs frame rate on low-end phones.
- Setting difficulty by the designer's skill. Test on new accounts.
- Making the first reward cost five successes or a paid purchase.
- Using the +15% trick without explaining it, or presenting a purchase as a free bonus.
- Presenting a trial with a timer that resets, or with a buy button placed where a child taps by accident.
- Tuning the reward schedule without a time-to-first-reward event.
- Changing two reward variables in one experiment.
- Using the speaker's numbers as targets without measuring them in your game.

## Disagreements and the default Claude should use

| Question | Where devs disagree | Default | Deviate when |
|---|---|---|---|
| Camera shake at the peak | Some use it heavily; others find it tiring | Short, once, first-time or milestone only, with a setting to reduce it. | The game is a fast action game where the shake is part of the core feel. Test it. |
| Size of the first reward | Speaker: one or two successes; some designers use a larger first reward | One or two successful core actions. | The core verb is slow or costly, and the first reward must be larger to be felt. Measure time to first reward. |
| When to show a trial | Some offer a trial immediately; others wait | After the first reward and after second 60. | The game has no first reward yet and the trial is the first thing the player can do. Test it. |
| +15% price trick | Speaker uses it; the math shows a short slowdown before the upgrade | Do not use it unless the economy is simple and the explanation is honest. | The economy is already multiplicative and the upgrade is a real purchase the player wants. Test it. |

## Output Claude should produce

When applying this file to a game, Claude writes back to the developer:

1. The named peak moment with its time window, and whether it lands in the first 30 seconds. If it does not, the proposed move.
2. The first-time boost specification: the size, how it is shown to the player, the taper, and whether it is persisted.
3. The juice checklist, marked for the peak moment: which elements exist, which are missing, and which need a sound fallback.
4. The reward schedule table filled in for the first ten minutes, with any empty row marked as a gap.
5. The pacing calculation: the first upgrade's cost, the target time, the required average income per second, and the observed income from a new-account playtest.
6. If the +15% trick is proposed, the worked math for this game, the conditions above checked one by one, and the explanation shown to the player.
7. The ethics and policy check for any trial or offer, with the specific risk for under-13 players named.
8. The custom events and funnel steps to add (names, values, bounded custom fields), and the experiment plan with one variable and a time window of 14 to 60 days.
9. A statement of which numbers are defaults from the transcript, which are principles, and which are measured.
