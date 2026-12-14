# Monetization Fundamentals

When to read this: before analyzing any Roblox game's revenue, before recommending a monetization lever, before reading the Monetization dashboard, and before explaining to a developer why a product is or is not working. Read it with `02-pain-point-product-design.md` (why people pay), `03-consumables-and-spend-days.md` (repeat purchases), and `10-measuring-monetization.md` (how to measure a change). For code, use `11-luau-implementation.md`. This file contains no Luau.

## 1. How to use this file

- Read the revenue map (section 2) before proposing any product or pass. Know which lever fits the job.
- Read the metrics (section 3) before drawing a conclusion from revenue. Revenue alone hides almost everything useful.
- Read the retention link (section 5) before proposing any change that touches the player's first session, playtime, or the core loop. Monetization that shrinks the audience is a loss even when it raises revenue.
- Read the speaker-anecdote section (section 7) with care. The speaker's revenue and CCU figures are anecdotes from one game. Use the method, not the numbers.
- Label every claim you make about the game with its evidence source. Section 9 defines the labels.

## 2. The revenue map

Roblox gives a developer several separate ways to earn. Each one sells something different, is paid differently, and fits a different job. Before proposing a lever, check which one matches the thing being sold.

| Lever | What it sells | Repeatable by one player? | Currency the player pays in | Best fit | Main risk |
|---|---|---|---|---|---|
| Game pass | A permanent privilege or perk, bought once | No (one-time) | Robux | Permanent perks: a VIP area, a permanent utility, a cosmetic that never expires | Once bought, demand ends. Wrong for anything that is used up. |
| Developer product | A repeatable item: currency, a timed boost, a consumable, a reset | Yes | Robux | Consumables, currency packs, timed boosts, respawns, a 24-hour protection | Needs a correct receipt handler. Can break the economy if priced or sized badly. |
| Subscription in the experience | Ongoing access or a recurring bundle of perks | Monthly, while active | Robux or local currency | Ongoing value the player gets every period | Must deliver value every period, or it churns. |
| Rewarded video ad | A free reward in exchange for watching an ad | Yes | Ad revenue, not a player payment | Optional, free-to-play reward loops | Eligibility limits, pacing, and reward size can break the loop. |
| Paid private server | Access to a private instance | Per server | Robux | Friend groups, communities, private play | Splits the population. Not a replacement for public-server monetization. |
| Creator Rewards | Roblox pays the creator for engagement and audience growth | Not a player purchase | Roblox pays the creator | Revenue that exists outside player spend | Not a product. Do not design a player-facing product around it. |
| Roblox Plus effects | A user-level Roblox subscription that discounts Robux spent on in-game items | Not a player purchase | Roblox | Affects purchasing power of subscribers | Changes player behavior in ways you do not control. Check the current terms before quoting figures. |
| Dev products sold on the experience details page | The same developer product, sold outside the game before the player joins | Yes | Robux | Pre-join purchases | Receipt is processed when the player next joins. Product health problems hide the product outside the game. |
| Paid random items | A random outcome for Robux (boxes, eggs, wheels, luck boosts) | Yes | Robux | Games where variance is a core part of the fun | Strict disclosure and policy rules. See `08-ethics-policy-and-kids.md`. |

### 2.1 Game passes

- Use a pass for a permanent, non-consumable privilege. Examples: a permanent extra inventory slot, a permanent VIP area, a permanent cosmetic that never goes away.
- Do not use a pass for anything the player uses up or wants again tomorrow. The Roblox developer documentation, as summarized in the research notes, points developers to developer products for items bought multiple times: potions, temporary power-ups, and in-game currency.
- Passes do not need the purchase-receipt handling that developer products need, because the grant is a permanent flag. That is why many developers default to passes. Treat the convenience as the wrong reason to choose one. Choose by whether the thing is permanent.
- A pass must be listed to appear outside the game. A pass that is not listed is still usable in the game but does not appear on the details page.
- Passes can be sold at regional prices. Regional pricing for passes launched in April 2025 (per the research notes). Confirm current behavior in Creator Hub before you write it into a plan.
- Anti-pattern: a pass that gives a time-limited advantage (2x earnings for 24 hours). This is the classic mistake the speaker describes. A permanent pass for a temporary effect caps repeat spend. See `03-consumables-and-spend-days.md`.

