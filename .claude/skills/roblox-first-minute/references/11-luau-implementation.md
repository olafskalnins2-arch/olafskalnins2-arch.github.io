# 11 — Luau implementation patterns

When to read this: whenever you write or review Roblox code for onboarding, which covers funnels, tutorial state, contextual tips, guide beams, pop-up queues, cutscenes, experiments, auto re-equip, first-action boosts and device-aware UI.

The modules below are reference implementations, not drop-in files. Adapt the names to the project's structure (Rojo layout, existing data module, existing remotes). Before you paste anything, check three things against the project:

1. **Data layer.** Every pattern assumes some way to read and write per-player saved data (ProfileStore, ProfileService, a custom DataStore wrapper). The code uses a tiny `PlayerData` interface you must map onto the real one. Never write a new DataStore layer just for tutorial flags. If no safe layer exists, follow `roblox-dev:roblox-datastores`.
2. **Remotes.** Use the project's remote registration pattern. Validate every client→server message (`roblox-dev:roblox-security`).
3. **API currency.** APIs here were current as of late 2026. If an API errors in Studio, check the Creator Docs reference page for that class before working around it. Never invent replacement APIs.

General rules for all onboarding code:

- `--!strict` on every script.
- Use `task.wait`, `task.spawn`, `task.delay` and `task.defer`. Never use `wait`, `spawn` or `delay`.
- The server owns progress, rewards and analytics. The client owns presentation: tips, beams, camera, UI.
- The client may *request* or *report*. The server decides.
- Every external call (DataStore, ConfigService, AnalyticsService, friends API) goes in `pcall`, with a safe default on failure. A failed config fetch must never block a new player from playing.
- Disconnect connections you create per player or per character. Clean up on `PlayerRemoving`.
- Never yield on `PlayerAdded` in a way that delays the character. Spawn as fast as possible: speed to the core verb beats everything else.

---

## 1. Shared tutorial definition

Keep the onboarding steps in one shared ModuleScript, so the server (logging, rewards) and the client (presentation) agree on order and names. Step names become funnel step names in Creator Analytics, so keep them short, stable and human-readable. Never rename them after launch: renaming breaks funnel continuity.

```lua
--!strict
-- ReplicatedStorage/Shared/OnboardingSteps.lua
export type StepId =
	"Joined"
	| "SpawnedInWorld"
	| "FirstCoreAction"
	| "FirstReward"
	| "SawNextGoal"
	| "ClaimedGift"
	| "FirstUpgrade"
	| "TutorialComplete"

export type StepDef = {
	id: StepId,
	index: number, -- funnel step number, 1-based, contiguous
	label: string?, -- optional <=6-word on-screen label; nil = no text
}

local Steps: { StepDef } = {
	{ id = "Joined", index = 1 },
	{ id = "SpawnedInWorld", index = 2 },
	{ id = "FirstCoreAction", index = 3, label = "Swipe to clean!" },
	{ id = "FirstReward", index = 4 },
	{ id = "SawNextGoal", index = 5 },
	{ id = "ClaimedGift", index = 6, label = "Free spin!" },
	{ id = "FirstUpgrade", index = 7 },
	{ id = "TutorialComplete", index = 8 },
}

local byId: { [string]: StepDef } = {}
for _, step in Steps do
	byId[step.id] = step
end

return {
	List = Steps,
	ById = byId,
	Count = #Steps,
}
```

Split steps small. "Opened shop → bought item → closed shop" is three steps, not one: the drop-off between them is the information you want. Step 1 is always "Joined". Customise the list per game using `13-genre-playbooks.md`.

---

## 2. Server: onboarding service (progress, funnel logging, saved state)

Responsibilities:
- Decide whether this player is new to onboarding (saved flag).
- Advance steps in order, server-side only.
- Log each step once with `AnalyticsService:LogOnboardingFunnelStepEvent`.
- Attach low-cardinality context (device class, experiment variant) as custom fields.
- Expose `Advance(player, stepId)` for other server systems to call when they detect the action. For example, the cleaning system calls `Advance(player, "FirstCoreAction")` after the server validates the first clean.

