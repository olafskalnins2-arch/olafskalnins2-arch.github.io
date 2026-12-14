# Teaching Without Text

When to read this: when the user asks how to explain a mechanic, write a tutorial, add a hint or instruction, or fix a first minute where players do not know what to do.

## Why this file exists

Most first-minute failures in the source material come from explanation, not from the mechanic itself. The speaker's audit of 102 games found that 53 had at least one first-minutes problem (overload, text, a broken tutorial, or pop-ups), and 69 of 102 had a problem once unclear goals were included. Text walls, long tutorials and overloaded screens show up again and again.

Two reasons are given for why text fails. First, short attention: players move on before they finish reading. Second, language: many players do not play in the developer's language. The attention claim is the speaker's, not a measured finding; the research notes contain no source for it. Treat it as a working assumption and check it with funnels (see `06-one-mechanic-at-a-time.md`, and the measurement sections of the other files). The language point is more concrete: a large share of players are under 13 and many play outside the developer's language. The research notes put under-13 users at about 39.7 million daily active users in Q2 2025, roughly a third of DAU. The speaker's line "almost 40% of verified players are 13" is almost certainly a misstatement of "under 13". Use "roughly a third of players are under 13" when you need a number.

Either way, the design conclusion is the same: a tutorial that works without reading works for everyone, and it does not depend on the player's attention span or language.

## Rule 1: Never produce a paragraph tutorial

This is the most common mistake the speaker describes. A developer asks an AI assistant for a "step-by-step tutorial in paragraphs" and pastes the output into the game.

- Never write a multi-sentence tutorial, a numbered list of instructions, or a welcome paragraph for in-game display. This includes tutorial text for a GUI, a dialog box, a NPC speech bubble, a sign, or a popup.
- Never write an instruction that explains a mechanic in words when the world can show it. "Go right" is a sentence the player must read. A layout where right is the only open path is not.
- When asked to write tutorial text, write the design first (what the player sees, hears and does), then add at most one short label if the design still needs one (see Rule 4).
- If the user insists on paragraphs, explain briefly why this fails (the reasons in the section above) and produce the non-text design anyway. If they still want text, apply the text rules in Rule 4 and keep it to a label.

Why: text competes with the game for attention and is the first thing that breaks under translation. A paragraph is also the slowest possible way to teach, because the player has to read it before the first action.

## Rule 2: Show direct cause and effect

The core principle, stated in the source: the player sees direct cause and effect. Do not tell the player that X makes Y. Let them do X and watch Y happen.

The speaker's example is Grow a Garden. The game does not say that seeds become carrots. The player plants a seed and watches the carrot grow. The same logic applies to every mechanic:

- A seed the player places should visibly sprout, grow and become a crop they can pick up.
- A coin the player collects should visibly fly to the counter, and the counter should change.
- A sword the player rolls should appear in their hand or hotbar, not vanish into a backpack with no message.
- A button the player presses should do something visible at once.

If the player cannot see the effect of their action within about a second, the design is missing its cause-and-effect loop. Fix that before adding any explanation.

## Rule 3: A corridor teaches direction better than a sentence

The speaker's line: "A corridor teaches direction better than a sentence." Build the space so that the correct way is the obvious way. The following tools do this. Use them in roughly this order of strength.

- **Geometry funnels.** Walls, fences, cliffs and narrow passages make the route to the first goal the only route that looks open. Dead ends should be visibly dead ends, so the player does not try them.
- **Lighting.** A bright area, a spotlight or a warm glow draws the eye to the goal. Dim, cool areas read as background. Keep the first goal the brightest thing in view.
- **Landmarks.** A large, distinctive object visible from the spawn point (a tower, a giant plant, a unique building) lets the player navigate by sight. Place the first goal next to a landmark.
- **Color language.** Pick one color for "interact here" and use it only for that purpose across the whole game. Use a second color for hazards. If the same color means a pickup in one place and a hazard in another, players cannot learn the rule. Keep the scheme consistent from the first minute on.
- **Pickups and breadcrumbs.** A line of coins, glowing dots or small items placed along the route leads the player step by step. The breadcrumbs should end at the goal, not beside it.
- **Gating.** A door, bridge or barrier that opens only after the first action teaches the action by making it necessary. Gating must be cleared by the action being taught, not by a timer or by a second, unrelated task.

