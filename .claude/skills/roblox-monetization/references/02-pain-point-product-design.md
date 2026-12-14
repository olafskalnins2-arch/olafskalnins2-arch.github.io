# Pain-Point Product Design

When to read this: before proposing a new developer product or pass, before changing a product's price or what it does, before judging why a product sells or does not, and before deciding whether a product is ethical to offer. Read it with `01-monetization-fundamentals.md` (the revenue map and metrics), `03-consumables-and-spend-days.md` (repeat purchases), `05-economy-safety.md` (what a product does to the currency balance), and `08-ethics-policy-and-kids.md` (the ethical line and audience rules). This file contains no Luau.

## 1. The core idea

A player buys a product to get a job done. A product sells when it removes a pain the player already feels, and it sells well when the pain returns often. The speaker in the source talks puts it this way: products that sell solve a pain, and "must-have, not nice-to-have" [speaker anecdote]. That is classic consumer psychology, and the same reasoning sits behind the work of Clayton Christensen on jobs to be done.

Christensen's framing, as used in "Competing Against Luck" and his earlier milkshake study, is that customers "hire" a product to make progress in a situation. The product that wins is the one that does the job best from the customer's point of view, not the one with the most features. For a game, the situation is a moment in play, the job is what the player wants to achieve in that moment, and the pain is what blocks them.

Write every product idea as a job statement before you write a price:

- When [situation in play], I want to [outcome], so that I can [reason the player cares about].
- Example, illustrative and not from any game: When I am away from my base, I want my stuff to stay safe, so that I do not lose what I built while I was AFK.

If you cannot write the job statement in one sentence from the player's point of view, you do not yet have a product. You have a feature with a price tag.

Rules:

- Start from the pain, not from the item. "Add a sword for 50 Robux" is not a product idea. "Players quit combat after dying twice in a row, and the respawn cost is what stops them" is a pain. The product comes after.
- Write the job statement before proposing any price, tier, or placement.
- Check every product against the job statement after it is built. If the product does not remove the pain the statement names, it is not doing the job.

## 2. The must-have test

"Must-have, not nice-to-have" is the speaker's phrase, and it is the right test. But it needs a definition, or it becomes a slogan.

A product is must-have for a player segment when all of these hold:

1. **The pain is named.** You can state it in one sentence from the player's view, without the word "monetize."
2. **The pain is observed.** Evidence exists from play, from audience feedback, from funnel or engagement data, or from a competitor's product. Record which one (section 6).
3. **The pain recurs.** It happens in most sessions, or every day, for the player segment you are selling to. A pain that appears once a month cannot support a consumable.
4. **The free path works.** The player can deal with the pain without paying, at a cost that is annoying but fair. If the free path is impossible, the product is a toll, not a solution, and it fails the ethical line in section 8.
5. **The player would pay to remove it rather than change behavior.** Test this with a price experiment or a survey, not with a guess. If players will accept the pain indefinitely and simply play differently, the product is nice-to-have.
6. **The product removes the pain, not just blocks a feature.** A product that makes the pain come back when the player stops paying is a subscription to suffering, and it is the most dangerous kind of product in this file.

A product that passes 1 through 4 is a candidate. A product that passes 5 and 6 is a real must-have. A product that fails 4 is not offered at all.

Rules:

- Do not call a product must-have because the developer believes it is. Ask what evidence the developer has, and record their answer as `[user]`.
- Use the sales ranking as a signal, not a verdict. A top seller tells you a pain exists for some segment. It does not tell you the pain is fair to sell into (section 8).
- Test the must-have claim against the first-time payer segment, not only against the high spenders. The high spenders will pay for almost anything. The first-time payer tells you whether the pain is real.

## 3. Pain taxonomy

Pains fall into families. Each family has its own product patterns, its own risks, and its own effect on the economy. Use the family to pick the right product shape before you pick a price.

