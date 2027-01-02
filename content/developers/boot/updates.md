## Three things can change {#layers}

Imagine your ISO supports a signed console update. You install that update, then update a game. Choosing **Use ISO version** starts the original console again. The updated game stays in your library. You don’t need to rewrite the USB drive to make that choice.

| What changes | Where to look | What stays in place |
| --- | --- | --- |
| A game from a trusted shop | **Discover → shop → game** | The Boot image and console version |
| The TeleOS console | **Settings → System → System settings → TeleOS updates** | The ISO, installed games and saves |
| Linux, drivers, firmware or the bundled runtime | [Replace the ISO](#replace) | The original image, if you kept a copy |

> **Check your storage first.** A standard **Try TeleOS** session lives in memory. New games, saves and console updates survive closing and reopening TeleOS in that session. They disappear at shutdown or restart. The preview’s persistent test mode works with a designated VM volume.

## Install or update a game {#games}

Boot already starts Universal with the native helper for game and controller updates on both keyboard and devices images. There’s nothing to compile in Boot. A compatible [console update](#console) keeps using the helper on the ISO. Replacing the helper itself requires a [new image](#replace).

Connect to the network. For the project VM, use `python3 boot.py boot --network`. A regular offline boot can show the included catalog even when it can’t reach a game’s source.

1. On a device with a controller, choose **Play with gamepads** and confirm. Open **Discover**, choose the **TeleOS Game Gallery** or another shop you already trust for games, then pick a free listing.
2. If the listing needs a current version, choose **Check Preview…**. Review its source. Release all controls, press Right, release, then confirm with A on the same controller. This checks the preview.
3. Select **Install…** or **Update…**. Review the game, source and version, then confirm the separate installation request with the same gesture. B cancels. Wait for completion before leaving the shop.
4. Look for the game on Home. Press **Up** on the first shelf to reach the wishlist heart, then **Right** for Refresh. **Y** opens the checks directly. Choose **Check Now** to review a single check at a trusted shop. A catalog refresh and an individual game update have separate confirmations.

If **Review Installation** is dimmed, check the network, the game’s eligibility, the shop’s trust and whether you have a suspended game. Close the game after saving. A fresh controller check requires the original pad to stay connected. New trust decisions and some manual imports still need a window, keyboard or pointer. **F11** changes window mode. [Read about shop trust](/docs/shops/).

If a game changes repositories, [review the new source](/docs/shops/#source-change) before deciding whether to switch the installed copy’s update source. You can cancel either step and keep playing. A change of owner or an untrusted shop requires a windowed desktop review.

## Review a console update {#console}

**What works in this release?** A standard source build can install and update games from trusted shops. Online console updates are off. To try newer console code, [build a replacement ISO](#replace). The following steps apply to images configured by a maintainer for signed console updates.

Open **System settings** at Boot, or choose **Settings → System → System settings** from Home. Select **TeleOS updates**. Compare the ISO version, running build and next launch choice. A build number can change within one version.

1. On an image configured with an online update source, select **Check for updates**. No link to another computer is needed. A preview with online checks off shows that status. A signed local test package may offer **Review local update** instead.
2. Read the verified version, build, package size and storage reminder. Choose **Cancel** to leave everything as it was, or **Install for next launch** to stage the download.
3. Save and close any game. Quit TeleOS to return to Boot, then open it again. In a temporary session **keep the device powered on**.
4. Reopen **TeleOS updates** and compare the running version with the one you selected. Check Home, the controller and a test game before relying on it.

The current console keeps running until you quit. A failed download, invalid signature or incompatible package leaves the current selection alone. If an update needs a different driver, runtime or storage format, check the [image upgrade instructions](#replace).

## Return to the ISO version {#rollback}

At startup, press **Escape** to stay at Boot. Open **System settings → TeleOS updates → Use ISO version** and confirm the build. You can do this offline, even if the updated console won’t open. Reopen TeleOS. If the stored update still verifies, **Use downloaded version** lets you try it again.

A failed launch can fall back to the ISO automatically. An interrupted trial leaves the ISO selected the next time. Switching versions keeps the current library. It won’t undo game updates, recover a deleted file or rewind progress. Check [Save History](/docs/saves/) for a game with Universal Saves.

## Keep a test library in a VM {#portable}

With the project tools and a selected build, choose two unused volume names. The preview creates a small **384 MiB, unencrypted** virtual disk. Use made-up names and disposable progress. Keep personal files and real saves out of the test.

```sh
python3 boot.py media trial
python3 boot.py boot --portable trial
```

At **Portable TeleOS**, change the Home music level. Create a pilot, play a race and use **Save & leave**. Check the save. Quit and shut down from Boot. Wait for the VM to exit before copying the volume.

```sh
python3 boot.py snapshot trial test-copy
python3 boot.py boot --portable test-copy
```

Check the music setting and **Continue flight**. Run subsequent experiments on the copy. To test downloads on a copy, add `--network` to the interactive boot command. Leave enough room for progress. A large game might not fit.

**Data unavailable** means Boot couldn’t verify the original volume. Shut down and preserve it. Check the selected volume name, available space, clean shutdown and matching image version before trying a fresh copy. Never edit the identity files to force a mount. Continuing in **Try TeleOS** starts with separate, temporary data.

## Replace the ISO {#replace}

Keep the old image, its checksum and a separate copy of your test data. For Developer Preview 1, [build the new image in a fresh checkout](/developers/boot/vm/#build). Verify the new ISO using the [VM instructions](/developers/boot/vm/#verify). Test the new image once without a data volume.

- **VM.** Power it off and replace the virtual DVD. With the project launcher, select the new folder with `--image FOLDER`. Attach only a compatible copy of the library. To go back, use the old image and its original, untouched data copy.
- **Dedicated PC.** Write a verified image to a second, empty USB drive using the [hardware checklist](/developers/boot/device/#media). Boot the new drive once. Keep the working drive for recovery. Replacing the ISO remains a manual operation.

### Move a VM library from build 6 to build 7 {#from-6}

Boot 3.0.3 needs a new image. Build 7 can store pending changes to game sources that build 6 cannot read. Keep the build 6 ISO and its original volume together. These instructions apply only to the experimental VM volumes created with the Boot tools.

1. Shut down the old guest cleanly. Preserve the complete volume folder. If you built the new image in another checkout, copy the entire private volume directory into the new checkout’s `.local/volumes/` under the same name. Use an unused destination, keep permissions private and check that the copy includes the metadata and every disk file.
2. From the build 7 checkout, replace `trial` with the old volume name, `trial-303` with an unused name and `FOLDER` with the new image folder. The first command requests a one-way upgrade on the copy.

```sh
python3 boot.py snapshot trial trial-303 --upgrade-from-6
python3 boot.py boot --image FOLDER --portable trial-303
```

3. Check progress and settings, shut down cleanly and start the copy again. If Boot rejects the volume, power off and return to the original build 6 image and volume. Keep the rejected copy for inspection. Never edit a compatibility marker or attach the upgraded copy to the old image.

[Read the full Boot recovery guide](https://github.com/someone-in-texas/TeleOS-Boot/blob/main/docs/updates.md#moving-to-boot-303).

### Plan a change with Codex {#codex}

```prompt
Help me plan a TeleOS Boot ISO upgrade. Identify my current Boot image, console version and storage mode. Check the new ISO and its checksum, explain compatibility, then propose a VM test and a rollback plan. Preserve the existing image and data. Stop before changing a VM, firmware, a physical drive or the active image.
```

## How the console update works {#inside}

The ISO keeps its own copy of Universal. An image configured for console updates also contains the public verification key. An online build also pins a single HTTPS address. A signed package identifies the original file inventory, Linux target, controller variant, application build and expected result. Boot checks these before offering the change.

The first update format can replace selected existing console interface files. Boot rebuilds the package in memory from ISO files and verified changes. It keeps the native helpers, runtime and original save format. The launcher records a trial before opening the new console, then confirms the selection once its window is running. The data volume holds the signed update and selection separately from the player’s progress.

For the build inputs and offline rehearsal, see the [Boot developer guide](https://github.com/someone-in-texas/TeleOS-Boot/blob/main/docs/development.md).
