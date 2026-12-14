# Source transcript: "First Minute Maxing" (Masty)

Source: https://youtu.be/w7mWQootV8k. Timestamps and `[music]` tags removed, auto-caption errors fixed where the meaning was obvious. The speaker's claims are kept as spoken. Where research contradicts or qualifies them, see `01-metrics-and-algorithm.md`.

---

## Intro

First minute maxing. Why do players leave your Roblox game in the first minute? In this video, we'll break down what Roblox measures and how I cut the share of players who leave my game right away from 15% to 7% and grew from 2,500 players to 4,000. Why new players leave and how to build a start that makes them stay. The fundamentals are what put you ahead of 95% of devs. Learn them once and you save a ton of time and skip a lot of mistakes. Put this on in the background if you like. Just keep listening.

So, who's talking? I'm Masty. I'm fairly new to Roblox. It started as a hobby and now I'm all in. I'm a game designer, so my job is the core loop and how the whole game should feel. Every day I play a bunch of games and take them apart. On the board, a few games I've designed in the last few months, and everything here comes from my own experience and from devs I know who've made a lot of hits.

So, that first minute, it's a big one. So first, the map. 10 parts. Part one, what bounce rate is and why it now decides whether you get shown on the homepage. Part two, every reason new players leave. Then the perfect first minute, second by second, and the first reward. After that, how to teach without text, one mechanic at a time, and why the player should even care. Part eight is cutscenes, and that's where devs disagree. Part nine is arrows, UI and phones, and the most useful part, the seven-year-old Jimmy test and how to find the hole in your numbers, is at the very end. All of this comes from over a hundred games. Where devs disagree, I'll tell you.

## 1. Bounce rate: what exactly Roblox counts

Everyone used to chase QPTR. Roughly, that meant how many people clicked your game and actually played it. A lot of people still repeat that a player only counts if they play for three to five minutes. That's out of date. On June 15th, 2026, Roblox removed QPTR and split it into two metrics.

The first is PTR, play-through rate. Out of everyone who saw you on Home, how many started playing? That's about packaging: your thumbnail and your title. The second is first play bounce rate. How many of them left almost right away? Makes sense? One metric answers "do they click?" The other answers "do they stay?"

Bounce rate is the share of new players who leave during their very first session. Roblox counts two windows: left within the first 60 seconds, and left between second 61 and second 180. So the first three minutes of your game are an exam. Get it?

And two more important conditions. It only counts players who came to you from Home recommendations. Ads, friends, search: they don't count here. And it only counts their first session. Where do you find it? Analytics, then Acquisition, then Home Recommendations.

One second before the next part. See my Discord on the screen? If you have a game and want to grow it, or you've hit a wall and don't know what's next, message me. Put your game link and a screenshot of your main metrics in the very first message. I'll check it out and see what my team and I can do. And if you're a game designer or a seasoned dev with a bunch of games and you'd rather run things like design and acquisition than do all the development yourself, message me too. I keep finding new games and devs who need a hand, so we'll work something out for sure.

Okay, back to bounce rate. Now a myth. People on Twitter said a high bounce rate is fine, even good. Nope. It's the only metric in the dashboard with a warning label: high rates lower your Home recommendations exposure. It's a negative signal. Lower is better. Lower is better, okay?

And it's not a side metric. Roblox has four most important signals for recommendations: PTR, bounce rate, how many days people play, and how many minutes. The similar-games numbers in your dashboard are just for comparison. The algorithm doesn't rank you by them.

Now the big picture. Picture a funnel. At the top, everyone who saw your game on Home. Some of them hit play: that's PTR. Some leave in the first minutes: that's bounce. Some come back tomorrow: that's D1. Then days two to seven. Then days eight to 28. You lose people on every level.

Here's the thing. Bounce sits almost at the very top. If a player leaves in a minute, they don't care how cool your level 10 content is. They'll never see it. And D1? One well-known dev says it straight: D1 is almost entirely about your tutorial and your first minutes.