```lua
--!strict
-- ServerScriptService/Onboarding/OnboardingService.lua
local AnalyticsService = game:GetService("AnalyticsService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local OnboardingSteps = require(ReplicatedStorage.Shared.OnboardingSteps)
local PlayerData = require(script.Parent.Parent.Data.PlayerData) -- map to your data layer

type PlayerState = {
	nextIndex: number,
	device: string, -- "Phone" | "Tablet" | "Desktop" | "Console" | "Unknown"
	variant: string, -- experiment variant label, e.g. "control" / "cutscene"
	completed: boolean,
}

local OnboardingService = {}

local states: { [Player]: PlayerState } = {}
local stepChanged = Instance.new("BindableEvent") -- server-internal signal
OnboardingService.StepChanged = stepChanged.Event -- (player, stepId)

local ALLOWED_DEVICES = {
	Phone = true,
	Tablet = true,
	Desktop = true,
	Console = true,
	Unknown = true,
}

local function logStep(player: Player, state: PlayerState, index: number, name: string)
	-- Custom field keys must be the official enum names. Values must be
	-- low-cardinality (a handful of distinct strings), never user ids or timestamps.
	local customFields = {
		[Enum.AnalyticsCustomFieldKeys.CustomField01.Name] = state.device,
		[Enum.AnalyticsCustomFieldKeys.CustomField02.Name] = state.variant,
	}
	local ok, err = pcall(function()
		AnalyticsService:LogOnboardingFunnelStepEvent(player, index, name, customFields)
	end)
	if not ok then
		warn(`[Onboarding] funnel log failed for step {name}: {err}`)
	end
end

function OnboardingService.IsInOnboarding(player: Player): boolean
	local state = states[player]
	return state ~= nil and not state.completed
end

function OnboardingService.GetNextStepId(player: Player): string?
	local state = states[player]
	if not state or state.completed then
		return nil
	end
	local def = OnboardingSteps.List[state.nextIndex]
	return if def then def.id else nil
end

-- Call ONLY from server code that has itself verified the action happened.
function OnboardingService.Advance(player: Player, stepId: string)
	local state = states[player]
	if not state or state.completed then
		return
	end
	local def = OnboardingSteps.ById[stepId]
	if not def then
		warn(`[Onboarding] unknown step {stepId}`)
		return
	end
	-- Strict order: ignore steps that are not the next one. If your design allows
	-- skipping ahead (player discovered something early), log intermediate steps
	-- here instead of ignoring, so the funnel stays contiguous.
	if def.index ~= state.nextIndex then
		return
	end

	logStep(player, state, def.index, def.id)
	state.nextIndex += 1
	stepChanged:Fire(player, def.id)

	if def.id == "TutorialComplete" then
		state.completed = true
		PlayerData.Set(player, "OnboardingComplete", true)
	else
		PlayerData.Set(player, "OnboardingStep", state.nextIndex)
	end
end

function OnboardingService.SetDevice(player: Player, device: string)
	local state = states[player]
	if state and ALLOWED_DEVICES[device] then
		state.device = device
	end
end

function OnboardingService.SetVariant(player: Player, variant: string)
	local state = states[player]
	if state then
		state.variant = string.sub(variant, 1, 24) -- keep it short and bounded
	end
end

local function onPlayerAdded(player: Player)
	-- Assumes PlayerData.WaitForProfile yields until loaded and returns false on failure.
	if not PlayerData.WaitForProfile(player) then
		return
	end
	if player.Parent == nil then
		return -- left while loading
	end

	local completed = PlayerData.Get(player, "OnboardingComplete") == true
	local savedIndex = PlayerData.Get(player, "OnboardingStep")
	local state: PlayerState = {
		nextIndex = if typeof(savedIndex) == "number" then savedIndex else 1,
		device = "Unknown",
		variant = "control",
		completed = completed,
	}
	states[player] = state

	if not completed and state.nextIndex == 1 then
		OnboardingService.Advance(player, "Joined")
	end
end

Players.PlayerAdded:Connect(onPlayerAdded)
for _, player in Players:GetPlayers() do
	task.spawn(onPlayerAdded, player)
end

Players.PlayerRemoving:Connect(function(player)
	states[player] = nil
end)

return OnboardingService
```

