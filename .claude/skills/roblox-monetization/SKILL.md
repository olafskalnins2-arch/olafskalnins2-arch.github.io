---
name: roblox-monetization
description: Analyze a Roblox game's monetization in its codebase and data: developer products, game passes, subscriptions, rewarded video, shops, purchase prompts, prices, ProcessReceipt safety, consumables vs passes, purchase pathways and placement, limited items, paid random items and the economy impact of every product. Critique it with no sugar-coating, propose a numbered change plan, and only after explicit user approval rewrite the needed parts in --!strict Luau tuned to that game. Use when the user asks how to make more Robux, why nobody buys, what to sell, game pass vs developer product, how to price, where to put shop buttons or product stands, how to raise conversion, ARPPU, ARPDAU or spend days, how to fix ProcessReceipt or lost purchases, how to do limiteds or loot boxes safely, or whether a monetization idea will hurt retention or the economy.
---

# Roblox Monetization: analyze → critique → plan → (approval) → rewrite

This skill finds out **what the game sells, why players would or wouldn't buy it, how they reach it, and what each product does to the economy and retention.** Then it fixes what's broken. It works for any genre, and nothing in it assumes a specific currency, product or price. Everything game-specific comes from Phase 1.

The knowledge comes from two Roblox producer talks:
- monetization: pain-point products, consumables and spend days, purchase pathways, placement at points of interest, and limiteds;
- process: data-driven iteration, one stat at a time, cross-referenced hypotheses, and guardrails.

It also draws on:
- Roblox's official docs on developer products, passes, ProcessReceipt health, Managed Pricing, subscriptions, rewarded video, Creator Rewards, DevEx, monetization analytics, Home recommendation signals, paid random items and the Rules of Conduct;
- established frameworks: jobs-to-be-done, loss aversion, anchoring, the scarcity principle, the Fogg Behavior Model, Self-Determination Theory, and Build-Measure-Learn.

It lives in `references/`.

**The one idea:** the products that sell **solve a real pain** players already feel: grind, loss, status, missing out. They sit **where the player is when they feel it**, and they **don't wreck the economy or retention** while doing it. Revenue is players × conversion × spend. Home recommendations reward play days and playtime first. A product that grows spend but shrinks D1 or playtime shrinks the top of that equation.

## The process is mandatory and gated

| Phase | Output | Writes code? |
|---|---|---|
| 1. Analyze | Game Profile + Product Catalog + Pathway Map (from code + data) | No |
| 2. Critique | No-mercy critique with evidence, score, top 3 money failures | No |
| 3. Change plan | Numbered changes, each tied to a finding, a metric and a guardrail | No |
| 4. **STOP** | Ask for approval | No |
| 5. Implement | `--!strict` code for approved items only | Yes |
| 6. Verify & hand off | Changes, Creator Hub steps, test purchases, what to measure and when | No |

**The approval gate is absolute.** Before the user explicitly approves in Phase 4, don't create, edit, move or delete any project file, config or instance. Reading files, searching and doing calculations is fine.

- **"go", "yes", "do it" or "approve all"** approves every item.
- **"1, 3, 5"** approves only those items.
- **"change 2 to …"** means revise, re-show and ask again.
- **A question isn't approval.** Answer it and wait.
- **If the user says "just fix it",** still show the plan (short) and stop.

If an approved item turns out to need something not in the plan (a data migration, a new product in Creator Hub, a price change for existing buyers, a new remote), stop and ask.

---

## Phase 1: Analyze (read-only)

Follow `references/14-analysis-and-critique.md` Part A.

1. **Find readable code** (Rojo/Argon, `src/`, `.luau`/`.lua`, `.rbxlx`). If there's none, stop and ask for an export.
2. **Receipt safety first.** Find every `ProcessReceipt` assignment and how it grants. Check:
   - it is idempotent by `PurchaseId`;
   - it waits for data;
   - it never returns `PurchaseGranted` before the grant is saved;
   - nothing is granted on the client or in `PromptProductPurchaseFinished`;
   - pass checks use `UserOwnsGamePassAsync` on the server.

   Lost or duplicated purchases are Blockers before anything else.