Why does this hurt so much on Roblox specifically? A dev I know put it like this: leaving a game is super easy. You didn't download anything. Two clicks and you never have to see that game again. And by his estimate, more than half of new players never come back on day two. Out of 10, maybe five show up tomorrow.

Now the case from the start. My game, Clean Your ASMR. Its bounce rate was around 15%. That's way too high. It's bad. And honestly, the first seconds were a bit confusing. So I locked in on that one metric and brought it down from 15% to 7%. The result? The game got more Home impressions, and its player count went from 2,500 to 3,000 and then to 4,000. My takeaway? Improve even one stat and you can get almost twice the impressions. One stat. Think about that.

One caveat. On October 12th, 2026, Roblox changed how it measures impressions, clicks, and plays. So compare older percentages like these with new ones carefully.

So, number one: bounce rate is the exam of the first three minutes. The fewer people leave, the more Roblox shows your game.

## 2. Why do new players leave? Every reason

Take 102 games. 53 of them had at least one first-minutes problem: overload, text, a broken tutorial, or pop-ups. Add the games where you couldn't tell what you're working towards and it's 69 out of 102. Two-thirds. Only five games got through with almost no notes. Five. So you're not alone. Let's go through them fast and dig into the big ones later.

Reason one: the game breaks its promise. You buy crab-flavored chips, open the bag, and it's plain croutons. Annoying, right? At its core, bounce rate shows one thing: is your game clickbait or not? Example: Heat Incremental. The icon is all about heat. You join and it's the same grassy field every other simulator has. Or Goblin Farm: this isn't even a farm. And the classic: "mysterious game" in the title, a clone inside. With bounce rate, that doesn't work anymore.

Reason two: the game lags. The phone heats up, joining takes 10 to 15 seconds, the screen runs at 15 frames per second. That player is not staying, no matter how good your tutorial is.

Reason three: pop-ups at the door. One game had about 20 UI elements on screen when you joined.

Four: walls of text. A tutorial that's 15 paragraphs long, with the dev's avatar popping up in the corner.

Five: everything at once. In one game you spend 5 minutes not knowing what the "test" button meant.

Six and seven: no idea why you're doing this, or what you're working towards. We'll dig into those five later.

Reason eight: a tiny thing a kid reads as broken. After you die, you have to equip your fists again. The kid taps the screen, no punch: "this game is broken." An item you just rolled quietly goes to your backpack and the game says nothing. The prompt says press, but the crate actually needs a hold.

Reason nine: the tutorial asks for the impossible. "Buy this pickaxe" and you don't have enough money, or it makes you stand still.

Reason 10: the long walk to the fun. Way too much walking. The first delivery run is too long. You haven't caught your players yet. The first upgrade costs 12,000.

Reason 11: a shock on join. One game hits you with a jumpscare right at the start. You might just leave. In another, you die in the first 5 seconds to a loud sound.

Reason 12: the new player gets beaten up right away. The lobby turns into one more arena where veterans wreck them.

So how do you find out which one is yours? There's a simple map. Look at when they leave. A sharp drop in the first 60 seconds is almost always performance: lag, memory, loading. A drop in the first few minutes, but not the first one: that's more likely onboarding. The player didn't get what to do. A good first session but bad D1 and playtime: that's your core loop. See how that lines up with the two bounce rate windows?

Now a story about a game called Asylum Life. New players dropped off at random points of the first session, in steps of 7 to 8%. The onboarding got redone again and again, all by the book. Nothing helped. Then the engineer found gigabytes of unneeded assets in the game: skins, cosmetics, stuff for events. On low-end phones it lagged so badly that people just quit. They cleaned it up and D1 went from 7% to 11%. Average player counts over the next month went from 2,000 to 8,000. Daily revenue more than tripled without a single new feature.

So the rule: a drop in the first minute, check performance first, ideally on a cheap phone like a Samsung A04 or A05, not an old iPhone. That's what most of the mobile audience plays on. No money for a phone? Press Ctrl + Shift + F2 in your game and look at draw calls, memory, and the MicroProfiler. And one more thing: if you already have a cutscene and people still leave, check lag first there too.