### 2.2 Developer products

- Use a developer product for anything a player can buy more than once: a currency pack, a timed boost, a consumable reset, a protection that lasts a fixed time.
- A developer product is granted through a receipt callback on the server. The receipt handler is the most failure-prone part of monetization. Check it first when auditing any game. Implementation detail belongs in `11-luau-implementation.md`.
- Before prompting a purchase, check that the product is still for sale. Do not show a buy button for a product you cannot sell.
- Roblox checks receipt implementation on an ongoing basis. If it detects a problem with a listed developer product, a banner can appear in Creator Hub under Monetization, Shop, with a link to a report. Affected products stop showing on surfaces outside the game, such as the experience details page, until the developer fixes the handler, publishes, and marks it as fixed. Inside the game, nothing changes. This matters: a developer may believe their store is fine because it still works in-game, while the outside storefront has quietly lost its products.
- The most common cause described by developers in community posts (not an official rule): the receipt arrives when the player joins, before their data has loaded, and the handler grants nothing and then reports a failure. The correct behavior is to return the not-processed-yet decision until data is ready. This does not refund anything; it asks Roblox to retry later. Treat any handler that grants before data is loaded as a defect to fix before anything else.
- A developer product sold on the experience details page is processed the next time the player joins a server. Plan for the delay. A player who buys from the details page and then sees nothing will assume the purchase failed.
- Price a developer product in a way that holds up under price changes. Read the price from Roblox at runtime rather than hard-coding the text. This supports price testing (`07-pricing-and-managed-pricing.md`).

### 2.3 Subscriptions in the experience

- Subscriptions inside an experience can now be bought with Robux as well as local currency, per the research notes. The minimum Robux price is 49 Robux, regional pricing applies, and the price is uniform across platforms.
- Roblox has posted a claim that creators who add subscriptions see about a 7 percent revenue increase. This is Roblox's own claim, not an independent result. Label it that way in any plan.
- A subscription fits when there is continuing value every period: a daily bundle, a monthly progression boost, an ongoing service. It does not fit a one-off reward.
- A subscription with no value delivered between renewals is a churn machine. Each renewal is a decision the player reviews. If the player cannot name what they got last month, the subscription will end.
- Ask the developer: what does a subscriber get on day 1, on day 15, on day 29? If the answer is "nothing new after the first time", the subscription is a pass in disguise and should be priced and designed like one.

### 2.4 Rewarded video ads

- Rewarded video is a player-chosen ad in exchange for a reward. It is not a payment. It fits free-to-play loops where a reward is optional and the player decides.
- The research notes record these facts. Check them before relying on them:
  - Rewarded video was expanded to all ads-eligible creators on February 18, 2026. The stated eligibility is: aged 13 or older, ID-verified, a public experience, and at least 2,000 unique visitors per month.
  - Enable it in Game Settings under Monetization.
  - Third-party rewarded video implementations had to migrate to Roblox's native format by May 4, 2026. Non-native rewarded video is no longer permitted. Do not propose a third-party ad SDK for rewarded video.
  - Roblox publishes a "Rewarded Video Optimization Playbook" covering opt-in rate, repeat usage, and earnings. Read it before tuning placement.
- Roblox states an aspiration that ads can grow most creators' revenue by 5 to 10 percent. This is an aspiration, not a guarantee. Do not promise it.
- Rewarded video design risks:
  - A reward that makes the ad skippable in spirit (a reward so large the player must watch) turns an optional choice into pressure. Keep the reward a convenience, not a gate on the core loop.
  - An ad placed in the middle of the core loop interrupts play days and playtime. Place it at a natural pause: the end of a round, a respawn, a moment the player already waits.
  - Ad frequency that the player cannot see or control costs trust and playtime. Make the choice explicit.
