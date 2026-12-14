# Ethics, Policy and Kids

When to read this: before Claude proposes or writes any purchase prompt, shop behaviour, offer, timer, countdown, stock count, loot or random item, rewarded ad, or any monetization surface in a game whose audience may include children. Read it also when the developer asks for something that sounds like pressure, urgency, scarcity, or "make them buy". Read it before the critique, not after, because some findings are policy blockers rather than design advice.

Evidence labels used in this file: [code path:line] for something read from the repo, [user] for something the developer said, [dashboard] for a number from Creator Hub, [official doc] for Roblox documentation and policy, [press report] for a secondary or regulator-reported claim, [speaker anecdote] for a claim from the source talks, [inferred] for Claude's reasoning, and [illustrative] for a made-up example that shows a pattern without describing any real game.

## 1. What Claude can read and what to ask

From the repo, look for:

- **Random-outcome code.** Any roll that decides what a player receives after a Robux or currency purchase: weighted tables, egg or crate definitions, wheels, luck or enhancement modifiers. Record the weights and whether they are shown to the player. [code path:line]
- **Policy checks.** Calls to PolicyService:GetPolicyInfoForPlayerAsync and reads of the ArePaidRandomItemsRestricted field. If the repo has no such call and any random purchase exists, that is a blocker. [code path:line]
- **Prompt call sites.** Every call to MarketplaceService:PromptProductPurchase and MarketplaceService:PromptGamePassPurchase, and the event that triggers each one. A prompt fired on join, on a timer, in a loop, from a failed action, or from a touch on a pad is a candidate for review. [code path:line]
- **Shop-opening logic.** Anything that opens the shop or a purchase window automatically: after an error, after a count, after a death, or after a time has passed. Record the trigger and whether there is a cap. [code path:line]
- **Timers and countdowns.** Any UI text that counts down, shows "ends in", "hurry", "last chance", "expires", or "limited". Check whether the timer is computed from server time and whether it resets. [code path:line]
- **Stock and scarcity text.** Labels such as "only N left", "sold out soon", or "limited stock". Check whether a server-side count enforces the number. [code path:line]
- **Repeat-spender logic.** Any code or data that reads a player's purchase history to change prompt frequency, price, wording, or urgency. [code path:line]
- **Rewarded ads.** Whether the game uses Roblox's native rewarded video and the placement of each ad. [code path:line]
- **Analytics.** LogFunnelStepEvent and LogEconomyEvent calls that show the team is measuring purchase flows. Their absence is a finding when the team is making claims about conversion.

Ask the developer for:

- Audience age and platform mix, from the Creator Hub audience views. [dashboard]
- Any player complaints about prompts, timers, shop pop-ups, odds, or fairness. [user]
- Whether any random item is sold through Robux directly or indirectly, including boosts to odds. [user]
- Whether any campaign or advert targets children, and what it promises. [user]
- Any reports from Roblox about policy, moderation, or listing issues. [user]

If the developer cannot answer whether random items exist, treat the question as open and check the repo first.

## 2. Who is playing

Audience facts shape how careful the developer must be. The figures below are Roblox-reported, taken from the research notes for this skill, and should be verified against current Roblox published data before they are quoted to the developer. [press report]

- In the first quarter of 2026, age-checked users were about 36 percent under 13, about 38 percent aged 13 to 17, and about 26 percent 18 or over. The three shares sum to 100 percent.
- In the third quarter of 2026, the 18-and-over share of global age-checked daily active users was reported as about 29 percent.
- About 80 percent of usage is on mobile. [press report]

Consequences for Claude:

- A monetization design that works for adults is not automatically acceptable. A large share of the audience is under 13, and that share must be handled with the stricter rules in section 6.
- Do not assume a game's audience is adult because its genre is adult. Use the dashboard, not the genre.
- Do not assume the developer knows their age split. Ask for it, and say when the answer is an assumption.
- Mobile-first design matters for every prompt. A prompt that covers the screen on a phone is a bigger interruption than the same prompt on a desktop.

## 3. The rules Claude must check

Roblox's rules apply to every game regardless of how good the design is. The points below are the ones relevant to monetization. Verify the current wording in the Roblox policy pages before quoting it.