So, number two: first find out when exactly they leave, and only then fix things.

## 3. The perfect first minute, second by second

Here's the plan.

0 to 5 seconds. Where does the player spawn? Right in the world. Not in a menu, not on a logo. Facing the first goal, close to it, so all they have to do is walk forward. Small detail; people miss it all the time. And why no intro? Roblox's numbers: almost 40% of verified players are 13 [likely "under 13"; see research notes]. They want to run and jump, not watch a movie.

5 to 10 seconds. The core verb: the exact action from your title. In Steal a Brainrot, you steal on your very first spawn. In Grow a Garden, you plant right away. My own rule is the same. My game is called Clean Your ASMR, so in the first 10 seconds the player cleans. So they know instantly: I'm in the right place. And start with your most fun mechanic, not your simplest one.

10 to 30: the first reward. Grow a Garden hands you a seed before you've even decided if you like the game. Steal a Brainrot lets you steal your first brainrot. Pet Simulator lets you open your first egg. By second 30, the title's promise should be delivered. The reward gets its own part; it's next.

30 to 45: show the next goal and make it look close. Not "an overpowered item in 3 hours"; the reaction to that is "heck no." Instead: a really strong item in 10 minutes, then the next one in 30. Like Pet Simulator's playtime rewards at 2 minutes, 3, 4, 10, 30, and an hour.

45 to 60: a gift. A free wheel spin or a boost. Give before you ask. That's called reciprocity. A gift always beats a shop pop-up. And when the boost runs out, the player remembers how fast everything was. It's called a taste of premium. That's when they might actually pay.

And after that, between minute 1 and 2, the player should know what the goal is and how to grow. Devs give that anywhere from 30 seconds to 2 minutes. And the first 90 seconds are friction-free, with the player already emotionally hooked. From minute 2 to 5, the player repeats the core loop and the first upgrade is already affordable. At the end of the tutorial: daily rewards and, if you need it, one group pop-up. From minute 5 to 10, contextual tips kick in and the UI shows up as it's needed.

One more detail. When the tutorial ends, the progress bar shouldn't start at zero. Zero feels like a mountain. Start it at 25 to 30%. "Oh, I'm almost there. Let's finish it."

And what should never be in your first minute? Here are six D1 killers. An intro you can't skip: it's like an ad on YouTube. A shop in the first 30 seconds. Walls of text. And there's a line here we'll need later: a corridor teaches direction better than a sentence. A long walk to the fun. Lag on join: this is the worst. And asking for stuff at the door, like "Like the game? Join the group."

What do you do right now? Draw this timeline for your game. Five boxes. In each one: what the player does and what they get. An empty box is tomorrow's task.

So, number three: every second of the first minute has a job.

## 4. The first reward and the wow moment

There's a thing called the peak-end rule. People remember the best moments. So even if a player leaves at second 40, something should stick in their head. In Grow a Garden, it's the first sale. You plant a seed, grow a carrot, sell it. "I sold my first crop and earned coins." Small, but it's their first deal in the game.

How do you make that moment pop? Here's what I did in Clean Your ASMR. The very first clean is huge on purpose. One swipe wipes off way more dirt than it normally would. Why? So it clicks the first time: this is the core loop. You swipe and it's clean. Wow moment. Get it?

In Catch and Tame, you catch your first pet and the screen says "new pet discovered." That's a moment. Let them feel it. In Stack a Donut Tower, a giant donut falls from the sky and the player instantly thinks, "what other donuts can I bake?" In one game, the best feeling is two spinning pickaxes slicing through everything. The advice: give the second pickaxe in the first 30 seconds. The best feeling, right away.

An early win is a must. One dev made an obby for the sweatiest players, and he made the start really hard because he's good at it himself. The advice: let the player win first, then let the difficulty ramp up.

The first reward has to be reachable. In one fighting game, your first weapon cost five knockouts. Most new players will never get that many. One or two is better.

