# 03. Consumables, durables and spend days

**When to read this:** read this when the game sells something a player can buy more than once, sells a timed effect (boost, lock, multiplier, protection), must choose between a game pass and a developer product, or when the analysis shows a pass that players may be re-buying, resenting, or trying to get refunds for. Read `04-purchase-pathways-and-placement.md` for where the product is offered, `05-economy-safety.md` for what a multiplier does to the economy, and `08-ethics-policy-and-kids.md` before shipping any recurring or timed paid product.

Evidence labels used in this file: `[code path:line]` for something read in the repo, `[user]` for something the developer said or showed, `[inferred]` for Claude's reasoning from evidence, and `[speaker anecdote]` for a claim from the two source talks that has not been verified.

---

## 1. What the platform says about passes and developer products

Read the official guidance before advising. The Creator Hub documentation in the research notes draws the line this way:

- **Game passes** are a one-time Robux fee for a permanent privilege. A pass is bought once per player and then owned.
- **Developer products** are for purchases a player can make repeatedly. The documentation names the examples: potions, temporary power-ups and in-game currency.
- Passes do not need the `ProcessReceipt` handling that developer products need. Passes must be Listed to show outside the game.
- Developer products are granted through the server-side `ProcessReceipt` callback. A developer product whose receipt is not handled correctly can be flagged by Roblox, and affected products can stop showing on surfaces outside the game until the fix is published and marked as fixed (research notes, Creator Hub Monetization > Shop). Inside the game, nothing changes for the player, so the problem is easy to miss.

**Why this matters for Claude:** the platform's own guidance classifies a temporary power-up as a developer product. When Claude finds a pass that grants a temporary effect (a timed boost, a time-limited lock, a 24-hour protection), it should cite that guidance as the first reason to change it. Describe the mismatch as a design and reliability risk, not as a rule the developer has broken, unless the product is one the platform explicitly prohibits.

**Subscriptions as a third shape.** The research notes say subscriptions inside experiences can now be bought with Robux (a stated minimum of 49 Robux, with regional pricing applied). A subscription is the right shape for "value that continues every period" when the developer wants a recurring entitlement rather than a repeatable one-off. Verify the current subscription rules in the Creator Hub before recommending one, and do not state the pricing as fact without checking. Treat a subscription as a larger commitment than a consumable: the player is buying into a period, so the product text must say exactly what continues and what stops.

**Code and config to read.** `[code path:line]` checks: the product table or config that lists developer product IDs and pass IDs; every `MarketplaceService:PromptProductPurchase` and `PromptGamePassPurchase` call site; every `UserOwnsGamePassAsync` check, because a pass check that is missing or wrong is a common source of a player paying twice or not receiving a pass; and the `ProcessReceipt` handler. Classify each product by how the code grants it. A pass granted by an `UserOwnsGamePassAsync` check is durable. A developer product granted by a receipt handler is repeatable. A product that writes an expiry timestamp is timed.

---

## 2. Consumables versus durables

The speaker in the first source talk uses a consumer packaged goods analogy. Toothpaste and supplements are bought again and again because the product is used up. Brands in that category earn most of their money on repeat purchase. He argues that the same logic applies in Roblox: a consumable sold as a developer product will be bought repeatedly, while a pass is bought once and then owned forever `[speaker anecdote]`.

The analogy is useful as a framing, but it is not a law. The mechanism behind it is well understood in consumer economics: a product that is used up creates a recurring need, while a product that is owned permanently is bought once and then saturates. Use the mechanism, not the analogy, to make decisions.

**Classification test.** Ask two questions about each product:

1. After the player has paid, does the value disappear with time or with use? If yes, it is a consumable and belongs as a developer product.
2. Does the player expect to keep it? If yes, it is a durable and belongs as a pass.

If the answers conflict, the product is ambiguous. Do not guess. Write down the conflict, state the trust risk, and ask the developer which promise the product text makes.