- **Paid random items.** Roblox requires that the odds of each outcome of a paid random item be shown before purchase, and that the percentages sum to 100 percent. This is in force worldwide in 2026. [official doc] [press report]
- **Policy restriction for paid random items.** Roblox exposes a per-player policy check that says whether paid random items are restricted for that player. The developer must respect it. [official doc]
- **Rules of Conduct on descriptions.** Roblox prohibits selling items with misleading or inaccurate descriptions, and prohibits misleading content or metadata used to drive engagement. [official doc]
- **Rewarded video.** Rewarded video ads are available to eligible creators. Third-party rewarded video implementations had to move to Roblox's native format by May 4, 2026, and are no longer permitted. [official doc]

The following are not explicit rules as found in the research, and Claude must not present them as Roblox rules:

- A general ban on "limited time" language. No official Roblox rule was found that bans it by name. Treat it as a risk, not a rule, and judge it by whether it is true. [inferred]
- A specific ban on fake countdowns. Same treatment: deceptive, and a misleading-description risk, but no named rule. [inferred]

Where a rule is unclear, say so, give the default (the conservative choice), and tell the developer to check with Roblox if the design is near the line.

## 4. Paid random items in detail

A paid random item is anything whose contents a player cannot choose before paying: a loot box, an egg, a wheel, a card pack, an enhancement that might fail, or a boost to the chance of getting something good. The rule applies whether the item is bought with Robux directly or indirectly, for example when a currency is bought with Robux and then spent on a random item. [official doc] [press report]

What Claude must check and require:

1. **Show the odds before purchase.** Each possible outcome must have a percentage shown to the player before they buy. The percentages must sum to 100 percent. Check the displayed numbers against the weights in the code. A display that says 1 percent for an item the code gives 5 percent of the time is a misleading description. [code path:line]
2. **Check rounding.** Rounded displayed percentages can sum to something other than 100. Choose a display precision that keeps the sum at 100, or show enough decimals to make it exact. Do not hide a rare outcome by rounding it to zero when it has a non-zero chance. [inferred]
3. **Check indirect paths.** If a boost, luck charm, or currency bought with Robux changes the odds, the odds shown must reflect the boost, or the boost must be shown with its effect. A boost that changes odds without telling the player is a hidden random item. [inferred]
4. **Check the policy check.** Read ArePaidRandomItemsRestricted for the player before offering any paid random item. If the check says restricted, do not offer the item to that player.
5. **Fail closed.** If the policy check errors, times out, or returns no answer, treat the player as restricted and do not offer the paid random item. Do not fail open. A failed check is not permission. [inferred]
6. **Check server authority.** The roll must happen on the server, and the displayed odds must match the server table. A client-side roll with a server-trusted result is an exploit risk, and cross-reference roblox-security in the dev skills. [inferred]
7. **Check the purchase flow.** The odds must be visible on the purchase screen, not only in a help page the player must find. A link to an odds page does not replace the on-screen odds. [inferred]

Claude's default when a paid random item exists and any of these checks is missing: list it as a blocker for the critique, explain the policy basis, and do not include it in any proposed change that makes the item more attractive. Fixing the odds display and the policy check is a precondition for any other monetization change to that item.

## 5. Misleading descriptions and engagement

The Rules of Conduct prohibit misleading descriptions. In practice this covers:

- Item names or descriptions that promise a benefit the item does not give.
- Prices that do not match what is charged, or that are hidden until after a purchase starts.
- Benefits that are described as permanent but expire, or described as timed when they are permanent.
- Stock counts, rarity labels, or "exclusive" labels that are not enforced.
- Metadata or titles that are used to attract players to an offer they will not get.

Engagement metadata is covered by the same spirit. A title, thumbnail, or description that promises one thing and delivers another, used to drive players to a purchase, is a risk under the misleading-content rule. Cross-reference roblox-market-fit for packaging, but note here that the packaging must match the monetization.

Claude's default: any text that describes a product must be checked against the code that grants it. Any difference is a finding.

## 6. Children, advertising and the CARU finding

A large share of the audience is under 13 (section 2). Advertising to children is a regulated area in several places, and the self-regulatory bodies that review children's advertising apply their own guidelines.

- In 2023 the Children's Advertising Review Unit (CARU), a US self-regulatory body, found that Roblox had violated its children's advertising guidelines. [press report] This is context. It does not set a developer rule, but it shows that advertising to under-13 audiences is a distinct category that a platform can be held to account for. [inferred]
- Developers who promote their own offers to children inside a game, through prompts, banners, timers or urgency, should use the stricter standard, not the adult standard. [inferred]

Rules for child-directed or child-heavy games:

