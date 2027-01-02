## Find games in Discover {#shops}

Choose **Discover → TeleOS Game Gallery** on Home to [browse free games](/game-gallery/). Use **⌘B** on Mac or **Ctrl+B** on Windows and Linux to [open Discover](/docs/shops/). Installed games stay on the shelves. Choose **Play**, **Resume** or, when offered, **Update**.

Both editions include [Comet Run](/docs/comet-run/) and the Game Gallery catalog. Other games download separately. You can also [add a local game](#local).

Press **A** on **Add Game** with a controller to go straight to Discover. With a keyboard or mouse, choose **Discover** to browse or **Add Manually…** to use a local folder or GitHub link.

## Add a game from disk {#local}

A TeleOS cartridge is a folder with a `cartridge.xml` file and a playable web game. If you have a ZIP, extract it first. Only open games from authors you trust.

1. Return to windowed mode with **⌃⌘F** on Mac or **F11** on Windows and Linux.
2. Choose **Add Game** on Home, press **⌘O** on Mac or use **Ctrl+O** on Windows and Linux.
3. Select **Add Manually… → Choose Local…** and open `cartridge.xml`. On Mac you can also choose the game folder. Check the title, ID and source before adding it. TeleOS remembers that location. Keep the files in place.

Want a small example? [Download Orbit Tap](/downloads/orbit-tap.zip) or [play it first](/make-games/#play).

## Install from GitHub {#github}

On Windows and Linux, Universal prepares the [native channel helper](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/updates.md#shop-markers) at launch when a suitable C compiler is available. This helper lets you install from GitHub or a remote shop after review. If **Review updates** says **Checks only**, you can still check for updates and [add a local game](#local).

In a normal window, select **Add Game → Add Manually… → From GitHub…** and enter the repository’s HTTPS address in the form `https://github.com/OWNER/REPO`. Use the repository itself, without branch links, credentials or a ZIP suffix. It needs a root manifest and built game files.

Check the owner, branch, commit, game ID and requested access. Approve only a source you trust. TeleOS runs the game’s JavaScript when you play. It never runs a cartridge’s package scripts or compiles missing files.

If Universal asks about internet access at launch, choose **Play Offline** to keep requests blocked. **Allow Once & Play** lets the game use the internet until you close it, including after a trip Home. Give access only to a developer you trust with the information the game can read, including its saves.

## Find and refresh games {#refresh}

With up to 20 games, Home shows every cover. If you have more, move right past the 20th cover to the four-square **All Games** tile just before **Add Game**. Press **A** or **Return** to open the list at game 20 in the current sort order. Move down once to reach game 21. **Back** returns to the tile.

To start at the top, use **All Games** at the bottom of Home or press **G**. Use Left or Right, the shoulder buttons or the sort arrows to change the order. Sorting the list leaves Home in its original order.

Choose **All Games → Refresh Library** after moving or rebuilding a game. Keep each ID unique. When TeleOS looks for projects, it checks these locations.

- **Mac** checks `~/Games/TeleOS` and its immediate subfolders. Local builds also scan the immediate subfolders of `MyCartridges/` in the checkout.
- **Universal** checks remembered projects and its own library. In a source checkout this includes `.local/console-v1/MyCartridges/`. Use **Find Games in a Folder…** to pick a project elsewhere. TeleOS remembers the game you approve.

Removing a manually added game preserves its files and saves.

![The actions available for Comet Run in All Games](/assets/screens/library-actions.webp)

## Read the badges {#badges}

- **Gold cover border** means the game has never been played. Launch it to move it into recent games.
- **Blue cover dot** means an installed game changed since you last played it, or was marked unread. Play the new revision to clear the dot.
- **Gold badge by TeleOS** means an [update](/docs/updates/) is available.

Use **Game Details → Mark as Unread** to put the blue dot back without changing saves or play history.

## Open a developer log {#logs}

Select a game and press **L**, or choose **Developer Log** in Game Details. If a log exists, it opens from disk without starting the game or changing play time. To reload it, press **X** on a controller, **⌘R** on Mac or **Ctrl+R** on Windows and Linux. Use **B** or **Esc** to go back.

In Universal, press **F6** or **Shift+F6** to move between the log and its toolbar. Use **Tab** to reach a button and **Enter** to choose it. If you’re typing in a field, press Tab to leave it first.

Console release notes live separately under **Settings → Help & About → TeleOS Developer Log**.