Check the layout from the spawn point with a fresh player's eye. Ask: which way is the eye drawn, and does that match the first goal? If the answer is no, change the geometry or the lighting before writing any text.

## Rule 4: Choose the teaching tool by strength

Rank the tools in this order and use the highest one that does the job. This ranking is design judgment built on the source's examples. The source does not measure the tools against each other, so do not present it as data.

1. **World and geometry.** The layout itself tells the player where to go and what matters. Works without reading, works in any language, and needs no UI.
2. **Animation and VFX cue.** A bounce, a glow pulse, a spark, or a sound on the target. Draws attention to one object and explains a result. Use it to confirm an action happened.
3. **In-world character.** A guide NPC who acts out the instruction (pointing, walking, demonstrating). The source's example is a small character in the world who walks the player through the tutorial. Keep the character's actions short and visible; avoid long dialog.
4. **Icon or picture sign.** A sign with a picture of what a new object does, a symbol on a button, or a bag-and-coin icon on a shop. Readable by a child and in any language if the icon is clear.
5. **Short centered text.** A few words placed in the middle of the screen, near the action. Use only when the four tools above cannot do the job. See Rule 6 for the limits.

The bottom of the list is the last resort, not the default. An AI assistant's first instinct is the text box. Override that instinct.

## Rule 5: Use familiar mechanics to make teaching almost free

Players arrive with prior knowledge from other Roblox games. The source states the general trick: "familiar mechanics make teaching almost free." Players already know what a shop looks like, that a top-bar button opens a menu, and that an egg hatches after you hold it.

- Reuse the conventions of the genre. Put familiar buttons where players expect them. The source cites Grow a Garden, whose top-bar buttons its many visits have trained players to use.
- Copy the system, not the game. The source's advice is "just copy how the system works, not the whole game one for one." Take the mechanic's convention (an egg hatches, a button is at the top, a coin is a reward), not the full content or the progression.
- Be careful with convention clashes. If your familiar-looking button does something unfamiliar, the player's prior knowledge works against you.

## Rule 6: Text rules when text cannot be avoided

Text is sometimes unavoidable, for example for a price, a name, or a short label on a button. When it is needed, apply every rule below.

- **Maximum about six words.** Shorter is better. Make it a verb phrase ("Collect the egg") rather than a sentence.
- **Center it near the action.** Place the text close to the object or the player, in the middle of the screen or directly over the target. The source is explicit that tiny text in the top-left corner is ignored.
- **Use verbs and icons together.** A verb tells the player what to do; an icon shows what object is involved.
- **Never paragraphs.** If a text needs more than one line of body copy, the design has failed. Go back to Rule 1.
- **Localize from the start.** Keep every string in the localization system so it can be translated. Use LocalizationService and the localization table in Studio rather than hard-coded strings. Do not bake text into textures, decals or 3D models; translation cannot reach it.
- **Do not build sentences in code.** Concatenating strings ("Collect " .. itemName) breaks in languages with a different word order. Use a whole localized string with a placeholder.
- **Leave room for longer translations.** Translated text is often longer than the English original. Design the label box with space to grow.
- **Do not rely on text alone.** A text label should accompany a visual cue, not replace it.

For ProximityPrompts, set ActionText and ObjectText to short verb and noun phrases. Confirm the current engine guidance for localizing prompt text before shipping.

## Rule 7: Show the correct input prompt for each platform

The source notes that a prompt saying "press" on a crate that needs a hold confused players. The fix is a prompt that matches the actual input.

