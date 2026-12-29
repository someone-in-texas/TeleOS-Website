## Start with a short round {#loop}

Write down one change you can see or feel. With [Orbit Tap](/make-games/#iterate), try a wider target. Play the same speed before and after. Watch the light near each edge of the arc and check that the score agrees with what you saw.

1. Save the game files. If you use a build tool, regenerate the web output in the game’s own folder.
2. Open the built entry in a browser. Test the first input, a full round, a loss and a restart. Check for missing files in the browser console.
3. In TeleOS, save your progress and close the old game. Choose **All Games → Refresh Library**, then launch it again. **Resume Game** returns to the old document.

You can repeat this loop without rebuilding TeleOS. Keep your project’s own checks alongside its source.

## Give a coding agent a short test {#agent}

When you’re trying an idea, one short check of the changed path and a way back is usually enough. Try this prompt in your game project.

```prompt
Use the optional TeleOS game testing guide for a quick pass on this change. Aim for about a minute. Try the changed action, a nearby edge case and a way back. For a menu, predict each neighbor on screen before pressing a direction. Check that a held button or rapid taps cannot answer a new prompt. Use disposable progress. Report what you tried, any failure with steps to repeat it and what still needs hardware. Leave the rest of the game alone.
```

The **3.0.2 preview** includes the guide as `docs/agent-game-testing.md` in either console source tree. Look for `Contents/Resources/GAME-TESTING.md` inside the Mac app or `GAME-TESTING.md` beside the Universal player instructions. The guide is optional. Use just the relevant sections while developing a feature. Save the full pass for a playtest or release.

## Check the controls {#input}

- Start from the title using only a keyboard, then only a gamepad. Try a quick tap, a long press and two buttons together.
- Try each supported seat. Swap Player 1 in **Controllers → Change Order**. Disconnect a pad with the stick held, reconnect it and release the stick.
- On a multiplayer game, check joining, leaving, rematches and the return to solo play. A hidden seat should have no effect.
- Try a pad without rumble. Provide a visible cue when a vibration would normally signal a hit.

### Does focus go where you expect? {#directions}

Before pressing anything, look at the highlighted control and name the visible choice in each direction. If **Sound** is between **Video** and **Controls**, one Right press should land on **Controls**, even if the next item in the game’s code is on another row. Down should normally stay in the same column. Reverse each move and check the return.

Try both the D-pad and stick. Check gaps, disabled items, the last short row, scrollable lists and the route between panels. Try a narrow window and full screen. Watch the highlight as you scroll. Confirm once and make sure the highlighted choice is the one that opens.

### Can you read the question before you answer? {#accidental-presses}

Hold the button that advances the final line of dialogue. Keep holding through the new question and the usual repeat delay. Release. The question should still be open, with neither answer chosen. Now press once deliberately. You should get exactly one response.

Repeat while tapping quickly, skipping text animation, holding Enter or clicking where a new button appears. Try Back, a second controller and a slower frame. Include retry, spending, overwriting and deletion with disposable data. If a prompt disappears, consume the opening input, clear repeats and wait for release before accepting a new press. A timer alone can expire while the button is still held.

## Suspend and recover {#suspend}

Start a timed action, hold a direction and press **⌘H** on Mac or **Ctrl+H** on Windows and Linux. Release the control on Home and wait a few seconds. Open a log or check your photos. Use the same shortcut again. The timer should pick up where you left off, with the direction released and audio playing once.

Save in a disposable slot. Close the game and open it again. Verify the save, then repeat with the new build under the same ID. Check missing and older save formats with test data. Keep the player’s real progress intact.

For [Universal Saves](/developers/saves/#test), make a round trip with a second disposable profile. Add progress on both sides, replay a transfer, cancel a replacement, deny a write and recover an archived copy. Check that controllers can browse data and that a held button never approves a transfer or deletion.

[Runtime and suspension](/developers/lifecycle/#saves)

## Try a TV and a small window {#display}

Play from the sofa. Check the score, subtitles, focus indicator and restart control. Try a narrow window and a large screen. Enter full screen with **⌃⌘F** on Mac or **F11** on Windows and Linux and verify that file import and export are unavailable until you return to a window. Check [TV scaling](/tv/#full-screen) if you use a reference width.

## Check the release {#release}

Unpack the finished ZIP into a fresh location. Use an isolated test library or keep just one active copy of that ID. Open the packaged folder and check its cover, title, controls, log and entry. Play offline if the game uses the default network policy. Make sure it works with the development server stopped.

On Universal, use the [project checker](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/authoring.md#check-one-project) on the finished game. Check exact filename case on Linux. To check the host separately, try [Star Trail](/docs/compatibility/#check). On Mac, the [testing guide](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/TESTING.md) explains isolated test stores and simulated controllers. Record the edition, version and actual hardware you played on.

If you tested a release in the player’s regular library, use **Game Details → Mark as Unread** to restore its update dot. This keeps existing play history. On Mac the equivalent command uses the manifest ID.

```sh
"$HOME/Applications/TeleOS.app/Contents/MacOS/TeleOS" --mark-unread example.orbit-tap
```

[Package your game](/developers/publishing/#zip)
