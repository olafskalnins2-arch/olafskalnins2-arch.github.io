# Genre First-Minute Playbooks

When to read this: when the user names a genre or a game concept and asks how the first minute should work, when the audit in [12-audit-checklist.md](12-audit-checklist.md) needs a genre-specific expectation, or when the user is choosing between onboarding designs for a game.

## How to use a playbook

- Pick the playbook for the genre the title promises, not the genre the developer wants to build. If the two differ, flag it: that is the promise-match problem in the audit (group P in [12-audit-checklist.md](12-audit-checklist.md)).
- Each playbook gives a timeline: 0 to 10 seconds, 10 to 30 seconds (reward), 30 to 60 seconds (goal), and the first 5 minutes. Use the timeline as a draft to adjust with the developer's core loop, not as a template to copy.
- Each playbook lists the funnel steps to log. Use them as a starting point. Name steps consistently and keep them small (the transcript's rule: a shop open, a purchase and a shop close are three steps).
- Each playbook lists pitfalls. Check them against the game's code and any playtest, and name the pitfall by its number in the audit report.
- Examples from real games come from the source transcript only. Each one is labeled as the speaker's example. The genre each transcript game is filed under is this skill's classification, because the speaker does not name genres for most of them. Examples marked "illustrative" are Claude's own design suggestions for this skill and are not claims about any real game.

### Shared rules that apply to every genre

- The core verb happens by second 10 (speaker's rule; see the audit group S).
- A reward arrives before second 30 (speaker's rule; see the audit group R).
- A goal the player can see is in place by second 60 (speaker's rule; see the audit group W).
- No shop, pop-up or offer in the first 30 seconds (speaker's rule; the audit group U).
- Build cause and effect in the world before writing any text (speaker's rule; the audit group T).
- The first reward and the first upgrade must be reachable with the first attempts and affordable within 5 minutes.
- Test the whole first minute on a cheap phone before trusting any number.

## Pet and egg simulators

**Title promise and core verb:** the player collects, hatches or opens pets or eggs. The verb is "open an egg" or "catch a pet", depending on the title.

Examples from the transcript:

- Pet Simulator lets the player open the first egg in the first 10 to 30 seconds. Its playtime rewards come at 2 minutes, 3, 4, 10, 30 minutes and an hour (speaker's description of the reward ladder).
- Magic Fly for Eggs: a glowing egg in front of the player, with no text. The player instantly wants that egg. The speaker's funnel: joined, took off, grabbed the first egg, flew back to the plot, equipped the egg, placed it, hatched it. The biggest drop was at "grab the first egg."
- Steal an Egg: the egg equips itself, which removes a step of friction. Other players' huge pets walk around the map as a visible goal.
- Roll a Cookie Ball: a new cookie and the first egg come quickly (speaker's description of good onboarding pacing).
- Catch and Tame: the first lasso catch shows "New pet discovered," and the second lasso appears about a minute later, once the player has cash.

**0 to 10 seconds:** spawn beside the first egg or the nearest egg-like object, facing it. The first action is to open, hatch or catch. The speaker's example: a glowing egg with no text is enough for kids because egg games are familiar.

**10 to 30 seconds (reward):** the first egg opens, or the first pet joins. Make the first hatch loud and visible. Give the pet a name or a sound so it reads as a moment, not a number.

**30 to 60 seconds (goal):** show a near goal. Good options: a nearby rare egg the player can see, a number for the next egg tier, or a pen or slot to fill. A goal that is 30 minutes away does not belong here.

**First 5 minutes:** the first upgrade or the second egg tier becomes affordable. Equip happens automatically. The shop is shown only after the player has something to buy with coins they already have (the speaker's Magic Fly change: the first item was already in the inventory and the shop was explained five minutes in).

**Pitfalls:**

- Opening the shop before the first hatch. The speaker's shop-in-the-first-30-seconds example.
- Hand-equipping a pet or egg. The speaker says even equipping by hand is friction.
- Playtime rewards so far apart that the first one is not reached in the first session. Keep the first reward at about 2 minutes, as the reward ladder in Pet Simulator does.
- Long flying or walking to the first egg. Check the walk length against the first 30 seconds.
- A pet that the player never sees hatch. Show the hatch.

**Funnel steps to log (illustrative):** 1 joined, 2 first_egg_seen, 3 first_hatch, 4 pet_equipped, 5 pet_placed, 6 first_shop_open, 7 first_purchase, 8 first_upgrade. Keep names stable.

## Clicker and incremental

**Title promise and core verb:** the player clicks, taps or hits something to earn currency, then spends it on upgrades. The verb is "click" or "tap".

Examples from the transcript:

- Heat Incremental: the title promises heat, and the game opened on the same grassy field as every simulator. The speaker's example of a broken promise.
- Domino Incremental: a cutscene that focuses the camera, shows the thing, and names it (speaker's description of a cutscene that works).
- +1 Keyboard Escape: a number that shows how much speed the player needs to get further. The goal is visible as a number.
- +1 Destroy Everything: the first cutscene shows every future gun up to a black hole. The speaker's example of a spoiler that removes curiosity.
- Cut a Gem has many systems, and not all of them are in the tutorial. The speaker: "give them time to explore."

**0 to 10 seconds:** the player can click or tap the core target at spawn. The first click must produce an effect. The verb is the click.

**10 to 30 seconds (reward):** the first multiplier or the first upgrade is visible and affordable. The first upgrade should feel like a purchase, not a tutorial step. The speaker's trick of raising every price 15 percent while offering a 15 percent money upgrade first is a way to make the first purchase happen early. Test the trick: it changes the economy and should be measured.

**30 to 60 seconds (goal):** a visible number to the next zone or the next island, placed close to the start, with a sign that says what it costs. Use a tracker ("6/10") for a specific target. Avoid explaining prestige or rebirth, which the speaker says players forget before they reach it.

**First 5 minutes:** one upgrade, then the first zone unlock. The player should be able to see how to earn the next upgrade. The clicker loop is simple, so the risk is over-explanation, not under-explanation.

**Pitfalls:**

- A click that does nothing visible. Check the first click for a sound, a number or an effect.
- A first upgrade out of reach in the first session. The transcript's example of a first upgrade at 12,000 is a case to avoid.
- Showing every zone in the first 30 seconds. Let the next zone be a visible hook without a full map.
- Automatic earning that starts before the player has done anything. The player should do the first action.
- Lag from large numbers of UI elements updating each tick. Check the per-frame code in the performance pass.

**Funnel steps to log (illustrative):** 1 joined, 2 first_click, 3 first_currency_earned, 4 first_upgrade_bought, 5 first_zone_seen, 6 first_zone_unlocked.

## Tycoon

**Title promise and core verb:** the player builds, buys or runs a business. The verb is "build", "sell" or "buy", depending on the title.

Examples from the transcript:

- Sell Lemons: the speaker's example of the best onboarding seen by one creator. No UI during the tutorial. No "2x money for 9 Robux" at the door. The player starts to care first, then the buttons and the products appear.
- Drive Through Rush: the customers in the cars are the player's Roblox friends. The speaker calls it funny and says it makes the player care. The game also has a "don't open the freezer" intro line.
- Lowball: buyers are people from the player's friends list.
- Stack a Donut Tower: a giant donut falls from the sky, and the player asks what other donuts they can bake.

**0 to 10 seconds:** the player is at the first station or first building, with one clear action.

**10 to 30 seconds (reward):** the first sale or the first item sold. The Grow a Garden example in the transcript (the first sale, "I sold my first crop and earned coins") is the template. Make the first sale visible with the money counter moving.

**30 to 60 seconds (goal):** show the next building or station with its price, close to the start. Show the goal as a number or a place.

**First 5 minutes:** the second station or the first employee is affordable. Introduce staff, upgrades and the shop one at a time, each when the player needs it.

**Pitfalls:**

- Opening every menu at the start. Use the Sell Lemons rule: no UI until the player cares.
- Making the first sale depend on a sequence of three or more buttons. Cut the sequence to one.
- Walking long distances to deliver the first order. The transcript's "long walk to the fun" is a D1 killer.
- Pop-ups that offer money boosts at the start.

**Funnel steps to log (illustrative):** 1 joined, 2 first_station_reached, 3 first_sale, 4 first_money_earned, 5 second_station_bought, 6 first_upgrade_bought.

## Obby

**Title promise and core verb:** the player jumps, climbs or runs through stages. The verb is "jump" or "climb".

Examples from the transcript:

- An obby made for the sweatiest players, with a hard start. The speaker's advice: let the player win first, then ramp difficulty. This is the speaker's own story about a dev who is good at the game.
- An obby where a new player thought the game was broken because the jump rule was not shown in the UI: "I can't jump, so the game is broken."

**0 to 10 seconds:** the first jump is available at spawn and the first platform is within a short jump. Show the jump control on screen, especially on mobile.

**10 to 30 seconds (reward):** the first checkpoint is reached. The checkpoint is the reward. Make the first checkpoint visible and make it feel good, with a sound and an effect.

**30 to 60 seconds (goal):** the next stage is visible, with a sign or a number of stages left. Show the end of the obby at a distance, so the player knows the length.

**First 5 minutes:** the player reaches stage 3 to 5 at an easy difficulty. Ramp up after the first wins.

**Pitfalls:**

- A first jump that the UI does not explain. Show the control.
- Difficulty set for the designer, not the new player. The speaker's example is the most common obby failure.
- Respawn that drops the player far back. Check the checkpoint placement.
- Lag on join when the obby loads many stages at once. Stream the stages.

**Funnel steps to log (illustrative):** 1 joined, 2 first_jump, 3 first_checkpoint, 4 stage_3_reached, 5 stage_5_reached, 6 first_death_stage_1 (count only, not user data).

## Steal a ___ (base heist)

**Title promise and core verb:** the player steals something from another player or a base. The verb is "steal".

Examples from the transcript:

- Steal a Brainrot: the player steals on the very first spawn and steals the first brainrot in the first 10 to 30 seconds. The speaker's model of a title whose verb is delivered at once.
- Steal an Egg: other players' huge pets walk around the map as the visible goal, and the egg equips itself.

**0 to 10 seconds:** the player can steal at spawn. The first target is close and marked.

**10 to 30 seconds (reward):** the first stolen item. Make the steal feel like a steal: a visible grab, a sound and a number.

**30 to 60 seconds (goal):** show a better target, a bigger item or a stronger base that the player can aim for. The target should be visible and near.

**First 5 minutes:** the player defends the stolen item, or steals a second item, once they understand the loop.

**Pitfalls:**

- Bases with no defender that make the first steal feel too easy, or defenders that make it impossible. Test the first steal with a new account.
- A veteran who can steal from the new player's base at once. Use new-player protection or a safe zone at the start (see the PvP group in the audit).
- Stealing that is not visible on the victim side. The victim should see the loss, but this is a design choice to check.
- Items that disappear into the backpack without a sign (the speaker's reason 8: "the game says nothing").

**Funnel steps to log (illustrative):** 1 joined, 2 first_steal_attempt, 3 first_steal_success, 4 first_item_held, 5 first_base_placed, 6 first_defence_action. Keep steps for the victim side separate if there is one.

## Garden and farming

**Title promise and core verb:** the player plants, grows and sells crops or animals. The verb is "plant" or "grow".

Examples from the transcript:

- Grow a Garden: the player plants right away and gets a seed before deciding whether they like the game. The first sale is the peak moment. The speaker: "I sold my first crop and earned coins." The buttons along the top of the screen are familiar because the game has about 35 billion visits (speaker's figure; it is a visit count, not a player count). Grow a Garden 2 opens with a cutscene of about 15 seconds (speaker's figure).
- Goblin Farm: the speaker's example of a broken promise. The title says farm, and the game is not a farm.
- My Animal Farm: UI comes in step by step. Roll the first egg, hatch the egg, and only then upgrades (speaker's example).

**0 to 10 seconds:** the player is in the garden or field, next to an empty plot with a seed in hand. The first action is to plant.

**10 to 30 seconds (reward):** the seed grows, or the first crop is ready. Show growth in the world (a sprout that grows), not only in a number.

**30 to 60 seconds (goal):** show the first sale and the price. Show the next seed or plot that costs a bit more.

**First 5 minutes:** the first sale is complete, the first upgrade is affordable, and the player plants a second crop.

**Pitfalls:**

- A grow timer that is too long for the first session. The transcript's rule about rewards that arrive too late applies.
- Shop or daily reward UI on join. Check against the audit group U.
- Top buttons that are not explained. The familiar pattern is an advantage only if the buttons match what the genre players expect.
- Lag from a large number of plants on join. Check the per-plant update loop.

**Funnel steps to log (illustrative):** 1 joined, 2 first_plant, 3 first_growth_complete, 4 first_harvest, 5 first_sale, 6 first_seed_purchase.

## Round-based PvP and fighting

**Title promise and core verb:** the player fights other players in rounds or a match. The verb is "fight", "attack" or "knock out".

Examples from the transcript:

- Grow or Get Eaten: the first fight is one-on-one against a giant bot. The speaker's quote: "I just killed a huge snake and now I'm huge." Then the player fights real people.
- Draw Spells: every opponent in the first match is a bot.
- One fighting game: the first weapon cost five knockouts, which most new players never reach. The speaker's advice: one or two is better.
- One PvP game: the camera locked on join and the toggle was hidden in the bottom-right corner. The speaker calls this the game's biggest problem.
- The lobby turned into an arena where veterans wreck new players (reason 12).

**0 to 10 seconds:** the player spawns in a safe area with a clear control and a clear attack. The camera is free. The first target is a bot or an easy enemy.

**10 to 30 seconds (reward):** the first kill or the first hit lands with a visible effect. Make the first win come quickly.

**30 to 60 seconds (goal):** show the next weapon or the next round with the number of knockouts or wins needed. Keep it to one or two.

**First 5 minutes:** the player wins a real match, or a bot match, and is shown one cheap purchase (the speaker's rule: at least one cheaper skin after the first win).

**Pitfalls:**

- Real players in the first match. Bots first, then real players, then matchmaking and new-player servers (the speaker's order).
- A reward that costs too many wins. Count the wins needed and cut them.
- Camera or cursor locked. Free them from the first second.
- Offers in the middle of a round. Show offers between rounds only.

**Funnel steps to log (illustrative):** 1 joined, 2 first_match_started, 3 first_hit, 4 first_kill, 5 first_win, 6 first_round_complete. Record whether the match was bot or human (a bounded value, not a user id).

## Horror and survival

**Title promise and core verb:** the player survives, gathers or escapes. The verb is "gather", "hide" or "run".

Examples from the transcript:

- 99 Nights in the Forest: the intro says to go explore and gather. A similar game did not say this, and the speaker says a player can reach day three without leaving camp because they do not know why they should go. This is the clearest survival example.
- Escape Tsunami for Brainrots: the speaker says the player sees a giant tsunami in the first five seconds, and it all makes sense. The threat is visible early.
- A game that hits the player with a jumpscare right at the start. The speaker's reason 11: a shock on join can make a player leave.
- A game where the player dies in the first 5 seconds to a loud sound. The speaker's reason 11 again.
- Defend the Bunker: the zombies should stop while the player reads the tech tree (speaker's example of a pause).

**0 to 10 seconds:** no jumpscare, no loud sound, no monster that can reach the player. Show the threat from a distance and show the player a safe place. The first action is to gather or move.

**10 to 30 seconds (reward):** the first resource is found and collected. Make it visible and easy.

**30 to 60 seconds (goal):** show the reason to survive: a shelter to build, a night to reach, a number of days. Show the first night as a timer.

**First 5 minutes:** the player has a safe place and the first crafting step. The threat is visible but not lethal during the first session.

**Pitfalls:**

- A jumpscare or loud sound on join (audit items C6 and AU3 are Blockers).
- A threat that kills the player during a tutorial read (audit item A8).
- A survival game with no reason to leave the camp (the 99 Nights example).
- A monster rolling at the player in a cutscene. The speaker says this is too much.

**Funnel steps to log (illustrative):** 1 joined, 2 first_resource_collected, 3 first_craft, 4 first_shelter, 5 first_night_survived. Keep the death count as a number, not user data.

## Roleplay and town

**Title promise and core verb:** the player lives a role, such as a shop worker, a home owner or a citizen. The verb is "work", "buy", "visit" or "build".

Examples from the transcript: none directly. The transcript mentions a news-anchor style intro for Dig for Treasures (a Bloxburg-style look). That is a cutscene example, not a roleplay onboarding example.

**0 to 10 seconds (illustrative):** the player spawns in a place with a job or a home in view. The first action is to walk to a clear place and interact with one NPC or object.

**10 to 30 seconds (reward, illustrative):** the first job task is complete, or the first item is bought with starter money. Show the reward visibly, such as money changing.

**30 to 60 seconds (goal, illustrative):** show the next place or item with a price or an unlock condition.

**First 5 minutes (illustrative):** the player has a home or job progress and one social action (a friend visits or a shop is used).

**Pitfalls (illustrative):**

- Long walking between NPCs. The speaker's long-walk rule applies.
- Too many systems visible (cars, houses, clothes) in the first 30 seconds.
- A social action that needs other players to be online at first join. Check the new-player population at the time of the test.
- The transcript's point about friends as NPCs can work here (the Lowball and Drive Through Rush examples), but treat it as a design option.

**Funnel steps to log (illustrative):** 1 joined, 2 first_npc_talked, 3 first_job_task, 4 first_purchase, 5 first_home_or_place, 6 first_social_action.

## .io games

**Title promise and core verb:** the player moves, eats or grows in a shared arena. The verb is "eat", "grow" or "move".

Examples from the transcript:

- .io games usually start with about 50 bots that are replaced by real players over time. The speaker says that otherwise the server empties out. The 50 figure is the speaker's, so tune it for the game and test it.
- Grow or Get Eaten: a giant snake fight as a first win (in the PvP playbook above).

**0 to 10 seconds:** the player spawns into the arena with a small character, with a clear move and eat control. The first action is to move toward the nearest food or small target.

**10 to 30 seconds (reward):** the first growth step or the first eat. Show the growth visibly.

**30 to 60 seconds (goal):** show the next size or the nearest bigger player, with a number. The player should see the next size as close.

**First 5 minutes:** the player reaches a second size tier and can see the leaderboard. Keep the first kill against a bot possible.

**Pitfalls:**

- An empty server at launch. Check that bots fill the arena.
- A big player that eats the new player at once. Protect the first minute or start new players small and safe.
- Lag from many players on mobile. Check the player count cap.

**Funnel steps to log (illustrative):** 1 joined, 2 first_move, 3 first_eat, 4 first_growth, 5 first_bigger_target_seen, 6 first_death (count only).

## Tower defense

**Title promise and core verb:** the player places towers or units to stop waves. The verb is "place" or "defend".

Examples from the transcript:

- Cats vs Dogs: the question mark on wave 10 is a curiosity hook that the speaker calls a retention hack. Some detail is left unrevealed.
- Defend the Bunker: the zombies stop while the player reads the tech tree.

**0 to 10 seconds:** the player can place the first tower at spawn. The first wave is close. Show the place button.

**10 to 30 seconds (reward):** the first wave is defeated with a visible result, such as coins or a unit unlocked.

**30 to 60 seconds (goal):** show the next wave, with a count, and the next tower with a price.

**First 5 minutes:** the player has three to five towers and one upgrade. Show the tower upgrade when the player has the money.

**Pitfalls:**

- A tower placed with a menu that the first-time player does not know. Show the placement grid.
- Waves that start before the player can read the first screen. Use a pause or a longer lead-in.
- Showing every wave. Keep a question mark on wave 10 or later.

**Funnel steps to log (illustrative):** 1 joined, 2 first_tower_placed, 3 first_wave_cleared, 4 first_tower_upgrade, 5 wave_5_reached, 6 wave_10_reached.

## Story and adventure

**Title promise and core verb:** the player explores, talks, solves or follows a story. The verb is "explore", "follow" or "find".

Examples from the transcript:

- The Peaker: light and atmosphere guide the player with no arrows.
- My Hungry Giant: a little character in the world walks the player through the tutorial. The giant starts small and grows as he is fed (the speaker's example of visible growth as a goal).
- Dig for Treasures: a Bloxburg-style news anchor hosts the intro. The speaker calls it one of the best intro cutscenes.
- Wash Your Friends: the cutscene is great but the tornado does not feel dangerous. The speaker's example of a mismatch between cutscene and gameplay.
- Become an Animal: an opening cutscene that sets the goal in a few seconds (bounce went from about 21 percent to 15 percent, one game's number).

**0 to 10 seconds:** the player is in the world. No logo for more than a few seconds, and no intro the player cannot skip. Light, a sign or a character points the way.

**10 to 30 seconds (reward):** the first story beat, a discovery or a conversation that pays off. Make the first discovery visible.

**30 to 60 seconds (goal):** show the story goal in one line, in the middle of the screen, next to the action. The speaker says text in the middle is read; text in the corner is not.

**First 5 minutes:** the player finishes the first story beat and reaches the first choice or the first place to explore.

**Pitfalls:**

- Story text in long blocks. The 15-paragraph example in the transcript is the anti-pattern.
- A cutscene that spoils the story. The +1 Destroy Everything example.
- An NPC who explains everything before the player moves. Let the world teach first.

**Funnel steps to log (illustrative):** 1 joined, 2 first_story_beat_seen, 3 first_npc_talked, 4 first_discovery, 5 first_choice_made, 6 first_zone_entered.

## Common mistakes

- Choosing a playbook from the title's genre when the real game is a different genre. Check the promise first (audit group P).
- Copying the timeline exactly. The timeline is a draft, and the core loop decides the real one.
- Treating the speaker's examples as rules. Each is one game, and the transcript says so.
- Adding a funnel step for every item in the game. Log the steps a new player must pass, not every button.
- Using the illustrative funnel names as analytics facts. They are suggestions and must be kept stable once logged.
- Building a playbook for a genre the developer has not chosen. Ask first.

## Source notes and discrepancies

These notes say where the transcript and the research notes differ. The research notes win on facts.

- **"Almost 40% of verified players are 13."** The transcript says this. The research notes say it is almost certainly a mis-speak of "under 13": about 39.7 million daily active users under 13 in Q2 2025, about one third of DAU. Use "roughly a third to 40 percent of players are under 13" if you cite it at all, and cite the research notes' source.
- **Ctrl+Shift+F2 on mobile.** The transcript says to press Ctrl+Shift+F2 in-game when there is no phone. The research notes say the stats overlay is limited on mobile. For phone performance, use MicroProfiler on the device (Settings, MicroProfiler On, view from a browser on the same network at the device IP and port).
- **"Check the funnel a day later."** The transcript's cadence. The research notes say in-experience experiments run 14 to 60 days. Use one day for a quick read only, and decide on the experiment's full run.
- **The June 15, 2026 date for the QPTR change.** The transcript states it. The research notes confirm the June 2026 change but not the exact day. Do not state the day as verified.
- **Mobile share.** The research notes cite the Roblox 2024 annual report (about 80 percent on mobile, about 17 percent PC, about 3 percent console). The transcript says about 80 percent of players are on phones and gives no source.
- **Playtime cap.** The research notes say playtime per user is capped at 60 minutes per user per day for ranking. The transcript's Pet Simulator reward ladder goes to an hour. These are different measures; do not conflate them.
- **October 12, 2026.** The transcript says Roblox changed how impressions, clicks and plays are measured. The research notes confirm the change and say PTR looks slightly lower after it. Compare periods carefully.

## Output Claude should produce

When applying a playbook to a game, Claude writes back this structure, in plain text, for the developer:

```markdown
# First-minute plan: <game name>, genre: <genre>

## Promise and core verb
- Title promise (one sentence): <text>
- Core verb: <verb>
- Promise check: <matches / partly matches / does not match>, with the evidence

## Timeline
| Window | What the player does | What the player gets | Source (playbook or developer) |
|---|---|---|---|
| 0 to 10 s | ... | ... | ... |
| 10 to 30 s | ... | ... | ... |
| 30 to 60 s | ... | ... | ... |
| First 5 min | ... | ... | ... |

## Pitfalls to check
- <pitfall name>: <present / absent / not checked>, with the file or playtest note

## Funnel steps to log
1. joined
2. ...
Step names are stable and must not change after logging starts.

## Open questions for the developer
- <question>
```

Rules for the output:

- Mark each timeline item as "from the playbook" or "from the developer", so the developer knows which parts are a suggestion.
- Mark illustrative items as illustrative.
- Do not state a number that is not in the audit checklist or the research notes as a rule.
- Name the next audit step: the checklist group to run next.