- **No urgency language in prompts** that aims at under-13 players: no "last chance", "only now", "you will lose your progress", or "your friends are buying".
- **No purchase prompts that exploit fear of loss of a child's progress.** A prompt that threatens loss of a pet, a base, or a score to push a payment is a loss-aversion trap aimed at a player who may not understand the cost. [inferred]
- **No prompts that route a child to a parent-level decision without a clear step.** A purchase that a child can make on a parent's card through a prompt must be as clear as possible about what is being bought and who is paying.
- **No cross-promotion of a paid offer as a reward for a child's activity** unless the reward is clearly described and the paid offer is clearly separate.
- **Keep the free path complete.** A child who never buys must be able to finish the core content. See section 8.

The developer should apply these rules even if the audience is mixed. A mixed audience with a large under-13 share is a child audience for the purpose of prompts.

## 7. Why pressure costs retention

Ethics and retention point the same way here. Pressure is bad for players and bad for the game's numbers, and the evidence for the second claim is reasoning from established theory, not a Roblox statistic.

- **Self-Determination Theory** (Deci and Ryan) holds that intrinsic motivation depends on three needs: autonomy, competence and relatedness. Pressure and controlling prompts undermine autonomy. A player who feels pushed into a purchase enjoys the game less and returns less often. [inferred from established theory]
- **Loss aversion** (Kahneman and Tversky) means losses feel larger than equal gains. A prompt that frames a purchase as preventing a loss can sell, but it creates resentment when the player realises the loss was constructed. The short-term sale costs the long-term relationship.
- **Fogg Behavior Model** (B equals motivation times ability times prompt) says a purchase needs motivation, ability and a well-timed prompt. A prompt at the wrong moment, such as during a fight or on join, fails even if the motivation is there. The timing is the design lever, not the pressure.
- **Retention signals.** The discovery signals that Roblox lists as most important (PTR, first-play bounce, play days, playtime) are all damaged by pressure. Prompts on join and interruptions during play hurt bounce and playtime directly. Cross-reference roblox-first-minute and 10-measuring-monetization.md.

Speaker example [speaker anecdote]: the speaker reports that a community consensus he heard in-game said that opening the cash shop on the first failed purchase was "very annoying" and "can hurt your playtime". He then adopted a staged approach. This is the right instinct, but the cap and the close behaviour matter (section 10).

Claude's reply when the developer asks for pressure: explain the retention and trust cost with the same numbers the dashboard gives them. A pressure tactic that raises conversion while lowering playtime or D1 is a loss, and the developer must see both numbers before deciding.

## 8. Pay-to-not-suffer and deliberately worsening the free path

This is the most important dark pattern to recognise, because it looks like a legitimate product. The pattern is:

1. The game has a pain point that the player experiences as unfair or annoying.
2. The developer makes the free path worse, either on purpose or by leaving a known friction in place.
3. The developer then sells relief from the pain as a product.

The product itself may be fine. The problem is step 2. A game that deliberately removes the free way to avoid a pain, or slows the free path until it feels like a waiting room, and then sells the way out, is manufacturing demand. [inferred]

Speaker example, to be read carefully [speaker anecdote]: the game has a stealing mechanic (players can attack each other and take resources). AFK players were getting robbed. The developer added a free base-lock that works every 60 seconds and then a 24-hour lock product. The free lock is the honest step: it gives the player a way to protect themselves without paying. The paid 24-hour lock is a convenience. This is acceptable only if the free path remains fair and playable: the free lock must work well enough that a player who never pays can protect their base in normal play. If the developer later removes or weakens the free lock to push players to the paid one, the design becomes a dark pattern.

Rules:

- **Keep a free path that works.** For any pain the paid product solves, the free path must still solve it, at a fair cost in time or effort. Check the free path in the code and in a playtest.
- **Do not weaken the free path to sell relief.** A change that makes a free option slower, less reliable, or more punishing, while a paid option is launched at the same time, is a red flag. Record the free path before and after every change.
- **Do not create the pain artificially.** A stealing mechanic that the developer added only so they could sell protection is manufactured demand.
- **Check the free path's retention.** If the free path is much harder than the paid path, the D1 and session time numbers will show it. Watch them.

Claude's default: if the critique finds a paid relief product and a free path that is weaker than it was before the product was added, list it as a blocker, and propose restoring the free path before any change to the paid product.

## 9. Fake scarcity and fake countdowns

Scarcity and urgency can be honest. They become dishonest when the number or the time is not real.

Fake scarcity includes:

- A stock count such as "only 100 left" when the server does not enforce it, or when the count resets.
- "Limited" or "exclusive" on an item that is sold indefinitely at the same price.
- A stock number that is shown per server but is not enforced across all servers.

Fake countdowns include:

- A timer that resets when the player closes and reopens the shop.
- A "one hour left" label that is still shown after the hour has passed.
- A timer computed on the client that the player can change.
- A deadline that is extended after the timer runs out without telling the player.

Rules:

- **Enforce scarcity on the server.** A limited-stock product must have a server-side count across all servers, updated atomically, and checked before the grant. Display the count from that source. The count must not be a client number or a per-server number. [inferred] Cross-reference 06-limiteds-scarcity-and-status.md.
- **Show the real end date** for a time-limited offer, and compute the countdown from server time. Do not let a countdown reset because a player opens the shop again.
- **Do not extend a deadline silently.** If the offer is extended, say so.
- **Do not use a limited label for an item that is not limited.** This is a misleading description.
- **Honest scarcity works.** A genuinely limited item with a real stock count and a real end date is a legitimate design, and the speaker reports that limited items sold well for his game [speaker anecdote]. The speaker's own limits ("only 100 of these for sale") are only legitimate when they are true.

Correction to the source talk: the speaker treats artificial stock limits as a way to make players feel they must flex. A fake "only 100 left" count is deceptive. Keep the status appeal, drop the fake count. A real limit is the only version Claude should propose.

Claude's default: any countdown or stock count without server-side enforcement is a blocker, not a design choice. Propose the server-enforced version, or the label removed.

## 10. Interruptions: prompts on join, auto-opening shops and gameplay

Prompts and pop-ups interrupt the player. Most interruptions in a monetization system are timing problems, and timing is where most dark patterns start.

Never:

- **Fire a purchase prompt on join.** The first minute decides bounce and D1. A prompt that appears on join interrupts the first action and damages the discovery signals most affected by first-play experience. Cross-reference roblox-first-minute. [inferred]
- **Fire a purchase prompt during an active fight, a race, a mini-game, or any moment the player is in control of a timed action.** The prompt takes the player out of the action and reads as a penalty.
- **Fire prompts on a timer** without the player's action, unless the prompt is an opt-in offer the player asked to see.
- **Auto-open the shop on the first failed purchase.** The consensus the speaker reports is that this is annoying and hurts playtime [speaker anecdote]. A first failure should show the error and the amount missing. That is enough.
- **Auto-open the shop repeatedly** after failures, with no cap and no easy way to close it.
- **Trap the player in a window** with no clear close action, or with a close button that is hidden, too small, or disguised.
- **Use confirm-shaming** on the decline button. Text such as "No, I don't want to win" as a decline option is manipulative. [illustrative]

Acceptable patterns:

- **Show the error first.** "You need 500 more coins. You have 120." Then leave the player in control.
- **Offer the shop on a repeat failure, capped.** If the developer wants a hint after repeated failures, cap it to a small number per session, make it easy to dismiss, and remember the dismissal for the session.
- **Show the shop from a visible shop button** and from a physical point of interest the player walks to on their own. Cross-reference 04-purchase-pathways-and-placement.md.
- **Offer contextual upgrades at a natural pause.** At the end of a round, on a menu, or when the player is idle at a shop, a contextual offer is less intrusive.

On the speaker's cash example: he describes the sequence of a first error, a second error, and a third error that opens the cash shop, capped at "three or five times per play session, I think" [speaker anecdote]. The cap in his own description is uncertain. Claude's default is stricter: at most one automatic hint per session, dismissed for the session once closed, and never during active gameplay. If the developer wants a stronger version, ask for their evidence (the funnel data and the playtime change), and show the cost.

## 11. Hidden prices and currency obfuscation

A price is hidden when the player must start a purchase before they see what it costs. Currency obfuscation is when the game uses an abstract currency to hide the real cost, so a player cannot tell what a purchase costs in Robux.

Rules:

- **Show the price before the prompt.** The price in the shop must match the price in the prompt. Read the price at runtime (see 07-pricing-and-managed-pricing.md, section 11).
- **Show the real-currency equivalent where the game sells in its own currency.** If a currency pack costs Robux, the pack's Robux price must be visible next to the in-game amount. The player must be able to compare the cost of the currency with the price of the pack.
- **Do not make the price depend on a hidden multiplier.** A purchase that charges a different amount because of a random factor or a hidden surcharge is a misleading price.
- **Do not split a purchase so that the total cost is hidden.** A sequence of small purchases that adds up to more than the player expects is a fairness problem, and the total spend per session should be visible to the player if the game asks for many purchases.
- **Be careful with cash packs.** Section 6 of 07-pricing-and-managed-pricing.md explains why a cheap large pack damages the economy. The ethics issue is that the player cannot tell how much of their real money goes to how much game time.

