# 11 — Game-agnostic Luau toolkit

When to read this: in Phase 3 (to pick modules for the change plan) and Phase 5 (to implement approved items). Everything here works for any genre. Nothing here hardcodes a currency, item, verb or zone. All game-specific values live in one `OnboardingConfig` module, which Claude fills in from the Game Profile (`14-analysis-and-critique.md`).

## How to use this toolkit

1. **Pick only the modules the approved plan needs.** A game with a good tutorial but join pop-ups may only need `PopupGate`. Don't add the whole toolkit by default.
2. **Implement the three adapters first** (section 1) on top of the game's *existing* save system, state and remotes. Never build a parallel save system or remotes layer.
3. **Fill in `OnboardingConfig`** (section 2) with the game's real step names, stat names, item ids, CollectionService tags and thresholds. Show the threshold math in the hand-off.
4. **Adapt paths and style** to the project: Rojo tree, `.luau` vs `.lua`, the framework (Knit service/controller, plain modules), the UI framework (instances vs React/Fusion/Vide).
5. **Every file starts with `--!strict`.** Use `task.*` only. The server is authoritative. `pcall` every external call, with a safe default.

APIs referenced here existed as of late 2026: `AnalyticsService:LogOnboardingFunnelStepEvent` / `LogFunnelStepEvent` / `LogCustomEvent`, `ConfigService:GetConfigForPlayerAsync` / `GetConfigAsync`, `Beam`, `UIStroke`, `CollectionService`, `ContextActionService`, `GuiService:IsTenFootInterface`, `Humanoid:EquipTool`. If one errors, check its Creator Docs reference page. Never replace it with an invented API.

Module map (suggested paths; follow the project's layout instead if it differs):

```
shared/   OnboardingConfig, OnboardingTypes
server/   Onboarding/ Adapters, OnboardingService, TriggerEngine, FirstTimeBoost,
          Experiments, AutoReequip
client/   Onboarding/ DeviceReporter, GuidePresenter, TipPresenter, PopupGate,
          HudReveal, IntroCutscene
```

---

## 0. Shared types

```lua
--!strict
-- shared/OnboardingTypes.luau

-- A condition that, when true for a player, fires a tip or advances a step.
export type Trigger =
	{ kind: "StatAtLeast", stat: string, value: number }
	| { kind: "CanAfford", stat: string, price: number }
	| { kind: "OwnsItem", item: string }
	| { kind: "Action", action: string, count: number? } -- game code calls Notify(player, action)
	| { kind: "EnteredZone", tag: string } -- parts tagged in Studio
	| { kind: "Custom", id: string } -- game code calls NotifyCustom(player, id)

export type Step = {
	id: string, -- funnel step name, stable forever
	advanceOn: Trigger?, -- nil = advanced manually by game code
	guideTag: string?, -- CollectionService tag of the beam target for this step
	label: string?, -- <= 6 words, centred near action; nil = no text
	icon: string?, -- key into Assets
	hintAfter: number?, -- seconds before a timed hint (beam pulse / label) appears
	revealHud: { string }?, -- HUD button names to reveal when this step starts
	highlightHud: string?, -- single HUD button to glow during this step
}

export type Tip = {
	id: string, -- saved as "seen"; stable forever
	when: Trigger,
	label: string, -- <= 6 words
	icon: string?,
	guideTag: string?, -- optional beam target for the tip
	blockedDuring: { string }?, -- state names (e.g. "InRound", "InCombat")
}

export type Config = {
	Steps: { Step },
	Tips: { Tip },
	FirstTimeBoost: { action: string, count: number, multiplier: number }?,
	TipMinGapSeconds: number,
	MaxPopupsOnJoin: number,
	ReturningPlayerPopupDelay: number,
	Assets: { [string]: string }, -- every asset id the user must supply lives here
	Experiment: { key: string, default: boolean }?,
}

return nil
```

---

## 1. Adapters (implement on top of the existing game; never replace it)

The toolkit talks to the game only through these three contracts. Write the implementation in the plan's "Files" list, using the save, state and remote systems found in Phase 1.

```lua
--!strict
-- server/Onboarding/Adapters.luau
-- CONTRACT — implement the bodies against THIS game's systems.

export type DataAdapter = {
	-- Yields until the player's saved data is loaded; returns false if it failed or the player left.
	WaitForLoaded: (player: Player) -> boolean,
	Get: (player: Player, key: string) -> any,
	Set: (player: Player, key: string, value: any) -> (),
}

export type StateAdapter = {
	GetStat: (player: Player, stat: string) -> number, -- currency, level, etc.
	OwnsItem: (player: Player, item: string) -> boolean,
	-- Fires whenever a stat or the inventory changes for a player.
	Changed: RBXScriptSignal, -- (player: Player)
	IsInState: (player: Player, state: string) -> boolean, -- "InRound", "InCombat", ...
}

export type RemoteAdapter = {
	Event: (name: string) -> RemoteEvent, -- returns an existing or registered RemoteEvent
}

local Adapters = {}

-- Filled in per game. Examples below.
Adapters.Data = (nil :: any) :: DataAdapter
Adapters.State = (nil :: any) :: StateAdapter
Adapters.Remote = (nil :: any) :: RemoteAdapter

return Adapters
```

### Example: ProfileStore / ProfileService data adapter

Tutorial data lives under one key, `Onboarding`, which you add to the existing profile template with defaults. That way old profiles get it automatically through the template's reconcile (ProfileStore and ProfileService both offer reconcile; call it if the game doesn't already).

