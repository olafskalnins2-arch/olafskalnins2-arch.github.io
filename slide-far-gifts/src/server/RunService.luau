--!strict
-- SERVER-AUTHORITATIVE run sim. Client only sends lane intent; speed/distance/collisions are computed here.
-- Obstacles come from a per-run seed so client can render the same course without trusting it for anything.
local Config = require(game.ReplicatedStorage.Shared.Config)
local F = require(game.ReplicatedStorage.Shared.Formulas)
local Data = require(script.Parent.Data)

type Run = { p: Player, seed: number, speed: number, dist: number, lane: number, laneT: number,
	nextIdx: number, drag: number, tough: number, handling: number, t: number, lastLaneAt: number }

local R = {}
local runs: { [Player]: Run } = {}
R.onEnded = nil :: ((Player, number) -> ())?

-- deterministic obstacle for slot i (shared with client for rendering)
function R.slot(seed: number, i: number): (string?, number, number?)
	local rng = Random.new(seed + i * 7919)
	local roll = rng:NextNumber()
	local lane = rng:NextInteger(1, Config.Run.LaneCount)
	if roll < Config.Run.BoostPadChance then return "Boost", lane, nil end
	if roll > Config.Run.ObstacleChance + Config.Run.BoostPadChance then return nil, lane, nil end
	local total = 0
	for _, o in Config.Obstacles do total += o.weight end
	local r = rng:NextNumber() * total
	for k, o in Config.Obstacles do
		r -= o.weight
		if r <= 0 then return o.name, lane, k end
	end
	return Config.Obstacles[1].name, lane, 1
end

function R.start(p: Player, send: (string, any) -> ())
	if runs[p] then return end
	local pr = Data.get(p); if not pr then return end
	local lv = pr.levels
	runs[p] = {
		p = p, seed = math.random(1, 1e9), speed = F.statValue("Speed", lv.Speed), dist = 0,
		lane = 2, laneT = 0, nextIdx = 1, drag = Config.Run.BaseDrag * F.statValue("Glide", lv.Glide),
		tough = F.statValue("Toughness", lv.Toughness), handling = F.statValue("Handling", lv.Handling),
		t = 0, lastLaneAt = 0,
	}
	send("RunStarted", { seed = runs[p].seed, lane = 2 })
end

-- dir must be -1 or 1. Rate-limited by the sleigh's Handling stat.
function R.steer(p: Player, dir: any)
	local r = runs[p]; if not r then return end
	if dir ~= -1 and dir ~= 1 then return end
	if r.t - r.lastLaneAt < r.handling then return end
	local nl = r.lane + dir
	if nl < 1 or nl > Config.Run.LaneCount then return end
	r.lane, r.lastLaneAt = nl, r.t
	r.speed *= 1 - Config.Run.LaneChangePenalty
end

local function finish(r: Run, send: (string, any) -> ())
	runs[r.p] = nil
	if R.onEnded then R.onEnded(r.p, math.floor(r.dist)) end
end

function R.step(dt: number, send: (string, any) -> ())
	for _, r in runs do
		r.t += dt
		r.speed -= r.drag * dt
		r.dist += r.speed * dt
		-- resolve every obstacle slot we passed this frame
		while r.nextIdx * Config.Run.ObstacleSpacing <= r.dist do
			local name, lane, oi = R.slot(r.seed, r.nextIdx)
			r.nextIdx += 1
			if name == "Boost" and lane == r.lane then
				r.speed += Config.Run.BoostPadGain
			elseif name and lane == r.lane and oi then
				local o = Config.Obstacles[oi]
				if r.tough >= o.tier then r.speed *= 1 - o.smashLoss else r.speed = 0 end -- too weak = crash
			end
		end
		if r.speed < Config.Run.StopSpeed or r.t > Config.Run.MaxRunSeconds then
			finish(r, send)
		else
			send("RunUpdate", { r.p, { distance = r.dist, speed = r.speed, lane = r.lane } })
		end
	end
end

return R
