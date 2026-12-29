-- Troll developer products: purchase receipts, plus free test buttons in Studio.
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Config = require(ReplicatedStorage.Shared.Config)
local Net = require(ReplicatedStorage.Shared.Net)

local TrollService = {}
local granted: { [string]: boolean } = {} -- PurchaseId -> done (Roblox retries receipts)
local lastTest: { [Player]: number } = {}

function TrollService.init(Round)
	local byProduct = {}
	for _, t in Config.TrollProducts do
		if t.productId ~= 0 then
			byProduct[t.productId] = t
		end
	end

	MarketplaceService.ProcessReceipt = function(info)
		if granted[info.PurchaseId] then
			return Enum.ProductPurchaseDecision.PurchaseGranted
		end
		local player = Players:GetPlayerByUserId(info.PlayerId)
		local product = byProduct[info.ProductId]
		if not player or not product then
			return Enum.ProductPurchaseDecision.NotProcessedYet -- retried when they rejoin
		end
		local ok, applied = pcall(Round.troll, product.id, player)
		if not ok or not applied then
			warn("[Troll] failed to apply", product.id, applied)
			return Enum.ProductPurchaseDecision.NotProcessedYet
		end
		granted[info.PurchaseId] = true
		return Enum.ProductPurchaseDecision.PurchaseGranted
	end

	-- Studio only: products with id 0 can be tested for free.
	Net.get("TrollTest").OnServerEvent:Connect(function(player, id)
		if not RunService:IsStudio() or type(id) ~= "string" then
			return
		end
		if lastTest[player] and os.clock() - lastTest[player] < 1 then
			return
		end
		lastTest[player] = os.clock()
		for _, t in Config.TrollProducts do
			if t.id == id and t.productId == 0 then
				Round.troll(id, player)
			end
		end
	end)
	Players.PlayerRemoving:Connect(function(p)
		lastTest[p] = nil
	end)
end

return TrollService
