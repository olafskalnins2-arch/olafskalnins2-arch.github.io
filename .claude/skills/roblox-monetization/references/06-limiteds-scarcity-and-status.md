# Limiteds, scarcity and status products

When to read this: read this file whenever a product is described as limited, rare, exclusive, seasonal, time-limited, a countdown or a "last chance" offer, or whenever a cosmetic or status item is part of the monetization critique or plan. It also applies to paid random items that can drop a limited item, to trading or gifting of limited items, and to any shop that shows stock, sold counts or timers. Read `05-economy-safety.md` alongside it for the economy effects of status goods, and `08-ethics-policy-and-kids.md` for the rules on children and advertising-style pressure. Luau that implements a stock counter and its reservations is in `11-luau-implementation.md` (the LimitedStock section). Random-item odds and policy checks are in `roblox-core-loop/references/07-economy-sources-and-sinks.md` section 11.

## 1. What a status product sells

A status product sells a signal to other players. The buyer wants to be seen with it, to look like someone who spent, to stand out, or to avoid looking like "a filthy casual" [speaker anecdote]. The economist's term for the goods that work this way is conspicuous consumption (Veblen). The speaker's framing is consumer psychology: the pain the product solves is the wish not to look ordinary.

The speaker reports that limited antennas and servers, sold as the RGB antenna and the RGB server, are among his best-selling items because they are described as "only 100 of these for sale" and "only 150 antennas" [speaker anecdote]. He gives no sales figures, dates, prices or stock counts, so treat this as an anecdote that shows the mechanism works in one game. It does not show that the same will work in another game, and it does not show that the stock claims were true.

Two things make a status product work, and both must be checked in the critique:

- The scarcity claim is real and checkable, so the buyer's belief is accurate.
- Other players can see the item, so the signal exists.

If either is missing, the product is not a status product. It is a cosmetic with a misleading description, or a cosmetic nobody sees.

Rules:

- Name the status function of each product in the critique: who sees it, where, and what it signals.
- Check the scarcity claim against the server, not against the item's description text (section 3).
- Check visibility before judging demand. A status product that is hidden in the inventory cannot sell on status (section 7).

## 2. The scarcity principle, and when it stops being legitimate

Cialdini's scarcity principle says that people value what is less available. It is one of the most reliable effects in persuasion research, and it is also the one most often used dishonestly. The principle is legitimate only when the scarcity is true. Once the claim is false, the principle becomes deception.

The research notes state the rule directly: a fake "only 100 left" count is a misleading item description under Roblox's Rules of Conduct, and deceptive pressure on a young audience [research notes]. The research notes also say no official Roblox rule was found that bans "limited time" or fake scarcity by name. So the rule for this skill is the misleading-description rule and the principle of not deceiving players, not a named ban on the phrase. Claude should say this precisely in the critique. Do not say "Roblox bans limited items", and do not say "limited items are allowed".

Where the scarcity is real, it has to stay real over time. The default rules:

- A limited item has a fixed supply that is recorded, enforced and audited (section 3).
- The supply is never increased silently. A restock is a new release with its own label and its own record (section 4).
- The item is never presented as limited when it is available indefinitely.
- An item is "retired" only when the supply is gone or the offer is closed, and the description says so.

Anti-patterns:

- A counter that is decremented on the client or in local state, so that it is accurate only on one server.
- A counter that is reset when a server restarts, so that "only 100" becomes "only 100 again" at every restart.
- A "limited" item that stays on sale after the stock is gone, with the counter stuck at 1.
- A "limited" item that is sold again later under the same name, with no label and no record.
- A stock display that shows a number that the server did not compute.

## 3. Honest limited stock: the server-authoritative counter

A limited supply is only honest if one place holds the true count and every server reads and writes that count. The concept has four parts:

1. **One global counter per limited item ID.** The counter lives in a store that every server can read and write, not in a server's memory. In Roblox this is usually a DataStore key updated with `UpdateAsync`, or a memory store where an expiring, shared structure is needed. Confirm the current API for each before building. The code pattern is in `11-luau-implementation.md`.
2. **Atomic decrement.** The decrement and the check that stock is above zero happen in one `UpdateAsync` call. The transform function can run more than once when the store conflicts, so it must be pure: it reads the value it is given, decides, and returns the new value or nil to abort. It must not grant items, send events or write other keys inside the transform.
3. **Idempotent ownership.** Stock is not ownership. If the item is one-per-player, the player's profile records ownership keyed by the item ID, so a repeated receipt does not grant a second copy and does not take a second unit of stock. Receipt handling uses the `PurchaseId` rule in `11-luau-implementation.md` and the idempotency rule in `roblox-core-loop/references/07-economy-sources-and-sinks.md` section 10.
4. **Logged audit trail.** Every change to the counter is logged with a reason: sale, reservation, release, compensation, admin restock, admin correction. A stock count that cannot be audited cannot be defended.

Rules:

- Never trust a client-displayed count for a decision. The client may show the count; the server decides the grant.
- Check for a single stock key shared across all servers. Per-server counters that are "close enough" are not honest limited stock.
- Check the store's rate limits and retry behavior before choosing the design. One key updated by every buyer of a popular item is a contention hotspot, so expect retries and plan for them. Claude should flag high-volume items as a scaling risk, not assume a single key is fine.
- Check what happens if the store is unavailable. Fail closed: do not sell a limited item when the counter cannot be read or written.

Code checks:

- Find every place a limited item is granted and confirm each goes through the counter. A grant path that skips the counter is a way to oversell. [code path:line]
- Find every place the stock count is displayed and confirm the displayed number comes from the counter, not from a constant in the item table. [code path:line]
- Find where the stock number is initialized and whether it can be reset by a server restart, a deploy or a data migration. [code path:line]

## 4. Stock is a number, not a message

The most common failure is a limited item whose stock is a text string. The description says "limited" and the number is not enforced. The honest version has a number and a record.

Rules for stock:

- Record the initial supply in the item's data, in one place, with the item ID.
- Record every change in the audit log (section 3).
- Never restock silently. If the developer wants more copies, release them as a new, labeled release with its own name, number or season marker, and say so in the description. Do not reuse the original "limited" claim for the new copies.
- Never reset a counter to the original number to make a sold-out item sellable again. A reset is a restock, and it must be labeled.
- If stock is corrected because of a bug (for example, a double decrement), the correction is logged with the reason, and the description is not changed to hide it.

Where designers disagree: some developers want to keep a sold-out item on the shop page to create demand for the next release. Default: show it as sold out, with the true count of copies sold if the number is accurate, and do not promise a return unless the developer will do it. Deviate only if the developer has a written plan that will be honoured.

## 5. Reservations, the prompt window, and the overshoot problem

Robux purchases have a gap between the prompt and the receipt. A player can open the prompt, and the receipt can arrive later, or never. The gap is where limited stock goes wrong. The developer cannot refund a Robux purchase from inside the game, so a sale that the game cannot fulfil is a real problem for the buyer, not just a bookkeeping problem.

Two designs, with their trade-offs:

| Design | How it works | Strength | Weakness |
|---|---|---|---|
| Reserve at prompt time | Decrement the counter when the prompt opens, release it if the purchase does not complete within a time limit | No oversell during the prompt window | A player who closes the prompt holds stock until the time limit. The displayed count falls for other players for no sale. A crash during the window can leak stock unless the reservation expires on its own |
| Decrement at receipt time | Check stock before the prompt, decrement atomically in the receipt handler, grant only if the decrement succeeds | No ghost reservations. The count matches sales exactly | A purchase can complete after the stock is gone, because two players passed the pre-check at the same time. The game cannot refund the Robux. Returning NotProcessedYet does not refund and will be retried, so it is not a fix |

Claude's default for a limited item with a fixed supply:

1. Pre-check the counter before showing the prompt, and do not show the prompt when the count is zero. This is a UI guard, and the server still decides.
2. Decrement atomically at receipt time, so that the count matches the sales.
3. If the receipt arrives and the decrement fails because stock is gone, do not leave the player with nothing and do not keep the Robux silently. Grant the substitute that the description promised, log the compensation with the reason, and tell the player in the purchase result. The substitute must be stated in the item description before purchase, for example "if sold out during checkout, you receive [item X]". A promise that is not in the description is not a valid substitute.
4. If no substitute is possible, the item must not be sold through a prompt that can complete after sold-out. Use the reserve design with a short time limit, and disclose the hold to the developer as a trade-off.