```lua
-- Add to the existing profile template (do NOT replace the template):
Onboarding = { step = 1, done = false, tips = {} },
```

```lua
-- Inside Adapters.luau, assuming the game exposes a module like this:
local PlayerDataService = require(path.to.existing.PlayerDataService)

Adapters.Data = {
	WaitForLoaded = function(player: Player): boolean
		return PlayerDataService.WaitForProfile(player) ~= nil -- adapt to the real call
	end,
	Get = function(player: Player, key: string): any
		local profile = PlayerDataService.GetProfile(player)
		return profile and profile.Data[key]
	end,
	Set = function(player: Player, key: string, value: any)
		local profile = PlayerDataService.GetProfile(player)
		if profile then
			profile.Data[key] = value
		end
	end,
}
```

### Example: leaderstats + attributes state adapter

```lua
local changed = Instance.new("BindableEvent")

local function hook(player: Player)
	local ls = player:WaitForChild("leaderstats", 10)
	if ls then
		for _, v in ls:GetChildren() do
			if v:IsA("ValueBase") then
				(v :: any).Changed:Connect(function()
					changed:Fire(player)
				end)
			end
		end
	end
	player.AttributeChanged:Connect(function()
		changed:Fire(player)
	end)
end
game:GetService("Players").PlayerAdded:Connect(hook)

Adapters.State = {
	GetStat = function(player: Player, stat: string): number
		local ls = player:FindFirstChild("leaderstats")
		local v = ls and ls:FindFirstChild(stat)
		if v and v:IsA("NumberValue") or v and v:IsA("IntValue") then
			return (v :: any).Value
		end
		local attr = player:GetAttribute(stat)
		return if typeof(attr) == "number" then attr else 0
	end,
	OwnsItem = function(player: Player, item: string): boolean
		-- adapt: inventory table in profile, Backpack, owned-folder, etc.
		return player:GetAttribute("Owns_" .. item) == true
	end,
	Changed = changed.Event,
	IsInState = function(player: Player, state: string): boolean
		return player:GetAttribute(state) == true
	end,
}
```

If the game has a state or replica library (ReplicaService, Reflex, Charm, a custom signal), hook `Changed` to that instead of polling. Never poll every frame. If no change signal exists at all, a 1 s `task.wait` loop per player is acceptable for onboarding, and must stop when onboarding and all tips are done.

---

## 2. OnboardingConfig: the only file with game-specific values

Claude writes this from the Game Profile. The template below shows the *shape*. Every value in angle brackets must be replaced with the game's real names. Thresholds come from the profile's computed numbers.

```lua
--!strict
-- shared/OnboardingConfig.luau
local Types = require(script.Parent.OnboardingTypes)

local Config: Types.Config = {
	-- Ordered, small steps. Step 1 is always "Joined". Names are funnel names: never rename after launch.
	Steps = {
		{ id = "Joined" },
		{ id = "Spawned" },
		{ id = "<CoreVerb>First", advanceOn = { kind = "Action", action = "<coreVerbAction>" },
			guideTag = "<FirstTargetTag>", hintAfter = 6 },
		{ id = "<FirstReward>Got", advanceOn = { kind = "Action", action = "<firstRewardAction>" } },
		{ id = "SawGoal", advanceOn = { kind = "EnteredZone", tag = "<GoalViewTag>" },
			guideTag = "<GoalViewTag>", hintAfter = 8 },
		{ id = "<FirstUpgrade>Bought", advanceOn = { kind = "OwnsItem", item = "<firstUpgradeId>" },
			revealHud = { "<ShopButton>" }, highlightHud = "<ShopButton>", hintAfter = 15 },
		{ id = "Done" },
	},

	-- Everything NOT needed in the first minute, taught when it becomes actionable.
	-- Threshold math goes in the hand-off, e.g.
	-- "<upgrade2> costs 2,500; early earn ~8/s → affordable ~5 min".
	Tips = {
		{ id = "<Upgrade2>Affordable", when = { kind = "CanAfford", stat = "<Currency>", price = 0 --[[<price>]] },
			label = "<You can buy this!>", guideTag = "<ShopTag>", blockedDuring = { "InRound" } },
		{ id = "<Zone2>Unlockable", when = { kind = "CanAfford", stat = "<Currency>", price = 0 --[[<gate price>]] },
			label = "<New area unlocked!>", guideTag = "<Zone2GateTag>" },
		-- { id = "Rebirth", when = { kind = "StatAtLeast", stat = "<Currency>", value = <rebirth req> }, label = "<Rebirth: new area!>" },
	},

	-- Optional: first N core actions are stronger so the loop "clicks". nil to disable.
	FirstTimeBoost = { action = "<coreVerbAction>", count = 3, multiplier = 3 },

	TipMinGapSeconds = 45,
	MaxPopupsOnJoin = 1,
	ReturningPlayerPopupDelay = 4,

	-- Every asset id the user must provide. Listed in the hand-off. Empty string = feature degrades gracefully.
	Assets = {
		BeamTexture = "",
		-- TipIcon_<Upgrade2> = "",
	},

	-- Optional A/B test (e.g. intro cutscene). nil = no experiment.
	Experiment = nil, -- { key = "IntroCutscene", default = false }
}

return Config
```

