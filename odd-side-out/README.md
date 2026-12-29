# ODD SIDE OUT (Roblox)

Two platforms, one collapsing bridge. The crowded side falls. The design is in [DESIGN.md](DESIGN.md).

## Run it

**Fast:** open `OddSideOut.rbxl` in Roblox Studio and press Play. The whole map is built by script.

**With Rojo (for editing code):** `rojo serve`, then connect from the Rojo plugin in an empty baseplate.

## Before publishing

1. Game Settings → Security → turn on **Enable Studio Access to API Services**. Without it nothing saves in Studio, and the game tells you so.
2. Delete the default Baseplate. It isn't needed; the map is built in code.
3. Optional: make a 2x Coins game pass and put its id in `src/shared/Config.luau` → `GAMEPASS_2X_COINS`.
4. Max players: 12–20.

## Files

| File | What it does |
|---|---|
| `src/server/RoundManager.luau` | The core loop: intermission, rounds, collapse, count, winner |
| `src/server/Arena.luau` | Builds the lobby, the void and a fresh arena each round |
| `src/server/Bots.luau` | Bots that fill matches and read the counts |
| `src/server/ShoveService.luau` | Server-validated shove |
| `src/server/DataService.luau` | Saves with retry, session lock, autosave, daily reward |
| `src/server/Cosmetics.luau` | Trail shop and overhead rank tag |
| `src/server/Leaderboard.luau` | Global top wins board |
| `src/client/*` | HUD, shop, shove controls, sounds, shake, confetti |
| `src/shared/Config.luau` | Every tuning number |
