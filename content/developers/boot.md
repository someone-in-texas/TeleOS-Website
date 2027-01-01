**Developer Preview 1 is available as source.** [Build your own ISO](/developers/boot/vm/#build) to try it today. A downloadable ISO is planned for an upcoming release.

[[bootpaths]]

## What starts when I press Power? {#overview}

Picture a small PC under the TV. Turn it on, choose **Play with gamepads** and pick a game on Home. A friend can try Comet Run without an account or an internet connection.

TeleOS Boot puts the Linux version of [TeleOS Universal](https://github.com/someone-in-texas/TeleOS-Universal) on a live disk image. The image, called an **ISO**, includes the operating system, graphics and audio services, the console and a starter game. It can start a virtual machine (VM) or a compatible PC directly from removable media. There’s no installation step on the PC’s internal drive.

> **Start with a test game.** In **Try TeleOS**, quitting the console leaves your session open. Restarting or shutting down clears it, including installed games, settings, updates and progress. The [portable library](/developers/boot/updates/#portable) is an experiment for VMs.

If you already use a computer for other things and want to keep a game library, [install the desktop app](/install/). Boot is for people who want to work on the device itself.

## Choose a first experiment {#choose}

| You have | A good first check |
| --- | --- |
| A Linux PC or Mac with room for a VM | [Build the ISO and reach Home](/developers/boot/vm/#build) without connecting a physical drive. |
| A verified Boot ISO | [Attach it as a virtual DVD](/developers/boot/vm/#vm) and play offline. |
| A spare PC and a TV | [Try a live USB](/developers/boot/device/#media) and check video, sound, input and shutdown. |
| An idea for your own console | Read the [source](https://github.com/someone-in-texas/TeleOS-Boot) and [device maker FAQ](/developers/boot/device/#selling). |

The TeleOS team will test this release on physical hardware. You’re welcome to join in with a spare PC. [Tell us what worked](/developers/boot/device/#report), even if you only got as far as the boot menu.

This preview targets **x86-64 with 64-bit UEFI**. An Apple Silicon Mac can emulate that PC in a VM. Native ARM boot, legacy BIOS, Secure Boot and installation on an internal drive are outside this preview. Test results in a VM only describe its virtual hardware.

## Take a first lap {#play}

1. At **Ready to play**, let the countdown finish to start with a keyboard. Press **Escape** to stay and review setup. Use the arrows and Enter, or the D-pad and A. Escape or B goes back.
2. On a device with a compatible controller, choose **Play with gamepads**. Review the request to use controllers and rumble for this session.
3. At Home choose **Comet Run → Campaign**, create a test pilot and start a race. Steer with the arrow keys and press Space to boost. Pause before pressing **Ctrl+Enter** for Home. Pick **Resume** to go back.
4. Choose **Save & leave** from the pause menu. Wait for the course screen. Return Home, close the game with **Ctrl+Shift+W** and confirm. Press **Ctrl+Q** to return to Boot. Choose **Power → Shut down** and confirm.

You can open **Settings → System → System settings** in TeleOS to set up the device, check the network or [review console updates](/developers/boot/updates/#console). Use **Settings → Display → Start in full screen** to change how the next session opens. New libraries start in full screen.

## Inside the image {#architecture}

Boot 3.0.3 build 7 [pins a specific revision](https://github.com/someone-in-texas/TeleOS-Boot/blob/main/sources.lock.json) of Universal build 101 from the [boot-integration branch](https://github.com/someone-in-texas/TeleOS-Universal/tree/boot-integration). The build tools fetch it for you. Universal identifies the shared Platform contract. This lets the image run the same cartridges, shop listings and controller profiles as the desktop console. [Game development](/developers/first-cartridge/) needs only your usual edition.

**Coming from build 6?** Use a new image and [upgrade only a copy of your VM library](/developers/boot/updates/#from-6). Keep your original image and data together for recovery.

The UEFI loader starts a Debian amd64 kernel. Early startup checks the compressed system against its recorded hash, mounts it read-only and puts changes in memory. An unprivileged player session opens the Boot menu, then the console. Returning to Boot leaves the operating system running. A [console update](/developers/boot/updates/#inside) can change Home without replacing the kernel or the drivers.

For a reproducible build, keep the Git revision, ISO checksum, manifest, package list and test results together. See the [build and test guide](https://github.com/someone-in-texas/TeleOS-Boot/blob/main/docs/development.md) for image contents, verification and known limits.
