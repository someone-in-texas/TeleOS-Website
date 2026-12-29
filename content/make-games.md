## Start with one action {#idea}

Pick something fun to do in the first ten seconds. In **Orbit Tap**, you watch a light circle a planet and tap as it crosses a gold arc. A complete first game can be that small.

Already have a sketchbook or a soundtrack? [For Artists](/for-artists/) lets you try your own files in a moving scene and ask Codex to build the game around them.

## Try a playable cartridge {#play}

Select **Start**. Click the orbit, tap the button or press **Space** when the light reaches gold. Get five hits before three misses. Change the size of the gold arc to restart with an easier or harder target.

[[play]]

Try **Wide** at the same speed as **Classic**. Both the picture and the hit detection use the new angle. **Copy setup link** shares your target size. The download includes that version of `index.html` and its `cartridge.xml`. Each variation has a separate ID so you can compare them on your computer.

Unzip the download, then choose **Add Game → Add Manually… → Choose Local…** in windowed TeleOS and select the extracted `cartridge.xml` file.

## Start a new game with Codex {#codex}

Open your TeleOS checkout in **Codex** and paste the project’s game-making prompt. Claude Code and other local coding agents can use it too. [Open a project in Terminal on Mac](/docs/terminal/#existing-project).

```prompt
{{gamePrompt}}
```

Decide how many people will play, what button they’ll press and how they’ll know they’ve won. Ask for one playable round with a restart button before adding extra levels or art.

> Try an idea like “Two friends share a keyboard and steer fireflies into matching lanterns. A round lasts 30 seconds. Start with three lanterns and let us retry right away.”

Keep the new game in its own `MyCartridges/` project with a stable, unique ID and its own Git history. Use your Mac checkout or a [separate workspace for Universal](/developers/first-cartridge/#folder). Leave the console and your other games alone. You only need the edition you use to play.

## Make one change and play again {#iterate}

Open the extracted [Classic starter](/downloads/orbit-tap.zip) in your editor or agent. Its rules live near the start of the script in `index.html`.

```js
const goal = 5
const limit = 3
const defaultArc = 64
```

Try changing `defaultArc` to `90`. The larger target gives you more time. For a faster challenge, switch the game’s speed to Fast. Here’s a focused request for Codex.

```prompt
In this OrbitTap folder, widen the gold arc from 64 to 90 degrees. Keep its visible size and hit detection in sync. Leave the cartridge ID alone. Let me try a round before changing anything else.
```

1. Save the file. For a bundled project, rebuild the web output inside the game’s folder.
2. Refresh your browser, or save and **close** the suspended game in TeleOS. Resume keeps the previous document in memory.
3. On Home, choose **All Games → Refresh Library**, then launch the game again. You don’t need to rebuild TeleOS.
4. Try the same round twice. Tell your agent which moment felt better and which part to change next.

## Take it to the couch {#test}

For a quick change, ask Codex for a [short, optional playtest](/developers/testing/#agent). Focus on the change and one way back. For a menu, check where Right and Down actually land and whether a button held through dialogue can skip the next question.

**Keeping progress?** Ask for [Universal Saves](/developers/saves/) from the start. Let players move a campaign without copying sound, controller or display settings. One console edition and your own game project are enough.

Play from across the room. Check that the score is readable, a controller can restart the game and **Home → Resume** never skips a turn. [Test saves and controls](/developers/testing/) before you share.

## Make it yours {#next}

Give a **new** project a fresh ID before other people start saving. Preserve the ID on subsequent updates. Add a square cover, controller support or a second player as separate changes.

Try [opening your own shop](/developers/shops/) with the same Orbit Tap download. When your game is ready, put it on the first shelf and share the shop’s address with players.

[Build a cartridge by hand](/developers/first-cartridge/) · [Generate a manifest](/cartridge-spec/#builder) · [Share a playable build](/developers/publishing/)