| Family | The player feels | Typical product patterns | Main risk | Economy effect |
|---|---|---|---|---|
| Effort and grind | "I do not want to wait or repeat the same work." | Speed or time boosts, currency packs, faster progress | Pay-to-win in competitive play | Can inflate currency if sold cheap |
| Loss and threat | "Something I have will be taken or lost." | Protection, lock, insurance, safe storage | Pay-to-not-suffer when the free path is unfair | Adds a sink, but can hide the real balance |
| Status and expression | "I want others to see that I have this." | Cosmetics, limited items, badges, showcase items | Fake scarcity; pressure on minors | Can create a trade market with its own pricing |
| Fear of missing gains | "I could have more, and I am leaving it on the table." | Multipliers on earned value, double rewards, boosted collection | Making the base value low on purpose to sell the multiplier | Multiplies the faucet; needs compensation |
| Convenience | "This step is tedious and I want it handled." | Auto-collect, auto-buy, bigger inventory, quick travel | Removing the play the game is built around | Can remove the sink the game relies on |
| Social | "I want to play with my friends, or give to them." | Gifts, private servers, group perks, shared access | Pressure on friends and minors; split population | Gifting moves currency between players |
| Progression access | "I cannot get past this gate, and I want to." | Skips, unlocks, tier shortcuts, early access | Pay-to-skip that blocks the free player indefinitely | Can break the progression curve |

Each family has a default stance, and a reason to deviate.

### 3.1 Effort and grind

- **Pattern.** The player wants more of a thing faster. Examples: a speed tier, a multiplier on collection, a currency pack, a time skip.
- **Speaker example [speaker anecdote].** The speaker's best seller was a speed boost of +10, and the speaker tiered it to +30 and +100. Cash packs fit the same family: "I have the Robux, why can't I just buy it?"
- **Risk: pay-to-win.** In a competitive game, a speed purchase that changes outcomes is a paid advantage. The default is to keep effort-family products to non-competitive advantages, or to make the free path reach the same destination in a reasonable time.
- **Risk: economy.** The speaker warns that cash packs priced too cheap destroy the economy. A very large currency pack sold for a small Robux price is the example given: "one bill money for 9 Robux will cook you" [speaker anecdote]. Price currency packs from the economy's sink rate and the item prices in the game, not from what feels cheap to a buyer.
- **Default.** Sell time, not outcomes, where the game is cooperative or non-competitive. Make sure the free path can reach the same content, slower. In competitive play, sell cosmetic or convenience things instead.
- **Deviate when** the game is built around fast progression for everyone and the speed product only changes how long the wait is. Document the deviation and watch the progression curve (`roblox-core-loop`).

### 3.2 Loss and threat

- **Pattern.** The player has something to lose, and a product protects it. Examples: a base lock that stops theft, insurance on a death, safe storage, a protection window.
- **Psychology.** Kahneman and Tversky's prospect theory (1979) describes loss aversion: losses weigh more than equal gains. A player who fears losing a thing will pay to keep it more readily than they will pay to gain the same thing. The endowment effect (Thaler, later work) adds that people value what they already own more than the same thing they do not own. Together these explain why protection sells.
- **Speaker example [speaker anecdote].** AFK players were getting robbed by other players, and the stealing mechanic had become a friction point. The speaker added a free base lock first, and then a developer product that locked the base for 24 hours. The product became the top seller within days. The speaker's reason: "I don't want people to steal my stuff while I'm AFK."
- **Risk: pay-to-not-suffer.** When the game itself creates the threat, the product sells relief from a pain the game made. That is acceptable only while the free path stays fair and playable. Section 8 is the rule.
- **Risk: hidden balance.** A protection product can hide a balance problem. If the threat is too strong, the protection is a patch for a broken rule. Check whether the threat itself is tuned to be fair before you sell protection against it.
- **Default.** Build the free protection first. Make it real, and make it cover the pain at a fair cost. Then sell a stronger or longer version as the paid product. This is the order the speaker used, and it is the default for this family.
- **Deviate when** the threat is part of the core fun and the protection is the same content without the threat. Name the deviation. Test whether non-payers still have a fair game.

### 3.3 Status and expression