Config rules:
- **Steps** cover only the first minute or two: join → core verb → first reward → see the goal → first upgrade. Anything else goes in **Tips**.
- Never set a trigger the player can't meet yet. Use `CanAfford` for "you can buy this now", never a step that demands a purchase before the player has the money.
- Labels: 6 words or fewer, verbs, no paragraphs (`05`). Prefer `nil` (no text) when a beam or the world already makes it obvious.
- Tag names refer to parts the user tags in Studio with CollectionService. List them in the hand-off.

---

## 3. OnboardingService (server): progress, saving, funnel logging

```lua
--!strict
-- server/Onboarding/OnboardingService.luau
local AnalyticsService = game:GetService("AnalyticsService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Adapters = require(script.Parent.Adapters)
local Config = require(ReplicatedStorage.Shared.OnboardingConfig)

type Saved = { step: number, done: boolean, tips: { [string]: boolean } }
type Live = { saved: Saved, device: string, variant: string }

local OnboardingService = {}

local live: { [Player]: Live } = {}
local stepStarted = Instance.new("BindableEvent")
OnboardingService.StepStarted = stepStarted.Event -- (player, stepIndex)

local indexById: { [string]: number } = {}
for i, step in Config.Steps do
	indexById[step.id] = i
end

local DEVICES = { Phone = true, Tablet = true, Desktop = true, Console = true, Unknown = true }

local function save(player: Player, l: Live)
	Adapters.Data.Set(player, "Onboarding", l.saved)
end

local function log(player: Player, l: Live, index: number)
	local fields = {
		[Enum.AnalyticsCustomFieldKeys.CustomField01.Name] = l.device,
		[Enum.AnalyticsCustomFieldKeys.CustomField02.Name] = l.variant,
	}
	local ok, err = pcall(function()
		AnalyticsService:LogOnboardingFunnelStepEvent(player, index, Config.Steps[index].id, fields)
	end)
	if not ok then
		warn(`[Onboarding] funnel log failed: {err}`)
	end
end

local function pushToClient(player: Player, l: Live)
	Adapters.Remote.Event("OnboardingStep"):FireClient(player, if l.saved.done then 0 else l.saved.step)
end

function OnboardingService.IsActive(player: Player): boolean
	local l = live[player]
	return l ~= nil and not l.saved.done
end

function OnboardingService.CurrentStep(player: Player): number?
	local l = live[player]
	return if l and not l.saved.done then l.saved.step else nil
end

-- Completes the current step if it matches `stepId`. Server code only.
function OnboardingService.Complete(player: Player, stepId: string)
	local l = live[player]
	if not l or l.saved.done then
		return
	end
	local index = indexById[stepId]
	if index == nil or index ~= l.saved.step then
		return
	end
	log(player, l, index)
	if index >= #Config.Steps then
		l.saved.done = true
	else
		l.saved.step = index + 1
		stepStarted:Fire(player, l.saved.step)
	end
	save(player, l)
	pushToClient(player, l)
end

function OnboardingService.HasSeenTip(player: Player, tipId: string): boolean
	local l = live[player]
	return l ~= nil and l.saved.tips[tipId] == true
end

function OnboardingService.MarkTipSeen(player: Player, tipId: string)
	local l = live[player]
	if l then
		l.saved.tips[tipId] = true
		save(player, l)
	end
end

function OnboardingService.SetVariant(player: Player, variant: string)
	local l = live[player]
	if l then
		l.variant = string.sub(variant, 1, 24)
	end
end

local function onPlayerAdded(player: Player)
	if not Adapters.Data.WaitForLoaded(player) or player.Parent == nil then
		return
	end
	local raw = Adapters.Data.Get(player, "Onboarding")
	local saved: Saved = {
		step = if typeof(raw) == "table" and typeof(raw.step) == "number" then raw.step else 1,
		done = typeof(raw) == "table" and raw.done == true,
		tips = if typeof(raw) == "table" and typeof(raw.tips) == "table" then raw.tips else {},
	}
	saved.step = math.clamp(saved.step, 1, #Config.Steps)
	local l: Live = { saved = saved, device = "Unknown", variant = "control" }
	live[player] = l

	if not saved.done and saved.step == 1 then
		OnboardingService.Complete(player, Config.Steps[1].id) -- "Joined"
	else
		pushToClient(player, l) -- resume / or 0 = done
	end
end

Adapters.Remote.Event("ReportDevice").OnServerEvent:Connect(function(player: Player, device: unknown)
	local l = live[player]
	if l and typeof(device) == "string" and DEVICES[device] then
		l.device = device
	end
end)

-- Client asks for its state once its UI is ready (avoids the race with the first push).
Adapters.Remote.Event("OnboardingReady").OnServerEvent:Connect(function(player: Player)
	local l = live[player]
	if l then
		pushToClient(player, l)
	end
end)

Players.PlayerAdded:Connect(onPlayerAdded)
for _, p in Players:GetPlayers() do
	task.spawn(onPlayerAdded, p)
end
Players.PlayerRemoving:Connect(function(p)
	live[p] = nil
end)

return OnboardingService
```

