# 11 — Deliverables and Code

**When to read this:** Phase 3, to shape plan items, and Phase 5, to produce the approved items. Most market-fit work is copy, art direction and sequencing, not code. Write code only when the twist or the promise alignment changes what the player sees or does.

Evidence labels used in this skill: `[code path:line]`, `[user]`, `[inferred]`, `[web]`, `[speaker anecdote]`.

---

## Part 1 — Copy and brief deliverables

All deliverables are written to files after approval. The default location is `docs/market/` in the repo, or wherever the user asks. This keeps them reviewable and versioned. Never paste final metadata only into chat.

```
docs/market/
  positioning.md        -- positioning line, ocean/phase call, evidence
  twist-spec.md         -- the approved twist, what changes in gameplay, what does not
  metadata.md           -- final title + 2 backups, description (hook + body), genre, rating notes
  thumbnails.md         -- up to 5 briefs + icon brief
  relaunch-plan.md      -- dated sequence
  measurement-plan.md   -- baselines, change log, read dates, go/no-go rules
```

### 1.1 Positioning (`positioning.md`)

```
# Positioning — <game>
For <audience> who want <fantasy / job>,
<game> is the <category> that <twist / visible difference>,
unlike <the 2–3 named alternatives the player would otherwise click>.

Ocean: <blue|red|purple>   Phase: <intro|growth|saturation|decline>   Confidence: <H|M|L>
Evidence: <bullets with labels>
What we will NOT compete on: <factors we deliberately match or reduce (ERRC)>
```

Rules:
- `<audience>` is specific: an age band, an interest, a play style. "Everyone" isn't an audience.
- `<twist>` must be visible in a phone thumbnail **and** true in the first 10 seconds.
- Name real alternatives only if the user supplied them. Don't invent competitor names.

### 1.2 Twist spec (`twist-spec.md`)

```
# Twist — <name>
One line: <fantasy> + <twist> = <what the player gets that the clones don't>
Twist type: <setting | verb modifier | stakes | audience | tone | social | crossover | scale | perspective>
Visible in:  title word: <...>  thumbnail element: <...>  first 10 s: <...>  loop: <...>
Gameplay changes: <numbered, each with file paths>
Unchanged: <core loop parts kept — and why they already retain>
Risks: <confusion, loop break, scope>
Kill criteria: <metric threshold + date after which we revert or try twist #2>
```

### 1.3 Metadata (`metadata.md`)