- **Pattern.** The player wants visible signals of identity or achievement. Examples: cosmetic outfits, effects, badges, showcase items, limited-edition items.
- **Psychology.** Thorstein Veblen's "conspicuous consumption" (The Theory of the Leisure Class, 1899) describes buying to signal status. A visible, expensive item can be worth more to the buyer because others can see it. In games, that means cosmetics, limited items, and items that appear in the player's world.
- **Speaker example [speaker anecdote].** The speaker's RGB antenna and RGB server were the best-selling antenna and servers, attributed to limited stock ("only 100 of these for sale") and the pain "I don't want to look like a filthy casual. I want to flex."
- **Risk: fake scarcity.** A stock count that is not enforced is a misleading item description. The Roblox Rules of Conduct prohibit selling items with misleading or inaccurate descriptions. A fake "only 100 left" is deceptive pressure, and it is worse when the audience includes children. See `08-ethics-policy-and-kids.md`.
- **Scarcity rule.** Limited stock must be real. It must be enforced on the server, across all servers, and it must match what the item description says. If the stock cannot be enforced, do not describe it as limited.
- **Risk: a trading market.** Limited items can be traded or gifted between players. Trading can create a resale market with its own prices. Check how trades and gifts work, and whether pricing rules apply, before promoting scarcity. Managed pricing offers a way to regulate transfers between players at different price levels (`07-pricing-and-managed-pricing.md`).
- **Default.** Cosmetic and expression products are the lowest-risk family for pay-to-win, because they do not change outcomes. They still carry the scarcity and minor-audience rules.
- **Deviate when** the status item is also a gameplay item. Then it falls in the effort or progression family, with its own risks.

Cialdini's scarcity principle (Influence) is the general pattern. It works only when the scarcity is true. A scarcity claim that is not true is a deception, not a persuasion technique.

### 3.4 Fear of missing gains