Notes:
- `LogOnboardingFunnelStepEvent` is a one-time funnel. Roblox records each step once per user. Use `LogFunnelStepEvent(player, funnelName, funnelSessionId, step, stepName, customFields)` for recurring flows like a shop purchase. Generate the session id with `HttpService:GenerateGUID(false)` once per flow attempt.
- Resuming mid-tutorial: a player who quit at step 5 and returns resumes at step 5. Decide per game whether to resume or restart the tutorial for a returning player. The default is resume, but re-show the current step's guidance.
- "Joined" fires after the profile loads, not on the raw `PlayerAdded`. If profile loading itself is slow, you have a join-performance problem (`02`).
- Analytics only works in published experiences. In Studio, the calls may no-op. Don't treat missing Studio data as a bug.

### Recording the device from the client

Device class is only known on the client. Report it once, validate it on the server against the allowlist (done above in `SetDevice`), and ignore everything else.

```lua
--!strict
-- StarterPlayerScripts/DeviceReporter.client.lua
local GuiService = game:GetService("GuiService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local UserInputService = game:GetService("UserInputService")
local Workspace = game:GetService("Workspace")

local remote = ReplicatedStorage:WaitForChild("Remotes"):WaitForChild("ReportDevice") :: RemoteEvent

local function classify(): string
	if GuiService:IsTenFootInterface() then
		return "Console"
	end
	if UserInputService.TouchEnabled and not UserInputService.KeyboardEnabled then
		local camera = Workspace.CurrentCamera
		local size = if camera then camera.ViewportSize else Vector2.new(0, 0)
		-- Rough split: short side under ~700 px is a phone.
		return if math.min(size.X, size.Y) < 700 then "Phone" else "Tablet"
	end
	if UserInputService.KeyboardEnabled then
		return "Desktop"
	end
	return "Unknown"
end

remote:FireServer(classify())
```

```lua
-- server side wiring (inside your remotes setup)
ReportDevice.OnServerEvent:Connect(function(player: Player, device: unknown)
	if typeof(device) ~= "string" then
		return
	end
	OnboardingService.SetDevice(player, device)
end)
```

The device field is the cheapest way to find platform-specific tutorial bugs. The talk's console case: 76% overall completion against about 30% on console, found with one device filter.

---

## 3. Server: first-action boost ("the first time is louder")

Make the first execution of the core verb visibly stronger, so the loop clicks immediately. Keep it server-authoritative, so the client can't farm it.

```lua
--!strict
-- ServerScriptService/Onboarding/FirstTimeBoost.lua
local OnboardingService = require(script.Parent.OnboardingService)

local FirstTimeBoost = {}

local BOOSTED_ACTIONS = 3 -- first N core actions are boosted
local MULTIPLIER = 4 -- e.g. first swipes clean 4x as much

local counts: { [Player]: number } = {}

function FirstTimeBoost.GetMultiplier(player: Player): number
	if not OnboardingService.IsInOnboarding(player) then
		return 1
	end
	local n = counts[player] or 0
	return if n < BOOSTED_ACTIONS then MULTIPLIER else 1
end

-- Call after the server has validated and applied a core action.
function FirstTimeBoost.RecordAction(player: Player)
	counts[player] = (counts[player] or 0) + 1
	if counts[player] == 1 then
		OnboardingService.Advance(player, "FirstCoreAction")
	end
end

game:GetService("Players").PlayerRemoving:Connect(function(player)
	counts[player] = nil
end)

return FirstTimeBoost
```

Pair the boost with presentation on the client: VFX burst, sound plus a visual, a banner like "New pet discovered!". The boost should feel generous, but keep it within the economy's tolerance. Don't let it skip the first upgrade's purchase.

---

## 4. Contextual tips (trigger-based, show-once, one at a time)

Everything not needed in the first minute is taught when it becomes relevant: "if the player does X, teach Y". The server detects triggers, because it knows coins, inventory and plot state. The client presents the tip. Seen flags are saved, so a tip shows once per player across sessions.

