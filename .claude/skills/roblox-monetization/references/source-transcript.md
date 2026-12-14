# Source transcripts (cleaned)

Two talks by a Roblox producer/investor who partners with developers. Timestamps, filler and profanity are removed. The wording is condensed but the claims are kept as stated. **All revenue, CCU and percentage figures are speaker anecdotes and unverified.** Corrections are at the end.

---

## Video A — "Roblox game monetization explained like you're five"

**Result claimed.** The game was at about 1K CCU on a run rate of about $6K USD/month. CCU then more than doubled, revenue went up about 3x, and it is now on a run rate of about $15K/month. (The opening line, "175K in the past 72", is garbled.) This video covers how I think about monetization, our best-selling developer products, why I set them up the way I did, and how to apply the same mental model to your game.

**1. Look at the data.** Go to your top products and sort by sales, descending. What's the best seller? Our game has a speed mechanic, and the best seller was "+10 speed". The simple, logical move: add "+30 speed", and "+100 speed" for the whales. When I first started on this game we only had +10 speed. We added more options and made them more expensive, and +30 became the new best seller, for a hot minute.

**2. Observe player behavior (qualitative data).** Play your game and watch how people play it. Your game won't always be played the way it was intended. Ours isn't an AFK game. It's very active: you run between servers to collect data. But a lot of players were playing AFK, which made no sense because you can't collect data AFK.

Some of you will think, "Just add an auto-collect game pass." Be careful with the products you sell. Auto-collect could wreck the entire economy of the game, so we didn't add it.

What I noticed was that the AFK players were getting wrecked by PvP. In our game you have bats, like Steal a Brainrot. You can smack other players and steal data from their servers. Oil Empire has a similar mechanic: you steal gas from people's refineries. There were also confirmed complaints in Audience Feedback: "I'm tired of being attacked and stolen from and targeted." The stealing mechanic was always part of the game, but it had become a friction point, and a lot of the victims were AFK.

**3. Fix the pain, then sell the premium version.** First we added a base lock feature. Every 60 seconds or so you can lock your base and no one can get in. I took it from a different game in the same genre (Steal a Brainrot Classic); Oil Empire doesn't have it. Then we added a developer product that locks your base for 24 hours.

**4. Consumables.** I'm a big proponent of developer products over game passes for consumables, meaning things that can be bought again and again. In e-commerce, some of the biggest brands are CPG: consumer packaged goods like toothpaste and supplements. This works really well in Roblox too. We added the 24-hour base lock two days ago, and it's already our top seller.

In Home Recommendations analytics there's a stat called "7-day spend days per user": the number of unique days individual users spend Robux in your experience over 7 days. Consumables really pump this stat, because a player can buy the 24-hour lock today, tomorrow and the next day. Same with 2x offline earnings.

With the mental model from my last video (research → form hypothesis → launch update → check results → research), I did some competitor analysis. Sell Lemons, and other games, sell "2x offline earnings" as a consumable, not a game pass: if they buy it today, they don't have it tomorrow. Our original design had 2x offline earnings as a game pass. This is where a lot of people go wrong. They think, "This is super valuable, 2x cash, let me make it a game pass." But you're hurting your spend-days stat. Experiment with consumables. In my experience, every time we add a new consumable that solves a big friction point, it becomes a new best seller. I told David, "Watch the 24-hour lock become our new best seller," and it did. I can almost guarantee Sell Lemons' 2x offline earnings is their best-selling developer product.

**5. Improve purchase pathways.** We have cash. Previously the player could only buy cash by opening the shop icon in the HUD. It's in every incremental tycoon: a shop icon that shows cash packs. That was the only way.

- **Pathway 2:** we added a little "+" icon next to the cash display. Tapping it opens the cash shop.
- **Pathway 3:** when a player tried to buy something without enough money, they got an error: "You don't have enough money." I asked devs in the server whether you should just open the cash shop directly. The consensus was no: it's very annoying and can hurt your playtime. So the first time a player hits the error, they just see the error. The second time, the same. The third time, we open the cash shop directly: "Do you need cash? Here's the cash shop." This happens at most three or five times per play session, I think. So it's not super intrusive, but it's there for players who don't realize the shop exists.

Now we have three pathways to that one developer product. Purchase pathways can be UI, or physical parts in the world. The more pathways, the better, usually but not always, so experiment and think about what's intuitive for the player. I saw the "+" next to cash in tons of games (not in Oil Empire). Study other games, form a hypothesis, and test it. For us this drastically improved cash sales. Cash isn't our best-selling product, but we were selling basically no cash before.

Also think about the impact on your other stats. If I have 2x offline earnings, my economy and long-term progression must compensate for it. You don't want to wreck your in-game economy.

**6. Placement: points of interest.** When David designed the lock feature, the free lock sat where the developer product is now. I told him to swap them, because that spot is where the player enters their base: where the foot traffic is. With the 24-hour lock right there, they're more likely to see it. Put your products where players walk the most, at points of interest (POI). That's where you put your physical developer products and create a new purchase pathway, not just in the HUD and UI.

**7. Best sellers solve a pain.** This is classic consumer psychology. In e-commerce, products that rip solve a pain point.

