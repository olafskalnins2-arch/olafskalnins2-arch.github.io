-- Builds the whole map in code: lobby, void, and a fresh arena every round.
local Lighting = game:GetService("Lighting")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Workspace = game:GetService("Workspace")

local Config = require(ReplicatedStorage.Shared.Config)
local A = Config.Arena

local Arena = {}

local SIZE = A.PLATFORM_SIZE
local TOP = A.Y + SIZE.Y / 2
local SIDES = { "Left", "Right" }

Arena.TOP = TOP
Arena.current = nil :: any

local function make(className: string, props: { [string]: any }, parent: Instance?): any
	local inst = Instance.new(className)
	for k, v in props do
		(inst :: any)[k] = v
	end
	inst.Parent = parent
	return inst
end

local function block(props: { [string]: any }, parent: Instance?): Part
	if props.Anchored == nil then
		props.Anchored = true
	end
	props.TopSurface = Enum.SurfaceType.Smooth
	props.BottomSurface = Enum.SurfaceType.Smooth
	return make("Part", props, parent)
end

local function sideX(side: string): number
	return (if side == "Left" then -1 else 1) * A.PLATFORM_OFFSET
end

local function sideColor(side: string): Color3
	return if side == "Left" then A.LEFT_COLOR else A.RIGHT_COLOR
end

local function textBoard(part: BasePart, face: Enum.NormalId, title: string, body: string): TextLabel
	local gui = make("SurfaceGui", {
		Face = face,
		SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud,
		PixelsPerStud = 40,
		LightInfluence = 0,
	}, part)
	make("TextLabel", {
		Size = UDim2.fromScale(1, 0.16),
		BackgroundTransparency = 1,
		Font = Enum.Font.FredokaOne,
		TextScaled = true,
		TextColor3 = Color3.fromRGB(255, 220, 80),
		Text = title,
	}, gui)
	return make("TextLabel", {
		Name = "Body",
		Position = UDim2.fromScale(0.05, 0.18),
		Size = UDim2.fromScale(0.9, 0.78),
		BackgroundTransparency = 1,
		Font = Enum.Font.GothamBold,
		TextScaled = true,
		TextWrapped = true,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextYAlignment = Enum.TextYAlignment.Top,
		TextColor3 = Color3.new(1, 1, 1),
		Text = body,
	}, gui)
end

