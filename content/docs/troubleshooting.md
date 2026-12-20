## The build stops {#build}

Read the **first compiler error**. Check [macOS, Swift and Git](/install/#check-your-mac). If Swift is too old, update Xcode or the Command Line Tools and check `xcrun swift --version` again. Verify available disk space.

If the installer reports an existing destination, check for an existing app or checkout. Use [Updates](/docs/updates/) for a previous installation. Keep its personal folders and saves. If Desktop access causes trouble, install without a shortcut with `DESKTOP_SHORTCUT=0 make install`.

## A game is missing {#missing}

Check that `cartridge.xml` uses that exact lowercase name. Look for a unique ID and an existing built HTML entry inside the runtime root. A source-only project may need a separate build by its author. Close the old game and choose **All Games → Refresh Library**.

If the checkout moved, run `make install` again from its new location to restore the app’s library link. [Check the cartridge format](/cartridge-spec/#files).

## Changes are invisible {#stale}

Resume brings back the document already in memory. Save and close the old session, rebuild the game if necessary, refresh the library and launch the cover again. When publishing an update, bump its version even for a script-only change.

## A controller connects but won’t play {#controller}

Wake the controller, then release all buttons. Open **Controllers → Test Buttons & Sticks** for its seat. If a single-player game ignores it, choose **Change Order** and press **X** on that controller to give it Player 1. Resume the game. [Check pairing and controls](/docs/controllers/).

## A menu action is unavailable {#window}

Leave full screen with **⌃⌘F**. Use the mouse or keyboard for file pickers, downloads, pairing, installation and updates. Close a suspended game before installing an update. If a screen capture fails, wait for any native dialog, loading screen or display transition to finish and try again.

## A repository can’t be reached {#source}

Check the owner and the plain HTTPS repository address. Confirm that a private repository is available to your account. You can keep playing an installed copy offline. Never paste credentials into the repository field. [Read the update guide](/docs/updates/#check).

## Report a problem {#report}

Include the TeleOS version, macOS version, input device, exact steps and first error. Remove account details and personal paths. [Open an issue on GitHub](https://github.com/someone-in-texas/TeleOS-for-Mac/issues).