- When the game has rewarded video, ask for the opt-in rate and repeat-usage numbers. Without them, you cannot tell whether the placement works.

### 2.5 Paid private servers

- A player can pay to own a private server. This fits friend groups, communities, roleplay groups, and players who want to play without strangers.
- The main risk is a split population. A private server holds fewer players than a public server. If a large share of your players move to private servers, your public servers may thin out, and the thin public experience drives players away. Check the public concurrency per server after the feature launches.
- Roblox's Plus program, described in section 2.6, mentions paid private server time as a creator payment source. Treat the details as press-reported until you check Roblox's current documentation.

### 2.6 Creator Rewards and Roblox Plus

These are two Roblox-run programs that change the context of monetization. Neither is a product you sell to your player. Do not design a player-facing product around them.

- Creator Rewards (launched July 2025, per the research notes) replaced the earlier engagement-based payouts and creator affiliate program. Its components include:
  - Daily Engagement: a stated 5 Robux per day when the experience is one of the first three that an Active Spender plays for 10 or more minutes that day. Check the current terms before quoting.
  - Audience Expansion: rewards for bringing new or reactivated users. Requires ID verification and a DevEx-eligible account.
  - Inauthentic activity is discounted or penalized. Do not design any mechanic that encourages players to inflate engagement, and do not recommend any tactic that could look like that.
- Roblox Plus (launched April 30, 2026, per the research notes) is a user-level subscription at $4.99 per month. It gives subscribers a 10 percent discount on Robux spent on in-game items, rising to 20 percent from the third consecutive month. Roblox covers the discount, and the creator's earnings per item are unchanged, according to the research notes. Creators are also paid for Plus subscribers' 60 or more minutes in paid private servers, up to 100 Robux per subscriber. The research notes mark these details as press-reported. Verify them in the docs before stating them to a developer.
- Plus can change how a player's Robux goes further in your game. It does not change your price. A developer who sees rising Robux spend from subscribers should check whether the cause is price, placement, or the discount.

### 2.7 Selling dev products outside the game

- A developer product can be sold on the experience details page. The purchase is then processed when the player next joins a server.
- This is a real purchase funnel. It can bring in a player who has not yet joined. But the receipt only grants when the handler runs in a server with the player's data loaded. Any receipt-handler defect hits this path too.
- Check that the product appears on the details page. If it does not, check the product-health banner described in section 2.2.

### 2.8 DevEx: what a Robux earned is worth

DevEx is Roblox's program for converting Robux a creator earns into US dollars. The rates below come from the research notes. Check the current DevEx page before quoting any number to a developer.

- Standard rate: $0.0038 per earned Robux, effective September 5, 2025. The earlier rate was $0.0035 per Robux.
- US 18+ qualifying rate: raised 42 percent, effective June 8, 2026. It applies to passes, Robux subscriptions, select in-game items, and private servers, according to the research notes. Third-party sites cite a figure near $0.0054 per Robux. The official page confirms the rate exists. Read the exact figure from the official page. Do not copy the third-party number into a plan.
- A creator's share of each sale is not stated here. Do not quote a percentage. Read the creator's own DevEx data.

How this changes analysis:

- Work in Robux, not dollars. The Monetization dashboard reports Robux. Dollar figures depend on the DevEx rate in effect at the time, and the rate has changed. If you compare two months, one of which was before the rate change, a dollar comparison will show a difference that is not real.
- Know the audience's age mix before quoting a dollar rate. The 18+ qualifying rate applies only to qualifying US users, so a dollar estimate for an audience that is mostly under 13 will differ from a flat calculation.
- The speaker's run-rate figures (section 7) are dollar figures. Do not convert them to Robux without knowing which rate the speaker used.

## 3. Core metrics and formulas

Use these definitions when the developer reads you a number from the Monetization overview. Check the dashboard's own definitions before assuming, because definitions can change.

