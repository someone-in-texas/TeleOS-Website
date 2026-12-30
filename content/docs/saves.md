## Keep your progress {#saves}

**Universal Saves** lets you take progress between TeleOS for Mac and TeleOS Universal on Windows or Linux. It works offline. You choose when to move a copy. Playing on one computer never updates the other automatically.

In TeleOS 3, open **Settings → Save Data → All Saves**, or choose **Game Details → Save Data** on a cover. A controller can browse every detail. **Use a mouse or keyboard in a window** to select files, export, import from disk, restore, switch or delete. Leave full screen first. The first choice in a warning is **Cancel**.

Save in the game and **close it on both computers** before a transfer. Home suspends one session in memory. Resume it first if you need to save. A game may try one last write as it closes. That write can time out. If Comet Run shows a [pilot warning](/docs/troubleshooting/#pilot), check it before quitting. If you see **This game manages its own saves**, open the game’s own backup menu. Its private storage is outside TeleOS backups.

## Choose what to take {#files}

These are the first [Game Gallery](/game-gallery/) versions with Universal Saves. Update the game on both computers, then open it to see its files in Save Data. Keep older backups until you have loaded your progress.

| Game and version | What travels |
| --- | --- |
| Comet Run 4.1.0 | Choose any of six pilot files, including Hangar progress, ghosts and flights in progress. Quick Race data stays local. |
| Splitstone 1.3.0 | Choose any of six campaigns. Your party, room, route, XP and Puzzle Club travel together. Arcade scores and wardrobe presets stay local. |
| Soccer Breaker: Rebound 1.1.0 | All 12 seats, records, paused runs and shared unlocks travel as one club. Review all the player names before switching books. |
| Lantern Isles 1.4.0 | Willow, Alder and Birch each have a journey and a separate mindfulness calendar. Choose either file or both. |
| Sustain 1.3.0 | One cassette holds the current walk and the first completed recording, including musical timing. |

**Calendar privacy.** To share only a Lantern Isles journey, use **Export Selected** and leave the calendar unchecked. A calendar can travel alone and only fits a calendar position. **Back Up All Saves includes every eligible calendar**, even if its journey is empty. Anyone with the backup can read the dates and names of activities such as Breathing or Scroll to Sleep. Device preferences stay on each computer.

## Move a save between computers {#transfer}

1. **Export.** Open a file and choose **Export save**, or choose **Export Selected** for several files. Review the list, choose a fresh destination and keep the original. A `.teleos-save` file is unencrypted. Share it only with someone you trust.
2. **Copy.** Take the complete file to the other computer. Install the same trusted game, open it once and close it. Choose **Settings → Save Data → Import Saves** and open the file.
3. **Compare.** Review the game, file name, progress and proposed destination. **Add save** uses an empty position. **Update existing save** returns a known file to its local position. If each copy has changed, keep both versions, use a separate empty file when offered or skip the change. Switching a scorebook affects every player.
4. **Confirm and check.** Read the recovery warning. Cancel if the destination looks wrong. After confirming, open the game and check the result before removing anything from the original computer.

For example, Ivy can start in Comet Run File 02 on a Mac, play in File 05 on a PC, then return to File 02 on the Mac. TeleOS recognizes the pilot’s identity even if two pilots share the same name. It never picks a winner by the clock.

## Back up a library {#backup}

Choose **Back Up All Saves**. Check the included games, personal data and exclusions. This covers eligible active files. Close busy games and retry anything skipped. Export older versions and [Gallery screenshots](/docs/gallery/#transfer) separately.

Copy the entire `.teleos-backup` folder. Keep its numbered files and `index.json` together. In **Import Saves**, open the index and review each game separately.

If a game says **Launch once to check old files**, open it on the receiving computer so TeleOS can check for existing progress. Close the game, then reopen the index. You can leave other games for later.

If interrupted, open the same set again. TeleOS recognizes completed imports. Keep a verified backup somewhere separate from the originals.

## Check storage and recover a file {#history}

**Storage Management** shows available space, installed game sizes, active saves, history and screenshots. Open a file to see its size with and without metadata. Pinned copies are already included in history. Removing a game keeps managed progress under **Saves for Uninstalled Games**.

**Save History** keeps outgoing versions when you replace or remove a file. Ordinary autosaves update the active file. Pin a version you need to keep. TeleOS retains up to ten unpinned versions per identity in addition to pins. Review any expiring copies before you confirm.

**Delete save** moves the active version into history. Restore from there or export a copy. Deleting a history version or screenshot is permanent. Export it first. After a failed save or an interruption, check the last confirmed version before trying again.

## Move a game on the same computer {#move}

Keep the cartridge ID unchanged. Move the complete folder and choose **All Games → Refresh Library**. For a manually added game, choose **Add Game → Add Manually → Choose Local** and check the new location. Your standalone browser and TeleOS use separate stores.

**Review older saves in TeleOS 3.0.2.** Open the game in a window with a mouse or keyboard. If a review appears, **Cancel** is selected first. Check the original file or backup, the destination and any conflicts. **Next** shows more files. Only the final **Continue** approves the transfer. TeleOS checks the files again and keeps the originals. If you already have a save, it stays active. An approved change to an original goes into **Save History**.

[Game Gallery](/game-gallery/) 1.2.3 includes this review in Splitstone 1.3.1, Soccer Breaker: Rebound 1.1.1, Lantern Isles 1.4.1 and Sustain 1.3.1. Updating the catalog leaves your installed games in place. Choose the game in Discover to review its update.

**Comet Run and earlier game versions** can still copy older progress automatically when Save Data is empty and two checks find the same readable files. A checkmark confirms the import, even in full screen. Switch to a window if a file needs review.

Canceling the first transfer keeps the original files active. If a file looks damaged or needs a newer version, keep it and check for a game update. Back up before rolling back. Older game versions may show outdated progress.

Making a game? See [Universal Saves for developers](/developers/saves/#migration).

## Read the play calendar {#calendar}

Choose **Play Stats**, press **S** on Home or use **⌘Y** on Mac or **Ctrl+Y** on Windows and Linux. Select a day to see what you played. The game filter includes games with time recorded in the selected period. The screenshot below uses example activity.

![Play Stats showing a calendar and a selected game’s monthly play time](/assets/screens/play-stats.webp)

| Action | Keyboard | Controller |
| --- | --- | --- |
| Day or week | Arrows | D-pad or stick |
| Month | [ or ] | L or R |
| Game filter | I | X |
| Day, month or all time | Return | A on a date, then Left or Right |
| Today | T | Y |

In TeleOS 3.0.2, use the controller to highlight a date. Press **A** to move to the totals on the right. Use **Left** and **Right** for Day, Month and All Time. Press **Down** or **A** to enter the list. Move **Up** and **Down** to scroll. Press **A** on a game to show just that game and again to show all games. **B** returns to the same date. Press **B** again to leave.

## What counts as play time? {#time}

Time starts when a game finishes loading. Game menus and title screens count. TeleOS stops counting when the game is suspended, the app is inactive or a native sheet is open. Opening a developer log adds no play time. History is local and independent of saved progress.

For one game, open **All Games → game → Play Stats**. The busiest day combines all sessions for that date. Use **View Calendar** to inspect it.