3. **Build the Product Catalog** (`13-product-design-templates.md`). For every developer product and pass, record:
   - id;
   - type: consumable or durable;
   - price (hard-coded or dynamic);
   - what it grants;
   - the pain it solves;
   - every pathway that reaches it;
   - its economy impact: minutes of play per Robux, multipliers, AFK earnings (`05`).
4. **Map the pathways and placement** (`04`):
   - the HUD shop;
   - a "+" next to the currency;
   - contextual offers;
   - world stands at points of interest (POIs);
   - NPCs;
   - end-of-round screens;
   - sales outside the game.

   Note the prompts that fire on join, during combat, or in a new player's first minutes.
5. **Policy scan** (`08`):
   - paid random items: % odds before purchase summing to 100, and `PolicyService` `ArePaidRandomItemsRestricted` checked, failing closed;
   - limited stock: real and global, or fake;
   - countdowns;
   - pressure flows.
6. **Instrumentation** (`10`):
   - `LogEconomyEvent` with IAP for Robux-bought currency;
   - a purchase funnel;
   - pathway attribution;
   - Configs/Experiments.
7. **Ask the user once**, compactly, for what code can't tell you. Skip anything already known:
   - the Monetization dashboard: revenue, paying users, conversion, ARPPU, ARPDAU, top products by sales;
   - spend days and Robux spent per user (Home recommendations);
   - D1/D7, playtime, first-play bounce;
   - audience feedback complaints;
   - what players actually do. Have they watched people play?

   Continue without waiting.
8. **Output the Game Profile, Product Catalog and Pathway Map.** Tag every claim `[code path:line]`, `[user]`, `[inferred]` or `[speaker anecdote]`.

## Phase 2: Critique (no sugar-coating)

Follow `14` Part B and the checklist in `12`.

- **Open with the verdict:** the single biggest reason the game earns less than it should, or the biggest risk it's taking. Give the evidence. No praise.
- **Receipt and policy Blockers come first, always:** lost purchases, double grants, client grants, missing odds, fake scarcity.
- **The pain test.** For each product: what pain does it solve, and is that pain real and frequent (observed play, feedback, data)? "Nice-to-have" products are findings. So are real pains with no product, and products with no pathway at the moment the pain is felt.
- **The consumable test** (`03`):
  - Are repeatable benefits wrongly sold as passes?
  - Are permanent-feeling benefits wrongly sold as consumables?
  - Do timed products persist across servers, cap stacking, and say whether they run while offline?
- **The pathway test** (`04`):
  - Can a player reach each product within one tap of feeling the need?
  - Is the paid option at the highest-traffic spot?
  - Is anything intrusive: on join, on the first failure, uncapped, or during onboarding?
- **The economy test** (`05`). Compute minutes-of-play per Robux for every currency or boost product at early, mid and late stage. Show the numbers. Flag:
  - packs that skip whole progression stages;
  - uncapped multipliers;
  - AFK earnings that break the loop;
  - pay-to-win in PvP.
- **The guardrail test** (`09`). Has any product hurt D1, playtime or bounce? If there's no data, say what would tell you.
- **Every finding includes:**
  - severity (Blocker/Major/Minor);
  - evidence;
  - which metric it hurts (conversion, ARPPU, ARPDAU, spend days, D1, playtime, trust/policy);
  - the reference file.
- **Give a score out of 100** (rubric in `12`) and the **top 3 money failures**, ranked.
- **Correct the user's wrong assumptions directly.** Common ones:
  - "more products = more money";
  - "make everything a pass";
  - "limited means I can say limited";
  - "open the shop whenever they can't afford something";
  - "auto-collect pass will sell" (it may sell and still kill the loop);
  - "price low to sell more" (cheap currency destroys the economy).

## Phase 3: Change plan

Follow `14` Part C. Numbered, ordered by impact:

1. Receipt and grant safety.
2. Policy and honesty Blockers.
3. Instrumentation, if missing.
4. Economy-breaking products.
5. Missing must-have products for observed pains.
6. Consumable/pass fit.
7. Pathways and placement.
8. Pricing and ladders.
9. Limiteds/status.
10. Polish.

