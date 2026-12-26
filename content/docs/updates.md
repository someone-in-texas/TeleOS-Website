## Check for updates {#check}

Open **Settings → Updates → Check Now**. A gold Home badge means there’s an available version. You can keep playing installed games offline. A failed check leaves them in place.

![An example game with an update available in TeleOS Settings](/assets/screens/updates.webp)

Automatic checks and GitHub CLI access start off. Daily checks are optional. GitHub receives requests for repository information. TeleOS keeps game saves, photos, play history and controller data on your computer.

## Review and install {#install}

For games from [trusted shops](#shops), you can use your controller in Discover. To review the source in **Settings → Updates**, follow these steps.

1. Save and close any suspended game. Wait for screenshots to finish saving and return to windowed mode.
2. With your keyboard or mouse, select the item and choose **Review & Install**. Verify the repository, owner, branch, commit, package ID, version and requested access.
3. Confirm only a source you trust. TeleOS itself asks again before **Build & Restart**, which runs native build scripts with your Mac account’s permissions.

The bundled game and profiles update with TeleOS. Independent games and profiles follow their own Git origins or a declared GitHub source. Automatic checks never install an update for you.

## What triggers an alert? {#alerts}

Select a game or controller in **Settings → Updates** to see its source and alert rule. The author can send an alert on each eligible commit, a higher version or a new stable GitHub release. With version alerts, an edit to the README can pass quietly.

The review shows changes to that rule before you install. Check the exact commit, too. A branch can include work in progress. If a published tag has moved, wait for the author to release a new version. [How authors choose the rule](/developers/publishing/#policies).

Console maintainers can mark an individual commit with a blank line followed by the exact footer `TeleOS-Update: quiet`. This works for documentation, videos, scripts or any other files. The next regular update includes those changes. It preserves earlier outstanding reminders. Independent games and controllers use their own policies.

## Shop updates {#shops}

A game installed from a pinned shop listing follows the version its curator reviewed. A direct GitHub copy keeps its own update policy. To check a shop, open [Discover](/docs/shops/), select the shop and press **⌘R**. New arrivals and software updates have separate indicators.

If an update requires a newer TeleOS, keep using your current copy and update the console first. If the game comes from a [trusted shop](/docs/shops/#controller), choose **Update** on its listing in Discover. Check the version and access, then press **Right** and **A** with the same controller. You can stay in full screen. For other sources, review updates in a window with the keyboard or mouse.

Removing a shop leaves installed copies and saves on disk. Restore the original source to resume its pinned updates.

## Change reminders {#reminders}

**Hide This Version on Home** skips a particular release. **Mute All Updates for This Item** keeps future reminders off Home. The item remains available in Settings, where you can reverse either choice. For a private project, GitHub CLI access is optional and requires an account with permission.

## Update a checkout manually {#manual}

Before switching versions, [back up active saves](/docs/saves/#backup) and [export your Gallery](/docs/gallery/#transfer). Keep the original installation and library. An older version may show only the progress it recorded before Universal Saves.

For Windows and Linux, follow the [Universal project instructions](https://github.com/someone-in-texas/TeleOS-Universal). Check which source and revision you’re running. The commands below apply to the Mac checkout.

Quit TeleOS after saving. From your original checkout, inspect the source and local edits first.

```sh
git remote get-url origin
git status --short --branch
```

Continue only when the source, tracked branch and incoming changes are familiar and your working tree is clean. Preserve any local work before proceeding.

```sh
git pull --ff-only &&
  make install &&
  open "$HOME/Applications/TeleOS.app"
```

## If an update fails {#recovery}

A divergent Git branch needs manual review. Leave local edits intact. The in-app workflow keeps recovery copies when replacing a shared game or the app. Use **Show Previous Copy in Finder** where available. Restoring older code does not roll back saved progress.

[Read the project’s recovery instructions](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/UPDATES.md#recovery)
