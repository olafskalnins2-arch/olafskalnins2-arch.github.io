# SLIDE FAR FOR GIFTS — Design

## Loop
Upgrade sleigh → run (steer lanes, dodge/smash) → distance sets gift tier → open gift (RNG + mutation) → place in base → passive cash → upgrade.

## Systems (all in `src/`)
| System | Authority | File |
|---|---|---|
| Run sim (speed, drag, collisions) | Server | `server/RunService.luau` |
| Gift tier from distance | Server | `shared/Formulas.luau` |
| Gift roll (rarity + mutation) | Server | `shared/Roll.luau` |
| Base income (placed items only) | Server | `server/Main.server.luau` |
| Upgrades / sell / place | Server | `server/Main.server.luau` |
| Input, gift-shake animation, UI | Client | `client/` |
| All numbers | — | `shared/Config.luau` |

## The mechanic that makes it work
- Speed constantly decays. Run ends below `StopSpeed`. Distance = how long you stay fast.
- Dodging costs 2% speed + needs lane-switch cooldown. Smashing costs 12–40% speed. Neither is free → real choice.
- Toughness gates smashing: too weak for an obstacle = instant crash. Upgrades unlock new risk, not just bigger numbers.
- Boost pads sit in random lanes: reward for reading ahead.

## Upgrades (4, no more)
Speed (start speed) · Glide (less drag) · Toughness (smash tier) · Handling (lane cooldown).

## Gifts
6 tiers by distance (Plain → Cosmic). Longer runs also give more gifts (cap 5). Higher tier shifts rarity weights up.
Mutations roll independently of rarity: Frosted 1.5x, Golden 3x, Candy 5x, Rainbow 10x, Cosmic 25x.

## Base
6 slots, expandable (cost ×1.7 each). Only placed items earn. Unplaced items earn nothing → slot pressure = reason to sell dupes / buy slots.

## Anti-exploit
Client sends only `-1/1` steer and button presses. Server rate-limits and owns all state.

## Known gaps / TODO (honest list)
1. `Data.luau` is in-memory: **players lose everything on leave.** Needs ProfileStore before any real playtest.
2. No client UI, no 3D track, no base model yet. Only logic exists. Untested in Studio (no Luau runtime here).
3. Income/cost curves are guesses. Target: first Bronze gift ≤ 60s, first rare ≤ 10 min, first Mythic ≈ hours. Tune in `Config.lua` with a sim.
4. Missing retention: daily reward, rebirth (reset for permanent multiplier), index/collection book, leaderboard for best distance. Add **rebirth + index** first; skip the rest until the loop is fun.
5. Monetization (not built): 2x cash, luck potion, auto-open. Don't sell sleigh stats directly — it kills the grind.

## Client checklist
Lane-steer HUD + speed/distance meter · track renderer from `RunService.slot(seed,i)` · gift open anim (3 shakes, escalating) · mutation banner · base slots w/ floating income · upgrade shop · rare-drop server announcement.