- For interactions, use a ProximityPrompt. Set KeyboardKeyCode for keyboard and GamepadKeyCode for gamepad so the on-screen glyph matches the active device.
- If the action needs a hold, set HoldDuration to match the real hold time. The prompt shows hold progress; the text should not say "tap" when a hold is required.
- Test on every platform the game supports: keyboard, gamepad, and touch. Touch players must be able to see and tap the prompt. Use Studio's device emulation, then confirm on a real phone.
- Do not show a key glyph for an input the platform does not have. Do not tell a touch player to press a key.
- Where a platform cannot perform the action, hide the prompt and explain the alternative visually.

Why: the source's bounce reasons include a prompt that did not match what the player had to do. The prompt is a promise; break it and the player decides the game is broken.

## Rule 8: Use the silent-tutorial test

Before shipping any tutorial, run this test. The source's version: turn off all the text in your tutorial, have someone who has never seen your game play through it, then ask "What were you supposed to do?" If they cannot answer, the tutorial does not work. It usually takes a few rounds.

Procedure:

1. Make a copy of the build or a test place. Disable every tutorial text label, popup, speech bubble, and ProximityPrompt text. Leave the world, geometry, lighting, VFX, and icons in place.
2. Choose a tester who has not seen the game. Use a player from the target audience, ideally a child or a non-developer. Do not explain anything. Keep quiet during the run.
3. Give the tester a fresh account and the platform they will most likely use. Sound stays on or off as the target audience would have it.
4. Watch the first 60 seconds. Note every point where the tester stops, looks around, or asks "now what?". Note the second.
5. Stop at 60 seconds or when the tester has completed the first core loop, whichever comes first.
6. Ask: "What were you supposed to do?" Then ask: "What did you just do?" Record both answers verbatim.
7. Fix the design where the tester hesitated. Re-run with a new tester. Repeat for three to five testers.

Default pass criterion (a default, not a source figure): the tester names the first goal and completes the first core action without help. If the first goal is not named, the first minute is not silent enough. Repeat until it passes.

Why: a tutorial that only works with its text is a tutorial that will not work for the players who skip text. The silent test shows whether the world is doing the teaching.

## Rule 9: Convert text instructions into non-text designs

When the user gives you a line of tutorial text, convert it into a non-text design. The table below gives the default conversion for common cases. Adapt it to the game; do not copy it literally.

| Text instruction (what the developer wrote) | Non-text design (what the player sees) | Principle |
| --- | --- | --- |
| "Go to the shop." | A beam or glowing path from the player to the shop door, and a shop sign with a bag-and-coin icon visible from spawn. | Geometry and landmark |
| "Press E to collect." | ProximityPrompt on the item with ActionText "Collect"; the item glows and bobs; the glyph matches the active device. | Prompt that matches input |
| "Click the green button to plant a seed." | A seed pile on the plot with a pulsing highlight on the planting spot; the seed visibly drops into the soil and a sprout appears. | Cause and effect |
| "Sell your crops at the stand." | A crop-shaped icon above the stand; the carrot in the player's hand drops into the bin; a coin pop-up on sale. | Cause and effect, reward |
| "Equip your sword from the backpack." | Auto-equip on pickup. If manual equip is needed, a glowing sword icon sits in hotbar slot 1 and pulses once. | Familiar mechanic, reduced friction |
| "Hold the button to hatch the egg." | The egg shakes harder each second the player holds; cracks appear at set intervals; a hold ring shows progress; a burst on hatch. | Animation cue, correct prompt |
| "Stand in the zone to start the timer." | A ring on the ground in the zone's color that brightens when the player enters; a timer bar above the head. | Color language, VFX cue |
| "Don't touch the lava." | Lava in a warm, bright, hot-looking color; a dead-end path that makes the danger visible; smoke or a crackle sound near the hazard. | Color language, geometry |
| "Jump over the gap." | A visible gap with a clear landing platform beyond it; a pulsing ring on the jump-off point. On touch, an on-screen jump button shows its icon. | Geometry, VFX cue, input |
| "Collect 10 coins to unlock the door." | Coins placed as a line leading to the door; a counter above the door shows coins left; the door opens with a visible animation. | Breadcrumbs, gating |
| "Your backpack is full. Sell items." | The backpack icon on the hotbar shakes; a sell bin glows at the nearest point on the player's route. | Animation cue, landmark |
| "Spin the wheel for a free spin." | The wheel sits in the player's line of sight from spawn, with a gold star icon that pulses; the first spin is given as a gift, not a purchase. | Lighting, reciprocity |
| "Click the + to add a pet." | A ghost preview of the pet appears on an open pad; the pad glows; the pet snaps into place when placed. | Cause and effect, preview |
| "Read the tutorial in the top-left." | Remove the text. Place the goal in the world, with a beam and a sign at the target. | Replace text with world |
| "Open the settings menu to change controls." | Show the controls on screen when the player first needs them. Do not require a settings visit to play. | Remove friction |
| "Buy the first upgrade to speed up." | The upgrade station is visible from spawn and glows when affordable; the speed effect is shown on purchase (visible speed trail or faster animation). | Goal visible, feel the effect |

