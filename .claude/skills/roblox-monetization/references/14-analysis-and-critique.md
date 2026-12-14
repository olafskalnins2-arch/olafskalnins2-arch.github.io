# 14 — Analysis and Critique Procedure

This file is the operating procedure for Phases 1–3 of `roblox-monetization`. Follow it in order. The user's view of what sells is a claim. The code, the dashboard and observed play are the facts.

---

## Part A — Analyze (read-only)

### A1. Receipt and grant safety (always first)

```
grep -rn "ProcessReceipt" --include=*.lua* .
grep -rn "PromptProductPurchase\|PromptGamePassPurchase" --include=*.lua* .
grep -rn "PromptProductPurchaseFinished\|PromptGamePassPurchaseFinished" --include=*.lua* .
grep -rn "UserOwnsGamePassAsync" --include=*.lua* .
```

Open every hit. Answer each question with `path:line`:

| Question | Blocker if |
|---|---|
| How many `ProcessReceipt` assignments? | More than one, or none while developer products exist |
| Is `PurchaseId` recorded and checked before granting? | No, so duplicate grants on retry are possible |
| Does it wait for player data before granting? | No. Purchases made outside the game or right at join are lost |
| When is `PurchaseGranted` returned? | Before the grant is saved, for unknown product ids, or when the player isn't in the server |
| Does anything grant in `PromptProductPurchaseFinished` or on the client? | Yes |
| Are pass benefits derived from server-side ownership checks? | Only on the client, or a saved flag that can drift |
| Are web calls wrapped in `pcall`? | No. An error inside the callback means the grant is lost or retried forever |

If Creator Hub shows a "ProcessReceipt needs a fix" banner, ask the user for the report. Products in it are hidden outside the game.

### A2. Product Catalog

Find every product id: config modules, constants, `PromptProductPurchase` arguments, shop UI. Ask the user to paste the Creator Hub product and pass list with prices and sales if it's not in code. Fill the catalog from `13-product-design-templates.md`:

| Key | Id | Type | Price (source) | Grants | Pain solved | Pathways | Economy impact | Sales rank |
|---|---|---|---|---|---|---|---|---|

- **Type:** consumable (developer product) or durable (pass). Flag mismatches (`03`).
- **Price source:** hard-coded text in UI (finding), or read at runtime.
- **Grants:** exact effect, with `path:line`.
- **Pain solved:** effort/grind, loss/threat, status, missing gains, convenience, social, access (`02`). "None" is a finding.
- **Economy impact:** for currency and boosts, compute **minutes-of-play per Robux** at early, mid and late stage (`05`). Use the game's earn rates from code: grant handlers and upgrade tables.

### A3. Pathway Map and placement

For each product, list every way to reach it (`04`):
- HUD shop;
- a "+" next to the currency;
- contextual (insufficient funds; at a collect pad);
- world stand or POI;
- NPC;
- end of round;
- outside the game (details page).

Note the timing rules: on join? during onboarding? during combat? capped? Find the highest-traffic spots from the map and code: spawn, base entrance, collect points, upgrade boards. Check whether paid options sit there.

### A4. Policy and honesty scan

```
grep -rn "ArePaidRandomItemsRestricted\|GetPolicyInfoForPlayerAsync" --include=*.lua* .
grep -rniE "limited|only [0-9]+ left|stock|countdown|expires" --include=*.lua* .
grep -rniE "egg|crate|chest|spin|wheel|gacha|roll|luck" --include=*.lua* .
```

- **Paid random items:** % odds visible before purchase and summing to 100, from the same table the roll uses; the `PolicyService` check present and failing closed.
- **Limiteds:** is the stock global and server-enforced? Does it ever restock?
- **Countdowns:** do they reflect a real end date?
- **Pressure flows:** auto-opened shops, prompts on join, repeated prompts.

### A5. Instrumentation

Check for:
- `LogEconomyEvent` with IAP for Robux-bought currency;
- a purchase funnel;
- pathway attribution;
- product-granted events;
- Configs/Experiments use.

Missing instrumentation makes every later decision a guess. It goes in the plan early.

### A6. Ask the user (one message)

```
To judge monetization I need (rough is fine):
1. Monetization > Overview, last 28 days: revenue, paying users, conversion, ARPPU, ARPDAU.
2. Top products by sales (screenshot), with prices.
3. Home recommendations: spend days, Robux spent per user; plus D1, D7, playtime, first-play bounce.
4. Audience feedback: top complaints (paste a few).
5. Have you watched players play? What do they do that you didn't design for (AFK, exploits, quitting points)?
6. Any product you added recently and what happened to revenue AND playtime/D1 after it.
```

Continue without waiting. Mark unknowns.

### A7. Output: Game Profile + Product Catalog + Pathway Map

```
## Game Profile
Core loop: <verb → reward → upgrade> [code]
Currencies: <names, sources, sinks> [code]
PvP / stealing / risk systems: <...> [code]
Audience signals: <...>
Receipt safety: <OK | Blockers with path:line>
Policy: <paid random? odds? PolicyService? limiteds?>
Instrumentation: <present / missing>
Data provided: <list> | Unknown: <list>

## Product Catalog
(table from A2)

## Pathway Map
(per product: pathways, timing rules, placement)
```

---

## Part B — Critique

### B1. Verdict first

Use one paragraph: the single biggest money problem or risk, with evidence. Examples of the right register:

- "Your `ProcessReceipt` returns `PurchaseGranted` before the save, and never checks `PurchaseId` (`ServerScriptService/Shop.server.lua:41`). Every server crash during a purchase loses a paid item. Every retry double-grants. Fix this before selling anything else."
- "You sell one product: a permanent 2x cash pass. Players who want more have nothing to buy, and your spend days can't rise. Your top pain, from feedback and from the steal handler (`StealService.lua:88`), is getting robbed while AFK, and you sell nothing for it."
- "Your 9-Robux cash pack grants 1,000,000 cash. Early earn rate is ~300/min [code], so that's about 55 hours of play for 9 Robux. It skips the first four zones. The pack is destroying your progression."

Wrong register: "Nice shop! A few tweaks could boost revenue."

### B2. The five tests

1. **Pain test** (`02`). For each product, is the pain real (observed play, feedback, data) and frequent? Is there a real pain with no product, or a product with no pain?
2. **Consumable test** (`03`).
   - Repeatable needs sold as passes → lost spend days.
   - Permanent-feeling benefits sold as consumables → resentment.
   - Timed products: saved expiry, stacking capped, offline behavior stated.
3. **Pathway test** (`04`).
   - Is each product one tap from the moment of need?
   - Is the paid option at the highest-traffic POI?
   - Is anything intrusive or uncapped?
4. **Economy test** (`05`). Minutes-of-play per Robux at each stage. Flag:
   - stage-skipping packs;
   - uncapped multipliers;
   - AFK products that delete the core verb;
   - pay-to-win in PvP;
   - a paid protection product that turns non-payers into the only targets.
5. **Honesty test** (`06`, `08`):
   - odds;
   - the policy check;
   - real stock;
   - real timers;
   - no prompts on join or in the first minutes;
   - a free path that stays fair.

### B3. Read the data (if given)

Use `10`:

| Pattern | Likely cause |
|---|---|
| Low conversion | No must-have product, no pathway at the moment of need, prices hidden or confusing |
| High ARPPU, low ARPDAU | A few heavy spenders; nothing for everyone else (cheap consumables, starter value) |
| Many prompts, few purchases | Weak value or wrong price at that moment; check the pathway |
| Sales up, playtime or D1 down | The product skips or removes the fun (pay-to-skip, AFK products) or pressures players |
| Spend days flat | No repeatable consumables, or they're hidden |
| One product dominates | Find the pain behind it and serve its neighbours (ladder, consumable version) |

Don't call a correlation a cause. Name the guardrail metric that would confirm it.

### B4. Finding format

```
F<n>. <one-line finding>  [Blocker|Major|Minor]
   Evidence: <path:line | dashboard number [user] | computed minutes-of-play | [speaker anecdote] | needs data>
   Hurts: <conversion | ARPPU | ARPDAU | spend days | D1 | playtime | trust/policy | economy>
   Principle: <ref file + rule>
```

Severity:
- **Blocker:** a receipt bug, client grants, a policy violation (odds, PolicyService, fake scarcity), or an economy-destroying product.
- **Major:** a clear revenue or retention effect.
- **Minor:** polish.

### B5. Score, top 3, corrections

Score /100 using `12`. Give the top 3 failures by expected impact. Correct the user's wrong assumptions in one line each.

Common wrong assumptions:
- **"More products = more money."** Products without a pain or a pathway add clutter.
- **"Make everything a pass."** Repeatable needs belong in consumables.
- **"Open the shop whenever they can't afford something."** Cap it. Never on the first failure.
- **"Limited = I can write 'limited'."** The stock must be real and global.
- **"Sell auto-collect."** It may sell, and still delete the core verb and the reason to play.
- **"Price it cheap so more people buy."** Cheap currency skips progression.
- **"It made more Robux, so it worked."** Check D1, playtime and bounce too.

---

## Part C — Change plan

### C1. Order

1. Receipt and grant safety.
2. Policy and honesty Blockers.
3. Instrumentation.
4. Economy-breaking products: rescale, cap or retire. Grandfather existing buyers.
5. Must-have products for observed pains. Free path first, then the premium consumable.
6. Consumable/pass fit.
7. Pathways and placement: a "+" on the currency, capped contextual offers, world stands at POIs.
8. Pricing: ladders, anchors, dynamic price display, Managed Pricing if eligible.
9. Limiteds and status: honest stock, visible status.
10. Polish.

### C2. Each new product needs its full spec

From `13`:
- the pain and its evidence;
- the type;
- the price hypothesis, and the ladder position;
- the grant;
- duration and stacking cap (consumables);
- the economy math (minutes of play at each stage);
- the pathways and placement;
- the guardrail metrics and the keep/revert rule.

### C3. Measurement plan

For each change:
- the hypothesis, backed by ≥3 evidence sources (`09`);
- the primary metric;
- the guardrails (D1, playtime, first-play bounce, session length, FTUE funnel);
- the read date (~24 h for sales, 7+ days for spend days and D1/D7, 14+ days for experiments);
- the keep/revert rule, written before shipping.

Don't ship two monetization changes in the same window unless they run as a Configs/Experiments test.

### C4. Close

Give the totals: the number of items, which items need Creator Hub work (new products, prices), and which need data migrations. Then the approval line from SKILL.md. Stop.

---

## Quality bar

- Every number has a source: code, a user-provided dashboard, or your own computation with the inputs shown. Speaker revenue and CCU figures are anecdotes, never benchmarks.
- Never recommend a dark pattern, even if the user asks. Explain the cost (policy, trust, retention) and offer the honest version (`08`).
- If the honest answer is "monetization isn't your problem; your D1 is 6%", say it in the verdict and point to `roblox-first-minute` or `roblox-core-loop`.
- Keep it short. The user reads the verdict, the top 3, and the plan numbers.