```lua
--!strict
-- ServerScriptService/Onboarding/ContextualTips.lua
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")

local PlayerData = require(script.Parent.Parent.Data.PlayerData)
local OnboardingService = require(script.Parent.OnboardingService)

local ShowTip = ReplicatedStorage.Remotes.ShowTip :: RemoteEvent

export type TipId = "Upgrades" | "ExpandPlot" | "CanAffordLasso2" | "Rebirth"

local ContextualTips = {}

local MIN_GAP_SECONDS = 45 -- never two tips back to back
local lastTipAt: { [Player]: number } = {}

local function hasSeen(player: Player, tipId: TipId): boolean
	local seen = PlayerData.Get(player, "TipsSeen")
	return typeof(seen) == "table" and seen[tipId] == true
end

local function markSeen(player: Player, tipId: TipId)
	PlayerData.Update(player, "TipsSeen", function(seen: any)
		local t = if typeof(seen) == "table" then seen else {}
		t[tipId] = true
		return t
	end)
end

-- Call from game systems when a trigger condition becomes true.
function ContextualTips.Trigger(player: Player, tipId: TipId)
	if OnboardingService.IsInOnboarding(player) then
		return -- core tutorial owns the screen; don't stack guidance
	end
	if hasSeen(player, tipId) then
		return
	end
	local now = os.clock()
	if now - (lastTipAt[player] or 0) < MIN_GAP_SECONDS then
		return -- try again on the next trigger event
	end
	lastTipAt[player] = now
	markSeen(player, tipId)
	ShowTip:FireClient(player, tipId)
end

Players.PlayerRemoving:Connect(function(player)
	lastTipAt[player] = nil
end)

return ContextualTips
```

Example trigger wiring, inside your currency system:

```lua
-- after coins change on the server
if newCoins >= 1000 and oldCoins < 1000 then
	ContextualTips.Trigger(player, "Upgrades")
end
if newCoins >= LASSO_2_PRICE and not ownsLasso2 then
	ContextualTips.Trigger(player, "CanAffordLasso2") -- "You can buy this now!"
end
```

Rules:
- Gate tips on "can act on it now". "You can afford X" fires when they *can* afford it, not before.
- Never show a tip during combat, a round, or a cutscene. Add a check for that state if the game has one.
- Add a tip only after a funnel or custom event shows a real drop at that point (`06`). Tips aren't free: each one costs attention.

### Client tip presenter with a timed-hint fallback

The client shows tips centred near the action, at most about 6 words plus an icon, and one at a time. A timed hint appears only if the player hasn't done the expected action within N seconds, so skilled players never see it.

```lua
--!strict
-- StarterPlayerScripts/TipController.client.lua
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local Players = game:GetService("Players")

local player = Players.LocalPlayer
local ShowTip = ReplicatedStorage:WaitForChild("Remotes"):WaitForChild("ShowTip") :: RemoteEvent

type TipContent = { text: string, icon: string? }
local TIP_CONTENT: { [string]: TipContent } = {
	Upgrades = { text = "Upgrade your tools!", icon = "rbxassetid://0" },
	ExpandPlot = { text = "Plot full? Expand it!", icon = "rbxassetid://0" },
	CanAffordLasso2 = { text = "You can buy this!", icon = "rbxassetid://0" },
	Rebirth = { text = "Rebirth unlocks a new area", icon = "rbxassetid://0" },
}

local gui = player:WaitForChild("PlayerGui"):WaitForChild("TipGui") :: ScreenGui
local frame = gui:WaitForChild("Tip") :: Frame -- centred, AnchorPoint 0.5,0.5
local label = frame:WaitForChild("Text") :: TextLabel

local queue: { string } = {}
local showing = false

local function showNext()
	if showing or #queue == 0 then
		return
	end
	showing = true
	local tipId = table.remove(queue, 1) :: string
	local content = TIP_CONTENT[tipId]
	if not content then
		showing = false
		showNext()
		return
	end
	label.Text = content.text
	frame.Visible = true
	frame.Size = UDim2.fromScale(0, 0)
	TweenService:Create(frame, TweenInfo.new(0.25, Enum.EasingStyle.Back), {
		Size = UDim2.fromScale(0.35, 0.12),
	}):Play()
	task.delay(3.5, function()
		frame.Visible = false
		showing = false
		showNext()
	end)
end

ShowTip.OnClientEvent:Connect(function(tipId: unknown)
	if typeof(tipId) == "string" then
		table.insert(queue, tipId)
		showNext()
	end
end)

-- Timed hint helper: show `hint` only if `isDone()` is still false after `seconds`.
local TimedHint = {}
function TimedHint.after(seconds: number, isDone: () -> boolean, hint: () -> ())
	task.delay(seconds, function()
		if not isDone() then
			hint()
		end
	end)
end

return TimedHint
```