| Metric | Formula | What it tells you | What it does not tell you |
|---|---|---|---|
| Revenue | Total Robux (or dollars at a stated rate) earned in the period | The size of the business | Which players, or why |
| Paying users | Unique users who made a purchase in the period (the dashboard counts DAU who purchased) | How many people are paying | How much each paid |
| Conversion | Paying users divided by DAU | The share of the audience that pays | Whether the paying players are many or few in spend |
| ARPPU | Revenue divided by paying users | How much a paying player spends on average | Whether the spend is spread across many buyers or a few |
| ARPDAU | Revenue divided by DAU | Revenue per active player, across everyone | Whether it came from many small payers or a few large ones |
| Spend days | The average number of unique days users spend Robux in the experience, over the window | Whether players come back to buy, not just once | Whether the purchases were good for the game |
| Robux spent per user | Robux spent divided by users, over the window | Depth of spend per player | Retention or playtime |

Identities you can use to check a developer's numbers:

- Revenue = DAU × ARPDAU.
- ARPDAU = conversion × ARPPU, when paying users are counted in the same period as DAU. Use this to check that the numbers the developer gives you agree with each other. If they do not, one of the numbers came from a different window or a different filter.
- Revenue = DAU × conversion × ARPPU. This is the form to use when you explain the business to the developer, because each factor is a separate lever.

How to read the numbers together:

- **High ARPPU, low ARPDAU.** Revenue comes from a small share of the players who pay a lot. The business depends on a few high spenders. The risk is that losing a few of them removes much of the revenue. Recommend the segment work in section 4, and do not recommend more high-price products until you know who is buying them.
- **Low conversion, healthy ARPPU.** The people who pay, pay well, but almost nobody pays. The problem is the number of buyers, not the price. Look for a missing must-have product, a missing purchase pathway (see `04-purchase-pathways-and-placement.md`), or a first purchase that is too expensive to try.
- **High conversion, low ARPPU.** Many people buy, but each buys little. The likely fix is a higher-value tier, a better bundle, or a product that fits a stronger pain. Test a higher tier before you add more cheap items.
- **Revenue up, DAU down.** Revenue grew by squeezing existing players. This is the most common hidden failure. Check the retention and playtime signals in section 5 before calling the change a success.
- **Revenue flat, spend days up.** Players are coming back to buy, which is good. Confirm that play days and playtime did not drop. Spend days alone is not a success signal.
- **Revenue up, playtime down.** The change is likely pulling spend out of players who now leave earlier. Treat this as a warning, not a win, until the trend is clear over several weeks.

Rules:

- Always pull revenue, paying users, conversion, ARPPU, and ARPDAU together. A single number can rise while the business gets weaker.
- Always compare the same window. A 7-day view and a 28-day view can tell different stories, especially after a launch.
- Recent data takes time to settle. Dashboards generally update within about 24 hours. New games can take longer. The speaker reports that for a new game, data was sometimes up to three days behind early in launch. Do not judge a change from its first day.

## 4. Player segments

Segment the players before you judge a product. A product that works for one segment can harm another. The industry uses the word "whales" for the highest-spending players. That is slang and the speaker uses it. You can use it with the developer, but in a written plan prefer the plain segment names below and mention the slang once in parentheses if it helps the developer.

| Segment | Who they are | What they need | What to watch |
|---|---|---|---|
| Non-payers | Play and never buy | A fair free path and a reason to stay | Their playtime and play days are the top of the funnel. Damaging their experience shrinks Home signals. |
| First-time payers | Bought once, in the period | A low-risk first purchase and a clear next step | Whether the first purchase leads to a second one. Conversion depends on this group. |
| Repeat payers | Bought more than once | A reason to keep buying: consumables, tiers, bundles | Spend days and Robux spent per user. Repeat payers are where recurring revenue comes from. |
| High spenders | Top share of spend, often a small count | Premium tiers, status, exclusivity that is real | Concentration risk. If a few players drive most of the revenue, losing them hurts. |

How to segment with the data you can get:

- Use the Monetization dashboard's newer dimensions where available. The research notes list active payer status, first-played cohort, and platform spender status. Confirm the exact names in your version of the dashboard.
- Use the funnel and economy events the game logs (section 9). A developer who logs purchase flow steps can see where first-time payers drop out.
- Ask the developer for an approximate split: how much revenue comes from the top few percent of paying players. Do not invent a split. If the developer cannot give it, say so in the plan and list it as a question.