Early progress should be fast. In one game, you'd want a flamethrower and a couple of upgrades in the first minute and a half, and the first upgrade costs 12,000. Roll a Cookie Ball, on the other hand, quickly gives you a new cookie and your first egg. Good pacing for onboarding. The first upgrade should be affordable within 5 minutes.

And here's a neat trick. Make everything in your game 15% more expensive, but let the player buy the +15% money upgrade right away. Same economy, but the player already made their first purchase. Smart, right?

And the free trial. One dev lets the player use a minigun for free for 30 seconds, with a button right next to it to buy it. More on money in a separate video.

What do you do right now? Find the moment in your game that makes you go "whoa." Does it happen in the first 30 seconds? If not, move it there, or make the first time stronger.

So, number four: the first reward before second 30, and the first time louder than usual.

## 5. Kids don't read, so we teach without words

You see it game after game: kids usually don't read. Why? Short attention spans, or just a language barrier. Lots of players don't play in your language. One hit-game creator mentions so much research on this but never says which.

The most common mistake? A dev asks an AI "write me a step-by-step tutorial in paragraphs" and pastes it into the game. Don't.

Remember that line? A corridor teaches direction better than a sentence. What does that mean? Don't write "go right." Build it so that right is the only way to go. Follow me. How does a toddler learn to catch a ball? By listening to his dad explain it? No. He catches it, drops it, catches it again. Same here.

The number one tutorial rule: the player sees direct cause and effect. Grow a Garden doesn't tell you seeds are used to make carrots. You plant a seed and watch the carrot grow.

Now an example from my own game, Magic Fly for Eggs. I rewrote the tutorial about eight times. In the first week, a new one went out almost every day. The first version immediately said "fly here, grab this, hatch that." Too much at once. And I noticed something else: kids just skip the text. So what did I do? Step one: a glowing egg right in front of you. Not a single line of text. But the kid instantly thinks, "I want that egg." The goal is clear and now they're curious.

And why do kids get it without words? Egg games have billions of visits on Roblox. Every player already knows what you do with an egg. Then: fly, grab the egg, hatch it. That's it.

That's a general trick: familiar mechanics make teaching almost free. Buttons along the top, like in Grow a Garden: its 35 billion visits have already trained players on those buttons. Just copy how the system works, not the whole game one for one.

And here's how not to do it. A game called Spawn a Sword. A guide greets you: "Give me two minutes and you'll know how to forge swords and get filthy rich." Two minutes of text. Step one should be: just roll a sword. There's your wow factor. Let the kid learn by doing rather than reading.

What else teaches without words? The world. In The Peaker, light and atmosphere guide the player. No arrows. The lever: in Escape Tsunami for Brainrots, you see a giant tsunami in the first five seconds and it all makes sense. A character: in My Hungry Giant, a little character in the world walks you through the tutorial. And pictures: a new gadget gets a sign with a picture of what it does.

And if you really can't avoid text, put it in the middle of the screen, next to the action. Not tiny in the top left; nobody looks there. The player buys two things and goes, "okay, now what?" You could spend five minutes looking for a tiny hint on a cluttered screen.

How do you check if your game makes sense without words? An experienced dev's test: turn off all the text in your tutorial. Have someone who's never seen your game play through it, then ask, "What were you supposed to do?" Can't answer? Your tutorial doesn't work. It usually takes a few rounds. Harsh, but honest.

So, number five: don't write it, build it. Don't write it, build it.

## 6. One mechanic at a time

Remember "everything at once"? Here's the fix. It's explained with a supermarket. Why does a good store have three kinds of cereal on the shelf, not 15? Because with 15, your brain picks nothing. So the rule is: one mechanic, one button, one goal.

A lot of devs want to speedrun the tutorial: rush the new player through every button for a high completion rate. But a completion rate isn't a win. The player finished and still doesn't care.

Here's a formula from one hit-game creator. Teach the core loop: how to get the thing, how to make money from the thing, how to work up to more things. That's it. Then set them free.