| Product type | Examples (illustrative only) | Default channel | Main watch-out |
|---|---|---|---|
| Currency or resource pack | Cash, coins, gems | Developer product | Pricing that breaks the economy (see `05-economy-safety.md`) |
| Temporary boost | Speed or income multiplier for N minutes | Developer product | Stacking and offline rules (section 6) |
| Timed protection | Base lock or shield for N hours | Developer product | Fairness to non-payers in PvP (section 8) |
| Timed offline multiplier | Double offline earnings for N hours | Developer product | Economy compensation (section 7) |
| Permanent convenience | Auto-collect, extra inventory slot | Pass, only after economy review | Auto-collect can wreck an economy; the speaker rejected it for this reason `[speaker anecdote]` |
| Identity or status | VIP tag, permanent cosmetic | Pass | Permanence is the value |
| One-time unlock | Permanent zone, permanent feature | Pass | Re-buying would feel like a scam |
| Recurring entitlement | Period subscription | Subscription (verify rules) | Clear period and cancel expectations |

**Common mistake to check.** A developer may sell a pass for a temporary effect because a pass "feels more valuable". The speaker describes this exact mistake: "This is super valuable, 2x cash, let me make it a game pass." He argues it hurts the spend-days signal and makes the product less likely to be bought again `[speaker anecdote]`. Claude should name the mechanism and recommend the product shape, not the feeling.

---

## 3. Spend days: what the signal is, and what it is not

This section corrects the source talk. Get the definition exact before the developer, or Claude, makes decisions from it.

**Definition.** Spend days is the average number of unique days that users spend Robux in the experience. It is measured per user and averaged across users who joined organically through Home Recommended-for-You (Home RFY). The research notes describe it as one of several "important" Home RFY signals, alongside intentional co-play days, qualified play sessions, and Robux spent per user.

**Window.** The transcript says "7-day spend days per user". That is the old framing. Per the research notes, the discovery windows moved from 7 days to 28 days in June 2026, with breakdowns for D1, D2 to D7, and D8 to D28. Use the 28-day window in every recommendation. When reading old notes, the developer's memory of "7-day" is out of date.

**Tier.** The transcript calls spend days "important". That is the right word. The Roblox discovery documentation, as summarized in the research notes, names four signals as most important: PTR (play-through rate), first-play bounce, play days, and playtime. Spend days is in the second tier. The platform does not publish weights, so Claude must not claim a numeric share of recommendation impact for spend days. The speaker's word "most important" is wrong and should be corrected in any output that quotes him.

**What it is not.** Spend days is a recommendation input. It is not revenue and it is not a goal. Revenue measures money. Spend days measures the number of days on which money is spent. A game can raise one and lower the other. A game can also raise spend days by making players pay on more days, which can damage play days and playtime, the signals that matter more.

**Why repeatable timed products raise spend days.** The mechanism is simple. A one-time pass contributes a spend day once and then contributes nothing, because the player has no reason to pay again. A repeatable product gives the player a reason to pay on each day the need comes back. A 24-hour protection bought every day produces a spend day every day. So the speaker's claim that consumables "pump" the stat is mechanically plausible `[speaker anecdote]`. The size of the effect is not measured in any source, and Claude must not quote one.

**The trap.** A product designed to make a need recur can raise spend days and still make the game worse. The chain goes: the free path is made painful, the paid product relieves the pain, spend days rise, and playtime and D7 fall because players quit. The check is always the same: did the spend-day gain arrive with stable or rising play days, playtime and D7, or did it arrive with a drop in those? If the second, the product is extracting money from players who are leaving, and the spend-day gain is a warning, not a success.

**Where Claude finds the numbers.** Spend days, Robux spent per user, and the Home RFY signals are on the developer's Creator Hub analytics. The research notes say the dashboards generally update within about 24 hours, and new experiences can take longer. The speaker reports data up to 3 days late during a launch `[speaker anecdote]`. Claude cannot read these values from the repo. Ask the developer for them (section 10), and label any conclusion drawn from them as `[user]`.

---

## 4. Why repeatable timed products raise revenue