Claude's default: any product whose price the player cannot see before a prompt is a blocker.

## 12. Targeting repeat spenders

The analytics dimensions Roblox exposes include active payer status and platform spender status. Those dimensions are for understanding the audience. They are not licences to escalate pressure.

Rules:

- **Do not escalate prompt frequency for players who have bought before.** More prompts, earlier prompts, shorter windows, or stronger wording directed at known spenders is an escalating pressure pattern. It is especially serious when the audience includes children.
- **Do not use spend history to raise prices for a player** unless the price rule is public and the same for every player in the same region. Hidden per-player price discrimination is a misleading price.
- **Do not use spend history to set urgency.** "Only you can get this" for a known spender is manipulation.
- **Offering relevant products to a known spender is fine**, if the offer is shown on the same terms as for others and the player can ignore it.
- **Check for it in the code.** Any branch that reads purchase history and changes a prompt, a price, a timer, or the wording is a finding.

The speaker's ladder (+10, +30, +100 speed) is a tiered product line, not per-player targeting. It is legitimate because the tiers are public. A top tier made visible only to players the data shows are big spenders, with stronger wording, is different. [inferred]

## 13. What is acceptable

Monetization is not dishonest by nature. The following are legitimate, and Claude should help the developer build them:

- **Clear value.** The product does what its name and description say, at a price shown before purchase, and the benefit is delivered reliably.
- **Honest timers.** A timed effect shows its real remaining time, computed on the server, and expires when it says it does.
- **Real limits.** A limited item with a real, server-enforced count and a real end date.
- **Capped contextual offers.** An offer shown at a natural pause, at most a small number of times per session, easy to close, and not during gameplay.
- **A complete free path.** Every pain that a paid product solves has a free way to handle it, at a fair cost in effort.
- **Opt-in rewards.** An offer to watch a rewarded ad in exchange for a benefit, where the player chooses to do it.
- **Public tiers.** A ladder whose tiers are the same for every player.
- **Shown odds.** A random item whose odds are shown, sum to 100, and match the server.

Claude's test for any proposed offer: would the developer be comfortable showing the exact prompt, timer, and price to the player, to a parent, and to Roblox's review? If not, the design is not acceptable.

## 14. Rewarded video: native format, opt-in, never forced

Rewarded video is an ad format where the player watches an ad in exchange for a benefit. Roblox's rules and the platform's own guidance set the conditions:

- **Native format only.** Since May 4, 2026, third-party rewarded video implementations are no longer permitted. The game must use Roblox's native rewarded video. [official doc]
- **Eligibility.** The research notes list the requirements as: age 13 or over, ID verification, a public game, and at least 2,000 unique visitors per month. The expansion to all eligible creators took effect February 18, 2026. Check the current requirements in Creator Hub before quoting them. [official doc]
- **Setup.** Rewarded video is enabled in Game Settings under Monetization. [official doc]
- **Roblox's optimization material.** Roblox publishes a rewarded video optimization playbook. Treat it as a source for placement and frequency guidance, not as a guarantee. [official doc]
- **Roblox's claim.** Roblox aspires to ads growing most creators' revenue by 5 to 10 percent. This is an aspiration, not a result. [press report]

Ethics rules for rewarded video:

- **Opt-in always.** The player chooses to watch. Never force an ad before a level, a reward, or a retry. Never make the free path depend on watching an ad.
- **Never block gameplay on an ad that the player did not ask for.**
- **Show the benefit before the ad.** The player must know what they receive before they commit.
- **Do not repeat the ad offer aggressively.** A repeat offer after a dismissal is pressure. Cap the offer and remember the dismissal.
- **Do not reward the ad with a benefit that unbalances the economy.** Cross-reference 05-economy-safety.md.
- **Check the audience.** Ads are a larger concern when the audience includes children. Apply section 6.

Claude's default: a rewarded ad placed on the critical path of progression is a forced ad. List it as a finding and propose an opt-in placement.

## 15. Where designers disagree