Rules:

- Never design a product that only works by taking spend from one segment in a way that harms its experience. A price aimed at high spenders should not make the free path worse for everyone else.
- Design the first purchase for first-time payers. A high-priced first offer loses the group that converts most easily into repeat buyers.
- Design some product for repeat payers. Repeat spend is what keeps spend days and ARPDAU up over time.
- Check the effect on non-payers. Non-payers are not a waste. They are the audience that makes the game visible, feeds the Home signals, and makes the game worth buying in.

## 5. Monetization and retention are one system

The simplest model of a game's revenue is:

- Revenue = players × conversion × spend per paying player.

Each factor depends on the others:

- **Players.** Players come from discovery and stay because of the game's fun. Monetization that makes the first session worse reduces the number of players who reach the second session, and the revenue formula shrinks at the top.
- **Conversion.** Conversion depends on players who have a reason to buy. A player who never reaches the point where a product matters will not convert.
- **Spend.** Spend per paying player depends on how often the player returns, how deep the progression goes, and what product fits the pain.

The Home Recommended-for-You signals reward play first. The research notes, drawn from Roblox's discovery docs, rank the most important signals as:

- Pass-through rate (PTR).
- First-play bounce.
- Play days.
- Playtime.

Also important, but not in the top group:

- Intentional co-play days.
- Qualified play sessions.
- Spend days.
- Robux spent per user.

The weights are not published. The top group concerns play. Monetization signals are real but are not the top group. This ordering has a direct consequence:

- A product that hurts the first-play experience (for example, a purchase prompt in the first minute, see `roblox-first-minute`) can lower first-play bounce. A lower first-play bounce reduces how often the game is recommended. Fewer recommendations means fewer players at the top of the funnel.
- A product that lowers playtime reduces the signal that the game is worth recommending. A product that raises spend days but lowers play days is a net loss on the signals that drive discovery.

Hypothetical illustration (not data from any game):

- Suppose a game has 10,000 daily active players, 3 percent conversion, and an ARPPU of 500 Robux. Revenue is 10,000 × 0.03 × 500 = 150,000 Robux per day.
- A change that adds a new purchase prompt in the first minute cuts daily active players by 10 percent to 9,000, and conversion stays at 3 percent. Revenue is now 9,000 × 0.03 × 500 = 135,000 Robux. The change lost revenue even though conversion and ARPPU did not move.
- If the same change also raised conversion to 4 percent, revenue would be 9,000 × 0.04 × 500 = 180,000 Robux. Both results depend on the real effect on conversion. Measure it. Do not assume it.

Rules:

- Before you approve or propose any monetization change, state the predicted effect on players, conversion, and spend separately. Ask which of the three you expect to move and why.
- After any change, check the retention and playtime signals alongside revenue. Use the windows the dashboard reports: D1, D2 to D7, and D8 to D28 (the windows moved from 7 to 28 days in June 2026, per the research notes).
- Name the trade-off plainly when it exists. A product that raises revenue while lowering D1 is a trade, and the developer should decide it knowingly.
- Never tell a developer that a product is a success based only on the revenue it generated. Ask what else moved.

## 6. Why a top-seller can be a false signal

Before a developer changes pricing or product design based on sales, check whether the sales ranking tells you what they think it does.

- A ranking shows which product sold the most Robux or units. It does not show whether the product created new buyers, or whether players who would have bought something else now bought the top item instead.
- Substitution: when a new, cheaper option appears, it can take buyers from an existing product. The new option can sit at the top of the ranking while total revenue barely moves.
- Saturation: the buyers who most want a product buy it first. Sales then fall. A product that topped the list for a short time may have spent its most eager buyers.
- Novelty: a new product gets attention from players who look at the store. That attention fades.
- Survivorship: a developer who remembers only the products that worked will overestimate how reliably new products work. Check the full list of products that did not sell, if the developer has it.

Rules:

- Look at the ranking, then at revenue per product over time, then at total revenue and paying users. A product that rises in the ranking while total revenue stays flat has moved spend, not created it.
- Compare the product's sales with the same product's sales over several weeks. A spike after launch is not a trend.
- Check whether a new product affects the sales of an older one. Ask for product-level revenue across the same windows.

## 7. Speaker anecdotes and the speed ladder

The skill draws on two talks by a Roblox producer and investor who partners with developers. Their figures are speaker anecdotes. They are unverified. Use the method and the reasoning. Do not treat the numbers as benchmarks.

Label every anecdote as `[speaker anecdote]` when you cite it.

### 7.1 Start with the top products by sales

The speaker's first step is simple: open the top products, sort by sales, descending, and ask what the best seller is. In the speaker's game, the best seller was a speed boost of +10. The simple next move was to add +30 and a more expensive +100 for the highest spenders.

This first step is good practice for a reason. It shows what players already want. But the speaker's own result shows the limits:

- The +30 tier became the best seller, "for a hot minute" [speaker anecdote]. The speaker did not claim it stayed on top.
- The ranking alone cannot show whether the +30 tier brought in new buyers or moved buyers from +10.

Claude's job when a developer gives this method:

- Confirm the method is a starting point, not a conclusion.
- Ask for product revenue over time, not just the ranking.
- Ask for paying users per product, so you can see whether the number of buyers grew or the same buyers switched tiers.
- Ask whether the tiers were priced so the higher one makes the lower one look like a good deal. (This is anchoring, described below.)

### 7.2 The +10 to +30 to +100 ladder: why it may have worked for a while

Three mechanisms explain why adding tiers can lift a best seller for a short time. Name them when you analyze the ladder. Do not claim any one of them is the cause without the data.

