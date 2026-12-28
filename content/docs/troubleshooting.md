## The build stops {#build}

On a Mac, read the **first compiler error**. Check [macOS, Swift and Git](/install/#check-your-mac). If Swift is too old, update Xcode or the Command Line Tools and check `xcrun swift --version` again. Verify available disk space.

If the installer reports an existing destination, check for an existing app or checkout. Use [Updates](/docs/updates/) for a previous installation. Keep its personal folders and saves. If Desktop access causes trouble, install without a shortcut with `DESKTOP_SHORTCUT=0 make install`.

## Universal won’t open {#universal}

Run the temporary check in your Universal project folder with `npm run console:smoke`. Look for a successful exit and a `TELEOS_CONSOLE` result. If the check fails, keep your existing copy, saves and `.local` folder intact.

- **Windows** · Confirm you’re in a native PowerShell window. [Compare the CPU and Node.js architecture](/install/windows/#processor) before trying again.
- **Linux** · Check that you have a [graphical desktop session](/install/linux/#processor). Ubuntu 24.04 can refuse to start the sandbox. Stop if that happens. Keep the protections enabled.
- **Both** · Check available space, tool versions and the initial runtime download. Use the same project folder and launch command as before. An empty shelf can mean you opened a different copy.

If Home opens but a feature fails, try [Compatibility Check](/docs/compatibility/#check). Make a note of the step that failed.

## A game is missing {#missing}

If you removed Comet Run in TeleOS 3.0.1, open **Discover → Game Gallery → Comet Run** to reinstall it. Your [Save Data](/docs/saves/) stays on the console.

Check that `cartridge.xml` uses that exact lowercase name. Look for a unique ID and an existing built HTML entry inside the runtime root. A source-only project may need a separate build by its author. Close the old game and choose **All Games → Refresh Library**.

On Mac, if the checkout moved, follow the [Mac update steps](/docs/updates/) to restore the app’s library link. On Universal, check the launch folder. If the usual Comet Run cover is missing, check the version and restart from that folder with `npm run console` and no extra game options. Keep the existing library intact. [Check the cartridge format](/cartridge-spec/#files).

## Changes are invisible {#stale}

Resume brings back the document already in memory. Save and close the old session, rebuild the game if necessary, refresh the library and launch the cover again. When publishing an update, bump its version even for a script-only change.

## Comet Run couldn’t save my pilot {#pilot}

Keep the game open while you check the message. Going Home pauses the session. Closing it can lose progress since the last successful save.

- **Could not save. Free disk space** · Check [Storage Management](/docs/saves/#history). Free space outside the game, then resume and try saving again before you leave.
- **Pilot data unavailable** · The game protects the last good save. Open **Settings → Save Data** and check the pilot’s name, time and progress. Keep the original and any backups. If you can’t verify the file, [ask for help](#report) before changing it.
- **Pilot changed** · Another copy may have changed the file. Check it in Save Data. When you’re ready to give up any unsaved changes in this session, close and reopen Comet Run to load the current pilot.

## A controller connects but won’t play {#controller}

On Universal, first check whether your launch includes [physical controller support](/docs/controllers/#support). Then wake the controller and release all buttons. Open **Controllers → Test Buttons & Sticks** for its seat. If a single-player game ignores it, choose **Change Order** and press **X** on that controller to give it Player 1. Resume the game. [Check pairing and controls](/docs/controllers/).

## A menu action is unavailable {#window}

Leave full screen with **⌃⌘F** on Mac or **F11** on Windows and Linux. Use the mouse or keyboard in a window for file pickers, pairing, source reviews and changes to save files. Save and close a suspended game before installing an update. If a screen capture fails, wait for any native dialog, loading screen or display transition to finish and try again.

## A repository can’t be reached {#source}

Check the owner and the plain HTTPS repository address. Confirm that a private repository is available to your account. You can keep playing an installed copy offline. Never paste credentials into the repository field. [Read the update guide](/docs/updates/#check).

## Report a problem {#report}

Include the TeleOS version and build, operating system, CPU, input device, exact steps and first error. Say if you used a virtual machine. Remove account details and personal paths. [Report a bug for your edition](/open-source/#contribute). For security or possible data loss, stop and keep the details private.