-- Static world, built once. Returns the leaderboard text label.
function Arena.buildWorld(): TextLabel
	Lighting.ClockTime = 17.2
	Lighting.Brightness = 2.2
	Lighting.Ambient = Color3.fromRGB(70, 60, 90)
	Lighting.OutdoorAmbient = Color3.fromRGB(120, 100, 140)
	make("Atmosphere", {
		Density = 0.32,
		Offset = 0.2,
		Color = Color3.fromRGB(255, 190, 160),
		Decay = Color3.fromRGB(110, 70, 120),
		Glare = 0.4,
		Haze = 1.4,
	}, Lighting)
	make("BloomEffect", { Intensity = 0.6, Size = 30, Threshold = 1.4 }, Lighting)
	make("ColorCorrectionEffect", { Saturation = 0.18, Contrast = 0.08 }, Lighting)

	local world = make("Folder", { Name = "World" }, Workspace)

	-- Glowing void far below: you see where you will die.
	block({
		Name = "Void",
		Size = Vector3.new(1200, 1, 1200),
		Position = Vector3.new(0, A.Y - 120, 0),
		Material = Enum.Material.Neon,
		Color = Color3.fromRGB(90, 10, 40),
		CanCollide = false,
		CanQuery = false,
		CanTouch = false,
	}, world)

	-- Decorative floating rocks
	local rng = Random.new(7)
	for _ = 1, 18 do
		local s = rng:NextNumber(4, 14)
		block({
			Name = "Rock",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(s, s, s),
			Position = Vector3.new(rng:NextNumber(-160, 160), rng:NextNumber(A.Y - 60, A.Y + 40), rng:NextNumber(-160, -40)),
			Material = Enum.Material.Rock,
			Color = Color3.fromRGB(85, 75, 95),
			CanCollide = false,
		}, world)
	end

	-- Lobby island overlooking the arena (spectators watch every round live)
	local L = A.LOBBY_CENTER
	local lobbySize = Vector3.new(56, 4, 34)
	block({
		Name = "Lobby",
		Size = lobbySize,
		Position = L,
		Material = Enum.Material.Slate,
		Color = Color3.fromRGB(60, 55, 75),
	}, world)
	block({
		Name = "LobbyRock",
		Shape = Enum.PartType.Ball,
		Size = Vector3.new(40, 40, 40),
		Position = L - Vector3.new(0, 20, 0),
		Material = Enum.Material.Rock,
		Color = Color3.fromRGB(75, 65, 85),
	}, world)
	make("SpawnLocation", {
		Name = "LobbySpawn",
		Size = Vector3.new(10, 1, 10),
		Position = L + Vector3.new(0, 2.5, 6),
		Anchored = true,
		Neutral = true,
		Duration = 0,
		Material = Enum.Material.Neon,
		Color = Color3.fromRGB(255, 220, 80),
		Transparency = 0.4,
		CanCollide = true,
		TopSurface = Enum.SurfaceType.Smooth,
	}, world)
	-- Glass wall on the arena side + rails, so nobody falls out of the lobby
	local hx, hz = lobbySize.X / 2, lobbySize.Z / 2
	block({
		Name = "Glass",
		Size = Vector3.new(lobbySize.X, 6, 0.5),
		Position = L + Vector3.new(0, 5, -hz),
		Material = Enum.Material.Glass,
		Transparency = 0.75,
		Color = Color3.fromRGB(200, 230, 255),
	}, world)
	for _, d in { Vector3.new(0, 0, hz), Vector3.new(hx, 0, 0), Vector3.new(-hx, 0, 0) } do
		local size = if d.X ~= 0 then Vector3.new(0.6, 4, lobbySize.Z) else Vector3.new(lobbySize.X, 4, 0.6)
		block({
			Name = "Rail",
			Size = size,
			Position = L + d + Vector3.new(0, 4, 0),
			Material = Enum.Material.Neon,
			Color = Color3.fromRGB(255, 220, 80),
			Transparency = 0.3,
		}, world)
	end

	local rules = block({
		Name = "RulesBoard",
		Size = Vector3.new(1, 14, 20),
		Position = L + Vector3.new(-hx + 2, 9, 4),
		Color = Color3.fromRGB(25, 20, 35),
		Material = Enum.Material.SmoothPlastic,
	}, world)
	textBoard(
		rules,
		Enum.NormalId.Right,
		"HOW TO PLAY",
		"1. You spawn on the bridge\n2. Run to BLUE or ORANGE\n3. The bridge collapses\n4. The side with MORE players FALLS\n5. Be the minority. Last one standing wins\n\n[F] / button = SHOVE"
	)

	local board = block({
		Name = "Leaderboard",
		Size = Vector3.new(1, 14, 20),
		Position = L + Vector3.new(hx - 2, 9, 4),
		Color = Color3.fromRGB(25, 20, 35),
		Material = Enum.Material.SmoothPlastic,
	}, world)
	return textBoard(board, Enum.NormalId.Left, "TOP WINS", "Loading...")
end

local function weldTo(base: BasePart, model: Instance)
	for _, p in model:GetDescendants() do
		if p:IsA("BasePart") and p ~= base then
			make("WeldConstraint", { Part0 = base, Part1 = p }, base)
		end
	end
end

function Arena.clear()
	if Arena.current then
		Arena.current.model:Destroy()
		Arena.current = nil
	end
end