- **Novelty.** The store changed. Players who had not looked at the speed product for a while now look at it. This attention boosts sales for a period and then fades.
- **Anchoring.** When the top tier costs more, the middle tier looks reasonable by comparison. This is the decoy effect in the pricing literature (Dan Ariely's work on relative pricing popularized it). A +100 tier can make +30 look like a bargain even when the player would have bought +10 anyway. This explains why +30 became the best seller. It does not prove that +30 created new revenue.
- **Spend shifting.** Players who already wanted speed now choose a bigger tier. The total spent on speed may rise, or may not. The +30 bestseller can be a shift of demand from +10 to +30 with little net new money. This is the most important risk to check, and the one the speaker does not address.

What Claude should conclude from the ladder:

- The ladder is a valid pricing test, but the speaker's evidence is a ranking change over a short window. A ranking change is not a revenue change.
- The +10 tier is probably a cheaper entry point. Removing it could push some players out of purchasing at all. Check the first-time payer share before removing a tier.
- The +100 tier is a high-spender tier. Its value depends on how many high spenders there are. Ask for the paying-user count on the +100 tier before recommending more high tiers.
- Test the ladder with a holdout or a timed experiment when possible (`09-experiment-loop-and-guardrails.md`). Compare total speed-product revenue and paying users between the old and new ladders.

### 7.3 Corrections to the speaker's claims

Keep the useful insight, and correct these points when you repeat them:

- The speaker says consumables "pump" the "7-day spend days per user" stat. Two corrections. The window is now 28 days, not 7, since the June 2026 change (per the research notes). And spend days is in Roblox's important group of Home signals, not the most important group, which is PTR, first-play bounce, play days, and playtime. A consumable that raises spend days but lowers play days is not a win on the signals that matter most.
- The speaker says every new consumable that solves a big friction point becomes a best seller. This is survivorship from one team's games. Test each product. Do not assume the next one will sell.
- The speaker's claim that a 2x-earnings pass should be a consumable is a reasonable hypothesis to test, not a rule. The competitor the speaker names is one data point, and the speaker's own inference that the competitor's 2x product is its best seller is unverified.

### 7.4 Why it is still useful

- Tiered pricing is a real tool. Offering a cheap, a middle, and an expensive version of the same item is common in games that sell progression.
- Where there is one best seller, the developer probably has a demand signal that can be tested further.
- The ladder makes the cheap option more attractive by contrast. If the developer finds the middle tier sells best, that is a useful result to test again.

## 8. What to ask the developer for

When analyzing a game, ask for these items before you draw conclusions. Ask for the window as well as the figure. Prefer the most recent 28 days, and the period before and after any change.

Monetization data:

- Revenue (Robux), by day and for the window.
- Paying users, DAU, conversion, ARPPU, ARPDAU, for the same windows.
- Spend days and Robux spent per user, for the windows the dashboard reports.
- Top products by sales, with revenue and paying users for each. Ask for the list over time.
- Product type for each item: game pass, developer product, subscription.
- Revenue by platform and by region, if available. Regional pricing changes the picture.
- The date of every monetization change: a new product, a price change, a new placement, a purchase prompt, an ad change.

Retention and engagement data:

- D1, D2 to D7, and D8 to D28 retention, if the dashboard shows them.
- Playtime and play days per user.
- Session length and sessions per user.
- First-play bounce and PTR, and the Home Recommended-for-You numbers, if the developer can see them.
- DAU and CCU trends over the same windows.

Player-experience data:

- Audience feedback complaints and common themes. Ask for the actual comments.
- Notes from playtesting, including what new players did in their first session.
- Any funnel data the game logs, such as the purchase flow steps. See section 9.

Economy data:

- Currency sources and sinks, and the balance of currency in the economy. Use `roblox-core-loop` for the full economy review. Monetization that grants currency changes the economy, so ask for the economy events too.

Developer setup:

- The product and pass list in the experience, including the handler code location. You can read the handler from the repo (section 10).
- Price levels and whether managed pricing is on. See `07-pricing-and-managed-pricing.md`.

Ask in this order. Start with the revenue and paying-user numbers, then the retention and playtime signals, then the feedback, then the code. A developer who gives you revenue but not retention has given you a partial picture.

## 9. Evidence labels and where each source lives

Use these labels in every critique and plan. Put the label next to the claim.

| Label | Meaning | Example |
|---|---|---|
| `[code path:line]` | You read it in the repo. Give the path and line. | `[src/server/Shop.server.lua:42]` (illustrative path) |
| `[user]` | The developer told you. Treat it as their claim until the data confirms it. | `[user]` "Conversions dropped after the update." |
| `[dashboard]` | A number the developer read from Creator Hub, with the window. | `[dashboard 28d]` Revenue 120,000 Robux. |
| `[inferred]` | Your reasoning from other evidence. State the inputs. | `[inferred]` Low conversion likely comes from no must-have product. |
| `[speaker anecdote]` | A claim from one of the source talks. Unverified. | `[speaker anecdote]` +30 became the best seller. |
| `[press]` or `[Roblox claim]` | A figure from Roblox's own posts or press. Check the source. | `[Roblox claim]` Subscriptions see about 7 percent more revenue. |

What the repo can show you (read before asking):

- The product IDs and any product tables.
- The receipt handler (`MarketplaceService.ProcessReceipt`). Check: is it server-side, does it grant idempotently, does it wait for data, and what does it return when it cannot grant.
- Prompt call sites: `MarketplaceService:PromptProductPurchase` and `MarketplaceService:PromptGamePassPurchase`. Check which surfaces call them, and whether a product is checked for sale before the prompt.
- Pass ownership checks: `MarketplaceService:UserOwnsGamePassAsync`. Check where pass benefits are granted, and whether they are checked on the server.
- Shop UI and purchase prompts, including where prompts appear (first minute, after a failed purchase, at a pad).
- Prices and currency grants, and whether the price is read at runtime.
- `AnalyticsService:LogEconomyEvent` calls, to see whether purchases and grants are logged. Check the transaction types used.
- `AnalyticsService:LogFunnelStepEvent` and `LogCustomEvent` calls, to see whether the purchase funnel is tracked.
- `PolicyService` checks, especially for paid random items and for regional restrictions.

What you cannot read from the repo, and must ask for:

- Revenue, paying users, conversion, ARPPU, ARPDAU, spend days, Robux per user.
- Retention, playtime, bounce, PTR, play days.
- Audience feedback.
- Actual price tests and their results.
- Which product is the top seller, and the trend.

Read the code first. Use the code to form questions for the developer. Do not ask the developer for information the repo already shows.

## 10. Common mistakes

- **Judging a product by its revenue alone.** Revenue can rise while playtime falls and the funnel shrinks. Always check the retention and playtime signals.
- **Using a pass for a consumable.** A permanent pass for an item the player uses up caps repeat spend. Use a developer product.
- **Ignoring receipt health.** A handler that grants before data loads, or never returns the not-processed-yet decision, loses purchases silently. Check the handler first.
- **Reading the ranking as a revenue change.** A ranking shift can be spend moving between products. Check revenue and paying users per product.
- **Quoting the speaker's numbers as benchmarks.** The speaker's CCU, revenue, and percentage claims are anecdotes from one game. Do not use them as targets.
- **Quoting a dollar figure without the rate.** Work in Robux. Check the DevEx rate in effect for the window.
- **Designing around Creator Rewards or Roblox Plus.** These are Roblox programs, not products. Do not build player-facing mechanics that depend on them, and do not encourage inflated engagement.
- **Trusting "spend days" as the headline.** The research notes place spend days in the important group, not the most important group. Play days, playtime, PTR, and first-play bounce come first.
- **Assuming the first day tells you the answer.** Data takes time to settle. Judge over a full window.
- **Missing the segment.** A revenue total hides whether the buyers are many or few, and whether the change helped new payers or only the top spenders.

## 11. Output Claude should produce

When applying this file to a game, the critique and plan should contain:

1. A one-paragraph summary of the monetization model: which levers the game uses, which fit the core job, and which do not.
2. A table of each revenue lever in use, with its type (pass, developer product, subscription, ad, private server), the evidence label, and any risk found.
3. A metrics block with revenue, paying users, conversion, ARPPU, and ARPDAU for the stated window, plus spend days and Robux spent per user. Note which numbers are missing, and why that matters.
4. A diagnosis from the combination of metrics (section 3), with each conclusion labeled by evidence.
5. A retention and playtime check: D1, D2 to D7, D8 to D28, playtime, play days, bounce, PTR, with each trend labeled.
6. A segment note: who pays, how many buyers are first-time, how concentrated spend is, and what the change does to each.
7. A list of anecdote-based claims the plan relies on, each labeled `[speaker anecdote]`, with a statement of how the plan tests them instead of trusting them.
8. A short list of questions for the developer, ordered as section 8 suggests.
9. The predicted effect of each proposed change on players, conversion, and spend, stated separately, with the metric that will show whether the prediction was right.

Keep the output plain and direct. Do not add promotional language. Do not state a number that you did not read from the repo, the developer, or a labeled source.

## Cross-references

- `02-pain-point-product-design.md`: why people pay, and how to pick the pain a product solves.
- `03-consumables-and-spend-days.md`: repeat purchases, the 28-day spend-days window, and consumable design.
- `04-purchase-pathways-and-placement.md`: where a prompt or shop entry sits, and how many pathways are too many.
- `05-economy-safety.md`: how monetization changes the currency balance.
- `07-pricing-and-managed-pricing.md`: price tests, regional pricing, and runtime price reads.
- `08-ethics-policy-and-kids.md`: paid random item odds, Rules of Conduct, and the audience of under-13 players.
- `09-experiment-loop-and-guardrails.md`: how to test a change and what to guard.
- `10-measuring-monetization.md`: the dashboard, the economy and funnel events, and the measurement plan.
- `11-luau-implementation.md`: receipt handler, prompt code, and product code.
- `12-audit-checklist.md`: a checklist to run through a whole game.
- `13-product-design-templates.md`: the product opportunity template and product specs.
- `14-analysis-and-critique.md`: how to write the critique and plan.
- Related skills: `roblox-core-loop` (economy sources and sinks, progression), `roblox-first-minute` (onboarding and prompts on join), `roblox-market-fit` (packaging, thumbnails, and the market for the game).