And don't switch context. Just explain where eggs come from, let them grab another egg, and only then "here's how to buy this and this and this." In Do Not Knock, the player gets a new power, a gauntlet, and right away the game shoves an egg at them. Let them feel the new power first. Teach them their first upgrade, let them feel the effect, before you teach the next thing.

One at a time also means no rushing. In Catch and Tame, the second lasso doesn't show up right away. It comes about a minute later, once you've got the cash. See how they gave me time to actually learn that mechanic? The common mistake is jumping to the next step before the mechanic sinks in. And repeating the same action twice: devs disagree here. Some say repetition cements the lesson. Others say asking you to sell twice in a row is too much.

So when do you teach everything else? That's where a contextual tutorial comes in. What's that? A small tip that fires on a trigger, five or 10 minutes in, not at the start. Basically, you teach it exactly when they need it. Like GPS: it doesn't read you all 20 turns at the start. It says "turn right" when you reach the turn.

Example from my game. Magic Fly for Eggs used to send new players to the shop first: an extra step. Now the first item is already in your inventory, and the shop only gets explained once you actually need it, maybe five minutes later. Next: you earn your first thousand coins, the game teaches you upgrades. You fill your plot for the first time, it teaches you to expand it. And one more small thing: the egg now equips itself, like in Steal an Egg. Even equipping it by hand is friction.

And the gold standard: Catch and Tame. Its contextual tutorials are some of the best around. A new-player server. Equip the lasso, catch something. "New pet discovered." The pet follows you. Put it in the pen. Paint shop, decor, food. Tutorial over. Then comes that pause. And when you can afford the second lasso for a thousand, a nudge pops up: "Hey, you have enough cash now. You can buy this." Really smart.

Not everything has to be in the tutorial. Cut a Gem has a ton of stuff: gear, totems, displays, decor. And not all of it is in the tutorial. Kids aren't dumb. Give them time to explore.

And also, don't explain things that are 30 minutes to an hour away, like rebirth and the skill tree. By the time the player gets there, they'll have forgotten anyway. Like in Bee Swarm Simulator: you start with a flower field and a shovel, and bees with abilities come hours later. It's the first five minutes that should be simple, not the whole game.

And don't rush to add a tip. Set up a funnel first. For example, in a game with quests, first check how many players claimed their first quest reward. If there's a big drop, then add the tip.

What do you do right now? For every tutorial step, ask: does the player need this in the first minute, or later? Rewrite everything "later" as "if the player does X, teach Y."

So, number six: one mechanic at a time, the rest on a trigger.

## 7. Why should I care?

Onboarding has two halves: how to play, and why. Almost every tutorial only teaches the how. It's worth repeating to nearly every game, even if it sounds like a broken record: why should I care? Is it for progression? Will I get stronger, cooler than everyone else? No answer, and the kid just presses buttons because he was told to.

Take my game, Magic Fly for Eggs. You can write "fly up and grab an egg," or from the first seconds you can show it: there's a rare egg up there, and what hatches from it is yours. Same action, but now you care. My rule: get the player emotionally invested in the first 90 seconds.

99 Nights in the Forest tells you right in the intro: go explore, gather stuff. A similar game doesn't, and there you can make it to day three without ever leaving the camp. You just don't get why you should. Or a game called Run It, based on a TikTok trend. If you don't know the trend, the game is a contextless void. "Why am I slamming into this guy?" They explained how to play, not why. Even if your game is based on a trend, you still need context. You need stakes. For a nuclear base game, you could do a row of NPC bases with health bars and a huge base at the end. That's a goal and a villain.

Giving players a reason to play is one of the most powerful ways to improve your stats. More powerful than daily rewards, gifts, and boosts. Kids love a story and a purpose. What kind? Like a bacon hair mines rocks to save an animal and beat the villains. Too simple? That's exactly the point.

And a really unusual trick: friends as NPCs. In Lowball, the buyers are people from your friends list. Sometimes one of your own contacts shows up as a customer and everyone laughs. In Drive Through Rush, the customers in the cars are your Roblox friends. "Wait, I know that guy." It's funny, and suddenly you care.