**Title.** Give a final pick plus 2 backups. Each title:
- names the fantasy in words players search for (from the user's search screenshots);
- contains the twist word if the twist is the reason to click;
- is short enough to read on a phone tile. Front-load the important words, because tiles truncate;
- has no version numbers, "UPDATE", "NEW", or emoji spam. Roblox says text unrelated to the core name hurts discovery and recognition;
- is not identical to, or a one-word swap of, any competitor title the user listed. Check it against the competitor table and say "checked against N titles";
- contains no trademarked names or other games' names.

**Description.**

```
Hook (≤160 chars): <Title> — <core genre> where you <most unique feature / twist>. <one concrete verb-promise>.
Body:
- What you do (core verb in plain words)
- What's different (the twist, concretely)
- Progress / goals (what you unlock)
- Social (if any)
- Controls (mobile first)
- Update note (optional, dated, factual)
```

Rules:
- Count the hook characters and state the number.
- No repeated keywords, no keyword lists, no irrelevant terms. These can demote the game.
- Every claim must be true in the current build. No "100+ pets" if there are 40.
- Roblox's description guidance is marked experimental. Follow it, but don't promise results from it.

**Genre and rating.** Recommend the genre that matches the core loop, not the trending one. Genre changes take a few days to appear in discovery. Flag any content that could need a different maturity/content label. Don't state label rules from memory; point the user to the current Roblox policy page.

### 1.4 Thumbnails and icon (`thumbnails.md`)

Up to 5 thumbnails, each one a **different hypothesis**. Always keep the current best-performing thumbnail in the set. Roblox staff advice: include your best existing thumbnail when starting personalization, then wait at least 7 days.

```
## Thumbnail <n> — hypothesis: <twist-forward | character emotion | action moment | social | scale/spectacle>
Canvas: 16:9, 1920×1080
Subject: <who / what, in-game character or asset>
Action: <the core verb happening — mid-action, not posed>
Twist element: <the one thing that says "not the other 10 games">
Emotion: <face / body language, readable at small size>
Composition: <focal point placement, depth, 2–3 major shapes max>
Color/contrast: <dominant color that differs from the competitor wall; value contrast>
Text: <none | ≤3 words, huge, high contrast> (preview at phone size)
Must be true: <which in-game moment this depicts — screenshot reference>
Avoid: <competitor's composition, fake features, misleading scale, other IP>
1-second test: show it at phone size next to the top 3 competitor thumbnails; a stranger names the fantasy and the twist.
```

Icon brief:

```
## Icon
Size reality: tiny tile — one subject, no small text
Subject: <character / object most tied to the twist>
Background: <solid or simple gradient contrasting with competitors' icons>
Consistency: <shares character/color with thumbnail set>
Avoid: <copied icon styles, unreadable detail, text>
```

There's no official icon or title A/B tool that we found. Icon changes are judged before/after with the protocol in `08`, one change at a time.

### 1.5 Relaunch plan (`relaunch-plan.md`)

```
Day 0  Baseline: record 28-day impressions, PTR, bounce, D1, playtime, sources (date-stamped).
Day 1  Ship gameplay twist + first-10-seconds alignment (code items). Playtest on mobile.
Day 2  Update description + genre (if changed). Title change if approved (announce in-game).
Day 2  Upload thumbnail set (≤5, includes current best); personalization ON.
Day 2–9  Do not touch packaging. Fix only bugs.
Day 9  Read: PTR per thumbnail, impressions, bounce, D1. Compare to baseline (same window length).
Day 9+ Decide using go/no-go rules in measurement-plan.md. Next change only after the read.
```

Adjust the days to the team. The order is fixed: **gameplay truth first, then packaging, then wait, then read.**

### 1.6 Measurement plan (`measurement-plan.md`)

```
Baseline (dates): impressions <>, PTR <>, bounce ≤60s <> / 61–180s <>, D1 <>, playtime/user <>, top sources <>
Change log: <date — what changed — one line>
Read dates: <date> (thumbnails: ≥7 days), <date> (D1/D7: ≥7–14 days)
Go: <e.g. PTR up vs baseline AND bounce not worse>
No-go: <e.g. PTR flat AND bounce worse → promise mismatch → revisit twist visibility in first 10 s>
Caveats: PTR dips when impressions grow; do not compare across Oct 12 2026 measurement change; one change per window.
```

Thresholds are the team's call. Don't present any PTR or bounce benchmark as a Roblox standard; none is published in our sources.

---

## Part 2 — Code (only when the twist needs it)

Use code when:
- the twist changes the setting, verb, stakes or social structure;
- the first 10 seconds must be changed to show the twist;
- the team needs instrumentation to measure the relaunch.

Rules:
- `--!strict` everywhere. `task.*` only.
- The server is authoritative.
- Reuse the game's save system, remotes and UI framework. The modules below are adapters, not replacements.
- For loop or economy changes, apply `roblox-core-loop` rules. For first-session changes, apply `roblox-first-minute` rules.

### 2.1 `MarketConfig` — the twist and theme in one place

A twist often swaps names, colors, assets and a few tuning values. Put them in one module so packaging, UI and gameplay read the same values and can't drift apart.

```lua
--!strict
-- ReplicatedStorage/Shared/MarketConfig.luau
-- Single source of truth for the game's positioning-facing values.
-- Gameplay, UI and onboarding read from here so the promise stays consistent.

export type ThemeColors = {
	primary: Color3,
	accent: Color3,
	danger: Color3,
}

export type TwistConfig = {
	id: string,             -- stable id for analytics, e.g. "ice_fishing_v1"
	displayName: string,    -- what UI calls the twist
	enabled: boolean,       -- master switch (overridable via ConfigService)
	introLine: string,      -- first-10-seconds line that states the twist
	tuning: { [string]: number }, -- twist-specific numbers (no magic numbers in gameplay code)
}

export type MarketConfig = {
	gameName: string,
	fantasyNoun: string,    -- "fisher", "firefighter", ...
	twist: TwistConfig,
	colors: ThemeColors,
	firstTenSeconds: {
		spawnTag: string,       -- CollectionService tag for the spawn that shows the twist
		showTwistWithin: number,-- seconds; checked by telemetry
	},
}

local MarketConfig: MarketConfig = {
	gameName = "REPLACE_ME",
	fantasyNoun = "REPLACE_ME",
	twist = {
		id = "REPLACE_ME_v1",
		displayName = "REPLACE_ME",
		enabled = true,
		introLine = "REPLACE_ME",
		tuning = {},
	},
	colors = {
		primary = Color3.fromRGB(40, 120, 255),
		accent = Color3.fromRGB(255, 200, 40),
		danger = Color3.fromRGB(230, 60, 60),
	},
	firstTenSeconds = {
		spawnTag = "TwistSpawn",
		showTwistWithin = 10,
	},
}

return table.freeze(MarketConfig)
```

Fill in the `REPLACE_ME` values from the approved `twist-spec.md`. Never ship with them. The static check in 2.6 catches it.

### 2.2 `TwistFlag` — live switch and experiment hook (server)

Let the team switch the twist off without a publish if it breaks something. When an experiment is set up in Creator Hub, this also lets a twist variant be read per player.

```lua
--!strict
-- ServerScriptService/Market/TwistFlag.luau
local ConfigService = game:GetService("ConfigService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local MarketConfig = require(ReplicatedStorage.Shared.MarketConfig)

local TwistFlag = {}

local KEY_ENABLED = "market_twist_enabled"   -- create in Creator Hub Configs (boolean)

local function readBool(snapshot: any, key: string, default: boolean): boolean
	local ok, value = pcall(function()
		return snapshot:GetValue(key)
	end)
	if ok and typeof(value) == "boolean" then
		return value
	end
	return default
end

-- Global switch. Falls back to MarketConfig if Configs are unavailable.
function TwistFlag.isEnabled(): boolean
	local ok, snapshot = pcall(function()
		return ConfigService:GetConfigAsync()
	end)
	if not ok or snapshot == nil then
		return MarketConfig.twist.enabled
	end
	return readBool(snapshot, KEY_ENABLED, MarketConfig.twist.enabled)
end

-- Per-player value (use when running a Creator Hub experiment on the twist).
function TwistFlag.isEnabledFor(player: Player): boolean
	local ok, snapshot = pcall(function()
		return ConfigService:GetConfigForPlayerAsync(player)
	end)
	if not ok or snapshot == nil then
		return TwistFlag.isEnabled()
	end
	return readBool(snapshot, KEY_ENABLED, MarketConfig.twist.enabled)
end

return TwistFlag
```

Notes:
- `ConfigService` is server-only. Values update live, with no restart.
- Experiments run 14–60 days, and that's what decides whether the twist helps D1. Don't run an experiment and change thumbnails in the same window, or you can't separate the effects.
- If the project already has a feature-flag system, wire into it instead of adding this.

### 2.3 `AcquisitionTelemetry` — see what new players actually do first

PTR and bounce come from Roblox dashboards. Your own events tell you **why** players bounce: did they see the twist? did they do the core verb? This uses the onboarding funnel (once per player) and custom events.

```lua
--!strict
-- ServerScriptService/Market/AcquisitionTelemetry.luau
local AnalyticsService = game:GetService("AnalyticsService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local MarketConfig = require(ReplicatedStorage.Shared.MarketConfig)

local AcquisitionTelemetry = {}

-- Funnel steps: keep them stable; adding/removing steps breaks comparisons.
local STEP_JOINED = 1
local STEP_SAW_TWIST = 2
local STEP_DID_CORE_VERB = 3
local STEP_GOT_FIRST_REWARD = 4

local joinedAt: { [Player]: number } = {}
local stepDone: { [Player]: { [number]: boolean } } = {}

local function logStep(player: Player, step: number, name: string)
	local done = stepDone[player]
	if done == nil or done[step] then
		return
	end
	done[step] = true
	local ok, err = pcall(function()
		AnalyticsService:LogOnboardingFunnelStepEvent(player, step, name)
	end)
	if not ok then
		warn("[AcquisitionTelemetry] funnel log failed:", err)
	end
end

function AcquisitionTelemetry.markSawTwist(player: Player)
	logStep(player, STEP_SAW_TWIST, "SawTwist")
	local t0 = joinedAt[player]
	if t0 ~= nil then
		local seconds = os.clock() - t0
		local within = seconds <= MarketConfig.firstTenSeconds.showTwistWithin
		pcall(function()
			AnalyticsService:LogCustomEvent(player, "TwistSeenSeconds", math.floor(seconds), {
				[Enum.AnalyticsCustomFieldKeys.CustomField01.Name] = MarketConfig.twist.id,
				[Enum.AnalyticsCustomFieldKeys.CustomField02.Name] = if within then "within" else "late",
			})
		end)
	end
end

function AcquisitionTelemetry.markCoreVerb(player: Player)
	logStep(player, STEP_DID_CORE_VERB, "DidCoreVerb")
end

function AcquisitionTelemetry.markFirstReward(player: Player)
	logStep(player, STEP_GOT_FIRST_REWARD, "FirstReward")
end

function AcquisitionTelemetry.start()
	Players.PlayerAdded:Connect(function(player: Player)
		joinedAt[player] = os.clock()
		stepDone[player] = {}
		logStep(player, STEP_JOINED, "Joined")
	end)
	Players.PlayerRemoving:Connect(function(player: Player)
		joinedAt[player] = nil
		stepDone[player] = nil
	end)
end

return AcquisitionTelemetry
```

Notes:
- The onboarding funnel logs each step once per player; Roblox ignores repeats. The local `stepDone` table also stops wasted calls.
- Call `markSawTwist` from the **server**, when the server knows the twist is on screen: the player spawned at the tagged spawn, entered the twist zone, or the twist object streamed in. Don't let a client remote claim it without validation. If you need a client signal, rate-limit it to once per player, and treat it as telemetry only, never a reward trigger.
- If the game already has `roblox-first-minute` onboarding telemetry, **don't** create a second onboarding funnel. Add the twist step to the existing funnel, or log only the `TwistSeenSeconds` custom event.
- Analytics events only record in published games.

### 2.4 `TwistSpawn` — make the first 10 seconds show the twist

The most common promise break: the thumbnail shows the twist, but the player spawns in a generic lobby and has to walk for 40 seconds to see it. The fix is often to spawn at, or within sight of, the twist.

```lua
--!strict
-- ServerScriptService/Market/TwistSpawn.luau
local CollectionService = game:GetService("CollectionService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local MarketConfig = require(ReplicatedStorage.Shared.MarketConfig)
local TwistFlag = require(script.Parent.TwistFlag)
local AcquisitionTelemetry = require(script.Parent.AcquisitionTelemetry)

local TwistSpawn = {}

local function pickSpawn(): BasePart?
	local spawns = CollectionService:GetTagged(MarketConfig.firstTenSeconds.spawnTag)
	local candidates: { BasePart } = {}
	for _, inst in spawns do
		if inst:IsA("BasePart") then
			table.insert(candidates, inst)
		end
	end
	if #candidates == 0 then
		return nil
	end
	return candidates[math.random(1, #candidates)]
end

-- isFirstSession: supply from the game's existing save system (e.g. no saved data yet).
function TwistSpawn.start(isFirstSession: (Player) -> boolean)
	Players.PlayerAdded:Connect(function(player: Player)
		player.CharacterAdded:Connect(function(character: Model)
			if not isFirstSession(player) or not TwistFlag.isEnabledFor(player) then
				return
			end
			local spawn = pickSpawn()
			if spawn == nil then
				warn("[TwistSpawn] no parts tagged", MarketConfig.firstTenSeconds.spawnTag)
				return
			end
			-- Wait one frame so default spawning finishes, then move.
			task.defer(function()
				if character.Parent == nil then
					return
				end
				character:PivotTo(spawn.CFrame + Vector3.new(0, 3, 0))
				AcquisitionTelemetry.markSawTwist(player)
			end)
		end)
	end)
end

return TwistSpawn
```

Notes:
- `markSawTwist` fires on arrival at the twist spawn. That's a server-known fact, so the "seen" claim is honest only if the twist is actually in view there. Check this in Studio on a phone-sized viewport.
- With `StreamingEnabled`, make sure the twist area around the spawn streams in first. Use `Player:RequestStreamAroundAsync(position)` before moving the character if the area is far from the default spawn.
- The first-session check must come from the existing save system. Don't add a second datastore.

### 2.5 Wiring (one bootstrap)

```lua
--!strict
-- ServerScriptService/Market/init.server.luau  (or add to the existing server bootstrap)
local AcquisitionTelemetry = require(script.AcquisitionTelemetry)
local TwistSpawn = require(script.TwistSpawn)

-- Replace with the project's real data adapter.
local function isFirstSession(player: Player): boolean
	local flag = player:GetAttribute("IsNewPlayer")
	return flag == true
end

AcquisitionTelemetry.start()
TwistSpawn.start(isFirstSession)
```

If the project uses a framework (Knit, a custom service loader, and so on), register these as services in that framework instead of adding a new bootstrap script.

### 2.6 Static checks before hand-off

Run these. Report every hit.

```
grep -rn "REPLACE_ME" --include=*.lua* .                 # unfilled MarketConfig values
grep -rLn "^--!strict" <new files>                        # every new file must be strict
grep -rnE "\bwait\(|\bspawn\(|\bdelay\(" <new files>      # deprecated scheduler
grep -rn "LogOnboardingFunnelStepEvent" --include=*.lua* . # more than one funnel owner = conflict
grep -rn "OnServerEvent" <new files>                      # every handler validates type/rate
```

Also check:
- **The title string in code matches the new title.** That covers UI headers, the loading screen, and the intro line. A renamed game that greets players with the old name breaks the promise.
- **No other game's name or trademarked IP in assets, UI text, or `MarketConfig`.**
- **Any thumbnail moment exists in the build.** Name the place/zone it was captured in.

---

## Part 3 — Hand-off template

```
Delivered:
- docs/market/<files>
- code: <files> (strict, untested in Studio)

Creator Hub steps (in order):
1. Publish the build with the twist + first-10-seconds change.
2. Update description (hook is <N> chars) and genre.
3. Title change (if approved) + in-game announcement.
4. Upload thumbnails (set of <n>, includes previous best); enable personalization.
5. Create config key market_twist_enabled (boolean, default true) if TwistFlag is used.

Do not change packaging until <date> (≥7 days).
Read on <date>: PTR per thumbnail, impressions, bounce, D1 vs baseline <dates>.
Go/no-go: <rules from measurement-plan.md>

Not verified: <market data not seen>, <art not produced>, <code not run in Studio>.
```