The first talk gives the clearest evidence in the sources. The developer's 24-hour base lock became the top seller within days of launch, and the 2x offline earnings product became a strong seller after it was moved from a pass to a consumable `[speaker anecdote]`. The speaker says that each consumable solving a big friction point "always becomes a new bestseller". Treat that as survivorship, not a rule. Several things explain the revenue pattern, and only some of them are proven in the source.

**Mechanisms that plausibly explain the gain:**

1. **Recurring need.** A consumable creates a new buying moment each time the need returns. A pass creates one buying moment for the player's whole time in the game.
2. **Lower entry price.** Timed products are priced for a single use or a short period. A small price is easier to pay than a large one-time price. The speaker's "2x that for 19 Robux" prompt is an example of a low-commitment price `[speaker anecdote]`.
3. **Pass ceiling.** Each player can own a pass once, so revenue from a pass is capped at one sale per player for that product. A consumable has no such ceiling. Its revenue is limited by how much the player wants it and can afford it, not by the product's structure. This is inference from the product types, not a measured result.
4. **Timing at the point of need.** A consumable is sold at the moment the player feels the friction. A pass is usually sold from a shop screen, when the motivation is lower.

**Counterweights that the speaker does not discuss:**

- The same recurring need that raises spend days can also turn the game into a tax. Players who feel they must pay every day may stop playing, or play less, which lowers the signals that matter most.
- A consumable that is cheap but frequent can produce a total spend per player that feels higher than the developer intends. Check total Robux per paying user, not only the price of one purchase.
- A product that becomes a best seller can cannibalize another product, for example a larger pack that the player would have bought. Check total revenue per paying user before crediting one product with the gain.

**Competitor claims.** The speaker says that Sell Lemons, a competitor, sells 2x offline earnings as a consumable, and that he can "almost guarantee" it is their best seller `[speaker anecdote]`. He cannot see the competitor's dashboard. The fact that a competitor sells a product as a consumable is observable (by playing the game). The claim about its sales is a guess. Claude must label it as a guess and must not use it as evidence in a plan.

**Default for Claude.** When a pass grants a temporary effect, or a free feature is taken away to be sold back, recommend a developer product with explicit duration, stacking and offline rules (section 6). When a developer product is recommended as a replacement for a pass, require the compensation plan in section 7 before the change.

---

## 5. When a pass is still the right answer

Do not convert everything to a consumable. The speaker's rule is a good default, but it breaks in several cases, and a wrong conversion damages trust in a way that is hard to recover from.

**Keep it as a pass when:**

