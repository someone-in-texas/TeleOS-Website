## Find games in Discover {#shops}

Choose **Discover → TeleOS Game Gallery** on Home to [browse free games](/game-gallery/). You can also press **⌘B** to [browse shops, save games and install them](/docs/shops/). Installed games stay on the shelves. Choose **Play**, **Resume** or, when offered, **Update**.

Press **A** on **Add Game** with a controller to go straight to Discover. With a keyboard or mouse, choose **Discover** to browse or **Add Manually…** to use a local folder or GitHub link.

## Add a game from disk {#local}

A TeleOS cartridge is a folder with a `cartridge.xml` file and a playable web game. If you have a ZIP, extract it first. Only open games from authors you trust.

1. Return to windowed mode with **⌃⌘F** if necessary.
2. Choose **Add Game** on Home or press **⌘O**.
3. Select **Add Manually… → Choose Local…** and pick the folder containing `cartridge.xml` or the file itself. TeleOS remembers that location. Keep the files in place.

Want a small example? [Download Orbit Tap](/downloads/orbit-tap.zip) or [play it first](/make-games/#play).

## Install from GitHub {#github}

In a normal window, select **Add Game → Add Manually… → From GitHub…** and enter the repository’s HTTPS address in the form `https://github.com/OWNER/REPO`. Use the repository itself, without branch links, credentials or a ZIP suffix. It needs a root manifest and built game files.

Check the owner, branch, commit, game ID and requested access. Approve only a source you trust. TeleOS runs the game’s JavaScript when you play. It never runs a cartridge’s package scripts or compiles missing files.

## Find and refresh games {#refresh}

With up to 20 games, Home shows every cover. If you have more, move right past the 20th cover to the four-square **All Games** tile just before **Add Game**. Press **A** or **Return** to open the list at game 20 in the current sort order. Move down once to reach game 21. **Back** returns to the tile.

To start at the top, use **All Games** at the bottom of Home or press **G**. Use Left or Right, the shoulder buttons or the sort arrows to change the order. Sorting the list leaves Home in its original order.

Local builds scan the immediate subfolders of `MyCartridges/` in the checkout. TeleOS also checks `~/Games/TeleOS` and its immediate subfolders. Choose **All Games → Refresh Library** after moving or rebuilding a game. Keep each ID unique.

Removing a manually added game preserves its files and saves.

![The actions available for Comet Run in All Games](/assets/screens/library-actions.webp)

## Read the badges {#badges}

- **Gold cover border** means the game has never been played. Launch it to move it into recent games.
- **Blue cover dot** means an installed game changed since you last played it, or was marked unread. Play the new revision to clear the dot.
- **Gold badge by TeleOS** means an [update](/docs/updates/) is available.

Use **Game Details → Mark as Unread** to put the blue dot back without changing saves or play history.

## Open a developer log {#logs}

Select a game and press **L**, or choose **Developer Log** in Game Details. If a log exists, it opens from disk without starting the game or changing play time. Press **⌘R** or **X** to reload it. Use **B** or **Esc** to go back.

Console release notes live separately under **Settings → Help & About → TeleOS Developer Log**.