Notes:
- "Spawned" is completed by `TriggerEngine` on `CharacterAdded` (section 4). Make it the step after "Joined".
- Funnel events only record in published games. Studio no-ops are expected.
- Recurring flows (shop visits, rounds) use `LogFunnelStepEvent(player, funnelName, funnelSessionId, step, stepName, fields)` with `HttpService:GenerateGUID(false)` per attempt. Don't put them in the onboarding funnel.
- Custom field values must be low-cardinality (a handful of distinct strings). Never use user ids, timestamps or free text.

---

## 4. TriggerEngine (server): advances steps and fires tips from any game's events

The game calls `Notify(player, action)` from its own validated server code at the points that matter: "mined", "hatched", "sold", "won round", "died". Stat, item and zone triggers are evaluated automatically.

```lua
--!strict
-- server/Onboarding/TriggerEngine.luau
local CollectionService = game:GetService("CollectionService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Adapters = require(script.Parent.Adapters)
local OnboardingService = require(script.Parent.OnboardingService)
local Config = require(ReplicatedStorage.Shared.OnboardingConfig)
local Types = require(ReplicatedStorage.Shared.OnboardingTypes)

local TriggerEngine = {}

local actionCounts: { [Player]: { [string]: number } } = {}
local customFlags: { [Player]: { [string]: boolean } } = {}
local lastTipAt: { [Player]: number } = {}

local function inZone(player: Player, tag: string): boolean
	local character = player.Character
	local root = character and character:FindFirstChild("HumanoidRootPart") :: BasePart?
	if not root then
		return false
	end
	for _, inst in CollectionService:GetTagged(tag) do
		if inst:IsA("BasePart") then
			local rel = inst.CFrame:PointToObjectSpace(root.Position)
			local half = inst.Size / 2
			if math.abs(rel.X) <= half.X and math.abs(rel.Y) <= half.Y + 4 and math.abs(rel.Z) <= half.Z then
				return true
			end
		end
	end
	return false
end

local function met(player: Player, t: Types.Trigger): boolean
	if t.kind == "StatAtLeast" then
		return Adapters.State.GetStat(player, t.stat) >= t.value
	elseif t.kind == "CanAfford" then
		return Adapters.State.GetStat(player, t.stat) >= t.price
	elseif t.kind == "OwnsItem" then
		return Adapters.State.OwnsItem(player, t.item)
	elseif t.kind == "Action" then
		local counts = actionCounts[player]
		return counts ~= nil and (counts[t.action] or 0) >= (t.count or 1)
	elseif t.kind == "EnteredZone" then
		return inZone(player, t.tag)
	elseif t.kind == "Custom" then
		local flags = customFlags[player]
		return flags ~= nil and flags[t.id] == true
	end
	return false
end

local function blocked(player: Player, states: { string }?): boolean
	if not states then
		return false
	end
	for _, s in states do
		if Adapters.State.IsInState(player, s) then
			return true
		end
	end
	return false
end

local function evaluate(player: Player)
	-- 1) current onboarding step
	local index = OnboardingService.CurrentStep(player)
	if index then
		local step = Config.Steps[index]
		-- Character may have spawned before data loaded; don't get stuck on "Spawned".
		if step.id == "Spawned" and player.Character then
			OnboardingService.Complete(player, step.id)
			return
		end
		if step.advanceOn and met(player, step.advanceOn) then
			OnboardingService.Complete(player, step.id)
		end
		return -- no tips while the core tutorial owns the screen
	end
	-- 2) contextual tips, one at a time, spaced out, shown once ever
	local now = os.clock()
	if now - (lastTipAt[player] or -math.huge) < Config.TipMinGapSeconds then
		return
	end
	for _, tip in Config.Tips do
		if not OnboardingService.HasSeenTip(player, tip.id) and not blocked(player, tip.blockedDuring)
			and met(player, tip.when) then
			lastTipAt[player] = now
			OnboardingService.MarkTipSeen(player, tip.id)
			Adapters.Remote.Event("ShowTip"):FireClient(player, tip.id)
			return
		end
	end
end

-- Call from validated server code when a meaningful action happens.
function TriggerEngine.Notify(player: Player, action: string)
	local counts = actionCounts[player]
	if not counts then
		counts = {}
		actionCounts[player] = counts
	end
	counts[action] = (counts[action] or 0) + 1
	evaluate(player)
end

function TriggerEngine.NotifyCustom(player: Player, id: string)
	local flags = customFlags[player]
	if not flags then
		flags = {}
		customFlags[player] = flags
	end
	flags[id] = true
	evaluate(player)
end

function TriggerEngine.ActionCount(player: Player, action: string): number
	local counts = actionCounts[player]
	return if counts then counts[action] or 0 else 0
end

Adapters.State.Changed:Connect(evaluate)

-- Zone triggers need position checks; run a light loop only while something zone-based is pending.
local function hasZoneWork(player: Player): boolean
	local index = OnboardingService.CurrentStep(player)
	if index then
		local a = Config.Steps[index].advanceOn
		return a ~= nil and a.kind == "EnteredZone"
	end
	for _, tip in Config.Tips do
		if tip.when.kind == "EnteredZone" and not OnboardingService.HasSeenTip(player, tip.id) then
			return true
		end
	end
	return false
end

task.spawn(function()
	while true do
		task.wait(0.5)
		for _, player in Players:GetPlayers() do
			if hasZoneWork(player) then
				evaluate(player)
			end
		end
	end
end)

Players.PlayerAdded:Connect(function(player)
	player.CharacterAdded:Connect(function()
		OnboardingService.Complete(player, "Spawned")
	end)
end)

-- Re-evaluate the new step immediately (e.g. player already owns the item).
OnboardingService.StepStarted:Connect(function(player: Player)
	task.defer(evaluate, player)
end)

Players.PlayerRemoving:Connect(function(p)
	actionCounts[p] = nil
	customFlags[p] = nil
	lastTipAt[p] = nil
end)

return TriggerEngine
```