Now the goal, the most common problem: what am I working towards? That should be clear within 30 seconds to a minute. How do you show the goal without text?
- Growth right in the world. The giant in My Hungry Giant could start small and grow the more you feed him.
- Something you want right in front of you. In Steal an Egg, other players' huge pets walk around the map.
- A number to the next zone, like in +1 Keyboard Escape: how much speed you need to get further.
- The next island placed closer to the start with a sign: save up this much and it unlocks.
- A goal right in the tutorial: "Save up 9,000 for the collector." The player: "oh, you're setting a goal for me."
- A tracker on screen: "Train until level 10: 6/10."
- And rebirth, not as a multiplier, but as the thing that unlocks a cool new building. If I knew I'd unlock a dining room, I'd be way more motivated.

But don't reveal everything. If the whole game is revealed within 30 seconds, there's no reason to come back. It's good when a player knows something exists but doesn't know everything about it. In my Animal Farm, the ascend button wasn't explained in the tutorial. The player thinks, "I don't know what this means, and I don't need to know. I know it exists." And the question mark on wave 10 in Cats vs Dogs: that's a retention hack.

What do you do right now? Finish this sentence: "The player does this because ___." Can't finish it? Then the player doesn't know either. And show that "because" in the first 90 seconds.

So, number seven: teaching how isn't enough. Explain why, and show where to.

## 8. The opening cutscene

This is where devs really disagree.

First, the case for it. In my game Become an Animal, I added an opening cutscene and bounce rate went from about 21% to 15%. The idea came from a simple observation: a lot of top games open with a cutscene. A good one sets up the goal in a few seconds, and then the tutorial starts right away. You already know what you want.

Why does it work? Didn't people come to play, not watch a movie? Here's the explanation. The first 60 seconds are exactly where your cutscene is. And people like watching things that are visual. Show them something cool and they'll probably watch it to the end. That's your first minute already lived through. Grow a Garden 2 opens with a cutscene of about 15 seconds. And in October 2026 it's noticeable: all these games start with cutscenes now.

Now the case against, one view: in the first five seconds, no logos, no cutscenes, no dialogue. Kids want to move, and an intro you can't skip is basically a YouTube ad.

Who's right? There are numbers for only one case, the one with 15%. But even the cutscene fans give rules.
1. A skip button. Some people just don't like cutscenes.
2. The cutscene sets the stakes and the reason to play.
3. It hooks you with curiosity and humor. In Drive Through Rush, one line: "Don't open the freezer." And now you have to know what's in there. In Dig for Treasures, the intro is hosted by a Bloxburg-style news anchor. It's one of the best intro cutscenes around.
4. No spoilers. In +1 Destroy Everything, the very first cutscene shows every future gun, all the way up to a black hole. That's it, I'll never wonder what the orbital cannon looks like. Curiosity is the main engine, and they gave it away in a couple of seconds.
5. The gameplay lives up to it. In Wash Your Friends, the cutscene is great, but then the tornado doesn't feel dangerous.
6. Not too scary. A monster rolling at you is too much.
7. Not one second. A one-second cutscene won't do anything.
8. A cutscene can replace an explanation. The camera flies to the enemy flag, the text says "capture their flag and bring it back." Without that, it takes a minute and a half to two minutes in one game just to figure out where to go. And in Domino Incremental, this formula worked: focus the camera, show it, name it.

So when don't you need a cutscene? When the game is already really fast and clear, like Clean and Guess. And if people still leave with a cutscene, the problem is lag or the onboarding itself. A cutscene isn't a magic pill.

Put the opinions together and you get a compromise. If you have a cutscene, it's short, it has skip, it explains why, and it ends with the player taking an action. And you can test it honestly with an A/B test in Configs and Experiments.

So, number eight: a cutscene isn't a movie. It's a run-up to the first action.

## 9. Arrows, UI, and your phone