Use `TimedHint.after(8, function() return grabbedEgg end, showBeamToEgg)` for steps where the funnel shows people stalling. Typical delays are 5–10 s for a first-minute step and 20–30 s for later steps.

---

## 5. Guide beam to the current goal

The rules from `09`:
- Point only at a reachable main goal.
- Never point at an occupied or paid target.
- Show the zone, don't cover the object.
- Remove the beam when the step completes.

A client-side `Beam` from the player to a target attachment is cheap and robust when the player turns around, because it's attached to the character, not the camera.

```lua
--!strict
-- StarterPlayerScripts/GuideBeam.lua (ModuleScript)
local Players = game:GetService("Players")

local player = Players.LocalPlayer

local GuideBeam = {}

local beam: Beam? = nil
local fromAttachment: Attachment? = nil

local function clear()
	if beam then
		beam:Destroy()
		beam = nil
	end
	if fromAttachment then
		fromAttachment:Destroy()
		fromAttachment = nil
	end
end

-- target: an Attachment placed at the goal zone (e.g. floor in front of the egg).
function GuideBeam.PointTo(target: Attachment)
	clear()
	local character = player.Character
	local root = character and character:FindFirstChild("HumanoidRootPart") :: BasePart?
	if not root then
		return
	end

	local a0 = Instance.new("Attachment")
	a0.Name = "GuideFrom"
	a0.Position = Vector3.new(0, -2.5, 0) -- near the feet, reads as a path
	a0.Parent = root

	local b = Instance.new("Beam")
	b.Attachment0 = a0
	b.Attachment1 = target
	b.FaceCamera = true
	b.Width0 = 1.2
	b.Width1 = 1.2
	b.Texture = "rbxassetid://0" -- arrow/chevron texture
	b.TextureMode = Enum.TextureMode.Static
	b.TextureLength = 3
	b.TextureSpeed = 1.5 -- animated chevrons show direction
	b.LightEmission = 1
	b.Segments = 10
	b.Parent = root

	beam = b
	fromAttachment = a0
end

function GuideBeam.Clear()
	clear()
end

-- Re-attach after respawn if a goal is active.
player.CharacterAdded:Connect(function()
	clear()
end)

return GuideBeam
```

A straight beam passes through walls. If the path to the goal isn't open line-of-sight, compute waypoints with `PathfindingService:CreatePath():ComputeAsync(from, to)` and either chain beams between waypoint attachments or place floor breadcrumbs. Better still, fix the level so the path *is* open: a corridor teaches direction better than any arrow.

Drive `GuideBeam.PointTo` from the current onboarding step. The server can send the step id, and the client maps it to a target attachment tagged with CollectionService, e.g. tag `GuideTarget_FirstEgg`. If a target can become occupied (a table, a plot, a machine), resolve the nearest *free* one on the server and send that.

---

## 6. Pop-up queue (max one on join, none during onboarding)

Centralise every modal (daily reward, starter pack, group prompt, update log) behind one client queue. This enforces the policy from `09` mechanically, instead of trusting every feature to behave.

```lua
--!strict
-- StarterPlayerScripts/PopupQueue.lua (ModuleScript)
local PopupQueue = {}

export type Popup = {
	id: string,
	priority: number, -- higher shows first
	show: (done: () -> ()) -> (), -- must call done() when the player closes it
}

local pending: { Popup } = {}
local active = false
local blocked = true -- blocked until onboarding says otherwise
local shownThisSession = 0
local MAX_PER_SESSION_START = 1 -- the talk's rule: one pop-up max at the door

local function pump()
	if active or blocked or #pending == 0 then
		return
	end
	if shownThisSession >= MAX_PER_SESSION_START then
		table.clear(pending) -- drop the rest for this session start
		return
	end
	table.sort(pending, function(a, b)
		return a.priority > b.priority
	end)
	local popup = table.remove(pending, 1) :: Popup
	active = true
	shownThisSession += 1
	popup.show(function()
		active = false
		pump()
	end)
end

function PopupQueue.Enqueue(popup: Popup)
	for _, p in pending do
		if p.id == popup.id then
			return
		end
	end
	table.insert(pending, popup)
	pump()
end

-- Call when onboarding completes (or immediately for returning players).
function PopupQueue.Unblock()
	blocked = false
	pump()
end

function PopupQueue.Block()
	blocked = true
end

return PopupQueue
```

