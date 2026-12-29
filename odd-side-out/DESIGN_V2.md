# ODD SIDE OUT: design v2 (final)

Replaces DESIGN.md where they disagree. The kid majority settled critic vs designer fights unless policy or tech blocked it.

## 1. Verdict on owner wishes

| Wish | Verdict | Why |
|---|---|---|
| 50 players per server | CHANGE: 40 in one arena | Big count screens over every platform make it readable. 40 keeps match length under 90 s and phones at 60 fps. |
| 3 or 4 platforms | ACCEPT, auto layout by number alive | No split queues. The rule never changes. |
| Smart bots with personalities | ACCEPT, fair inputs only | They trick you, but see only what you see. |
| Bots in friends' avatars, [BOT] tag | REJECT | A real kid's look on a fake player that dies, without consent, is near impersonation under the Community Standards. Kids think the friend is online. |
| Join a server starting in ~30 s | CHANGE: every server is always ~20 s from a round | Scripts can't choose your public server without a lobby place and teleports (+5-15 s, breaks "join friend"). |
| Full monetization | ACCEPT, cosmetics only | No pay-to-win, no random items. |
| Map | ACCEPT, one theme (Candy Sky) | 5 themes is 5x the art. |
| GUI, shop, settings | ACCEPT, small | 2 shop tabs, 5 settings. |
| A bit scary | CHANGE: tense and funny | Under-13s. No jump scares. |

## 2. Core rules and modes

**One rule: the LEAST crowded platform survives. All others fall.** HUD says "FEWEST SURVIVES".

- Empty platforms don't count.
- If only one platform has people, it falls and the round replays (`MAX_REPLAYS` = 2, no coins). After that, all on it are out.
- **Tie: LAST IN loses.** Among platforms tied for fewest, the one that gained a player most recently falls. A "LAST IN" tag floats over that player.
- **Who counts:** one server snapshot at T-0. You count if your `HumanoidRootPart` is inside a platform's zone part (XZ bounds, ±6 studs of its top). Bridge, hub or mid-air = out. Edges glow; a "YOU COUNT" chip lights up.
- **T-3 gate lock:** gates close on every platform. Counts freeze to "?". Shove turns off.
- **Shove (not in the finale):** range 9, force 65, cooldown 3 s, 1.5 s immunity. Server checks range and cooldown, then the target's client applies the impulse (clients own their physics). A server position check flags clients that ignore it.

| Alive | Layout | Timer |
|---|---|---|
| 20+ | 4 platforms | 12 s |
| 9-19 | 3 platforms | 12, then 10 s |
| 3-8 | 2 platforms | 10, then 8 s |
| 2 | COLLAPSE FINALE | 20 s max |

About 65-75% are cut per round. A "3 SIDES NOW" banner (1.5 s) marks layout changes.

**COLLAPSE FINALE:** final 2 on a 7x7 grid of 4-stud tiles. A tile drops 0.6 s after you step on it. Last one up wins. At 20 s the rest drop in a spiral. Decided by position, no shove.

**Twists** (round 2+, 40% chance, one per match): BLIND COUNT, LOW GRAVITY, SPEED RUSH, SHOVE FRENZY (0.8 s cooldown).

## 3. Match flow and timings

| Step | Time |
|---|---|
| Intermission on the balcony | 8 s |
| Spawn on the hub ring, frozen, 3-2-1 | 2 s |
| Bridge timer | 12 / 10 / 8 s |
| Last 5 s: planks flash, tick speeds 1.0→1.6, heartbeat | |
| T-0 snapshot, planks fall outward 0.05 s apart | |
| +0.4 s counts slam on screen; +0.8 s losers' chains snap, platforms tilt and drop; survivor glows gold; FOV punch 70→78→70, camera stays yours | |
| Result card: "SURVIVED +10" / "FELL: BLUE had 1 more" | 2 s |
| Win spotlight to the whole arena | 4 s |

Round ≈ timer + 7 s. A 16-contestant match: 16 → ~5 → ~2 → finale, about 75 s. Hard cap 90 s (then a 6 s 2-platform round).

**One arena.** Every platform has a giant count screen (SurfaceGui on a 20x12 board on a pole) plus the HUD row. The screens show the same "?" in the last 3 s.

**Falling is funny:** ragdoll, cartoon "whoooa", a bouncy cloud slides you to the balcony in 2 s.

**After death:** "NEXT MATCH IN 0:41". Meanwhile **Ghost Bets**: giant buttons, "Which side survives?", 5c per hit, max 25 per match. Ghosts see the same counts as the living, "?" included.