- **+30 speed:** the pain of effort. "I don't want to wait and grind."
- **Cash packs:** the same pain of effort. "I have the Robux; why can't I just buy it?" Be careful with anything touching your economy. A huge cash pack for 9 Robux will cook you.
- **24-hour base lock:** "I don't want people to steal my stuff while I'm AFK."
- **Limiteds:** the RGB antenna and RGB server are by far our best-selling antenna and servers, because there's limited stock: "only 100 of these for sale", "only 150 antennas". The pain: "I don't want to look like a filthy casual. I want to flex."
- **2x offline earnings:** the pain of missing out on huge gains. In Sell Lemons, "I've made 85 trillion, or I could double it." Timing and placement matter: in our game, when the player walks over the pad to collect offline earnings, the prompt pops up: "Do you want to 2x that for 19 Robux?"

Products should feel like a must-have, not a nice-to-have. They should solve a pain, and that varies by genre. I'm not an expert in every genre; I'm still learning. This is one of the first games I've helped reach this revenue.

**Check results properly.** It's research → form hypothesis → launch update → check results. Did it work? Keep it. If not, revert. "Check results" doesn't just mean "did I make more Robux". Did this product cook my playtime? Destroy my D1? Hurt my D7, my session time, my first-time user experience? Watch all of these.

---

## Video B — "My Roblox game makes $28,910 a month: lessons"

**Claims.** About $963/day, roughly $29K/month. On Roblox since September 2025 (about 8 months), recently verified. Another game just hit 1K CCU a week after launch. Earlier businesses: a coaching program at $30K/month, an e-commerce agency at $55K/month, an e-commerce journal brand at $30K/month. "These lessons come from business in general."

**Lesson 1: don't settle for mediocre devs.** We needed 20 models for an update and burned through four modelers. Give candidates a task before hiring: "Send me a quick sample model." One sent a good sample but missed a promised 12-hour deadline for three models, and I fired him immediately. You set the standard. If your team is slow or sloppy, it's your fault: a training issue, a hiring issue, or a standard you didn't set. Have radical ownership.

**Lesson 2: money loves speed, and so does Roblox.** In launch week we were updating daily, sometimes twice a day. Check your data, form a strong hypothesis, move fast, ship updates fast.

**Lesson 3: play your game a lot.** Watch what players do, especially new players. If you program all day, your project manager or a dedicated tester team should do it. We keep the live game plus a test place and send playtesters the test-place link. If you have no testers, there's a Discord server called QA Central where you can hire them. "If you're not at the top of your own game's playtime leaderboard, you're not testing enough."

**Lesson 4: network by offering value.** Don't just ask for free help. When I started, I offered top devs money for consultation calls. If you don't have money, offer something else: report a game-breaking bug you found in their game. No one owes you anything.

**Lesson 5: test thumbnails, a lot of them.** For our new build game (1K CCU) we ran ads and tested 50 thumbnails: two campaigns with 25 thumbnails each. AI lets you move faster than a graphic designer. No thumbnail artist I've hired has ever beaten my CTR or PTR, because I look at data and test a lot. It's a volume game.

**Lesson 6: relentless focus.** If a stat is low, focus on that stat and only that stat until it improves. Hack of Business had a terrible bounce rate. We locked in, and it went from 21% to 15%. Now the game gets more Home Recommendation impressions: from about 2.5K CCU to 3K, then up to about 4.5K, "just by improving bounce rate". How do you improve a stat? Study other games, ask your network, brainstorm, get feedback. Improving even one stat can double your impressions.

**Lesson 7: be patient, and cross-reference data.** Most data takes about 24 hours to update, sometimes 3 days early in a launch; we still don't have D1 for the new game. The algorithm needs time to find the audience pocket for your game. Before an update, cross-reference multiple data sources: competitor research, drop-off in your onboarding funnel, and engagement (for example new-user first-session retention). Each source gives the hypothesis legs to stand on.

A story: a guy had an insanely polished game. It "flopped". A competitor launched an identical game, with the same core loop and mechanics and a slightly changed map, and got 10K CCU. You could be one update away, but use discernment: you'll know whether it's worth continuing if you've done your competitor research and market analysis and found a gap. Don't spend months building and adding too much. Launch, because the real work starts when you get data, and then you update daily.

---

## Accuracy notes (added, not part of the talks)

- **Spend days:** Roblox lists "spend days" (the average number of unique days users spend Robux in the game) and "Robux spent per user" as *important* Home Recommended-for-You signals. They are not among the *most important* signals, which are PTR, first-play bounce, play days and playtime. In June 2026 the windows moved from 7 to 28 days. "7-day spend days" is the old framing.
- **"Every friction-solving consumable becomes a best seller"** is survivorship from one team's games. Test it; don't assume it.
- **Limited stock** must be real and enforced on the server across all servers. A fake "only 100 left" count is a misleading item description (Roblox Rules of Conduct) and deceptive pressure on a young audience.
- **Auto-opening the shop** on failed purchases must be capped and easy to close. The speaker's own cap is "3 or 5 per session, I think".
- **Selling relief from a pain the game creates** (theft, grind) is legitimate only while the free path stays fair and playable. Deliberately worsening the free path to sell relief is a dark pattern, and it costs retention.
- **"The more purchase pathways, the better"** has limits: every extra button costs screen space and attention, especially on mobile.
- **The clone story** ("identical game, slight map change, 10K CCU") is one anecdote. Roblox deprioritizes non-unique experiences. Don't treat it as advice to clone.
- **The thumbnail claims** ("25 thumbnails per ad campaign", "AI thumbnails always beat artists") are the speaker's experience and unverified.
- **"Improving bounce raised CCU from 2.5K to 4.5K"** is a correlation the speaker reports, not a controlled result.
- **"QA Central"** is a third-party Discord server, not a Roblox service.