Wiring:
- New player: the queue stays blocked until the server's `TutorialComplete` step. Then unblock. The single best pop-up for that moment is usually daily rewards, or a group prompt as the closing beat of onboarding.
- Returning player: unblock after the character spawns and about 3–5 s of play, not at the loading screen.
- Rounds or combat: call `Block()` at round start and `Unblock()` at round end.
- Server-initiated purchase prompts (`MarketplaceService:PromptProductPurchase`) and group prompts (`GroupService:PromptJoinAsync` / `SocialService` prompts) must go through the same gate. If the server triggers them, fire a remote that enqueues them on the client instead of prompting directly.

---

## 7. Auto re-equip after death and "equip best"

The talk's example: a player dies, taps to punch, nothing happens, and decides "this game is broken". Remove that friction.

```lua
--!strict
-- ServerScriptService/Gameplay/AutoReequip.server.lua
local Players = game:GetService("Players")

local lastEquipped: { [Player]: string } = {}

local function watchCharacter(player: Player, character: Model)
	character.ChildAdded:Connect(function(child)
		if child:IsA("Tool") then
			lastEquipped[player] = child.Name
		end
	end)

	local humanoid = character:WaitForChild("Humanoid", 10) :: Humanoid?
	local backpack = player:WaitForChild("Backpack", 10) :: Backpack?
	if not humanoid or not backpack then
		return
	end

	local wanted = lastEquipped[player]
	if not wanted then
		return
	end
	-- Tools may be given to the Backpack by another system right after spawn.
	local tool = backpack:FindFirstChild(wanted) :: Tool?
	if not tool then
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
		return
	end
	humanoid:EquipTool(tool)
end

Players.PlayerAdded:Connect(function(player)
	player.CharacterAdded:Connect(function(character)
		watchCharacter(player, character)
	end)
end)

Players.PlayerRemoving:Connect(function(player)
	lastEquipped[player] = nil
end)
```

"Equip best" is a single button that equips the highest-stat pets or tools. Compute the best set on the server from owned inventory and apply it. During onboarding, auto-equip the first earned item: "the egg equips itself", as in the talk's Steal an Egg reference.

---

## 8. Opening cutscene (short, skippable, once, ends in an action)

Only build one if the design calls for it (`08`), and preferably behind an experiment flag. Requirements:
- Show it to first-time players only.
- A skip button on all inputs.
- About 15 s or less.
- Restore the camera and controls.
- End by handing control to the player, pointed at the first action.

```lua
--!strict
-- StarterPlayerScripts/IntroCutscene.lua (ModuleScript)
local ContextActionService = game:GetService("ContextActionService")
local TweenService = game:GetService("TweenService")
local Workspace = game:GetService("Workspace")
local Players = game:GetService("Players")

local player = Players.LocalPlayer

export type Shot = { cframe: CFrame, duration: number }

local IntroCutscene = {}

function IntroCutscene.Play(shots: { Shot }, skipButton: GuiButton, onFinished: () -> ())
	local camera = Workspace.CurrentCamera
	if not camera then
		onFinished()
		return
	end

	local finished = false
	local currentTween: Tween? = nil

	local controls: any = nil
	local ok = pcall(function()
		local playerModule = require(player:WaitForChild("PlayerScripts"):WaitForChild("PlayerModule") :: ModuleScript) :: any
		controls = playerModule:GetControls()
	end)
	if ok and controls then
		controls:Disable()
	end

	local function finish()
		if finished then
			return
		end
		finished = true
		if currentTween then
			currentTween:Cancel()
		end
		ContextActionService:UnbindAction("SkipCutscene")
		skipButton.Visible = false
		camera.CameraType = Enum.CameraType.Custom
		if controls then
			controls:Enable()
		end
		onFinished() -- e.g. point beam at the first goal, start step "FirstCoreAction"
	end

	-- Skip: on-screen button (touch/mouse) + gamepad/keyboard binding.
	skipButton.Visible = true
	skipButton.Activated:Connect(finish)
	ContextActionService:BindAction("SkipCutscene", function(_, state)
		if state == Enum.UserInputState.Begin then
			finish()
		end
		return Enum.ContextActionResult.Sink
	end, false, Enum.KeyCode.ButtonB, Enum.KeyCode.ButtonA, Enum.KeyCode.Space, Enum.KeyCode.Return)

	camera.CameraType = Enum.CameraType.Scriptable
	task.spawn(function()
		for _, shot in shots do
			if finished then
				return
			end
			local tween = TweenService:Create(
				camera,
				TweenInfo.new(shot.duration, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut),
				{ CFrame = shot.cframe }
			)
			currentTween = tween
			tween:Play()
			tween.Completed:Wait()
		end
		finish()
	end)
end

return IntroCutscene
```

