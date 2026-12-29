-- Builds the whole map in code: lobby, void, and a fresh arena every round.
local Lighting = game:GetService("Lighting")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Workspace = game:GetService("Workspace")

local Config = require(ReplicatedStorage.Shared.Config)
local A = Config.Arena

local Arena = {}

local SIZE = A.PLATFORM_SIZE
local TOP = A.Y + SIZE.Y / 2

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
	Arena.atmosphere = make("Atmosphere", {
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
	Arena.void = block({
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
	Arena.rocks = {}
	for _ = 1, 18 do
		local s = rng:NextNumber(4, 14)
		local rock = block({
			Name = "Rock",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(s, s, s),
			Position = Vector3.new(rng:NextNumber(-160, 160), rng:NextNumber(A.Y - 60, A.Y + 40), rng:NextNumber(-160, -40)),
			Material = Enum.Material.Rock,
			Color = Color3.fromRGB(85, 75, 95),
			CanCollide = false,
		}, world)
		table.insert(Arena.rocks, rock)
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
		"1. You spawn in the middle\n2. Run to a platform\n3. The bridges collapse\n4. The MOST crowded platform FALLS\n5. Every round: new map, mode and event\n6. Last one standing wins\n\n[F] / button = SHOVE"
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

-- Direction from the hub to platform i, for a layout of n platforms.
local function dirOf(i: number, n: number): Vector3
	local angle
	if n == 2 then
		angle = if i == 1 then math.pi else 0
	elseif n == 3 then
		angle = -math.pi / 2 + (i - 1) * (2 * math.pi / 3)
	else
		angle = math.pi / 4 + (i - 1) * (math.pi / 2)
	end
	return Vector3.new(math.cos(angle), 0, math.sin(angle))
end

-- Look/lighting of a map. Lobby uses the same sky, so the whole server changes with it.
function Arena.applyMap(map)
	Lighting.ClockTime = map.clock
	if Arena.atmosphere then
		Arena.atmosphere.Density = map.density
		Arena.atmosphere.Color = map.atmo
		Arena.atmosphere.Decay = map.decay
	end
	if Arena.void then
		Arena.void.Color = map.void
	end
	for _, r in Arena.rocks or {} do
		r.Color = map.rock
	end
end

function Arena.setBlackout(on: boolean, map)
	if Arena.atmosphere then
		Arena.atmosphere.Density = if on then 0.85 else map.density
		Arena.atmosphere.Color = if on then Color3.fromRGB(10, 10, 20) else map.atmo
	end
	Lighting.ClockTime = if on then 0 else map.clock
end

function Arena.clear()
	if Arena.current then
		Arena.current.model:Destroy()
		Arena.current = nil
	end
end

-- Fresh arena for a round: hub in the middle, n arms, n platforms.
function Arena.build(n: number, map)
	Arena.clear()
	local model = make("Model", { Name = "Arena" })
	local data = { model = model, n = n, platforms = {}, frames = {}, planks = {}, counters = {}, screens = {} }
	local half = SIZE.X / 2

	for i = 1, n do
		local slot = Config.Platforms[i]
		local color = slot.color
		local dir = dirOf(i, n)
		local center = dir * A.RADIUS + Vector3.new(0, A.Y, 0)
		local frame = CFrame.lookAt(center, Vector3.new(0, A.Y, 0)) -- -Z faces the hub
		data.frames[i] = frame
		local pm = make("Model", { Name = slot.name }, model)
		local base = block({
			Name = "Base",
			Size = SIZE,
			CFrame = frame,
			Material = map.base,
			Color = color:Lerp(Color3.fromRGB(30, 30, 40), 0.5),
		}, pm)
		block({
			Name = "Pad",
			Size = Vector3.new(SIZE.X - 6, 0.1, SIZE.Z - 6),
			CFrame = frame * CFrame.new(0, SIZE.Y / 2 + 0.05, 0),
			Material = Enum.Material.Neon,
			Color = color,
			Transparency = 0.55,
			CanCollide = false,
			CanQuery = false,
		}, pm)
		for _, e in
			{
				{ Vector3.new(0, 0, half), Vector3.new(SIZE.X, 0.4, 0.6) },
				{ Vector3.new(0, 0, -half), Vector3.new(SIZE.X, 0.4, 0.6) },
				{ Vector3.new(half, 0, 0), Vector3.new(0.6, 0.4, SIZE.Z) },
				{ Vector3.new(-half, 0, 0), Vector3.new(0.6, 0.4, SIZE.Z) },
			}
		do
			block({
				Name = "Trim",
				Size = e[2],
				CFrame = frame * CFrame.new(e[1] + Vector3.new(0, SIZE.Y / 2 + 0.2, 0)),
				Material = Enum.Material.Neon,
				Color = color,
				CanCollide = false,
				CanQuery = false,
			}, pm)
		end
		block({
			Name = "Rock",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(22, 22, 22),
			CFrame = frame * CFrame.new(0, -10, 0),
			Material = Enum.Material.Rock,
			Color = map.rock,
			CanCollide = false,
		}, pm)
		for _, c in { Vector3.new(half - 1, 0, half - 1), Vector3.new(-half + 1, 0, half - 1) } do
			local post = block({
				Name = "Post",
				Size = Vector3.new(0.8, 7, 0.8),
				CFrame = frame * CFrame.new(c + Vector3.new(0, SIZE.Y / 2 + 3.5, 0)),
				Material = Enum.Material.Neon,
				Color = color,
				CanCollide = false,
				CanQuery = false,
			}, pm)
			make("PointLight", { Range = 16, Brightness = 1.6, Color = color }, post)
		end

		-- Big count screen at the back edge, facing the hub. Everyone reads it from anywhere.
		local screen = block({
			Name = "Screen",
			Size = Vector3.new(16, 9, 0.6),
			CFrame = frame * CFrame.new(0, SIZE.Y / 2 + 9, half + 0.5),
			Material = Enum.Material.SmoothPlastic,
			Color = Color3.fromRGB(15, 12, 22),
			CanCollide = false,
		}, pm)
		local sg = make("SurfaceGui", {
			Face = Enum.NormalId.Front,
			SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud,
			PixelsPerStud = 30,
			LightInfluence = 0,
			AlwaysOnTop = false,
		}, screen)
		make("TextLabel", {
			Size = UDim2.fromScale(1, 0.25),
			BackgroundColor3 = color,
			Font = Enum.Font.FredokaOne,
			TextScaled = true,
			TextColor3 = Color3.new(1, 1, 1),
			Text = slot.name,
		}, sg)
		data.screens[i] = make("TextLabel", {
			Position = UDim2.fromScale(0, 0.25),
			Size = UDim2.fromScale(1, 0.75),
			BackgroundTransparency = 1,
			Font = Enum.Font.FredokaOne,
			TextScaled = true,
			TextColor3 = Color3.new(1, 1, 1),
			Text = "0",
		}, sg)

		-- Floating counter too, visible from far away
		local holder = block({
			Name = "Counter",
			Size = Vector3.new(1, 1, 1),
			CFrame = frame * CFrame.new(0, SIZE.Y / 2 + 22, 0),
			Transparency = 1,
			CanCollide = false,
			CanQuery = false,
			CanTouch = false,
		}, pm)
		local bb = make("BillboardGui", {
			Size = UDim2.fromOffset(160, 100),
			AlwaysOnTop = true,
			MaxDistance = 1000,
			LightInfluence = 0,
		}, holder)
		data.counters[i] = make("TextLabel", {
			Size = UDim2.fromScale(1, 1),
			BackgroundTransparency = 1,
			Font = Enum.Font.FredokaOne,
			TextScaled = true,
			TextColor3 = Color3.new(1, 1, 1),
			TextStrokeColor3 = color,
			TextStrokeTransparency = 0,
			Text = "0",
		}, bb)

		weldTo(base, pm)
		data.platforms[i] = pm

		-- Arm from the hub edge to the platform edge
		local startD = A.HUB / 2
		local endD = A.RADIUS - half
		local len = (endD - startD) / A.ARM_PLANKS
		for k = 1, A.ARM_PLANKS do
			local d = startD + (k - 0.5) * len
			local pos = dir * d + Vector3.new(0, TOP - 0.75, 0)
			local c = if k % 2 == 0 then map.bridgeColor else map.bridgeColor:Lerp(Color3.new(0, 0, 0), 0.12)
			local p = block({
				Name = "Plank",
				Size = Vector3.new(A.ARM_WIDTH, 1.5, len - 0.2),
				CFrame = CFrame.lookAt(pos, pos + dir),
				Material = map.bridge,
				Color = c,
			}, model)
			p:SetAttribute("BaseColor", c)
			table.insert(data.planks, p)
		end
	end

	-- Hub: 4x4-stud tiles, everyone spawns here
	local tiles = A.HUB // 4
	for x = 1, tiles do
		for z = 1, tiles do
			local pos = Vector3.new((x - 0.5) * 4 - A.HUB / 2, TOP - 0.75, (z - 0.5) * 4 - A.HUB / 2)
			local c = if (x + z) % 2 == 0 then map.bridgeColor else map.bridgeColor:Lerp(Color3.new(1, 1, 1), 0.15)
			local p = block({
				Name = "Tile",
				Size = Vector3.new(3.9, 1.5, 3.9),
				CFrame = CFrame.new(pos),
				Material = map.bridge,
				Color = c,
			}, model)
			p:SetAttribute("BaseColor", c)
			table.insert(data.planks, p)
		end
	end

	model.Parent = Workspace
	Arena.current = data
	return data
end

-- Which platform a position is on (index), or nil.
function Arena.platformOf(pos: Vector3): number?
	local cur = Arena.current
	if not cur then
		return nil
	end
	for i, frame in cur.frames do
		local lp = frame:PointToObjectSpace(pos)
		if math.abs(lp.X) <= SIZE.X / 2 + 1.5 and math.abs(lp.Z) <= SIZE.Z / 2 + 1.5 and lp.Y > SIZE.Y / 2 - 3 and lp.Y < SIZE.Y / 2 + 30 then
			return i
		end
	end
	return nil
end

function Arena.platformPoint(i: number): Vector3
	local cur = Arena.current
	if not cur or not cur.frames[i] then
		return Vector3.new(0, TOP + 3, 0)
	end
	return (cur.frames[i] * CFrame.new(0, SIZE.Y / 2 + 3, 0)).Position
end

-- Spawn spots packed on the hub.
function Arena.hubSpawn(i: number, total: number): CFrame
	local per = math.max(1, math.ceil(math.sqrt(total)))
	local row = (i - 1) // per
	local col = (i - 1) % per
	local step = math.min(3, (A.HUB - 3) / per)
	local x = (col - (per - 1) / 2) * step
	local z = (row - (per - 1) / 2) * step
	return CFrame.new(x, TOP + 3, z) * CFrame.Angles(0, math.random() * math.pi * 2, 0)
end

function Arena.setCount(i: number, text: string)
	local cur = Arena.current
	if not cur then
		return
	end
	local a, b = cur.counters[i], cur.screens[i]
	if a and a.Text ~= text then
		a.Text = text
	end
	if b and b.Text ~= text then
		b.Text = text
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

local function dropPart(p: BasePart)
	p.Color = Color3.fromRGB(255, 50, 40)
	p.Anchored = false
	p.AssemblyAngularVelocity = Vector3.new(math.random() - 0.5, math.random() - 0.5, math.random() - 0.5) * 6
end

-- Drop `count` random planks that are still up (CRUMBLE event, Earthquake troll).
function Arena.crumble(count: number)
	local cur = Arena.current
	if not cur then
		return
	end
	local up = {}
	for _, p in cur.planks do
		if p.Anchored then
			table.insert(up, p)
		end
	end
	for _ = 1, math.min(count, #up) do
		local idx = math.random(#up)
		local p = table.remove(up, idx)
		p.Color = Color3.fromRGB(255, 160, 40)
		task.delay(0.6, function()
			if p.Parent then
				dropPart(p)
			end
		end)
	end
end

-- Hub first, then outward along every arm: late runners get caught.
function Arena.collapseBridge()
	local cur = Arena.current
	if not cur then
		return
	end
	local planks = {}
	for _, p in cur.planks do
		if p.Anchored then
			table.insert(planks, p)
		end
	end
	table.sort(planks, function(a, b)
		return Vector3.new(a.Position.X, 0, a.Position.Z).Magnitude < Vector3.new(b.Position.X, 0, b.Position.Z).Magnitude
	end)
	for i, p in planks do
		dropPart(p)
		if i % 4 == 0 then
			task.wait(0.05)
		end
	end
end

-- Shake then drop every platform in the list at once.
function Arena.dropPlatforms(list: { number })
	local cur = Arena.current
	if not cur then
		return
	end
	local models, origins = {}, {}
	for _, i in list do
		local m = cur.platforms[i]
		if m then
			table.insert(models, m)
			table.insert(origins, m:GetPivot())
		end
	end
	for step = 1, 22 do
		local a = 0.15 + step * 0.02
		for k, m in models do
			m:PivotTo(origins[k] * CFrame.new((math.random() - 0.5) * a, (math.random() - 0.5) * a * 0.5, (math.random() - 0.5) * a))
		end
		task.wait(0.045)
	end
	for k, m in models do
		m:PivotTo(origins[k])
		for _, p in m:GetDescendants() do
			if p:IsA("BasePart") then
				p.Anchored = false
			end
		end
		local base = m:FindFirstChild("Base") :: BasePart
		base.AssemblyAngularVelocity = Vector3.new(math.random() - 0.5, 0, math.random() - 0.5) * 1.5
	end
end

return Arena