Arrows. The advice is short: just put an arrow to every goal. It'll help your bounce rate a lot. But arrows have rules. The arrow leads to a goal you can actually reach. In one game, it pointed to a table that was already taken, and broke when you turned around. It doesn't go through walls. It shows the zone instead of covering the object. It points to the main action, not to a paid boost. And it disappears once the step is done.

Camera. Showing something new? Point the camera at it instead of an arrow pointing off somewhere.

Highlights. The buttons that move the player through the loop should glow, and don't highlight things they're not supposed to press.

Darkening the screen. Lots of games darken the screen on every step. Others only do it when the player is pressing something in the UI. That's a matter of approach.

And a pause. While the player reads, the threat waits. In Defend the Bunker, the zombies should stop while you figure out the tech tree.

Now the UI. The best onboarding one hit-game creator has seen is Sell Lemons. There's no UI at all during the tutorial. No "2x money for 9 Robux" right at the door. First, the player has to start caring. Then come the buttons and the products. Grow a Garden shows three buttons at the top when you join, and that's it. In My Animal Farm, the UI comes in step by step: roll your first egg, hatch your egg, and only then upgrades. Extremely well done.

Pop-ups. Picture this. A kid joins. Bam, daily reward. Closed. Bam, starter pack. Closed. Bam, join the group. People leave on the second pop-up. The second. By funnel estimates, one overloaded daily-rewards pop-up costs about 7% of players. For about four pop-ups in another game, the estimate is more modest: maybe not that many will leave, but it's definitely not helping. Why? People close pop-ups on autopilot. They're used to pop-ups being ads. Even a tutorial in a pop-up won't get read.

So the rules. Daily rewards after the tutorial; Cut a Gem does exactly that, everyone should take note. "Join the group" at the end of onboarding: fine. Out of nowhere: annoying. One pop-up, the most important one. Once they close the first, they won't click the second. Offers to buy after onboarding, and not in the middle of a round.

Now phones and consoles. According to one dev, around 80% of players are on phones, though he didn't give a source. Have you ever played your own game on a phone? One minute on a phone can be enough to see a game won't take off: you can't tell where to tap. Same with my own game, Magic Fly for Eggs. Flying on a phone was just too clunky at first. Without that, I really think we'd have had a lot more players.

Console. In my game Magic Fly for Eggs, about a quarter of players are on console. The onboarding there wasn't intuitive. I fixed it. D1 went up. And in Clean Your ASMR, 76% finished the tutorial on average, but on console about 30%. I found the bug with one device filter. People overlook console all the time, and console players play long, often, and a lot.

What else removes friction? Automate the small stuff: re-equipping after death, and an "equip best" button. Show the controls on screen. Some players play with the sound off; a hint that's only a sound won't reach them. And free the camera and cursor from the first second. In one PvP game, the camera was locked when you joined and the toggle was hidden in the bottom-right corner. That's the game's biggest problem.

And quickly, a new player's first PvP match. It gets its own video later. Bots first. In Draw Spells, every opponent in the first match is a bot, and that's how it should be. In Grow or Get Eaten, your first fight is one-on-one against a giant bot. "I just killed a huge snake and now I'm huge." And then: now try it with real people. Then matchmaking and new-player servers. Without them, veterans just demolish new players. In .io games, players usually start with about 50 bots that get replaced by real people over time; otherwise the server empties out. And after the first win, give them something to buy, at least one cheaper skin.

So, number nine: the arrow goes to the goal, one pop-up max, and play your own game on a phone.

## 10. Finding the hole: the Jimmy test and the numbers

And as promised, the most useful part: how to find the hole in your first minute. Here's the test. Play as a kid. He's seven. He's on his iPad. His mom yells, "Get off the iPad, Jimmy! You've been on it all day." There's spaghetti and meatballs on the counter, his favorite. Jimmy is not going to wait.