Notes:
- The `PlayerModule:GetControls()` approach depends on the default PlayerModule. If the project forks the PlayerModule or uses custom controls, disable movement through that system instead.
- Gate it with the server: send `ShouldPlayIntro = true` only when `OnboardingComplete` is false *and* the player's experiment variant says so (section 9). Returning players never see it.
- Don't hide asset loading behind the cutscene with a fixed wait. If assets aren't ready when the cutscene ends, the problem is join performance (`02`).
- Keep the skip button inside safe areas on phones. Respect `ScreenGui.ScreenInsets` (CoreUISafeInsets) and don't place it under the Roblox top-bar buttons.

---

## 9. Experiments with ConfigService (A/B testing onboarding changes)

Roblox in-experience experiments are built on Configs.

**Creator Hub setup:**
1. Create the config key, e.g. `IntroCutsceneEnabled` (boolean) or `OnboardingVariant` (string).
2. Go to Experiments → New → In-experience. Choose the key and its variant values.
3. Run it for 14–60 days.

**In code (server only):**
- Read per-player values with `ConfigService:GetConfigForPlayerAsync(player)`, then `:GetValue(key)` on the returned snapshot. Reading the value is what enrolls the player in that key's experiment, so read it only for players the test is meant for: new players, not returning ones.
- `ConfigService:GetConfigAsync()` returns the global, non-per-player config. Use it for kill switches and tuning values.

```lua
--!strict
-- ServerScriptService/Onboarding/OnboardingExperiments.lua
local ConfigService = game:GetService("ConfigService")

local OnboardingService = require(script.Parent.OnboardingService)

local OnboardingExperiments = {}

-- Returns the cutscene flag for a NEW player; enrolls them in the experiment.
function OnboardingExperiments.ShouldPlayIntro(player: Player): boolean
	local DEFAULT = false -- safe default if Configs is unavailable
	if not OnboardingService.IsInOnboarding(player) then
		return false -- never enroll returning players
	end
	local ok, value = pcall(function()
		local snapshot = ConfigService:GetConfigForPlayerAsync(player)
		return snapshot:GetValue("IntroCutsceneEnabled")
	end)
	if not ok or typeof(value) ~= "boolean" then
		return DEFAULT
	end
	OnboardingService.SetVariant(player, if value then "cutscene" else "control")
	return value
end

return OnboardingExperiments
```

- Test locally with `ConfigService:SetTestingValue(...)` and `ConfigService:ClearTestingValue(...)`. They affect only the current server or Studio session. Check the reference page for exact parameters before using them.
- Tag funnel events with the variant (custom field 2 in section 2), so you can compare tutorial completion per variant in the funnel view as well as in the experiment's own results.
- One experiment per hypothesis. Don't change other onboarding parts during the test window, or the result is meaningless.

---

## 10. UI reveal and "highlight only the next correct button"

Start new players with almost no HUD and reveal each button when its step arrives. That's the Sell Lemons / My Animal Farm pattern from the talk. Returning players get the full HUD immediately.