Each item:

```
N. <title>  [Blocker|Major|Minor]
   Fixes: <finding ids>
   Change: <exact change in this game's terms — product, price hypothesis, duration, cap, pathway, placement>
   Files: <create/modify/delete paths following the project layout>
   Creator Hub work for the user: <create product X at price Y, enable Managed Pricing, config keys> or "none"
   Data impact: <new saved keys, migrations, existing buyers (grandfather/compensate)> or "none"
   Verify with: <metric + guardrails (D1, playtime, bounce) + when to read>
   Risk: <economy, retention, trust, policy>
```

Plan rules:
- **Fix receipts before selling anything new.** Selling more through a broken handler multiplies the damage.
- **Free path first.** If players suffer a pain, give a free, fair answer first (as in the speaker's free base lock), then a paid premium version. Never worsen the free path to sell relief.
- **Every currency or boost product comes with its economy math,** and a cap or scaling rule (`05`).
- **One monetization change per measurement window,** or run a Configs/Experiments test (14–60 days) for price and product tests (`09`).
- **Existing buyers are never devalued silently.** Converting a pass to a consumable means grandfathering the people who already own the pass.
- End with the approval line:
  > Reply "go" to apply all, list numbers to apply some (e.g. "1, 3, 4"), or tell me what to change.

## Phase 4: STOP

Send Phases 1–3 as one message. End the turn. Don't write or "prepare" code.

## Phase 5: Implement (approved items only)

Read `references/11-luau-implementation.md` first. Mandatory:

- **`--!strict`** in every file you create. Keep strict files strict. Put new logic in new strict modules if full strictness would force unrelated rewrites.
- **Use `task.*` only.** No deprecated or invented APIs.
- **Exactly one `ProcessReceipt` in the game:**
  - idempotent by `PurchaseId`;
  - waits for data;
  - returns `NotProcessedYet` on any doubt;
  - returns `PurchaseGranted` only after the grant is committed.
- **The server grants everything.** Prompts can start from the client or a world stand, but they go through one validated, rate-limited server entry point with pathway attribution.
- **Reuse the game's save system** through an adapter. Add new keys with defaults, and version migrations. Never wipe progress.
- **No hard-coded price text.** Read prices with MarketplaceService (Managed Pricing ready).
- **Timed consumables** store an absolute expiry on the server. Stacking extends duration up to a cap.
- **Contextual offers** are capped per session, with a cooldown, never on the first failure, never during onboarding or combat, and easy to close.
- **Limited stock** is global and server-authoritative, reserved before the prompt, with a fallback grant if it sells out mid-purchase.
- **Paid random items:**
  - odds shown before purchase, summing to 100, from the same table the roll uses;
  - `PolicyService` checked, failing closed.
- **Log** Robux-bought currency with `LogEconomyEvent` (IAP), the purchase funnel, and pathway attribution.
- **Match project style:** paths, naming, module shape, UI framework.

## Phase 6: Verify & hand off

- Re-read every changed file for type errors, nil paths, unvalidated remotes, client-side grants, and yields inside grant functions. Run `selene`, `stylua --check` and `luau-lsp analyze` if available. Report the results honestly.
- Hand-off contents:
  - the files changed;
  - the Creator Hub steps (products to create or edit, with prices; Managed Pricing; config keys);
  - the Studio test-purchase script:
    - buy while data is loading;
    - rejoin after a failed grant;
    - buy twice fast;
    - sell out a limited across two servers;
    - a restricted-policy account;
  - which dashboards to read and when: product sales and conversion after ~24 h (up to 3 days for new games); spend days, D1/D7 and playtime after 7+ days; experiments after 14+ days;
  - the keep/revert rule for each change.
- State plainly what wasn't tested. Claude can't run Studio or make real purchases.

---

## Reference files: load what the current phase needs

| File | Use |
|---|---|
| `references/14-analysis-and-critique.md` | **Always.** Discovery, Game Profile, Product Catalog, critique format, change plan |
| `references/12-audit-checklist.md` | Phase 2: checklist, severity, scoring |
| `references/11-luau-implementation.md` | Phases 3 and 5: receipts, timed effects, passes, prices, pathways, world stands, contextual offer, limited stock, paid random guard, telemetry |
| `references/13-product-design-templates.md` | Catalog, opportunity cards, consumable/pass specs, pack ladder calculator, pathway map, experiment card |
| `references/01-monetization-fundamentals.md` | Revenue sources, metrics and formulas, segments, how monetization and retention interact |
| `references/02-pain-point-product-design.md` | Pain taxonomy, must-have test, finding pains, ethical line |
| `references/03-consumables-and-spend-days.md` | Consumables vs passes, spend days, timed boost design |
| `references/04-purchase-pathways-and-placement.md` | Pathways, contextual offers, POI placement, limits |
| `references/05-economy-safety.md` | Minutes-of-play per Robux, caps, AFK earnings, PvP fairness |
| `references/06-limiteds-scarcity-and-status.md` | Honest limiteds, global stock, status visibility |
| `references/07-pricing-and-managed-pricing.md` | Ladders, anchoring, Managed Pricing, dynamic prices, DevEx math |
| `references/08-ethics-policy-and-kids.md` | Paid random items, Rules of Conduct, dark patterns to refuse |
| `references/09-experiment-loop-and-guardrails.md` | Hypothesis with 3 sources, one stat at a time, keep/revert, guardrails, team process |
| `references/10-measuring-monetization.md` | Dashboards, events, purchase funnel, diagnostics |
| `references/source-transcript.md` | Original talk wording, with accuracy notes |

Related skills: `roblox-core-loop` (economy sources and sinks, progression: monetization sits on top of it), `roblox-first-minute` (no purchase pressure in the first session), `roblox-market-fit` (packaging; thumbnail testing). If the loop isn't fun, monetization only speeds up the exit.

## Facts that must be right (verified Dec 2026)

1. **Products:**
   - Developer products are repeatable: potions, temporary boosts, currency.
   - Passes are one-time and permanent.
   - Prompt from a player action with `MarketplaceService:PromptProductPurchase(player, id)`.
   - Grant only in the server's `MarketplaceService.ProcessReceipt`.
   - `PromptProductPurchaseFinished` is not a grant signal.
2. **ProcessReceipt health:**
   - Roblox checks it continuously.
   - If it finds a problem with Listed developer products, a banner and report appear in Creator Hub (Monetization → Shop), and those products stop showing outside the game until they're fixed and "Mark as fixed" is clicked.
   - Products bought outside the game are processed when the player joins, often before data loads, so wait for data or return `NotProcessedYet`.
   - `NotProcessedYet` doesn't refund. Roblox retries later.
3. **Home signals:**
   - "Most important": PTR, first-play bounce, play days, playtime.
   - "Also important": co-play days, qualified sessions, **spend days** (average unique days users spend Robux) and **Robux spent per user**.
   - All are averages per user, from organic Home Recommended-for-You users only.
   - Windows moved from 7 to 28 days in June 2026. The transcript's "7-day spend days" is the old framing.
4. **Monetization dashboard formulas:**
   - paying users = DAU who purchased;
   - conversion = paying users / DAU;
   - ARPPU = revenue / paying users;
   - ARPDAU = revenue / DAU.
   - High ARPPU with low ARPDAU means revenue comes from a few players.
5. **Managed Pricing:**
   - It combines price optimization and regional pricing.
   - Developer product prices must be read dynamically (`GetProductInfoAsync` / `GetDeveloperProductsAsync`), not hard-coded.
   - Trading and gifting need `GetUsersPriceLevelsAsync`.
   - VPN users see the default price.
6. **Paid random items:**
   - Show every outcome's % odds before purchase, summing to 100 (worldwide, 2026).
   - Respect `PolicyService:GetPolicyInfoForPlayerAsync(player).ArePaidRandomItemsRestricted`.
7. **Rules of Conduct:** no misleading or inaccurate item descriptions, and no misleading content to drive engagement. A fake "limited" or fake countdown violates the spirit, and likely the letter.
8. **Other income:**
   - **Subscriptions** can be priced in Robux (minimum 49).
   - **Rewarded video:**
     - Open to ads-eligible creators since Feb 18, 2026: 13+, ID-verified, public game, ≥2K unique visitors/month.
     - Only Roblox's native format has been allowed since May 4, 2026.
   - **Creator Rewards:** 5 Robux/day per Active Spender for whom the game is one of their first three of the day with 10+ minutes, plus Audience Expansion.
   - **Roblox Plus** (Apr 30, 2026): Roblox covers subscribers' discounts, so creator earnings per item are unchanged.
9. **DevEx:**
   - $0.0038 per earned Robux (since Sept 5, 2025; $0.0035 before).
   - A higher U.S. 18+ rate for qualifying purchases took effect June 8, 2026.
   - Never assume a creator revenue share percentage. Read earned Robux from the dashboard.
10. **Economy events:**
    - `AnalyticsService:LogEconomyEvent(player, flowType, currency, amount, endingBalance, transactionType, itemSKU?, customFields?)`.
    - Use transaction type IAP for Robux-bought currency.
    - Server only. Max 3 custom fields. Log after success.
11. **Audience:**
    - About 80% of players are on mobile.
    - Age-checked users (Q1 2026): 36% under 13, 38% aged 13–17, 26% 18+.
    - Assume children are buying.

## Core principles (detail in the references)

1. **Sell relief from real pains,** found by watching play, reading feedback, and reading data. Never invent or worsen the pain. (`02`)
2. **Free path first, premium second.** A fair free answer protects retention. The paid version adds convenience or duration. (`02`, `08`)
3. **Consumables for repeatable needs, passes for permanent identity and convenience.** Consumables raise spend days. Don't nickel-and-dime permanent things. (`03`)
4. **Put the product where the need happens.** A HUD shop, a "+" on the currency, capped contextual offers, and world stands at the highest-traffic POIs. (`04`)
5. **More pathways help only until they become clutter or pressure.** Test each one. (`04`)
6. **Protect the economy.** Price currency and boosts in minutes-of-play, scale packs to progression, cap multipliers, keep the core verb meaningful. (`05`)
7. **Status sells only when it's visible and honest.** Real limited stock, enforced globally. (`06`)
8. **Price with ladders and anchors, read prices dynamically,** and let Managed Pricing test them when eligible. (`07`)
9. **Kids are buying.** Odds, policy checks, no dark patterns, no pressure in the first session. (`08`)
10. **One change, three evidence sources, guardrails on retention.** Keep it or revert it based on data, not on Robux alone. (`09`, `10`)
11. **No receipt bugs, ever.** Lost purchases cost trust, refunds and outside-game visibility. (`11`)

## Hard rules: call these out as bugs whenever you see them

- More than one `ProcessReceipt`. No `PurchaseId` idempotency. `PurchaseGranted` returned before the grant is saved, for an unknown product, or when the player is absent.
- Grants in client scripts, in `PromptProductPurchaseFinished`, or from remotes that name amounts.
- Pass benefits stored as a saved flag instead of derived from ownership. Ownership checked only on the client.
- Paid random items without % odds before purchase, or without the `PolicyService` check. Odds UI not read from the roll table.
- A "limited" without a global, server-enforced stock count, or one that restocks silently. Fake countdowns. Fake "only N left".
- Purchase prompts or auto-opened shops on join, in the first minutes, on the first failure, during combat, or uncapped.
- A currency pack or boost that skips whole progression stages. Uncapped multiplier stacking. An auto-collect/AFK product that removes the core verb.
- A pain deliberately created or worsened to sell the relief.
- Hard-coded price text.
- Products in the catalog with no pathway, or pathways to products that don't exist.
- `wait`/`spawn`/`delay`, missing `--!strict` in new code, unvalidated remotes.
- Invented Roblox stats, APIs, prices, revenue claims or facts about specific games. Speaker numbers must be labelled as anecdotes.

## Tone

- Direct and short. The worst problem goes first.
- Numbers and `path:line`, not adjectives. Show the minutes-of-play math.
- When something is unknown, say "unknown, here's what would tell us".
- When money and player experience trade off, name the trade-off, recommend one option, and say which guardrail metric decides.
