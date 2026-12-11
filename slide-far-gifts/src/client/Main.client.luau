--!strict
-- Client is input + presentation only. TODO: build UI (see DESIGN.md "Client checklist").
local UIS = game:GetService("UserInputService")
local RS = game:GetService("ReplicatedStorage")
local steer = RS:WaitForChild("Steer") :: RemoteEvent
local start = RS:WaitForChild("StartRun") :: RemoteEvent

UIS.InputBegan:Connect(function(i, gp)
	if gp then return end
	if i.KeyCode == Enum.KeyCode.A or i.KeyCode == Enum.KeyCode.Left then steer:FireServer(-1)
	elseif i.KeyCode == Enum.KeyCode.D or i.KeyCode == Enum.KeyCode.Right then steer:FireServer(1)
	elseif i.KeyCode == Enum.KeyCode.Space then start:FireServer() end
end)

-- Gift open animation spec (implement in GiftResult handler):
--  1. gift model drops in, 2. shake x3 (rotation tween, each stronger + screen punch + rising pitch),
--  3. flash + lid pop, 4. reveal name/rarity colour; mutation gets extra beat + banner; Mythic+ = server-wide chat announce.