Why the substitute is necessary: the research notes say NotProcessedYet does not refund and that Roblox retries the receipt later [research notes]. If the game returns NotProcessedYet for a sold-out item, the player is charged and never receives anything, and the retry does not fix that. The receipt decision must be PurchaseGranted, backed by a real grant, or a substitute grant. The Luau pattern is in `11-luau-implementation.md`.

Rules:

- A limited item must have a stated, real substitute for the sold-out case, or it must use a reservation with a documented hold time.
- Log the compensation as a Source flow with the correct transaction type, and log the reason as a custom field if there is room (three fields at most).
- Count compensation grants in the critique. A high compensation rate is evidence the pre-check or the decrement is in the wrong place, or the item is oversold on purpose.

## 6. Live remaining count: what to show and when

Showing the live remaining count is what makes the scarcity honest and visible. It is also the easiest place to lie by accident.

Rules:

- Show the count from the server, refreshed on a sensible interval and after each purchase. A count shown from a cache that is minutes old can suggest stock that is gone. Show the age of the count if it is stale.
- Do not show "1 left" to create panic unless the count is true and current. The honest display is "X of Y left", with Y the true supply.
- Do not show a count that the server does not compute. A count of "left" that is computed from a formula, such as Y minus visible sales, is not the server's count.
- When stock hits zero, show "sold out" with the true sold count, and stop the prompt. Do not keep a "buy" button that cannot fulfil.
- Do not add a number in the UI that implies others are buying faster than they are. Social proof numbers (sold counts, "X people bought this") are only legitimate if they are true and current.

## 7. Status items must be seen

A status product that the other players cannot see cannot sell on status. The speaker's antenna and server items are visible: a player with an RGB antenna has a visible signal in the world [speaker anecdote]. Check the visibility before you judge the demand.

Visibility surfaces to check:

- The avatar or the character model. Is the item rendered in the world?
- A nameplate, title or tag. Is the status visible above the character or in a player list?
- An in-world display. A showcase, a pedestal, a shop floor, a base or a leaderboard board where the item is shown.
- A leaderboard. Is there a ranking where owned status items count?
- A chat or emote signal, if the game uses one.

Rules:

- Name the visibility surface for each status product in the critique. If there is none, say the product is a cosmetic that nobody sees, and expect weak sales on status grounds.
- Do not make visibility depend on a setting most players will not turn on.
- Visibility should not be paid for by pressure on other players. A visible status item is a signal; a feature that makes non-buyers feel bad about their character is a dark pattern, and it hits the audience at the age ranges in section 10.

Visibility can be the value. A status item that is visible in the world can sell to players who will never trade or flex in PvP. A status item that is visible in PvP only can create the contested-power issue in `05-economy-safety.md` section 7 if it changes outcomes.

## 8. Seasonal and time-limited items: honest end dates

Time-limited items are a different kind of scarcity. The supply is open, the window is closed. The rules:

- Set the end date in one place, on the server, with a stated time zone or a stated UTC time. Show it to the player in their local time if the client can show it accurately, and state the time zone in the description.
- The countdown must reflect the server's end time. The client computes the remaining time from the end time the server sends. Do not run a local timer that restarts when the player reopens the shop or rejoins.
- The item must actually be available until the end time. Closing it early to create urgency is a misleading description.
- At the end time, the item is "retired" or "ended". Do not describe it as "returning soon" unless the developer has a plan that will be honoured. Do not reuse an old end date for a new offer.
- A timer that resets when the offer is extended is a fake countdown. An extension must be stated as an extension, and the new end date must be the real one.

Fake countdowns are in the research notes' list of blockers: "treat fake stock counts, fake timers and countdown pressure on kids as blockers (deceptive, risky, unethical)" [research notes]. The rule is not limited to kids. A countdown that is not true is a misleading description for every player.

Check in the code: where the end time is stored, where the client gets it, whether the item is removed from the shop on the server or only hidden on the client, and whether a restart or a server change can extend it. [code path:line]

## 9. Trading and gifting limited items

Trading and gifting turn a status good into a market. A limited item that can be traded has a resale value set by players, not by the developer. The price table becomes a reference. The core-loop file says trade should not be added unless the game needs it (`roblox-core-loop/references/07-economy-sources-and-sinks.md` section 8).

Rules for trade and gift:

- Default: no player-to-player trade for limited items, unless trade is part of the core loop or the audience expects it and the developer has designed for it.
- If trade is allowed, it must be server-authoritative: both sides confirmed on the server, the item removed and added in one step, and the trade logged. A trade that accepts item IDs from the client is an exploit (core-loop 07 section 8 and 14).
- Trading must respect the paid random items policy: if the player's policy restricts paid random items, their results cannot be traded (`roblox-core-loop/references/07-economy-sources-and-sinks.md` section 11.3). Check the policy in the trade path, not only in the roll.
- Managed pricing creates a specific risk. Regional prices differ by player, so a trade between players paying different effective prices for the same Robux-priced item is an arbitrage. The research notes name `GetUsersPriceLevelsAsync` as the way to regulate transfers between users at different price levels under managed pricing [research notes]. Confirm the function and its behavior against the current docs before relying on it, and see `07-pricing-and-managed-pricing.md`.
- A gift that moves a limited item from one account to another must count as a transfer, not a new grant. The stock count does not change, and ownership moves once.
- A trade fee that is destroyed is a sink; a fee paid to another player is a transfer (core-loop 07 section 5).

Check in the code: whether any path moves an item between accounts, whether the stock count is touched by a transfer, and whether the trade logs the item ID, both parties and the time. [code path:line]

## 10. Paid random items are not limiteds

Limited items can come from random rolls, such as a chest, egg or wheel. Once a roll is paid, the random-item rules apply, and they apply regardless of the word "limited".

Rules:

- If a limited item can be obtained from a random roll that a player can pay for (directly or indirectly with Robux-funded currency), the odds for every outcome must be shown before purchase, in percentages that sum to 100 percent (core-loop 07 section 11.2). The research notes say this is a 2026 worldwide requirement [research notes]. The regulatory origin given in the notes is not independently verified here; state that in the critique.
- The "limited" outcome's odds must be shown as a percentage. A rarity word such as "legendary" or "very rare" is not enough.
- Rounding must not hide a rare outcome. A limited outcome at 0.04 percent that shows as 0.0 percent is a display error.
- Check the policy before any paid roll, on the server, with fail-closed behavior (core-loop 07 section 11.3).
- A stock counter for a random-roll limited item must be decremented in the same server step as the roll result. Otherwise the displayed count and the number of copies given can diverge.
- If the policy restricts paid random items, the limited outcome cannot be traded (section 9).

Common mistakes:

- A chest that is marked "limited, only 50" and whose drop rate is not shown.
- An odds table that is shown in one place and rolled from another.
- A limited outcome that is granted without decrementing the counter.

## 11. Audience, age and pressure

Status and scarcity products are often bought by the youngest players in the game. The research notes report that about a third or more of users are under 13 (Q1 2026 age-checked figures: 36 percent under 13, 38 percent aged 13 to 17, 26 percent 18 and over) [research notes; treat as reported]. The rules for children and advertising-style pressure are in `08-ethics-policy-and-kids.md`. For this file, the rules that apply directly are:

- Do not use fake stock counts, fake timers, or countdown pressure on any player. The research notes treat these as blockers for young audiences, and they are a misleading description for everyone.
- Do not present a limited item as the only way to be respected in the game. A status item that makes a non-buyer feel like a lesser player is social pressure, and it should be flagged even when the stock is honest.
- Do not use the phrase "don't look like a casual" or similar in the item's own copy. The speaker's phrasing describes the buyer's wish; it is not an acceptable marketing line for a children's audience.
- Check whether the item's description states exactly what the player gets, including what the item does and does not do. A description that implies more than the item provides is a misleading description (Roblox Rules of Conduct, as reported in the research notes).

## 12. Why the scarcity works, and the economy cost

The scarcity effect and the status effect together sell an item. They also make the item a sink or a source in the economy, depending on how it is priced:

- A limited item bought with Robux is a Robux revenue source, not a currency flow. It does not change the currency economy unless it is also sold for in-game currency.
- A limited item bought with in-game currency is a sink (core-loop 07 section 5, cosmetic purchases). Its value to the economy depends on how many cosmetics there are to absorb the surplus. Check the sink capacity before adding another limited cosmetic.
- A limited item that can be traded, with a resale market, can become a store of value. Players may hoard currency to buy it, which shifts the balance. Check the balance and the segments (core-loop 07 section 6).

Measurement:

- Sales per release, units and revenue, against the supply.
- Time to sell out. A release that sells out in minutes may show demand, or it may show that the supply was too small for the audience. Both are findings; do not read the fast sell-out as proof of value without checking the price and the audience.
- Repeat purchases of the same item category. A status product that sells once per player is a durable good. One that is bought again and again is either a consumable with a status skin or an overpriced variant. Check which.
- Retention of the buyers. Do buyers play more after the purchase, or less? A status purchase that leads to a drop in play days is a retention finding, not a revenue success (`05-economy-safety.md` section 9).

## 13. Where designers disagree

| Question | Default | Deviate when |
|---|---|---|
| Sell limited items at all? | Yes, if the supply is real, enforced and labeled, and the item is visible | The audience is mostly under 13 and the item's pressure is the selling point |
| Restock a sold-out limited item? | No, unless as a new labeled release | The developer has a written plan that will be honoured and the description says so |
| Show a sold-out item on the shop? | Yes, as sold out, with the true sold count | The item is not worth showing; then remove it and state it is retired |
| Reserve stock at prompt time, or decrement at receipt? | Decrement at receipt, with a pre-check and a stated substitute | No substitute is possible; then reserve with a short hold |
| Allow trade of limited items? | No, unless trade is part of the core loop | The game is a collection or marketplace game and trade is designed and logged |
| Use a countdown on a time-limited item? | Yes, if it is driven by the server's end time and the item is available until then | Never on a fake end; never a timer that resets |

## 14. Common mistakes

- A "limited" item with no server-side counter at all, so the claim cannot be checked.
- A counter per server, not per item across all servers.
- A counter that is reset by a deploy or a migration without a log entry.
- A limited item restocked under the same name with no label.
- A fake countdown that restarts when the player reopens the shop.
- A sold-out item left on sale with a stuck counter.
- A receipt handler that returns NotProcessedYet for a sold-out item, leaving the player charged with nothing.
- A limited item that can complete a purchase after sold-out with no substitute in the description.
- A status item that is not visible in the world, or that is visible only in a way that makes non-buyers feel lesser.
- A limited item in a paid random roll with odds that are not shown before purchase.
- A limited item that can be traded freely when the policy restricts its source.
- Claiming the scarcity principle from the speaker's antenna example as evidence that limited items work in general.

## 15. Output Claude should produce

When applying this file, the critique and plan should contain these items, in this order. Cite every code finding with `path:line`.

1. **Status product inventory.** Each limited, time-limited, status or cosmetic product: its supply, its window, its visibility surface, and its status function (section 1).
2. **Scarcity claim check.** For each claim in an item description or a shop label, whether the server enforces it, and the evidence (section 2).
3. **Counter review.** Where the counter lives, whether it is global, whether the decrement is atomic, whether every grant path uses it, and what happens if the store is unavailable (section 3).
4. **Stock audit.** Initial supply, every change, every restock, and whether restocks are labeled (section 4).
5. **Receipt and overshoot plan.** The reservation or decrement design, the pre-check, the substitute stated in the description, and the compensation logging (section 5).
6. **Display review.** Whether the remaining count, the sold-out state and any social-proof number come from the server and are true (section 6).
7. **Visibility review.** Which surfaces show each status product, and whether visibility creates pressure on other players (section 7).
8. **Time-limited review.** End dates, time zone, whether the countdown is server-driven, and whether any timer resets (section 8).
9. **Trade and gift review.** Whether trade or gifting exists, whether it is server-authoritative, whether it respects the random-item policy and managed pricing, and how transfers are logged (section 9).
10. **Paid random check.** For any limited outcome in a paid roll: odds table, sum check, display check, and policy location. State that the regulatory origin is as reported in the research notes (section 10).
11. **Audience and pressure review.** Child-audience risks, pressure language, and any description that overstates the item (section 11).
12. **Economy and measurement.** The sink or source role of each item, sales against supply, time to sell out, repeat purchases, and buyer retention (section 12).
13. **Estimates and assumptions.** Each figure labelled as an estimate with its basis, and each speaker anecdote labelled as one.
14. **Open questions for the developer.** The intended supply per item, the restock policy, the substitute policy, whether trade is planned, the intended visibility surfaces, and any figure the code cannot answer.

Keep the critique direct. Name the item, say whether its claim is true on the server, and say what the developer must decide. A limited item whose scarcity is not enforced is a defect to fix before the item is sold again, not a tuning question.