```lua
--!strict
-- StarterPlayerScripts/HudReveal.lua (ModuleScript)
local TweenService = game:GetService("TweenService")

local HudReveal = {}

-- buttons: name -> GuiButton; all start Visible = false for new players.
local buttons: { [string]: GuiButton } = {}
local pulseTweens: { [GuiButton]: Tween } = {}

function HudReveal.Register(name: string, button: GuiButton)
	buttons[name] = button
end

function HudReveal.ShowAll()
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

-- Pulse a UIStroke on exactly one button; stops any other highlight.
function HudReveal.Highlight(name: string?)
	for btn, tween in pulseTweens do
		tween:Cancel()
		local stroke = btn:FindFirstChildOfClass("UIStroke")
		if stroke then
			stroke.Transparency = 1
		end
		pulseTweens[btn] = nil
	end
	if not name then
		return
	end
	local b = buttons[name]
	if not b then
		return
	end
	local stroke = b:FindFirstChildOfClass("UIStroke") or Instance.new("UIStroke")
	stroke.Thickness = 3
	stroke.Color = Color3.fromRGB(255, 220, 60)
	stroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
	stroke.Parent = b
	stroke.Transparency = 0
	local tween = TweenService:Create(
		stroke,
		TweenInfo.new(0.6, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true),
		{ Transparency = 0.7 }
	)
	pulseTweens[b] = tween
	tween:Play()
end

return HudReveal
```

For gamepad users, also set `GuiService.SelectedObject` to the highlighted button, so the next correct action is one button press away. Show input glyphs that match the device (`UserInputService:GetImageForKeyCode` for gamepad buttons) instead of hard-coded "Press E".

---

## 11. Progress bar that starts partly filled (endowed progress)

When the tutorial ends, the first long-term goal's progress bar should not read 0%. Count the onboarding steps already done toward it, so it starts around 25–30% ("I'm almost there"). Do it honestly: make the first quest's early sub-tasks the ones the tutorial just completed, rather than faking a number.

```lua
-- server, when TutorialComplete fires:
-- first quest "Reach the Crystal Island" = 10 sub-tasks; 3 were done in the tutorial.
QuestService.Start(player, "ReachCrystalIsland", { preCompleted = { "PlantFirstSeed", "FirstSale", "FirstUpgrade" } })
-- client shows 3/10 = 30% immediately.
```

---

## 12. Static checks Claude should run on an existing codebase

Search the repo and report each hit with file:line:

| Search for | Why it matters |
|---|---|
| `PromptProductPurchase`, `PromptGamePassPurchase`, `PromptPremiumPurchase`, `PromptJoinAsync`, `PromptGameInvite` near `PlayerAdded` / `CharacterAdded` or within the first seconds | Purchase or group prompts at the door. Move them behind the pop-up queue, after onboarding. |
| `wait(` / `spawn(` / `delay(` | Deprecated scheduler; throttled, causes hitches. Replace with `task.*`. |
| Loading screens in `ReplicatedFirst` with fixed `task.wait(n)` | An artificial delay before the core verb. Wait for what's needed (`game:IsLoaded()`, specific assets), then hide immediately. |
| `CameraType = Enum.CameraType.Scriptable` or `MouseBehavior = Enum.MouseBehavior.LockCenter` at join | Locked camera or cursor at the first second (the talk's PvP example). |
| `CharacterAutoLoads = false` without a fast manual spawn | Delays the player reaching the world. |
| No `AnalyticsService` calls at all | No funnel, so you're flying blind. Add the onboarding funnel first. |
| `TextLabel.Text` / tutorial strings longer than ~60 characters | Walls of text. Convert to non-text teaching (`05`). |
| `ResetOnSpawn = true` on tutorial GUIs | The tutorial UI resets or disappears on death mid-tutorial. |
| No `CharacterAdded` re-equip logic in a combat or tool game | The "fists not re-equipped" broken-feeling bug. |
| Sound-only feedback (`Sound:Play()` with no paired visual) on tutorial steps | Players with sound off miss the cue. |
| Huge `ReplicatedStorage` / `Workspace` asset counts, unused event/cosmetic models | Memory and join time on low-end phones (`02`). |

Static checks find candidates, not verdicts. Confirm each with the developer, or with a phone playtest, before calling it the cause of bounce.