The match ends the moment its last human is out (the bots don't play on). Worst wait after a round-1 death is about 75 s, average about 40 s, all of it with Ghost Bets.

## 4. Player count and matchmaking

- Max Players 40, all in one arena.
- Bots fill to 16. 16+ humans = 0 bots.
- A joiner takes a bot's slot at the next round start, while 4+ are alive (everyone respawns on the hub ring, so the swap is clean). Target: median join-to-play under 20 s, worst ~75 s if no bot slot is free, Ghost Bets during any wait.
- "You'll play in this one" only if `MatchStartsAt` (workspace attribute vs `workspace:GetServerTimeNow()`) is 15+ s after the client fires `ClientReady` (sent after `game:IsLoaded()` and `CharacterAppearanceLoaded`). Else "You're in the next one (0:31)".
- Friends: random spawn angles, no reward for surviving together.
- No lobby place or MemoryStore routing until 1,500+ peak CCU.
- Private servers 99 R$/month (`game.PrivateServerId ~= ""`, `game.PrivateServerOwnerId`): owner sets layout, bot fill 0-16, timer speed.

## 5. Bots and personalities

**Look:** 40 curated R6 outfits (free classic clothing) via `HumanoidDescription`, antenna accessory, grey "[BOT] Pixel" nameplate, bot icon on the leaderboard. Bots are not `Player`s, so not in Roblox's count. Never Robux cosmetics.

**Fair inputs:** replicated counts (1 s refresh, "?" at T-3), contestants within 60 studs, time left. Same speed 16, shove and gate lock.

**Brain loop:**
1. Think every 0.4-0.9 s, random phase. Max 4 bots think per frame (Heartbeat budget).
2. Reaction delay lognormal, mean 450 ms (Reader 300, weak 600).
3. `reach = distance/16 + 0.3`. Reachable only if `reach < tLeft - 3`.
4. Predicted count = shown count + nearby contestants moving toward it.
5. Switch only if the new target is predicted 2+ smaller. Do a 0.3 s double-take stop first.
6. Flip guard: max 2 bots start a switch in any 0.5 s window. No mass flips.
7. Weak bots (iq < 0.4) misread counts by ±1, 20% of the time.

| Type | Share | Rule |
|---|---|---|
| Herder | 30% | Follows where nearby bodies go. Margin 3+ at T-5: 40% panic flip to the smallest. |
| Contrarian | 25% | Goes to the predicted smallest; re-flips if the margin swings 2+. |
| Late Switcher | 20% | Lingers, commits at T - (reach + 0.8-2.0 s). 10% misjudge and get locked out. |
| Reader | 25% | Predicts where herders and humans will end up, picks the smallest after that. Softmax τ 0.15. |

**Traits:** Bluffer 15% (fakes one way, breaks at T-4.5). Shover 15% (targets someone near an edge whose fall changes the count most). On humans: 1 shove per bot per round, none in a player's first 3 matches, 30% less accurate, max 2 bots per target.

**Callouts:** grey icons (←, →, !, ?, skull), no fake chat. Idle jumps, a scream on a fall, a win emote. Head turns via a `LookTarget` attribute animated on the client.

**New players:** matches 1-3 use 10% Readers and 45% Herders, ramping to normal by match 10. Targets: ~20% wins early, 8-12% later in mixed lobbies.

**Final 3 with a human:** no Readers, τ 0.6, still trying for real. Bots can win honestly. Losses pay by placement.

**Cost:** `SetNetworkOwner(nil)`, `MoveTo` at 4 Hz, Climbing/Swimming/Seated/FallingDown off via `SetStateEnabled`. Prove 28 bots + 40 humans in the MicroProfiler; fallback fill 12.

## 6. Map and feel

**Candy Sky:** pastel islands, bright cloud sea, toy-like daylight.

- **Arena (one):** 28x28 hub, 4 arms 30 long x 12 wide, 4 platforms 30x30, all equidistant. Fewer platforms = arms retract (1.5 s tween). Finale grid rises from the hub.
- **Colors:** blue #2F80FF circle, orange #FF8A1F triangle, purple #9B5CFF square, teal #19C2B0 diamond. Never red next to green.
- **Balcony:** overlooks the arena. Match countdown board, weekly board, top-3 statues. Shop is a GUI.
- **Streaming:** on; arenas `ModelStreamingMode.Persistent`; fallen parts re-anchored from cached CFrames.
- **Audio:** lobby, tension and finale-drum stems. SoundGroups Music/SFX/UI. Last 5 s: drone, heartbeat, vignette. FOV stays 70. Licensed or own audio only.
- **Performance (40 players, 3 GB phone, 60 fps):** no per-player `Highlight` (cap ~31), use a `BillboardGui` dot. Client-only debris, `Debris:AddItem` 2 s. Max 8 death effects at once. Low FX default from `UserGameSettings.SavedQualityLevel`.
- **Maturity:** answer honestly; expect "Mild".

## 7. GUI and settings

**Root:** one ScreenGui, `ScreenInsets = CoreUISafeInsets`. UIScale = clamp(min(X,Y)/720, 0.5, 1.3); touch targets authored at 88 px. Fredoka One numbers, Gotham text, icons not emoji. Prompts swap on `LastInputTypeChanged`.

**HUD:**
- Timer top centre, red pulse in the last 5 s.
- 2-4 count pills (color, shape, total, share bar). Gold "SURVIVES" crown on the smallest occupied pill, flickers on ties, hidden at "?". Empty pills say "EMPTY".
- "YOU COUNT" chip or "PICK A SIDE!". "Alive 9/16" top left.
- Shove: `ContextActionService:BindAction("Shove", fn, true, Enum.KeyCode.F, Enum.KeyCode.ButtonX)`, `SetPosition` left of jump. Test on 667x375.
- Feed: shove kills and one line per collapse ("BLUE fell: 7 out").

**Tutorial (first match):** 3 s sweep "FEWEST SURVIVES", crown callout, "Push them!" pulse, then "Switch late. Counts change." Replay in Settings.

**Shop (2 tabs, never during a round):** Items (one grid with filter chips; pre-rendered card images since ViewportFrames don't render Trails or particles; live preview on an in-world stage dummy) and Passes & Coins. Gamepad navigation via `Selectable`, `GuiService.SelectedObject`, `NextSelection*`.

**Settings (5, saved on close):** Music, SFX, Camera shake (Low on phones), Reduce motion, Colorblind (stripes). Haptics gamepad-only.

## 8. Shop and monetization

**Rules:** money never touches speed, shove, timers, info or revives. No random items. No prompts in the first 60 s or in a round. Max 1 auto-prompt per match. Respect `PolicyService:GetPolicyInfoForPlayerAsync`.

**Tech:** `PromptGamePassPurchase`, `PromptProductPurchase`, `UserOwnsGamePassAsync` (cached). `ProcessReceipt` writes the PurchaseId and grant in one `UpdateAsync`, returns `PurchaseGranted` only after the save.

| Item | Type | Price | Effect |
|---|---|---|---|
| 2x Coins | Pass | 149 R$ | Doubles Earned Coins |
| VIP | Pass | 249 R$ | Gold nametag, VIP trail, +1 emote slot, +10% coins |
| Emote Pack | Pass | 99 R$ | 6 emotes |
| Replay Cam | Pass | 79 R$ | Slow-mo replays, free cam between rounds; no live info |
| Starter Bundle | Pass | 99 R$ | Ember + Ocean, 500c, "Founder"; first 5 sessions, no timer |
| Coins | Product | 500 = 49, 1,200 = 99, 3,000 = 199 R$ | Largest pack 3,000 |
| Ghost Flair x10 | Product | 25 R$ | Ghost emote between rounds |
| Private server | Roblox | 99 R$/month | Mode, bots, timer |
| Bridge Club | Subscription | lowest tier (verify) | 100c/day, 1 keep-forever item a month |

| Cosmetic | Coins | Robux |
|---|---|---|
| Trails | 100, 250, 400, 600, 1,200, 3,000 | Galaxy 149, Lava Crack 199, Glitch 249 |
| Auras | 2,000-6,000 | Halo 199, Storm 299 |
| Death effects | 800-4,000 | 99-249 |
| Win poses | - | 149-349 |
| Emotes | 1,500 | 50-150 |

**Earn-only (Earned Coins, separate from bought):** "Odd Crown" aura 12,000; titles "Contrarian" (10 wins from a group of 3 or fewer) and "Bridge Troll" (50 shove kills); rank trails.

**Premium:** +10% coins, monthly "Premium Gift" (`MembershipType.Premium`). Premium Payouts reward play time.

The 4 s win spotlight and slow-mo final fall give cosmetics an audience.

## 9. Progression and retention

**Earned Coins:** play 5, survive a round 10, Ghost Bet 5 (max 25), top 50% +10, top 25% +20, 2nd +40, win +100 plus 3 per human beaten (max +60). Round-1 death ≈ 15c, median ≈ 30c, winner ≈ 200c. First trail by match 3. Crown in 40-60 hours.

**Ranks** by wins: Rookie 0, Sneaky 3, Mind Reader 10, Odd One 30, Bridge Legend 100, Untouchable 300. Streak shown on the nameplate.

**Boards:** weekly (`OrderedDataStore` `wins_<year>_<week>`) counts matches with 5+ humans; all-time 3+. Weekly top 3 get a badge and a statue.

**Daily:** 3 quests (30-80c, 1 free reroll). Ladder 25/40/60/80/100/150/300c, emote day 3, exclusive trail day 7. Missing a day pauses it. Featured Shop: 4 items, date-seeded `Random`. No XP, levels or season pass until 1,000+ CCU.

**First minute:**

| Time | What happens |
|---|---|
| 0-3 s | Balcony, facing a live arena. "FEWEST SURVIVES" |
| 3-5 s | "You join at the next round start (0:12)" if a bot slot is free, else "Next match 0:40". Ghost Bet button |
| ≤20 s | On the hub, 3-2-1, tutorial callouts. No popups |
| ~35 s | Result: "+10" or "Top 40%! +10" and JOIN |
| 45-60 s | Next round or next match. Daily reward at first death or match end |

**First session:** invite prompt (`SocialService:CanSendGameInviteAsync`, `PromptGameInvite`) after match 2 and after a near-miss. `AvatarEditorService:PromptSetFavorite` after the first final 3. `ExperienceNotificationService:PromptOptIn` (verify) after the first win. Each once per session.

**D1:** ladder day 2, fresh quests, an almost-bought trail, "Day 2 reward ready" push via the Open Cloud notification API (external scheduler, check eligibility).

**D7:** day-7 trail, weekly board reset, Mind Reader rank near, private server with friends.

**Invites:** 100c each once the invitee plays 3 matches; invitee `AccountAge` 7+, both 10+ min together, max 5 per week. Squad bonus +15% coins per real friend, max +45%.

**Analytics:** `LogOnboardingFunnelStepEvent` (join, first round, first survive, first match, 3rd match, first quest, first win), `LogEconomyEvent` on every source and sink, `LogCustomEvent` for join-to-play, invites, round-1 survival. Alert if median join-to-play exceeds 20 s. Targets: D1 15%, D7 4-5%, session 10 min.

## 10. Biggest risks

1. **No players at launch.** Bots hide it, but humans rarely meet. Push friends, private servers, invites.
2. **Harsh cut.** ~70% die in round 1. Works only if the next game starts in under 20 s and deaths pay. Watch quit-after-first-death.
3. **Server load** of 28 bots. Prove it, or fill to 12.
4. **Shove exploits.** Clients can suppress velocity. Position checks limit it; cut shove if it spreads.
5. **Bots feel rigged or dumb.** Tune from win rates and shove complaints.
6. **"I was on it!"** Zone snapshot and YOU COUNT must be exact at edges and in jumps.
7. **Unverified:** `GetJoinData` referral field, notification eligibility, subscription tiers, `CreateHumanoidModelFromDescription` (pcall), DevEx ~$0.0038/R$.

## 11. Build order

| # | What | Effort |
|---|---|---|
| 1 | `RoundManager.luau`: fewest survives, LAST IN, zone snapshot, T-3 lock, 1 s counts; drop the coin flip; new `Config.luau` timings | 2 d |
| 2 | `Arena.luau`: modular hub with 4 retracting arms, Persistent, reset | 3 d |
| 3 | Big count screens, bot-slot takeover for joiners, `ClientReady` | 1.5 d |
| 4 | `Bots.luau` rewrite: fair inputs, 4 types, traits, flip guard, budget, outfits, icons | 4 d |
| 5 | `Hud.luau`/`UI.luau`: scaling, pills, crown, YOU COUNT, shove button | 3 d |
| 6 | COLLAPSE FINALE | 1 d |
| 7 | `Fx.luau` feel pass: collapse, FOV punch, ragdoll, cloud, audio | 3 d |
| 8 | `DataService.luau`: placement pay, Earned vs bought coins, ladder, quests, receipts | 3 d |
| 9 | `ShopUI.luau` 2 tabs, passes; `Cosmetics.luau` auras and death effects | 3 d |
| 10 | Ghost Bets, win spotlight, `Tutorial.luau` | 2 d |
| 11 | `Leaderboard.luau` human rule, badges, statues | 1 d |
| 12 | Analytics, `SettingsUI.luau` | 1 d |
| 13 | Phone performance and exploit tests, soft launch | 3 d |
| Later | Subscription, second theme as weekend event, lobby routing at 1,500+ CCU | |

About 32 working days for one developer.
