-- Global top-10 wins board in the lobby.
local Players = game:GetService("Players")

local DataService = require(script.Parent.DataService)

local Leaderboard = {}
local names: { [number]: string } = {}

local function nameOf(userId: number): string
	if names[userId] then
		return names[userId]
	end
	local ok, n = pcall(function()
		return Players:GetNameFromUserIdAsync(userId)
	end)
	names[userId] = if ok and n then n else "?"
	return names[userId]
end

function Leaderboard.init(label: TextLabel)
	task.spawn(function()
		while true do
			local store = DataService.winsStore()
			if store then
				local ok, pages = pcall(function()
					return store:GetSortedAsync(false, 10)
				end)
				if ok and pages then
					local lines = {}
					for i, entry in pages:GetCurrentPage() do
						table.insert(lines, i .. ".  " .. nameOf(tonumber(entry.key) or 0) .. "  -  " .. entry.value)
					end
					label.Text = if #lines > 0 then table.concat(lines, "\n") else "No winners yet.\nBe the first!"
				else
					label.Text = "Leaderboard offline"
				end
			else
				label.Text = "Leaderboard offline\n(enable Studio API access)"
			end
			task.wait(120)
		end
	end)
end

return Leaderboard