Wiring into the game (one line at each real event, in the game's own validated server code):

```lua
-- e.g. after the server validated and applied the core action:
TriggerEngine.Notify(player, "<coreVerbAction>")
```

---

## 5. FirstTimeBoost (server): the first time is louder

```lua
--!strict
-- server/Onboarding/FirstTimeBoost.luau
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Config = require(ReplicatedStorage.Shared.OnboardingConfig)
local OnboardingService = require(script.Parent.OnboardingService)
local TriggerEngine = require(script.Parent.TriggerEngine)

local FirstTimeBoost = {}

-- Multiply the reward/effect of the core action by this. Call BEFORE Notify for this action.
function FirstTimeBoost.Multiplier(player: Player, action: string): number
	local boost = Config.FirstTimeBoost
	if not boost or boost.action ~= action or not OnboardingService.IsActive(player) then
		return 1
	end
	return if TriggerEngine.ActionCount(player, action) < boost.count then boost.multiplier else 1
end

return FirstTimeBoost
```

Usage in the game's handler: `amount *= FirstTimeBoost.Multiplier(player, "<coreVerbAction>")`, then apply it, then `TriggerEngine.Notify(player, "<coreVerbAction>")`. Keep the multiplier modest enough that it doesn't skip the first upgrade's purchase. Pair it with client VFX and a banner (`04`).

---

## 6. Client: device report, guide beam, tips, timed hints

```lua
--!strict
-- client/Onboarding/DeviceReporter.client.luau
local GuiService = game:GetService("GuiService")
local UserInputService = game:GetService("UserInputService")
local Workspace = game:GetService("Workspace")
local Remotes = require(script.Parent.ClientRemotes) -- adapt to the game's client remote access

local function classify(): string
	if GuiService:IsTenFootInterface() then
		return "Console"
	end
	if UserInputService.TouchEnabled and not UserInputService.KeyboardEnabled then
		local cam = Workspace.CurrentCamera
		local v = if cam then cam.ViewportSize else Vector2.zero
		return if math.min(v.X, v.Y) < 700 then "Phone" else "Tablet"
	end
	return if UserInputService.KeyboardEnabled then "Desktop" else "Unknown"
end

Remotes.Event("ReportDevice"):FireServer(classify())
```

```lua
--!strict
-- client/Onboarding/GuidePresenter.luau
-- Beam from the player's feet to the nearest FREE part with the given tag.
-- Parts can set attribute Occupied = true to be skipped (e.g. taken tables/plots).
local CollectionService = game:GetService("CollectionService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Config = require(ReplicatedStorage.Shared.OnboardingConfig)

local player = Players.LocalPlayer
local GuidePresenter = {}

local beam: Beam? = nil
local a0: Attachment? = nil
local a1: Attachment? = nil
local currentTag: string? = nil

local function clear()
	for _, inst in { beam, a0, a1 } :: { Instance? } do
		if inst then
			inst:Destroy()
		end
	end
	beam, a0, a1 = nil, nil, nil
end

local function nearestFree(tag: string, from: Vector3): BasePart?
	local best: BasePart? = nil
	local bestDist = math.huge
	for _, inst in CollectionService:GetTagged(tag) do
		if inst:IsA("BasePart") and inst:GetAttribute("Occupied") ~= true then
			local d = (inst.Position - from).Magnitude
			if d < bestDist then
				best, bestDist = inst, d
			end
		end
	end
	return best
end

function GuidePresenter.Point(tag: string?)
	clear()
	currentTag = tag
	if not tag then
		return
	end
	local character = player.Character
	local root = character and character:FindFirstChild("HumanoidRootPart") :: BasePart?
	if not root then
		return
	end
	local target = nearestFree(tag, root.Position)
	if not target then
		return -- no reachable target: never point at nothing/occupied
	end
	local from = Instance.new("Attachment")
	from.Position = Vector3.new(0, -2.5, 0)
	from.Parent = root
	local to = Instance.new("Attachment")
	to.Position = Vector3.new(0, -target.Size.Y / 2 + 0.2, 0) -- floor of the zone, not covering the object
	to.Parent = target
	local b = Instance.new("Beam")
	b.Attachment0, b.Attachment1 = from, to
	b.FaceCamera = true
	b.Width0, b.Width1 = 1.2, 1.2
	b.Texture = Config.Assets.BeamTexture or ""
	b.TextureMode = Enum.TextureMode.Static
	b.TextureLength = 3
	b.TextureSpeed = 1.5
	b.LightEmission = 1
	b.Parent = root
	beam, a0, a1 = b, from, to
end

function GuidePresenter.Clear()
	GuidePresenter.Point(nil)
end

player.CharacterAdded:Connect(function(character)
	character:WaitForChild("HumanoidRootPart", 10)
	if currentTag then
		GuidePresenter.Point(currentTag) -- survive respawn
	end
end)

return GuidePresenter
```

A straight beam crosses walls. If the route isn't open, fix the level first (a corridor teaches better than an arrow). Otherwise chain beams through `PathfindingService:CreatePath():ComputeAsync()` waypoints.

```lua
--!strict
-- client/Onboarding/OnboardingController.client.luau
-- Presents steps (beam, label, HUD reveal, timed hint) and tips. No game logic.
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Config = require(ReplicatedStorage.Shared.OnboardingConfig)
local Remotes = require(script.Parent.ClientRemotes)
local GuidePresenter = require(script.Parent.GuidePresenter)
local TipPresenter = require(script.Parent.TipPresenter) -- shows a centred <=6-word label + icon
local HudReveal = require(script.Parent.HudReveal)
local PopupGate = require(script.Parent.PopupGate)

local stepToken = 0

local function onStep(index: number)
	stepToken += 1
	local token = stepToken
	if index == 0 then -- done or returning player
		GuidePresenter.Clear()
		TipPresenter.Hide()
		HudReveal.ShowAll()
		HudReveal.Highlight(nil)
		PopupGate.Unblock(Config.ReturningPlayerPopupDelay)
		return
	end
	PopupGate.Block()
	local step = Config.Steps[index]
	if step.revealHud then
		for _, name in step.revealHud do
			HudReveal.Reveal(name)
		end
	end
	HudReveal.Highlight(step.highlightHud)
	if step.hintAfter then
		-- Timed hint: only players who are stuck see guidance.
		task.delay(step.hintAfter, function()
			if token == stepToken then
				GuidePresenter.Point(step.guideTag)
				if step.label then
					TipPresenter.Show(step.label, step.icon and Config.Assets[step.icon])
				end
			end
		end)
	else
		GuidePresenter.Point(step.guideTag)
		if step.label then
			TipPresenter.Show(step.label, step.icon and Config.Assets[step.icon])
		else
			TipPresenter.Hide()
		end
	end
end

Remotes.Event("OnboardingStep").OnClientEvent:Connect(function(index: unknown)
	if typeof(index) == "number" then
		onStep(index)
	end
end)

Remotes.Event("ShowTip").OnClientEvent:Connect(function(tipId: unknown)
	if typeof(tipId) ~= "string" then
		return
	end
	for _, tip in Config.Tips do
		if tip.id == tipId then
			TipPresenter.Show(tip.label, tip.icon and Config.Assets[tip.icon], 4)
			if tip.guideTag then
				GuidePresenter.Point(tip.guideTag)
				task.delay(8, GuidePresenter.Clear)
			end
			return
		end
	end
end)

HudReveal.HideAllUntilTold() -- new players start with a near-empty HUD; ShowAll() on index 0
Remotes.Event("OnboardingReady"):FireServer()
```

`TipPresenter` is a small module that matches the game's UI framework. It shows one centred label (≤6 words) with an optional icon, queues further labels, and hides them after a duration. Keep the label near the action, inside safe insets (`ScreenGui.ScreenInsets = Enum.ScreenInsets.CoreUISafeInsets`), and big enough to read on a phone.

**Returning players and the HUD:** `HideAllUntilTold` must not flash an empty HUD at returning players. Either show the HUD by default and hide it only once the server says the step is non-zero, or keep a short fade-in. Pick whichever matches the game's UI code.

---

## 7. PopupGate (client): max one pop-up on join, none during onboarding or rounds

Route **every** modal through this: daily rewards, starter packs, update logs, group prompts, purchase prompts. Server-initiated prompts become a remote that enqueues here.

```lua
--!strict
-- client/Onboarding/PopupGate.luau
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Config = require(ReplicatedStorage.Shared.OnboardingConfig)

export type Popup = { id: string, priority: number, show: (done: () -> ()) -> () }

local PopupGate = {}
local pending: { Popup } = {}
local active = false
local blocked = true
local shown = 0

local function pump()
	if active or blocked or #pending == 0 then
		return
	end
	if shown >= Config.MaxPopupsOnJoin then
		table.clear(pending) -- the rest waits for a later session/moment
		return
	end
	table.sort(pending, function(a, b)
		return a.priority > b.priority
	end)
	local p = table.remove(pending, 1) :: Popup
	active = true
	shown += 1
	p.show(function()
		active = false
		pump()
	end)
end

function PopupGate.Enqueue(p: Popup)
	for _, q in pending do
		if q.id == p.id then
			return
		end
	end
	table.insert(pending, p)
	pump()
end

function PopupGate.Block()
	blocked = true
end

function PopupGate.Unblock(delaySeconds: number?)
	task.delay(delaySeconds or 0, function()
		blocked = false
		pump()
	end)
end

return PopupGate
```

Call `PopupGate.Block()` at round or combat start and `Unblock()` at the end. The single pop-up allowed after onboarding should be the most valuable one for this game (usually daily rewards, or a group prompt as the closing beat). Choose it in the plan.

---

## 8. HudReveal (client): show buttons as they become relevant, glow only the next one

```lua
--!strict
-- client/Onboarding/HudReveal.luau
local GuiService = game:GetService("GuiService")
local TweenService = game:GetService("TweenService")

local HudReveal = {}
local buttons: { [string]: GuiButton } = {}
local glow: { stroke: UIStroke, tween: Tween }? = nil
local hiding = false

function HudReveal.Register(name: string, button: GuiButton)
	buttons[name] = button
	if hiding then
		button.Visible = false
	end
end

function HudReveal.HideAllUntilTold()
	hiding = true
	for _, b in buttons do
		b.Visible = false
	end
end

function HudReveal.ShowAll()
	hiding = false
	for _, b in buttons do
		b.Visible = true
	end
end

function HudReveal.Reveal(name: string)
	local b = buttons[name]
	if b then
		b.Visible = true
	end
end

function HudReveal.Highlight(name: string?)
	if glow then
		glow.tween:Cancel()
		glow.stroke:Destroy()
		glow = nil
	end
	local b = name and buttons[name]
	if not b then
		return
	end
	local stroke = Instance.new("UIStroke")
	stroke.Thickness = 3
	stroke.Color = Color3.fromRGB(255, 220, 60)
	stroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
	stroke.Parent = b
	local tween = TweenService:Create(stroke, TweenInfo.new(0.6, Enum.EasingStyle.Sine,
		Enum.EasingDirection.InOut, -1, true), { Transparency = 0.7 })
	tween:Play()
	glow = { stroke = stroke, tween = tween }
	if GuiService:IsTenFootInterface() then
		GuiService.SelectedObject = b -- console: next correct action is one press away
	end
end

return HudReveal
```

The game's HUD code calls `HudReveal.Register("<ButtonName>", button)` for each button that onboarding should control. Buttons that aren't registered behave as before.

---

## 9. AutoReequip (server)

```lua
--!strict
-- server/Onboarding/AutoReequip.server.luau
local Players = game:GetService("Players")

local last: { [Player]: string } = {}

local function onCharacter(player: Player, character: Model)
	character.ChildAdded:Connect(function(child)
		if child:IsA("Tool") then
			last[player] = child.Name
		end
	end)
	local wanted = last[player]
	local humanoid = character:WaitForChild("Humanoid", 10) :: Humanoid?
	local backpack = player:WaitForChild("Backpack", 10) :: Backpack?
	if not wanted or not humanoid or not backpack then
		return
	end
	local tool = backpack:FindFirstChild(wanted)
	if tool and tool:IsA("Tool") then
		humanoid:EquipTool(tool)
		return
	end
	local conn: RBXScriptConnection
	conn = backpack.ChildAdded:Connect(function(child)
		if child.Name == wanted and child:IsA("Tool") then
			conn:Disconnect()
			humanoid:EquipTool(child)
		end
	end)
	task.delay(5, function()
		if conn.Connected then
			conn:Disconnect()
		end
	end)
end

Players.PlayerAdded:Connect(function(player)
	player.CharacterAdded:Connect(function(c)
		onCharacter(player, c)
	end)
end)
Players.PlayerRemoving:Connect(function(p)
	last[p] = nil
end)
```

Only add this if the game uses Tools and players respawn. If the game equips through its own inventory system, re-equip there instead: call its equip function on `CharacterAdded`.

---

## 10. Experiments (server) and IntroCutscene (client)

```lua
--!strict
-- server/Onboarding/Experiments.luau
local ConfigService = game:GetService("ConfigService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Config = require(ReplicatedStorage.Shared.OnboardingConfig)
local OnboardingService = require(script.Parent.OnboardingService)

local Experiments = {}

-- Enrolls ONLY players still in onboarding. Returns the default if Configs fails.
function Experiments.Flag(player: Player): boolean
	local exp = Config.Experiment
	if not exp or not OnboardingService.IsActive(player) then
		return false
	end
	local ok, value = pcall(function()
		return ConfigService:GetConfigForPlayerAsync(player):GetValue(exp.key)
	end)
	local result = if ok and typeof(value) == "boolean" then value else exp.default
	OnboardingService.SetVariant(player, if result then exp.key else "control")
	return result
end

return Experiments
```

The user creates the config key and the in-experience experiment in Creator Hub (14–60 days). Reading the value enrolls the player, so read it only for new players. Change nothing else in onboarding while the test runs.

```lua
--!strict
-- client/Onboarding/IntroCutscene.luau
-- <= ~15 s, skippable on every input, plays once, ends by handing control back at the first action.
local ContextActionService = game:GetService("ContextActionService")
local TweenService = game:GetService("TweenService")
local Workspace = game:GetService("Workspace")

export type Shot = { cframe: CFrame, duration: number }

local IntroCutscene = {}

function IntroCutscene.Play(shots: { Shot }, skipButton: GuiButton, setControls: (enabled: boolean) -> (), onDone: () -> ())
	local camera = Workspace.CurrentCamera
	if not camera or #shots == 0 then
		onDone()
		return
	end
	local finished = false
	local tween: Tween? = nil
	local skipConn: RBXScriptConnection? = nil

	local function finish()
		if finished then
			return
		end
		finished = true
		if tween then
			tween:Cancel()
		end
		if skipConn then
			skipConn:Disconnect()
		end
		ContextActionService:UnbindAction("SkipIntro")
		skipButton.Visible = false
		camera.CameraType = Enum.CameraType.Custom
		setControls(true)
		onDone() -- e.g. point the beam at step "<CoreVerb>First"
	end

	setControls(false)
	skipButton.Visible = true
	skipConn = skipButton.Activated:Connect(finish)
	ContextActionService:BindAction("SkipIntro", function(_, state)
		if state == Enum.UserInputState.Begin then
			finish()
		end
		return Enum.ContextActionResult.Sink
	end, false, Enum.KeyCode.ButtonA, Enum.KeyCode.ButtonB, Enum.KeyCode.Space, Enum.KeyCode.Return)

	camera.CameraType = Enum.CameraType.Scriptable
	task.spawn(function()
		for _, shot in shots do
			if finished then
				return
			end
			local t = TweenService:Create(camera, TweenInfo.new(shot.duration, Enum.EasingStyle.Sine), { CFrame = shot.cframe })
			tween = t
			t:Play()
			t.Completed:Wait()
		end
		finish()
	end)
end

return IntroCutscene
```

`setControls` is passed in because games disable movement differently: the default `PlayerModule:GetControls():Disable()`, a custom controller, or anchoring. Use the game's way. The server decides whether to play the intro (`Experiments.Flag` plus "still in onboarding") and tells the client through the step push or its own remote. Shot CFrames usually come from parts the user places and tags in Studio (`IntroShot1..N`). List them in the hand-off.

---

## 11. Endowed progress after the tutorial

If the game has quests or a progress tracker, start the first post-tutorial goal partly complete, using real sub-tasks the tutorial already covered: e.g. 3 of 10 done ≈ 30%. Do this inside the game's existing quest system. Don't fake the number.

---

## 12. Static checks (Phase 1 / Phase 2)

Run these read-only searches and report hits as `path:line`:

| Pattern | Finding |
|---|---|
| `Prompt(Product|GamePass|Premium|Bundle)Purchase`, `PromptJoinAsync`, `PromptGameInvite`, `PromptSendFriendRequest` reachable from `PlayerAdded`/`CharacterAdded`/timers in the first minute | Prompts at the door. Route them through PopupGate, after onboarding. |
| `\bwait\(`, `\bspawn\(`, `\bdelay\(` | Deprecated scheduler. Use `task.*`. |
| `ReplicatedFirst` scripts with fixed `task.wait(n)` / `wait(n)` | Artificial loading time before the core verb. |
| `CameraType.Scriptable` or `MouseBehavior.LockCenter` set at join with no release | Camera or cursor locked at the first second. |
| `CharacterAutoLoads = false` | Delayed spawn unless the manual spawn is immediate. |
| No `AnalyticsService` usage | No funnel: the game is blind. Plan item #1. |
| Tutorial/UI strings > ~40 characters, or several sentences | Walls of text (`05`). |
| `ResetOnSpawn = true` on tutorial/HUD ScreenGuis | Tutorial UI resets on death. |
| Tools + respawn with no re-equip logic | The "fists not re-equipped" broken-feeling bug. |
| `Sound:Play()` as the only feedback for a required step | Missed by players with sound off. |
| `ProximityPrompt` with `HoldDuration > 0` but a label that says "press" | The "press vs hold" confusion. |
| Very large counts of unused models/meshes in `ReplicatedStorage`/`Workspace` (event, cosmetic leftovers) | Memory and join time on low-end phones (`02`). |
| Missing `--!strict` | Lower type safety. New and modified files must be strict. |

Static hits are candidates. Confirm each with the code path, user numbers or a playtest before you rank it.