- **Whether dark patterns are a short-term tactic that works.** Some developers argue that aggressive prompts raise revenue and that the audience accepts them. The evidence Claude can offer is the dashboard: compare revenue with playtime, D1, D7 and complaints. Do not decide for the developer. State the trade-off and show the numbers.
- **Whether friction is always bad.** A small friction can be a deliberate choice, such as a confirm step before an expensive purchase. That is good design. A friction that exists only to slow the free path is not.
- **Whether urgency is always manipulation.** A real end date is honest. A fake one is not. The question is whether the urgency is true.
- **Whether targeting spenders is fair.** Public tiers are fair. Hidden escalation is not. The line is whether the same offer and price are shown to everyone in the same position.

Default: when in doubt, choose the option that keeps the free path complete, shows the price before purchase, and never interrupts the first minute or active gameplay.

## 16. How Claude responds when a developer asks for a dark pattern

When the developer asks for a pattern from this file, Claude must not silently do it, and must not lecture. Respond in this order:

1. **Refuse the specific part.** Say which part is a dark pattern and that Claude will not build it. Name the pattern in plain words. Example: "A countdown that resets when the shop reopens is a fake timer, and I will not build it."
2. **Explain the cost.** Give three costs in plain terms: the policy risk (misleading description or unpaid-random-item rules), the trust cost (players and parents notice and post about it), and the retention cost (lower playtime, D1 and session time). Use the dashboard numbers if they are available.
3. **Offer the honest alternative.** Give a concrete replacement that serves the same goal. For example, a real server-enforced limit with a real end date, a capped contextual offer instead of an auto-opening shop, or a free path that works alongside the paid product.
4. **Continue with the rest of the work.** Do not refuse the whole task because one part is a dark pattern. Build the honest parts.
5. **Record the refusal in the critique.** List the requested pattern as a finding, with the reason and the alternative.

Do not write the dark pattern as a draft "for review" either. A draft is still the pattern.

If the developer insists after the explanation, Claude does not build the pattern. The developer can make the change themselves, and Claude's critique will state that the design carries the risks listed.

Tone for the response: direct, not preachy. No moralising. One paragraph on the cost is enough.

## 17. Common mistakes

- Treating the fact that a pattern is common in Roblox games as proof that it is acceptable.
- Treating the speaker's examples as rules rather than one team's experience.
- Assuming a game is adult because its genre is adult.
- Showing odds that do not match the server table.
- Rounding odds so that the displayed percentages sum to something other than 100.
- Failing open on the paid-random-item policy check.
- Displaying a stock count that is not enforced across servers.
- Resetting a countdown on shop open.
- Firing a purchase prompt on join.
- Auto-opening the shop on the first failed purchase.
- Removing or weakening the free path while launching a paid relief product.
- Showing a rewarded ad on the critical path of progression.
- Escalating prompts for known spenders.
- Writing a price in the UI that is not the price charged.
- Quoting the CARU finding as a Roblox rule for every developer.
- Treating the 18-and-over share as the audience for prompt design.

## 18. Output Claude should produce

When this file is applied, the critique must contain:

1. **A policy status block.** Whether paid random items exist (directly or indirectly), whether the odds are shown and sum to 100, whether the policy check exists and fails closed, and whether rewarded video uses the native format and is opt-in. Each item is labelled with its evidence.
2. **An audience block.** The age split and platform mix from the dashboard, or a clear note that they are unknown and assumed. Label assumptions.
3. **A dark-pattern inventory.** Every instance found in the repo or described by the developer, listed by pattern name from sections 8 to 12 and 10, with the file and line, the trigger, the player impact, and the severity (blocker, serious, or review).
4. **A blocker list.** Any unpaid random item with a failed policy check, any misleading description, any unenforced scarcity, any price that is not the price charged, and any child-directed urgency. Blockers come before any other change in the plan.
5. **A free-path check.** For each paid relief product, the free path that solves the same pain, its cost, and whether it was weakened.
6. **An honest-alternative list.** For each dark pattern, the honest replacement from section 13.
7. **A refusal record.** Any request from the developer for a dark pattern, the refusal, the reason, and the alternative offered.
8. **A numbered change plan** where each change names the pattern or rule it addresses, the evidence, the guardrail metric from 10-measuring-monetization.md, and whether it is a code change, a dashboard setting, or a policy action. Do not write Luau in the critique; see 11-luau-implementation.md once the developer approves.
9. **Questions for the developer** about the audience, the policy status, the random items, the timers, and the stock counts that the repo cannot answer.