- **The value is permanent identity or convenience** the player will use for the whole time they play. VIP status, a permanent cosmetic identity, a permanent extra inventory slot, or a permanent convenience feature. Re-buying these would feel like being charged again for something the player already owns.
- **The product is a one-time unlock that players resent re-buying.** A permanent zone or a permanent feature unlock. If a player paid for it and then it expires, they feel cheated.
- **Status depends on permanence.** Status goods (the speaker's "I don't want to look like a filthy casual" pain `[speaker anecdote]`) are valuable because they show that the buyer has kept the item. A status item that expires loses the signal that made it valuable.
- **Auto-collect or similar automation.** The speaker rejected an auto-collect pass because it could wreck the economy `[speaker anecdote]`. That is a reason to be careful, not a reason to avoid the category. If the developer wants a permanent convenience, it can be a pass, but only after the economy review in `05-economy-safety.md`, because a permanent automation changes the sinks for every buyer.

**Trust test.** Ask: a week after buying this, would the player feel cheated if the value had expired? If the answer is yes, the product should be a pass or a durable. If the answer is no, a consumable is reasonable.

**Do not silently convert an existing pass.** If the game already sells a pass for an effect that players have bought, removing it or converting it changes what those players own. Section 7 gives the compensation rules. The default is to keep the existing pass for its existing owners, and to offer the new consumable as an addition.

**Subscription fatigue caution.** A repeatable product bought every day is a subscription in practice, without the clear period that a subscription provides. Count the recurring timed products the game already sells. Once there are several, the player is paying a bill they may not have noticed. See section 9.

---

## 6. Timed boosts: design rules

When the developer wants a timed effect, decide each of the six points below and write them into the product text and the code. The code belongs in `11-luau-implementation.md` under TimedEffects. This section sets the design rules.

### 6.1 Duration

- Choose durations that match how the game is played, not arbitrary round numbers. Examples used in this file are 15 minutes, 1 hour and 24 hours. These are illustrations of a ladder, not evidence of the right numbers.
- **Minimum duration rule.** The shortest product should cover at least one typical session. If a typical session is 25 minutes, a 5-minute boost feels like a nickel-and-dime charge. Get the session length from the developer's playtime and qualified session data. Use the median session length, not the mean, because a few very long sessions skew the mean.
- **Ladder rule.** Offer two or three durations, with the longer ones cheaper per hour. The longer option is the value option for players who will buy repeatedly. Check the ladder against the rule in section 4: the cheaper per-hour price should not make the shortest option feel like a trap.
- **Anchoring.** Showing a larger option next to a smaller one makes the smaller one look more expensive. This is decoy pricing (Ariely, *Predictably Irrational*). Use it to present a fair choice, not to push the player past what they intend to spend. Do not show a fake "original price".

### 6.2 Stacking rules

The default is **extend the duration**. Buying while the effect is active adds time to the end of the current effect, not a reset of the timer.

- **Extend, do not reset.** If the player has 3 hours left and buys 24 hours, the new expiry is the current expiry plus 24 hours (equivalently, the later of now and the current expiry, plus the duration). A reset to "now plus 24 hours" throws away 3 hours the player paid for. Players notice and complain.
- **Never multiply multipliers without a cap.** Two 2x effects stacked multiplicatively are 4x. Repeated purchases with multiplicative stacking produce an unbounded multiplier, which breaks the economy (`05-economy-safety.md`). The default is that the same effect type never multiplies with itself. Repeat purchases extend the time.
- **When two different products affect the same stat,** define precedence in the code and write it in the product text. Choose one of: take the higher multiplier, add a fixed amount with a cap, or disallow the combination. Adding the multipliers of two products is the most common way to break an economy this way.
- **Cap the time bank.** Decide a maximum amount of prepaid time, for example a few days of stacked time, and enforce it on the server. Without a cap, a player can buy many days of time at once, which weakens the recurring-need mechanism the developer wants to rely on and lets the economy change in a single session. The cap number is a design choice. State it in the product text: "Extends up to N hours."

### 6.3 Offline time

The developer must decide whether the timer runs while the player is offline, meaning not in any server. This decision is the most common source of complaints about timed products. Make it explicit.

- **Wall-clock timer (runs while away).** The expiry is an absolute time. The timer keeps running when the player leaves. Simple to explain. Right for protection, and right for any product whose value is "while I am away", such as offline earnings. The risk: a player who buys and does not return loses the effect, and feels the money was wasted.
- **Play-time timer (runs only in a server).** The timer ticks only while the player is in a server. Right for active-play effects such as speed or luck. Fairer to a player who buys and is about to play. The risk: a player who expects the effect to run in the background finds it paused.
- **Pick one per product and never mix them on the same product.** A product that runs while away at some times and only in play at others is impossible to explain.
- **Say it in the product text in plain words.** "Runs while you are away" or "Counts only while you are in the game." Show the same rule in the timer UI (section 6.5).

**The offline multiplier case.** A 2x offline earnings product must use a wall-clock timer, or a timer tied to offline accrual, because the effect applies to earnings collected while the player is away. A play-time timer would mean the boost only applies while the player is in a server, which is when offline earnings do not accrue. That makes the product useless, and the speaker's pad-collect prompt would sell a boost that does nothing. Check this in the code before recommending the product `[inferred]`.

**The AFK protection case.** The speaker's protection is for players who are AFK in a server `[speaker anecdote]`. A play-time timer would count AFK time in a server, which seems to fit, but a player who leaves the server while protected loses the protection without knowing it. Default to wall-clock for protection, state it, and show it in the HUD.

### 6.4 Persistence across servers

- **Store an absolute expiry timestamp**, not a countdown of remaining seconds, for wall-clock timers. Remaining time is the expiry minus the current server time. The current time comes from `os.time()` on the server, which is Unix seconds.
- **For play-time timers, store accumulated play seconds** and an expiry in play-seconds. Save the accumulated value on a regular interval and on leave. Remaining seconds is only safe when the value is saved; a countdown held only in memory is lost when the server closes.
- **Store the timer in the session-locked profile** (see `roblox-datastores`). Write the expiry in the same save that records the granted `PurchaseId`. The grant is idempotent: a receipt processed twice must not extend the timer twice.
- **Return `PurchaseGranted` only after the save succeeds.** If the save fails or the profile is not loaded, return `NotProcessedYet`. Roblox retries the receipt later. `NotProcessedYet` does not refund anything, so a player must not be charged without being granted, and must not be granted without being charged (`11-luau-implementation.md` §3 covers the receipt contract and code).
- **The server is the only authority.** The client may display the remaining time, but it must never decide whether the effect is active. Check the code for any gameplay check that reads a client-supplied timer.
- **Time zones.** Store and compare in UTC seconds. Show the player a relative time ("23h 10m left") instead of an absolute clock time, so the player does not need to know their time zone.

### 6.5 Visible timer UI

- **Show the active effect in the HUD** with the remaining time, and keep it visible while the effect is active. A player who cannot see the effect is paying for something they cannot check.
- **In the shop, change the button when the effect is active.** Show "Active: 23h 10m left. Extend +24h", not a second "Buy" with no context. This avoids double purchases and confusion.
- **A real timer is not a fake countdown.** A timer that shows the true remaining time on an effect the player owns is fine. A countdown on a price or an offer that resets, or that shows an expiry the server does not enforce, is a fake timer. The research notes say fake timers and countdown pressure on a young audience are blockers. Never ship one.

### 6.6 Refresh prompt near expiry

Expiry is a natural point of need, because the player has just gotten used to the effect and the loss is near. This is a legitimate prompt. It is also the easiest place to become spammy.

Default rules:

- Show one reminder per effect per expiry window, when the remaining time drops below a threshold. The default threshold is about 10 percent of the duration or 15 minutes, whichever is shorter. Claude should adjust the threshold to the playtime data, not to a fixed feeling.
- The reminder is non-blocking: a HUD element or a small toast the player can dismiss, not a modal that takes control.
- Never show the refresh prompt during combat, during a PvP fight, or during a critical moment of play. Queue it until the player is idle or changes area.
- Never show more than one refresh prompt per product per session, and never show it again after the player closes it, until the next expiry.
- Prefer a "Renew" element in the HUD timer that the player can click, over an automatic prompt. A player-initiated renew is the least intrusive form.

**Why:** an automatic refresh prompt that repeats is a form of pressure. It also interrupts play, which costs playtime. The default above keeps the prompt where the motivation is high and the interruption is low.

---

## 7. Worked case: 2x offline earnings, from pass to consumable

**What the source says.** The speaker's game originally sold 2x offline earnings as a game pass. He switched it to a consumable after a competitor, Sell Lemons, sold it as one. The new prompt appears when the player walks onto the pad where offline earnings are collected: "Do you want to 2x that for 19 Robux?" `[speaker anecdote]`. He says the change drove spend days, but he gives no figure. Do not quote one.

**Why the switch is right in principle.** A pass gives one sale per player and the buyer keeps the effect forever. A consumable gives a sale each time the buyer returns while away, and the prompt sits at the exact moment the reward is shown, so motivation is high. The mechanics in section 4 apply.

**Why the switch is dangerous.** 2x offline earnings is a faucet multiplier. It doubles the currency that accrues while the player is away. The speaker's own warning applies: "if I have 2x offline earnings, my economy and long-term progression must compensate for it" `[speaker anecdote]`. Without compensation, the product changes how the economy grows and can make the game feel pay-to-win.

**What Claude must do before recommending the switch:**

1. **Find the offline earnings code.** Search for the offline or away accrual logic: references to `os.time`, a stored last-seen timestamp, `offline`, `away`, `idle`, or a collect pad. Record the file and line `[code path:line]`.
2. **Check whether there is an offline cap.** If offline accrual has no maximum duration, a 2x multiplier doubles an unbounded faucet. Flag this as critical. A cap is the first compensation step, and it must be added regardless of the product decision.
3. **Compare offline income with active income.** Compute offline income per hour and active income per hour from the code and the economy events (`LogEconomyEvent` source events). If the doubled offline rate exceeds the active rate, the product changes what players do: they may stop playing and collect. Flag it. Use the developer's numbers if they can be given, and label the estimate `[inferred]` if they cannot.
4. **Keep the free path unchanged.** The 2x product should add to the free path, not replace it. The free player's offline earnings should stay as they are, so that the game is not designed to force payment. A free player who never buys must still reach the goals on a reasonable schedule.
5. **Check progression timing.** If the boost shortens time-to-goal for buyers to the point where the next gate is trivial, progression compresses. Hand this to `roblox-core-loop`, which covers the economy's sources and sinks and the progression curve.
6. **Add or tune sinks** so the extra currency has a use. A faucet without a sink is inflation. The sink choice belongs in `05-economy-safety.md`.

**Compensation for pass owners.** If the game already sold the pass, players may own it. Do not remove a pass players have paid for. Three options, in order of preference:

- Keep the pass as-is, and add the consumable alongside it, with clear text that the pass is permanent and the consumable is an extra.
- Convert pass owners to an equivalent amount of time on the new product, if the developer decides the pass must be retired, and say so clearly.
- Retire the pass only after the compensation has been granted, with a message to owners, and after a review of the platform's current rules for removing a listed pass.

**Measurement.** Track the 2x product's purchases and revenue, paying users, and the spend days signal over the 28-day window. Compare buyers and non-buyers on D1, D7, playtime and session count. Watch the source and sink events in `LogEconomyEvent`, split by the IAP transaction type and the gameplay type. If buyers' playtime falls, the product is extracting value from play. Watch the audience feedback for "pay to win" or "nothing to do without paying". The decision rule is in section 10.

---

## 8. Worked case: the 24-hour base lock

**What the source says.** The speaker's game first added a free base lock that players could set about every 60 seconds, borrowed from another game in the genre. Then the developer added a developer product that locks the base for 24 hours, and placed it at the base entrance, where foot traffic is highest. The product became the top seller within days `[speaker anecdote]`. The pain is real: players who are AFK get stolen from by PvP, and audience feedback said so: "I'm tired of being attacked and stolen from and targeted" `[speaker anecdote]`.

**Why it can work.** The product sells relief from a pain the game creates. Relief is a legitimate motive, and the speaker's framing (fear of being robbed while away) is a clear, concrete need. Section 4's mechanisms apply: recurring need (the protection expires daily) and timing at the point of need (the player is about to walk away).

**Checks Claude must run before recommending it or calling it safe:**

1. **Is the free path playable?** Measure how often the free lock can actually be used, what it costs in time or cooldown, and whether it protects the base for long enough to matter. If the free lock is nearly useless, the paid product is selling escape from the game's own PvP. Selling relief from a pain is legitimate only while the free path stays fair and playable. Deliberately worsening the free path to sell relief is a dark pattern and costs retention (research notes). Flag it as a blocker if the free path has been weakened on purpose.
2. **What does protection do to non-payers?** This is `[inferred]`, not a measured result. If paying players cannot be stolen from, the players who are still stealable are the non-payers, and they become the only targets. Those are the players most likely to be frustrated by PvP, and the ones who would have to leave for the economy to keep moving. Check the bounce and churn of players who were stolen from, where the developer can log it, and check audience feedback for "pay to win".
3. **Consider a partial rather than total protection.** A design option, not a fact: the base is protected but other interactions stay open, or the lock covers a limited part of the economy. Present it as one option with its trade-off.
4. **Pick the timer rule.** Default to wall-clock, since the product's value is "while I am away", and say so in the product text (section 6.3).
5. **Watch the daily pattern.** A 24-hour product bought every day is a daily tax on protection. For a young audience, a daily purchase tied to a fear of loss is the pattern most likely to be repeated without the buyer noticing (section 9 and `08-ethics-policy-and-kids.md`). Keep the paid option as a convenience, for example a longer duration at a lower per-hour price, rather than a daily requirement. Keep the free protection path real.
6. **Check the economy effect.** Theft is a transfer, and sometimes a sink or a faucet for the thief. If theft is a major way that currency moves between players, protection changes the economy for buyers. Check whether theft is a major source in the `LogEconomyEvent` data before calling the economy safe `[inferred]`.
7. **Keep the placement fair.** The product is at the base entrance, which the speaker says is the highest-traffic spot. Section 5 of `04-purchase-pathways-and-placement.md` covers placement. The rule to apply here is that the free lock must remain easy to find, even if it moved.

**Verdict pattern.** A protection product is acceptable when the free path is fair, the paid product is a convenience and not a requirement, the non-payer experience is measured, and the timer rule is explicit. It is a blocker when the free path was weakened to create the need.

---

## 9. Risks and mitigations

| Risk | What it looks like | Signal to check | Mitigation |
|---|---|---|---|
| Rent-seeking feeling | Players feel the game was built to sell back a feature it took away | Complaints such as "pay to not get hit", free-player playtime falling after the launch | The free path must be meaningfully playable. Never remove a free feature to sell it back |
| Subscription fatigue | Many recurring timed products; players feel they pay a monthly bill | Spend days up while playtime, D7 or play days fall; complaints about "subscriptions" | Cap repeatable timed products in the core loop. Default: no more than two. Prefer longer durations at better per-hour prices |
| Nickel-and-dimed | Many small purchases that add up; players feel charged per minute | Robux per paying user rising while paying users stay flat | Bulk ladder with a better per-hour price; keep an everyday free equivalent |
| Kids repeatedly spending | Children buy the same timed product daily, often without understanding the expiry | About a third of users are under 13 (research notes, Roblox-reported age-check figures; verify current numbers); audience feedback mentioning money or parents | Avoid countdown urgency; avoid daily-reset pressure for the youngest; show the price and the expiry clearly; cap prompts. Do not rely on parental controls to fix a design. See `08-ethics-policy-and-kids.md` |
| Fake urgency | Countdowns that reset or do not match the real expiry | A timer that is not backed by the server | Only real timers. Never a countdown on an offer |
| Stacking exploit | Multipliers that compound without limit | Economy event data showing currency growth far above the sinks | Extend not multiply; cap the time bank; define precedence |

**Measurement of the risks.** Each risk above has a signal. Claude should ask for the signal before concluding the product is safe. A risk with no signal is still a risk, and the plan should say which signal the developer must watch.

---

## 10. Measuring the switch and deciding to keep or revert

The speaker's process is research, hypothesis, launch, check results, then keep or revert `[speaker anecdote]`. That is a sound Build-Measure-Learn loop (Ries, *The Lean Startup*). The check must not stop at revenue. The speaker says so himself: check whether the change cooked playtime, destroyed D1, hurt D7, session time, or first-time user experience.

**Metrics to read, per product and for the whole game:**

- Revenue, paying users, conversion (paying users divided by DAU), ARPPU (revenue divided by paying users) and ARPDAU (revenue divided by DAU), from Monetization > Overview.
- Spend days and Robux spent per user, on the 28-day window with D1, D2 to D7, and D8 to D28 breakdowns.
- D1 and D7 retention, playtime, play days and PTR, first-play bounce.
- Economy events: `LogEconomyEvent` with the IAP transaction type, the item SKU, and the ending balance, so the effect on the currency can be seen.
- Funnel: `LogFunnelStepEvent` for the purchase flow (open shop, view product, prompt, purchase), if the game logs it (see `04-purchase-pathways-and-placement.md`).

**Decision rule (Claude's default):**

- Keep the change if revenue per paying user and total revenue rise, and playtime, D1 and D7 are not lower beyond normal variation over the agreed window.
- Revert or adjust if playtime, D1 or D7 fall, even when revenue rises. A revenue gain that costs retention is a loss in the long run, because the recommendation signals that bring new players depend on those retention signals.
- Do not decide on the first day. Data takes about 24 hours to update, and new experiences can take up to 3 days in a launch `[speaker anecdote]`. Plan for a full comparison window, and say what it is before the change.
- A/B test where possible. A before-and-after comparison is confounded by everything else that changed. The speaker's "it went top seller within days" is a before-and-after result `[speaker anecdote]`.

---

## 11. Evidence Claude reads from the repo and asks the developer for

**From the repo (`[code path:line]`):**

- The developer product table or config, including IDs, prices in text, and whether the text is hard-coded or read at runtime.
- The `ProcessReceipt` handler: whether it is idempotent by `PurchaseId`, whether it waits for profile load, whether it returns `NotProcessedYet` when needed, and whether it writes the timer to the saved profile before granting.
- Every `PromptProductPurchase` and `PromptGamePassPurchase` call site.
- Every `UserOwnsGamePassAsync` check.
- The timed effect code, if any: how the expiry is stored, whether the timer is a countdown or an absolute time, and whether any gameplay check reads a client-supplied value.
- The offline earnings code and any cap on offline accrual.
- `LogEconomyEvent` calls, to see which sources and sinks are logged.

**From the developer (`[user]`):**

- Revenue, paying users, conversion, ARPPU and ARPDAU over 28 days.
- Top products by sales.
- Spend days and Robux spent per user, on the 28-day window.
- D1, D7, playtime, PTR and first-play bounce.
- Audience feedback about purchases, paying, pay to win, or subscriptions.
- The session-length median, so the duration ladder can be checked against it.

Label every conclusion with its source. A conclusion from the repo is `[code path:line]`. A conclusion from the dashboard is `[user]`. A conclusion Claude drew by reasoning from both is `[inferred]`.

---

## Common mistakes

- Selling a temporary boost or lock as a pass because a pass "feels more valuable".
- Treating spend days as the goal, or quoting "7-day" as if it were the current window.
- Calling spend days "most important" when the research notes put it in the second tier.
- Claiming every friction-solving consumable becomes a best seller. That is survivorship from one team's games.
- Attributing a competitor's best seller to a guess.
- Resetting a timer to "now plus duration" when the player buys again, which throws away remaining time.
- Multiplying multipliers, or allowing repeat purchases to compound without a cap.
- Choosing wall-clock or play-time without stating it in the product text.
- Storing a countdown in server memory only, so it is lost when the server closes.
- Trusting the client's timer for any gameplay decision.
- Shipping a 2x offline product on an uncapped offline accrual.
- Converting an existing pass without compensation.
- Showing a countdown on an offer that does not match the real expiry.
- Concluding a product is safe from one day of data.
- Ignoring the kids in the audience when recommending a daily timed purchase.

---

## Output Claude should produce

When applying this file, Claude writes the following in its critique and plan, labeled by evidence type:

1. **Product classification table.** Each developer product and pass, with its current shape (durable, consumable or timed), the evidence for that shape (`[code path:line]`), and the recommended shape with the one-sentence reason.
2. **Timed-boost specification.** Duration and ladder, stacking rule, time-bank cap, offline rule with the product-text wording, persistence location, timer UI, and the refresh prompt rule with its threshold and limits.
3. **Economy check for any multiplier.** The faucet, the cap on offline or active accrual, the sinks, and the compensation for pass owners.
4. **Risk list.** Each risk from section 9 that applies, with the signal to watch and the mitigation.
5. **Measurement plan.** The metrics from section 10, the comparison window, the A/B design if possible, and the explicit keep-or-revert rule.
6. **Questions for the developer.** The dashboard values in section 11 that Claude needs before it can conclude the change is safe.
7. **Code pointers.** A pointer to `11-luau-implementation.md` under TimedEffects for the implementation. No Luau code in the critique itself.

Keep the critique plain. Name the mechanism, state the evidence, and give the number or the signal. Do not say a product will "crush" its category, and do not repeat the speaker's claims as if they were verified.
