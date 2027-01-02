## Check for updates {#check}

Updating the console itself? Start at [teleos.games/update-help](/update-help/) for a backup checklist, edition guides and a prompt you can copy.

Open **Settings → Updates → Review updates**. The switches control daily checks on Home. Checks never install software. If you already chose a setting, TeleOS keeps that choice when you upgrade.

- **TeleOS checks** are on by default for eligible desktop installations. Turn it off here at any time. Mac checks the linked official checkout on GitHub. Universal looks for published releases on GitHub.
- **Game and controller checks** are off by default. When TeleOS asks, choose **Yes** to enable daily checks, **Not now** to wait until your next TeleOS upgrade or **No** to stop asking. You can still turn them on here later.
- **Check Now** checks eligible games and controllers once. On Mac it also checks the linked console. On Universal, check the console separately under **System → TeleOS updates**.

You can keep playing installed games offline. A failed check leaves them in place.

**On Windows and Linux**, starting Universal with `npm run console` automatically prepares the [source checker](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/console.md#update-checks). It tells Universal whether to check a shop or a game or controller repository. **Checks only** means you can find updates, but you need the [native helper](/docs/games/#github) to install from GitHub.

Review the sources listed with **Yes** in a normal window. If none are listed, **Yes** remembers your choice. With a mouse or keyboard, choose **Review sources** when eligible packages are ready. Only approved sources can be checked. Your own checkouts stay under **Managed Locally**. Update [the console itself](#manual) separately.

If you see a single **Automatic checks** switch, you’re using an earlier version. You can [update the console](/update-help/) first.

![Mac settings after a manual check. TeleOS checks are on, game and controller checks are off, and Sky Lab has an update.](/assets/screens/updates.webp)

GitHub CLI access and automatic [shop checks](/docs/shops/#manage) have their own settings. GitHub sees your IP address, connection time and requests for repository information. TeleOS keeps game saves, photos, play history and controller data on your computer.

## Universal console notices {#universal-console}

On Windows and Linux, look for **Settings → System → TeleOS updates**. If that entry is missing or online checks are unavailable, use [Update help](/update-help/#universal) on a phone or computer.

**Check now** checks the latest public release once. On an [eligible official copy](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/console-updates.md), TeleOS checks at startup or while Home is idle, normally 24 hours after a successful check. This request uses no login and sends no game list. A result can wait until you finish playing.

A TeleOS badge on Home opens **What’s new**, **How to update** and **Later**. Choose **Later** to hide that build on Home. You can still review it in Settings. If a check fails, look at the last successful check and try again when connected. A notice never installs software. Games, shops and Boot images have separate update rules.

## Review and install {#install}

For games from [trusted shops](#shops), you can use your controller in Discover. To review the source in **Settings → Updates**, follow these steps.

1. Save and close any suspended game. Wait for screenshots to finish saving and return to windowed mode.
2. With your keyboard or mouse, select the item and choose **Review & Install**. Verify the repository, owner, branch, commit, package ID, version and requested access.
3. Confirm only a source you trust. On Mac, a console update asks again before **Build & Restart**, which runs native build scripts with your Mac account’s permissions.

On a fresh install, TeleOS checks for the latest compatible version of [Comet Run](https://github.com/someone-in-texas/Comet-Run-for-TeleOS) and installs it in `MyCartridges/`. Offline, it uses the included copy. You can update Comet Run independently of TeleOS.

To remove Comet Run, close it and choose **Game Details → Remove from Library**. Your pilot files stay on the console. TeleOS updates respect your choice. You can [reinstall the game from the Game Gallery](/docs/troubleshooting/#missing).

Bundled controller profiles update with TeleOS. Other games and profiles follow their own Git origins or a declared GitHub source. Automatic checks never install an update for you.

## What triggers an alert? {#alerts}

Select a game or controller in **Settings → Updates** to see its source and alert rule. The author can send an alert on each eligible commit, a higher version or a new stable GitHub release. With version alerts, an edit to the README can pass quietly.

The review shows changes to that rule before you install. Check the exact commit, too. A branch can include work in progress. If a published tag has moved, wait for the author to release a new version. [How authors choose the rule](/developers/publishing/#policies).

On TeleOS for Mac, console maintainers can mark an individual commit with a blank line followed by the exact footer `TeleOS-Update: quiet`. This works for documentation, videos, scripts or any other files. The next regular update includes those changes. It preserves earlier outstanding reminders. Independent games and controllers use their own policies.

## Shop updates {#shops}

A game installed from a pinned shop listing follows the version its curator reviewed. A direct GitHub copy keeps its own update policy. To [refresh the catalog](/docs/shops/#manage), open Discover and select the shop. New arrivals and software updates have separate indicators.

If an update requires a newer TeleOS, keep using your current copy and update the console first. If the game comes from a [trusted shop](/docs/shops/#controller), choose **Update** on its listing in Discover. Check the version and access, then press **Right** and **A** with the same controller. You can stay in full screen. For other sources, review updates in a window with the keyboard or mouse.

Removing a shop leaves installed copies and saves on disk. Restore the original source to resume its pinned updates.

## Change reminders {#reminders}

**Hide This Version on Home** skips a particular release. **Mute All Updates for This Item** keeps future reminders off Home. The item remains available in Settings, where you can reverse either choice. For a private project, GitHub CLI access is optional and requires an account with permission.

## Update a checkout manually {#manual}

Before switching versions, [back up active saves](/docs/saves/#backup) and [export your Gallery](/docs/gallery/#transfer). Keep the original installation and library. An older version may show only the progress it recorded before Universal Saves.

For Windows and Linux, follow the [Universal project instructions](https://github.com/someone-in-texas/TeleOS-Universal). Check which source and revision you’re running. A different checkout can open a different library. Keep both locations intact until you can open the game, load your progress and see your photos.

**Mac checkout only.** Quit TeleOS after saving. From your original checkout, inspect the source and local edits first.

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

A divergent Git branch needs manual review. Leave local edits intact. Look for **Show Previous Copy in Finder** on Mac or **Show Previous Copy** in Universal. This reveals a recovery folder when there is one. Restoring older code does not roll back saved progress.

[Mac recovery instructions](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/UPDATES.md#recovery) · [Universal recovery copies](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/console.md#updating-a-gallery-package)