-- Fresh arena for a round. Rebuilt every round, so drops never need undoing.
function Arena.build()
	Arena.clear()
	local model = make("Model", { Name = "Arena" })
	local data = { model = model, sides = {}, planks = {}, counters = {} }

	for _, side in SIDES do
		local cx = sideX(side)
		local color = sideColor(side)
		local sm = make("Model", { Name = side }, model)
		local base = block({
			Name = "Base",
			Size = SIZE,
			CFrame = CFrame.new(cx, A.Y, 0),
			Material = Enum.Material.SmoothPlastic,
			Color = color:Lerp(Color3.fromRGB(30, 30, 40), 0.55),
		}, sm)
		block({
			Name = "Pad",
			Size = Vector3.new(SIZE.X - 6, 0.1, SIZE.Z - 6),
			CFrame = CFrame.new(cx, TOP + 0.05, 0),
			Material = Enum.Material.Neon,
			Color = color,
			Transparency = 0.55,
			CanCollide = false,
			CanQuery = false,
		}, sm)
		local hx, hz = SIZE.X / 2, SIZE.Z / 2
		for _, e in
			{
				{ Vector3.new(0, 0, hz), Vector3.new(SIZE.X, 0.4, 0.6) },
				{ Vector3.new(0, 0, -hz), Vector3.new(SIZE.X, 0.4, 0.6) },
				{ Vector3.new(hx, 0, 0), Vector3.new(0.6, 0.4, SIZE.Z) },
				{ Vector3.new(-hx, 0, 0), Vector3.new(0.6, 0.4, SIZE.Z) },
			}
		do
			block({
				Name = "Trim",
				Size = e[2],
				CFrame = CFrame.new(cx, TOP + 0.2, 0) + e[1],
				Material = Enum.Material.Neon,
				Color = color,
				CanCollide = false,
				CanQuery = false,
			}, sm)
		end
		block({
			Name = "Rock",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(22, 22, 22),
			CFrame = CFrame.new(cx, A.Y - 10, 0),
			Material = Enum.Material.Rock,
			Color = Color3.fromRGB(90, 80, 100),
			CanCollide = false,
		}, sm)
		for _, c in { Vector3.new(hx - 1, 0, hz - 1), Vector3.new(-hx + 1, 0, hz - 1), Vector3.new(hx - 1, 0, -hz + 1), Vector3.new(-hx + 1, 0, -hz + 1) } do
			local post = block({
				Name = "Post",
				Size = Vector3.new(0.8, 7, 0.8),
				CFrame = CFrame.new(cx, TOP + 3.5, 0) + c,
				Material = Enum.Material.Neon,
				Color = color,
				CanCollide = false,
				CanQuery = false,
			}, sm)
			make("PointLight", { Range = 16, Brightness = 1.6, Color = color }, post)
		end

		-- Live counter floating over the platform
		local holder = block({
			Name = "Counter",
			Size = Vector3.new(1, 1, 1),
			CFrame = CFrame.new(cx, TOP + 15, 0),
			Transparency = 1,
			CanCollide = false,
			CanQuery = false,
			CanTouch = false,
		}, sm)
		local bb = make("BillboardGui", {
			Size = UDim2.fromOffset(240, 150),
			AlwaysOnTop = true,
			MaxDistance = 1000,
			LightInfluence = 0,
		}, holder)
		make("TextLabel", {
			Size = UDim2.fromScale(1, 0.3),
			BackgroundTransparency = 1,
			Font = Enum.Font.FredokaOne,
			TextScaled = true,
			TextColor3 = color,
			TextStrokeTransparency = 0,
			Text = Config.SideNames[side],
		}, bb)
		data.counters[side] = make("TextLabel", {
			Position = UDim2.fromScale(0, 0.3),
			Size = UDim2.fromScale(1, 0.7),
			BackgroundTransparency = 1,
			Font = Enum.Font.FredokaOne,
			TextScaled = true,
			TextColor3 = Color3.new(1, 1, 1),
			TextStrokeColor3 = color,
			TextStrokeTransparency = 0,
			Text = "0",
		}, bb)

		weldTo(base, sm)
		data.sides[side] = sm
	end

	local bridge = make("Model", { Name = "Bridge" }, model)
	local startX = -A.PLATFORM_OFFSET + SIZE.X / 2
	local length = (A.PLATFORM_OFFSET - SIZE.X / 2) * 2
	local plankLen = length / A.PLANKS
	for i = 1, A.PLANKS do
		local color = if i % 2 == 0 then Color3.fromRGB(150, 105, 65) else Color3.fromRGB(132, 90, 54)
		local p = block({
			Name = "Plank",
			Size = Vector3.new(plankLen - 0.2, 1.5, A.BRIDGE_WIDTH),
			CFrame = CFrame.new(startX + (i - 0.5) * plankLen, TOP - 0.75, 0),
			Material = Enum.Material.WoodPlanks,
			Color = color,
		}, bridge)
		p:SetAttribute("BaseColor", color)
		table.insert(data.planks, p)
	end

	model.Parent = Workspace
	Arena.current = data
	return data