It sounds like this. "You roll a toy and it disappears. Now what? It's in my backpack? How am I supposed to know that? I'm seven. It's dinner time. I'm out." In a sword game: "Where's my cool sword I just rolled?" In an obby: "I can't jump, so the game is broken," and the rule just wasn't shown in the UI. Funny? Sure. But by estimate, the average player is a nine-year-old on an iPad. Kids on phones are way less attentive than an adult game designer. If he missed something, your players definitely will.

Now the numbers.

One: Engagement, the new user first-session retention chart. How many new players are still in the game after 30 seconds, a minute, five minutes? In my game Clean Your ASMR, 96% were still there at 30 seconds. At one minute, 93%. At five minutes, 68%. And devs send me charts where only 20 or 30% are left. Huge difference, see? But it's one game's numbers: a reference point, not a rule.

Two: funnels. You mark the tutorial steps yourself. The rule: split them small. Opened the gear shop, bought a bat, closed the shop: that's three steps, not one. The first step is always just "joined." Here's the funnel from my game Magic Fly for Eggs: joined, took off, grabbed the first egg, flew back to the plot, equipped the egg, placed it, hatched it. The biggest drop was at "grab the first egg." Nothing on the screen pointed at it.

Three: slice it by device and traffic source. Remember the console bug? That's exactly how they found it.

Four: tutorial completion rate. A high one is nothing to flex about yet, but a low one is definitely a signal. Case: Be a Termite. Only 26% finished the tutorial. The reason takes a couple of minutes to find. On one step, the game makes you stand still while you dig something out. You're removing their agency, and they're going to get impatient. And Jimmy doesn't stand still. Jimmy goes to eat his spaghetti.

And a timer hack. See a drop on the chart at, say, two and a half minutes? Set a 5-minute timer on Google, play through your tutorial, and see what happens exactly at 2:30.

And now the Jimmy test itself, step by step.
1. A fresh account, a phone, sound off.
2. Play as Jimmy. Every time you think "now what?", write down the second.
3. Let your little brother or cousin play. Don't explain anything. Stay quiet and watch what they do on the phone. One hit-game creator calls this the biggest hack there is.
4. Search your game on YouTube, sorted by today. The perfect video: a 9-year-old screen-recorded it on an iPad, 10 to 15 views. Watch where he gets stuck.
5. Funnels for every tiny step. The biggest hole is where Jimmy left.

And one warning sign. You explain your game to a friend in voice chat and it all makes sense? That's bad. You'll hear it: "I would have never known about any of this if you weren't here in the VC with me." Your tutorial has to do your job.

And study other people's starts. One dev records the first minutes of top games on alt accounts and keeps a whole library of them.

Then do it the way I did with Magic Fly for Eggs. A new version of the tutorial, check the funnel a day later. Not better? Roll it back and try the next one. And fix one metric at a time. Until bounce gets better, focus only on bounce.

So, number ten: if Jimmy gets it in a minute, everyone will.

## What to do today

1. Analytics → Acquisition → Home Recommendations. Find your bounce rate and compare it with similar games.
2. Open Engagement and find where your first-session curve drops. A drop in the first minute: check lag. A couple of minutes in: check the tutorial.
3. Join on a fresh account on a phone. Start a stopwatch. At second ten, are you already doing what your title says?
4. Count the pop-ups on join. Zero is ideal. One is the max.
5. For every line of text in your tutorial, ask: could a corridor, an arrow, or the camera say this instead?
6. Finish the sentence: "The player does this because ___."
7. Mark every tiny step in funnels and turn on the device filter.
8. Let a kid play, and stay quiet.
9. One hypothesis, one change. Check the numbers a day later.

## Recap

Bounce rate is the exam of the first three minutes, and the lower it is, the more Roblox shows you. Players leave because of broken promises, lag, pop-ups, text, and overload. The first minute: straight into the world, the core verb, a reward before second 30, a goal that looks close, a gift. Teach by doing, one mechanic at a time, and explain the why. And run your game past Jimmy.

Hope this was helpful. Drop it in the comments in one line: what does a player do in the first ten seconds of your game? And subscribe. The next video in the series is retention and live ops: how to make the player you captured in the first minute come back tomorrow.
