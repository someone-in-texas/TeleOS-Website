## Keep your progress {#saves}

Save inside the game before closing it or quitting TeleOS. **Home** suspends one game in memory. **Resume Game** restores that session. Starting another game or relaunching the console ends the suspended session.

Games can write progress to a separate WebKit data store for each cartridge ID. When a game offers a save export, use it in a window before moving to a different Mac. Import the file into the same game on the other Mac. Later changes to the two copies stay separate.

## Move a game on the same Mac {#move}

Keep the cartridge ID unchanged. Move the complete folder and choose **All Games → Refresh Library**. For a folder outside the scanned locations, add the new location using **Add Game → Add Manually… → Choose Local…**. Remove a stale manual library entry if necessary.

The same ID on that Mac keeps the game’s saves and play history. Changing the ID creates a separate store. Progress in a standalone browser lives separately from progress in TeleOS.

## Read the play calendar {#calendar}

Choose **Play Stats**, press **S** on Home or use **⌘Y**. Select a day to see what you played. The game filter includes games with time recorded in the selected period. The screenshot below uses example activity.

![Play Stats showing a calendar and a selected game’s monthly play time](/assets/screens/play-stats.webp)

| Action | Keyboard | Controller |
| --- | --- | --- |
| Day or week | Arrows | D-pad or stick |
| Month | [ or ] | L or R |
| Game filter | I | X |
| Day, month or all time | Return | A |
| Today | T | Y |

## What counts as play time? {#time}

Time starts when a game finishes loading. Game menus and title screens count. TeleOS stops counting when the game is suspended, the app is inactive or a native sheet is open. Opening a developer log adds no play time. History is local and independent of saved progress.

For one game, open **All Games → game → Play Stats**. The busiest day combines all sessions for that date. Use **View Calendar** to inspect it.