end

function Arena.sideOf(pos: Vector3): string?
	for _, side in SIDES do
		if
			math.abs(pos.X - sideX(side)) <= SIZE.X / 2 + 1.5
			and math.abs(pos.Z) <= SIZE.Z / 2 + 1.5
			and pos.Y > TOP - 3
			and pos.Y < TOP + 30
		then
			return side
		end
	end
	return nil
end

function Arena.sidePoint(side: string): Vector3
	return Vector3.new(sideX(side), TOP + 3, 0)
end

-- Start positions packed in the middle of the bridge, everyone equally far from both sides.
function Arena.bridgeSpawn(i: number, total: number): CFrame
	local perRow = 7
	local row = (i - 1) // perRow
	local col = (i - 1) % perRow
	local inRow = math.min(perRow, total - row * perRow)
	local x = (col - (inRow - 1) / 2) * 3.2
	local z = (row % 3 - 1) * 2.6
	return CFrame.new(x, TOP + 3, z) * CFrame.Angles(0, if i % 2 == 0 then math.pi else 0, 0)
end

function Arena.setCounter(side: string, text: string)
	local cur = Arena.current
	if cur and cur.counters[side] and cur.counters[side].Text ~= text then
		cur.counters[side].Text = text
	end
end

function Arena.flash(on: boolean)
	local cur = Arena.current
	if not cur then
		return
	end
	for _, p in cur.planks do
		if p.Anchored then
			p.Color = if on then Color3.fromRGB(255, 60, 50) else p:GetAttribute("BaseColor")
		end
	end
end

-- Middle planks go first, spreading outward: late runners get caught.
function Arena.collapseBridge()
	local cur = Arena.current
	if not cur then
		return
	end
	local planks = table.clone(cur.planks)
	table.sort(planks, function(a, b)
		return math.abs(a.Position.X) < math.abs(b.Position.X)
	end)
	for i, p in planks do
		p.Color = Color3.fromRGB(255, 50, 40)
		p.Anchored = false
		p.AssemblyAngularVelocity = Vector3.new(math.random() - 0.5, math.random() - 0.5, math.random() - 0.5) * 6
		if i % 2 == 0 then
			task.wait(0.07)
		end
	end
end

function Arena.dropSide(side: string)
	local cur = Arena.current
	if not cur then
		return
	end
	local sm = cur.sides[side]
	local origin = sm:GetPivot()
	for i = 1, 22 do
		local a = 0.15 + i * 0.02
		sm:PivotTo(origin * CFrame.new((math.random() - 0.5) * a, (math.random() - 0.5) * a * 0.5, (math.random() - 0.5) * a))
		task.wait(0.045)
	end
	sm:PivotTo(origin)
	for _, p in sm:GetDescendants() do
		if p:IsA("BasePart") then
			p.Anchored = false
		end
	end
	local base = sm:FindFirstChild("Base") :: BasePart
	base.AssemblyAngularVelocity = Vector3.new(math.random() - 0.5, 0, math.random() - 0.5) * 1.5
end

return Arena
