--!strict
-- Remote names in one place. Server creates them, client waits for them.
return {
	Steer = "Steer",           -- C->S  lane: number (-1 | 0 | 1 relative move)
	StartRun = "StartRun",     -- C->S
	RunUpdate = "RunUpdate",   -- S->C  { distance, speed, lane, obstacles? }
	RunEnded = "RunEnded",     -- S->C  { distance, gifts = {tierName...} }
	OpenGift = "OpenGift",     -- C->S  giftId
	GiftResult = "GiftResult", -- S->C  roll result (client plays 3 shakes THEN reveals)
	Upgrade = "Upgrade",       -- C->S  statName
	Place = "Place",           -- C->S  itemId, slot
	Sell = "Sell",             -- C->S  itemId
	State = "State",           -- S->C  full profile snapshot
}
