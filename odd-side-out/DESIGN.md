# ODD SIDE OUT — design

One rule: **the side with MORE players falls.** Be the minority.

## Your idea had a hole (fixed)

- "Fewer players survives" breaks when everyone runs to one side: the empty side "wins" with 0 people. Fixed: the crowded side falls, so all of them die and the round is **replayed** (max 2 times, then nobody wins).
- With 2 players left, both just pick different sides, so it's always 1 v 1, a tie. Fixed: a tie is a **coin flip**. Shove is what makes the final 1v1 skill: push them onto the bridge, or onto your side so theirs is empty.
- A new game has 1 to 2 players per server, so the game is dead on arrival. Fixed: **bots** (labelled `[BOT]`) fill every match to 6. The match ends early once only bots are left.

## Core loop (about 2–3 min per match)

1. Lobby island overlooking the arena. 8 s first intermission, then 12 s.
2. Everyone spawns frozen in the middle of the bridge. 3-2-1.
3. GO. The bridge timer runs (16 s in round 1, 2 s less each round, minimum 8 s). Live counts float over BLUE and ORANGE and show on the HUD.
4. For the last 5 s the bridge flashes red, ticks speed up and the camera shakes.
5. Collapse: planks drop from the middle outward, so late switchers die.
6. Count. The crowded side shakes and falls. A tie is a coin flip.
7. Survivors get coins and play the next round with a new twist. Repeat until 1 is left.
8. Winner: confetti, coins, win streak. Everyone goes back to the lobby and the next match starts in 12 s.

Twists (random from round 2): BLIND COUNT (counts show "?" for the last 5 s), LOW GRAVITY, SPEED RUSH, SHOVE FRENZY.

## First minute (new player)

| Time | What happens |
|---|---|
| 0–3 s | Spawns on the lobby island looking straight at the arena. If a match is running below, they learn by watching. "MATCH IN PROGRESS – you're in the next one" |
| 0–5 s | A "HOW TO WIN" card on the left (shown until their first match ends). A rules board in the lobby |
| 4 s | DAILY REWARD popup with +25 coins. That's their first dopamine before they have done anything |
| ≤ 20 s | They are on the bridge in their first match. Round 1 has no twist and the longest timer |
| ~30 s | First result: "YOU SURVIVED +10" or "ELIMINATED – ONE player sealed your fate" (near-miss text when the margin was 1) |
| < 60 s | Back in the lobby or in round 2, with a 12 s wait at most. No dead time anywhere |

## Progression

- **Coins:** +5 for playing, +10 × round number for each round survived, +100 (+10 per human beaten) for a win. A 2x game pass doubles all of it.
- **Trails (coins):** Cloud 100 → Ember 250 → Ocean 400 → Toxic 600 → Gold 1200 → Rainbow 3000. An average player earns about 30 coins a match, so the first trail comes in about 3 matches and Rainbow is a 100+ match goal.
- **Ranks (wins, shown over your head):** Rookie 0 → Sneaky 3 → Mind Reader 10 → Odd One 30 → Bridge Legend 100 → Untouchable 300.
- **Win streak:** 🔥N over your head and on the HUD. It resets on a loss, so you always want one more.
- **Global top-10 wins board** in the lobby.

## Retention maxxing (what's in)

- Matches are short (2–3 min) and the wait is short (12 s). You "just one more" by default.
- Every death is someone else's fault (shove, crowding), so you want revenge.
- Near-miss messaging ("ONE player sealed your fate").
- The daily login streak grows: day N pays 25 × N, up to day 7. Missing a day resets it.
- Visible status: rank tag, streak fire, trails. Flexing is free marketing.
- Bots mean there's never an empty server.
- The favorite prompt fires after your first win or 3rd match. The friend invite prompt fires after your 2nd match. Each fires once per session.
- Spectating from the lobby means late joiners get hooked before they play.

## What to add next (by impact)

1. **Real sounds and music.** It uses built-in engine sounds right now. Swap them in `src/client/Fx.luau`.
2. **Monetization:** create the 2x Coins pass and put its id in `Config.GAMEPASS_2X_COINS`. Next: a "Second Chance" dev product (respawn on the safe side once per match) and premium trails.
3. **Party-size scaling:** with 20+ players, use 3 platforms in late rounds.
4. **Season leaderboard** (weekly wins store) + badge for first win.
5. **Emotes** on the winning platform.
6. **Analytics:** AnalyticsService funnel events for first match, first round survived and 3rd match. Watch D1 retention.

## Tuning knobs

Everything is in `src/shared/Config.luau`: timers, shove force and cooldown, rewards, bot fill count, trail prices, ranks.