- **Pattern.** The player has earned a value and a multiplier would increase it. Examples: a 2x on offline earnings, a double reward, a multiplier on a collection the player already has.
- **Speaker example [speaker anecdote].** In a collect-earnings game, the speaker's prompt appears when the player walks onto the collection pad: "Do you want to 2x that for 19 Robux?" The speaker's framing: "I've made 85 trillion, or I could double it" (a competitor's game, as cited).
- **Psychology.** The player has already earned the base value, so the multiplier feels like a gain on something already theirs. Pain of the missed gain is loss framing. The offer works because the number is visible and the decision is immediate.
- **Risk: making the base value low.** The most important warning in this family. If the base earnings are set low on purpose, so the player feels the pain of the gap, the designer has worsened the free path to sell a fix. That is the dark pattern in section 8. Check the base earnings against the game's pacing before you sell a multiplier.
- **Risk: economy inflation.** A multiplier on a faucet raises the amount of currency entering the economy. The speaker says this too: "If I have 2x offline earnings, my economy and long-term progression must compensate for it" [speaker anecdote]. Name the sink that compensates before you sell the product.
- **Spend days.** The speaker's observation is that a multiplier sold as a permanent pass caps repeat spend, while a consumable that resets daily earns repeat spend. This is the consumable question. See `03-consumables-and-spend-days.md`.
- **Default.** Offer the multiplier as a consumable with a clear value shown before purchase. Show the amount the player would receive. Do not add a fake timer, a false deadline, or a countdown.
- **Deviate when** the multiplier is a permanent upgrade the player expects to keep. Then it is a pass, and it caps repeat spend. Decide that consciously.

### 3.5 Convenience

- **Pattern.** The player wants a tedious step removed. Examples: auto-collect, auto-buy a restock, larger inventory, quick travel, a shortcut to a location.
- **Speaker example [speaker anecdote], the auto-collect rejection.** Some players suggested an auto-collect pass. The speaker rejected it: "Auto-collect could wreck the entire economy of the game, so we didn't add it." In that game, the player's movement between servers to collect data was the core play. Auto-collect would have removed the play and the economic sink it created.
- **Rule from that example.** Do not sell a convenience that removes the core activity of the game. Convenience that removes the game is not convenience. It is a different game.
- **Risk: removing the sink.** If the tedious step was also a sink or a point of play, removing it with a product changes the balance. Check what the step does before you sell it away.
- **Default.** Sell convenience that saves time on a step that is not the core fun: bigger storage, a shortcut between two places the player already visits, a restock of a consumable the player already chose. Do not sell auto-play of the core loop.
- **Deviate when** the core loop is repetitive by design and the developer has tested that players want it automated. Even then, check the economy first.

### 3.6 Social

- **Pattern.** The player wants to play with others, or give to others. Examples: gifts, private servers, group perks, shared access to a space.
- **Risk: pressure on friends and minors.** Gifting can create social pressure. A player who feels obligated to buy for a friend, or a child who feels pressure from a peer, is a harm the Roblox audience is especially exposed to. Keep gift pricing modest and do not add guilt-based copy. See `08-ethics-policy-and-kids.md`.
- **Risk: split population.** A private server takes players out of the public population. Check public concurrency per server after launch (`01-monetization-fundamentals.md`, section 2.5).
- **Risk: trading and price levels.** A gift is a transfer. Managed pricing has a function for regulating transfers between users at different price levels (`07-pricing-and-managed-pricing.md`). Check whether a gift can be used to move value at a price that differs from the price the receiver would pay.
- **Default.** Sell social access that adds a shared experience, not a shared advantage. A private server to play with friends is a social product. A paid bonus only the gifter receives is a pressure product.

### 3.7 Progression access

- **Pattern.** The player wants past a gate. Examples: a skip, an early unlock, a tier shortcut, early access to a zone.
- **Risk: pay-to-skip that traps.** If the free path takes an unreasonable time, or the gate is designed to feel impossible without paying, the product is a toll. A toll sold to players who cannot wait is the highest-risk product in this file.
- **Risk: broken curve.** A skip changes the progression curve for the player who buys it. If the economy depends on players being at a certain stage at a certain time, the skip breaks it. See `roblox-core-loop`.
- **Design debate.** Designers disagree on pay-to-skip. Some see optional acceleration as fair in a single-player or cooperative game where the player chooses the pace. Others see it as pay-to-win whenever it changes what a player can achieve relative to others. The default below takes a position. Deviate only with evidence.
- **Default.** Allow acceleration of optional progress. Keep the free path complete, meaning every piece of content can be reached without paying. Set a reasonable time to reach each gate on the free path, and check it against playtime data. Do not gate a core system behind payment.
- **Deviate when** the game is designed around paid acceleration for a clear audience and the developer is open about it. Still keep the free path complete, and do not block the core loop.

## 4. Pay-to-win versus pay-to-not-suffer

Two terms appear throughout this skill. Use them precisely.

- **Pay-to-win.** A paid advantage that changes outcomes for players who compete against each other. A player who pays can beat a player who does not, in a way the free player cannot match with effort.
- **Pay-to-not-suffer.** A paid relief from a pain the player would otherwise feel. The pain may be a grind, a threat, or a delay. Paying removes the pain. It does not usually give an advantage over others, but it can still harm the game if the pain was made worse on purpose.

Both can happen in one product. A base lock that protects from theft is pay-to-not-suffer when the free path is fair. It becomes pay-to-win if it also lets the player take from others while locked.

Rules:

- Classify every product as pay-to-win, pay-to-not-suffer, both, or neither. Record the classification in the Product Opportunity table (section 7).
- Pay-to-win in a competitive game is a blocker unless the developer deliberately accepts it and the free player still has a path to competitive play.
- Pay-to-not-suffer is acceptable when the free path is fair and the pain is not created or worsened to sell relief.

## 5. Finding pains

Find pains from the sources the repo and the developer can provide. Each source gives a different kind of evidence. Use more than one.

### 5.1 Observe play

- Play the game, or ask the developer to record a session. Look for behavior that the game was not designed to produce.
- The speaker's example: the game was designed to be active, with players running between servers to collect data. Many players were AFK instead. The speaker asked why. The answer was that AFK players were being robbed by active players in PvP, and the AFK players were the victims.
- Rule: behavior the design did not intend is a signal. Ask why players do it before you sell a fix. The fix can be a design change, not a product.
- Label the observation `[user]` if the developer reports it, or `[inferred]` if you infer it from code or data.

### 5.2 Audience feedback

- Read the complaints. The speaker cites audience feedback with the words "I'm tired of being attacked and stolen from and targeted" [speaker anecdote]. A complaint like that is a pain.
- Count how often a theme appears, and when. A theme that rose after a specific update points to the update as the cause.
- Read the complaints the developer has not answered, not only the ones they have.
- Do not treat a complaint as a sales signal without checking whether it is about the free path or the price.

### 5.3 Funnel and engagement data

- Look for drop-off in the purchase flow or in onboarding. The research notes list `AnalyticsService:LogFunnelStepEvent` for recurring funnels such as shop purchase flows (open shop, view product, prompt, purchase).
- Look for engagement drop-offs after a specific event. Where the game logs economy events, check whether a source or sink changed.
- A pain shows up in the data as an abandoned step, a repeated retry, or a sharp change in a session metric. Name the step where the pain shows.
- The speaker cross-references multiple data sources before an update: competitor research, onboarding funnel drop-off, and new-user first-session retention [speaker anecdote]. Require at least two independent sources before you call something a pain you can sell into.

### 5.4 Competitor products

- Look at what other games sell and where they put it. The speaker looked at a competitor's 2x offline earnings product and changed his own from a pass to a consumable [speaker anecdote].
- A competitor product tells you a pain exists for someone. It does not tell you the pain is fair to sell into, or that the competitor's version is good.
- Do not copy a competitor's product from the same genre without checking the pain it solves in your game. Use the competitor's product as a hypothesis to test.
- Roblox deprioritizes non-unique experiences in discovery. See `roblox-market-fit`. Copying a product is not the same as copying a game, but the same caution applies to a product that exists only to match a rival.

### 5.5 The speaker's method

The speaker's process is: research, form a hypothesis, launch an update, check results, then either keep the change or revert it [speaker anecdote]. Check results means more than revenue. The speaker names the things to check: playtime, D1, D7, session time, first-time-user experience. Follow the same discipline. A product that raises revenue and lowers D1 is a change to reverse or to re-decide knowingly.

## 6. Pain evidence in the repo

Before you propose a product, check what the repo can show you about the pain and the product.

- **The free path.** Find the code that handles the pain without payment. Read the protection logic, the stealing logic, the multiplier logic, the progression gates. Note where the free path is strong and where it is weak. `[code path:line]`.
- **The pain's source.** If a pain comes from a mechanic, find the mechanic. A theft mechanic, a respawn cost, a gate. Note whether the pain is created by the game's rules.
- **Recent changes.** Check the git history for commits that changed the pain-causing mechanic, or the free path, near the time a product was added. A pain made stronger shortly before a product that relieves it is the warning sign in section 8. Use `git log` and the changelog.
- **Product code.** Find the product and pass IDs, the handler, the prompt call sites, and the grant logic. Note whether the grant is server-side.
- **Economy events.** Find `AnalyticsService:LogEconomyEvent` calls for the product's grant and purchase, so you can measure its effect on the balance.

Record what you read as `[code path:line]`. Record what you infer from it as `[inferred]`.

## 7. The Product Opportunity table

Use this table for every product you propose or review. One row per product. Fill every column. A blank column means the product is not ready.

| Field | What to write |
|---|---|
| Pain | One sentence, from the player's view. The job statement from section 1. |
| Evidence | Where the pain was observed: `[user]`, `[code path:line]`, `[dashboard window]`, `[speaker anecdote]`, competitor example. At least two sources for a recommended product. |
| Product | The item or privilege the player buys, and what it does. |
| Type | Consumable (developer product) or pass. Record the reason, using section 3 and `03-consumables-and-spend-days.md`. |
| Family | Effort, loss, status, fear of missing gains, convenience, social, or progression access. |
| Classification | Pay-to-win, pay-to-not-suffer, both, or neither. |
| Price hypothesis | A starting price, a reason for it, and the test that will check it. Use `07-pricing-and-managed-pricing.md`. |
| Free path | What the non-paying player gets for the same pain, and whether it is fair. |
| Economy impact | The currency sources and sinks the product changes, and the compensation planned. Use `05-economy-safety.md`. |
| Retention risk | The D1, playtime, play days, and bounce effects you expect, and how you will watch them. |
| Guardrail metric | The one number that, if it moves the wrong way, triggers a revert. Name a threshold. |
| Must-have test | Pass or fail against section 2, with the failing test named if it fails. |
| Ethics check | Pass or fail against section 8. Name any risk: minor audience, fake scarcity, pressure, pay-to-win. |
| Decision | Build, test, or do not build. A product that fails the free-path or ethics check is not built. |

Illustrative row (not from any real game; fill from the actual game):

| Field | Example |
|---|---|
| Pain | "I do not want to lose my stored items while I am away." |
| Evidence | `[user]` players report theft complaints; `[code path:line]` theft logic runs without a base protection; `[dashboard 28d]` first-time purchases are at zero for the base product. |
| Product | A 24-hour base protection, consumable. |
| Type | Consumable, because the protection lasts a fixed time and is bought again. |
| Family | Loss and threat. |
| Classification | Pay-to-not-suffer, if the free path is fair. |
| Price hypothesis | Start low enough to test first-time conversion. Test two prices. |
| Free path | A short, free protection on a cooldown, shipped first. |
| Economy impact | No new currency. Adds a sink only if the protection costs in-game currency. |
| Retention risk | Watch D1 and first-session playtime, because the protection may be shown too early. |
| Guardrail metric | D1 drop of more than an agreed threshold, or a fall in play days, reverts the change. Set the threshold with the developer. |
| Must-have test | Pass on items 1 to 4. Item 5 needs a price test. |
| Ethics check | Pass if the threat is not worsened to sell the fix and the free path is fair. |
| Decision | Build the free path first, then test the paid product. |

Rules:

- Do not fill the Evidence column with the speaker's anecdote alone. The speaker's game is one data point.
- Do not fill the Price hypothesis column with a number that has no test attached.
- Do not fill the Guardrail metric column with a number the developer has not agreed to.

## 8. The ethical line

The line is short. Never create or worsen a pain to sell relief from it.

Signals that the line has been crossed:

- A pain was added or increased in an update shortly before a product that relieves it was released. Check the git history and the changelog.
- The free path was weakened without a clear game reason, while the paid product was strengthened.
- The pain is frequent and the free relief is slow, unreliable, or only available after waiting.
- The paid product is the only way to finish a core part of the game.
- The product uses fake scarcity, false timers, or countdowns to push a purchase.
- The product targets minors with anxiety, fear, or social pressure.

What to do instead:

- Build the free protection or relief first, and make it real. The speaker's order is a good default: the free base lock came first, then the paid 24-hour version [speaker anecdote].
- Keep the free path complete and fair. A player who does not pay should still be able to play the game and reach the content.
- Fix the pain at the source if the game created it. A threat that is too strong is a balance problem, not a product opportunity.
- Keep the paid product to the convenience or the time, not the whole experience.

On the speaker's own case: the stealing mechanic was part of the original game, and the speaker's game had a free base lock before the paid version. The speaker's account says the theft "was always part of the game, but it had become a friction point" [speaker anecdote]. That is the right order. The question to ask, with the developer, is whether the theft rate was changed recently. If it was, that is a finding. If it was not, the paid product is relief from a built-in threat, and the free lock is what keeps it fair.

Ethical risk is higher when the audience includes children, which is the case for many Roblox experiences. Roblox's audience includes a large share of users under 13. See `08-ethics-policy-and-kids.md` for the age rules, the audience figures, and the rules on paid random items and gifts.

## 9. Rejecting products that wreck the economy

Some products look like obvious wins in the store and destroy the game. Reject them, or send them back for redesign, before they are built.

Signals to check:

- The product removes the core activity of the game. Example: auto-collect in a game where the player's movement is the play. The speaker rejected auto-collect for this reason [speaker anecdote].
- The product multiplies a faucet without a matching sink. Example: a multiplier on earned currency with no added cost to spend it.
- The product sells currency at a price that makes the economy trivially easy. Example: a very large currency pack for a small price. The speaker's warning is that such a pack "will cook you" [speaker anecdote].
- The product sells a shortcut past a gate the designer built for a reason, such as a late-game check.
- The product makes a sink useless. If a product removes the need to spend currency on something, that sink stops working.

Before building:

1. Write the economy impact in the Product Opportunity table, with sources and sinks named.
2. Check the sink that balances the new faucet. If none exists, the product is not ready.
3. Test the effect on the economy with `LogEconomyEvent` before and after. See `05-economy-safety.md`.
4. Model the worst case: what happens to the balance if every buyer uses the product daily?

Rule: a product that breaks the balance is not a success because it sold. Reject it, or redesign it so the balance holds.

## 10. How the pain shapes the product type

Match the pain family to the product type. This is a default, not a rule.

- **Effort and grind.** Usually a consumable, because the effort returns. A pass can work for a permanent speed tier, but it caps repeat spend.
- **Loss and threat.** Usually a consumable for a time-based protection. A pass for a permanent protection is rare, and the free path must still be fair.
- **Status and expression.** Usually a pass or a one-time item, because the item is kept. Limited stock is a separate rule (section 3.3).
- **Fear of missing gains.** A consumable, applied per collection. It can be a pass if the multiplier is permanent, but that caps repeat spend.
- **Convenience.** A pass for a permanent convenience, such as storage. A consumable for a recurring convenience, such as a daily restock.
- **Social.** A pass for a permanent group perk. A consumable for a gift.
- **Progression access.** Usually a consumable for a skip, because it is used once per gate. Keep the free path complete.

Every product needs a reason for its type. Write it into the Product Opportunity table.

## 11. Pricing a pain

Price follows the pain, the economy, and the test. Not the buyer's wallet.

- Start from the value the player gets. For time-savings, the value is the time, multiplied by how much the player values it. For loss protection, the value is the loss avoided. For status, the value is the signal to others.
- Check the price against the economy. A price that is cheap relative to the currency it grants will break the balance. The speaker's warning about cash packs applies here.
- Test two prices, not one. A single price gives no comparison. Use the managed pricing and price testing tools in `07-pricing-and-managed-pricing.md`.
- Use anchoring with care. A higher tier can make a lower tier look like a good deal (the decoy effect, popularized by Dan Ariely). That is the speaker's ladder [speaker anecdote]. It can help a lower tier sell, but it can also hide that the lower tier was the one the player wanted. Look at paying users per tier, not only the ranking.
- Do not price a relief product so high that the free path looks like a trap. Price pressure on the free path is part of the ethical line.

## 12. Common mistakes

- **Building the item before the pain.** A product list is not a product strategy. Write the job statement first.
- **Calling every top seller a must-have.** A top seller tells you a pain exists, not that the pain is fair to sell into.
- **Selling relief from a pain the game made worse.** The ethical line in section 8.
- **Skipping the free path.** A product that relieves a pain only for buyers is a toll.
- **Using a pass for a repeat pain.** A permanent pass for a recurring pain caps repeat spend. Use a consumable.
- **Fake scarcity.** A limited stock that is not enforced. Do not describe it as limited.
- **Ignoring the economy.** A product that adds currency or removes a sink changes the balance. Check it before you build.
- **Assuming the speaker's pattern holds for your game.** The speaker says he is still learning and not an expert in every genre [speaker anecdote]. The method carries over. The specific products do not.
- **Judging the product on day one.** Give the test a full window. Check D1, playtime, and play days along with revenue.
- **Treating a competitor's product as a template.** Use it as a hypothesis.

## 13. Output Claude should produce

When applying this file, the critique and plan should contain:

1. A list of pains found in the game, each with its family, its evidence, and its source label.
2. For each pain, the job statement from section 1.
3. A must-have assessment against the six tests in section 2, for each candidate product.
4. The Product Opportunity table (section 7), one row per product, with every column filled or explicitly marked as missing.
5. A free-path check for every paid product: what the non-payer gets, and whether it is fair.
6. An ethics check, with each signal from section 8 that applies, and the change that avoids it.
7. An economy impact note for every product that adds currency or removes a sink, with the sink that compensates.
8. A list of products rejected, with the reason. Include products rejected for breaking the economy or the core loop.
9. A list of questions for the developer, especially about evidence the developer already has, the pain history, the git history of pain-causing changes, and the audience feedback.
10. A test plan: which product gets tested first, with which metric as the guardrail, and the threshold for reverting.

Keep the output plain and direct. Label every claim with its evidence source.

## Cross-references

- `01-monetization-fundamentals.md`: the revenue map, metrics, and retention link.
- `03-consumables-and-spend-days.md`: consumables, the 28-day spend-days window, and repeat purchases.
- `04-purchase-pathways-and-placement.md`: where the product is shown, and how many pathways are too many.
- `05-economy-safety.md`: sources, sinks, and balance.
- `06-limiteds-scarcity-and-status.md`: limited stock, scarcity, and status products in full.
- `07-pricing-and-managed-pricing.md`: price tests and managed pricing.
- `08-ethics-policy-and-kids.md`: the ethics line, age rules, and paid random items.
- `09-experiment-loop-and-guardrails.md`: experiments and guardrail metrics.
- `10-measuring-monetization.md`: the metrics and events that show the effect.
- `11-luau-implementation.md`: product code.
- `13-product-design-templates.md`: product specs and templates.
- `14-analysis-and-critique.md`: how to write the critique.
- Related skills: `roblox-core-loop` (the core loop, progression, and the economy), `roblox-first-minute` (onboarding and prompts on join), `roblox-market-fit` (packaging, thumbnails, and clone risk).