## Source examples

These are one developer's experience with single games. Use them to illustrate principles, not as proof that a given design works.

**Magic Fly for Eggs (the speaker's game).** The speaker rewrote the tutorial about eight times, with a new version going out almost every day in the first week. The first version said "fly here, grab this, hatch that" in one go, which was too much at once. The speaker also noticed that kids skip text. The version that worked began with a glowing egg placed directly in front of the player, with no line of text. The reasoning given: the player instantly wants that egg, so the goal is clear and the player is curious. Egg games are familiar on Roblox, so the rest followed from convention: fly, grab the egg, hatch it. When rebuilding a tutorial this way, start from the single visible goal, then add the convention-based steps only as the player reaches them.

**Spawn a Sword (a counterexample).** A guide opens with "Give me two minutes and you'll know how to forge swords and get filthy rich." That is two minutes of text before the first action. The source's fix: step one is to roll a sword. The wow moment comes first and the player learns by doing. Use this as the pattern for any tutorial that opens with a speech: move the first action to the front and let the reward explain the rest.

**Other world and character examples from the source:**
- The Peaker: light and atmosphere guide the player; no arrows.
- Escape Tsunami for Brainrots: a giant tsunami visible in the first five seconds makes the situation understood without words.
- My Hungry Giant: a small character in the world walks the player through the tutorial.
- A new gadget receives a sign with a picture of what it does.
- Defend the Bunker: the speaker's advice is that the zombies should stop while the player works out the tech tree, so the threat does not punish a pause in attention.

## Common mistakes

- Writing paragraph tutorials and calling it done. Fix the design, then add a label if needed.
- Using text where a corridor, a light or a landmark would do the job.
- Placing text in the top-left or any corner the player does not look at.
- Writing a prompt that says "press" for an action that needs a hold, or showing a key glyph to touch players.
- Baking text into images, decals or 3D models so it cannot be localized.
- Building sentences in code by concatenating strings.
- Showing a tutorial that only works if the player reads it, then testing it while explaining it to the tester.
- Skipping the silent test because the developer already knows how the game works. The developer is the least representative tester.
- Treating the speaker's ranking, his percentages or his single-game results as rules. They are one developer's experience.

## Output Claude should produce

When applying this file to a developer's game, produce:

1. A list of every text element in the current tutorial, with its location (GUI, speech bubble, sign, prompt, popup).
2. For each text element, the proposed non-text replacement using the tools in Rule 4, with the principle named (for example, "geometry funnel to the shop door"). Use the conversion table as a starting point.
3. For any text that must stay, the text with its word count, its placement, and whether it is localized.
4. A short list of any platform or input issues (prompt key glyphs, hold prompts, touch behavior).
5. A silent-tutorial test plan: the steps, the tester profile, and the pass criterion. If the developer asks, a recording template for the test with the columns "second", "what the tester did", "what the tester said", and "design fix".
6. A note on which items are measured (funnel steps in the first minute) and which are design judgment, so the developer knows which claims to verify with data.

Keep the output short and specific. Name the object, the second and the principle for each change. Do not produce a new paragraph of tutorial text as part of the output.
