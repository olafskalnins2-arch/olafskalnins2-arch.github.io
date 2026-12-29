-- Server entry point. Order matters: remotes first, then services, then the loop.
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Net = require(ReplicatedStorage.Shared.Net)
Net.setup()

local Arena = require(script.Arena)
local DataService = require(script.DataService)
local Cosmetics = require(script.Cosmetics)
local Leaderboard = require(script.Leaderboard)
local RoundManager = require(script.RoundManager)
local ShoveService = require(script.ShoveService)
local TrollService = require(script.TrollService)

local boardLabel = Arena.buildWorld()
DataService.init()
Cosmetics.init(RoundManager)
ShoveService.init(RoundManager)
TrollService.init(RoundManager)
Leaderboard.init(boardLabel)

task.spawn(RoundManager.run)
