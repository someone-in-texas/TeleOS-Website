## Plan a live USB test {#plan}

The TeleOS team will be testing this developer preview on physical hardware. You’re welcome to [build the ISO](/developers/boot/vm/#build), try it on a spare PC and [share your results](#report).

A small PC behind your TV can start TeleOS from a removable drive. The developer preview runs from that drive with a temporary session. You can leave the internal storage disconnected. For a permanent installation with a library today, consider [TeleOS Universal on a Linux desktop](/install/linux/).

> **Experimental hardware path.** Start with the [VM check](/developers/boot/vm/) and a spare computer. Native graphics, wireless chips, TV modes, sound and controllers vary by model. The preview has no internal drive installer or persistent USB library.

### Parts to put on the bench {#parts}

| Part | What to look for |
| --- | --- |
| Computer | An x86-64 PC with 64-bit UEFI and a one-time USB boot menu. The VM uses 6 GiB of RAM. A spare PC with 8 GiB gives you a starting point to test. |
| Boot drive | An empty flash drive larger than the ISO. A second drive lets you keep a working image during upgrades. |
| Display and audio | A TV or monitor with HDMI input, a known working cable and an audio output you can test. |
| Controls | A wired USB keyboard for startup and a wired controller for the first game. Keep the keyboard available for recovery. |
| Network | Optional Ethernet for a first connected test. Check Wi-Fi and Bluetooth independently. |

Use hardware you own or have permission to test. Keep a backup of anything important. If the PC requires Secure Boot or a managed firmware change, use another machine or the VM. Leave disk encryption, firmware security and the normal startup order intact.

## Prepare the removable drive {#media}

First [verify the ISO](/developers/boot/vm/#verify) and test those same bytes in a VM. The USB simulation in the Boot tools never writes physical media. The following separate example uses **Disks** on an Ubuntu desktop.

> **Writing the image erases the entire selected drive.** Stop if you can’t identify it by model and capacity. Disconnect unrelated external drives. Never select the system disk, a backup or a volume holding saves.

1. Open **Disks** before connecting the empty USB drive. Connect it, then identify the new device in the list by model and capacity.
2. Select that **whole USB device**. Open its drive menu and choose **Restore Disk Image…**. Select the verified TeleOS Boot ISO as the source.
3. Read the source and destination back to yourself. Confirm **Start Restoring…** only if the destination is the expendable USB drive. Let the tool finish and safely eject it. Decline any subsequent offer to initialize or reformat it.
4. Label the drive with the Boot build and keep the original checksum. A plain copy of the ISO file onto a formatted drive won’t set up this boot path.

See the [Ubuntu guide to writing a bootable USB](https://documentation.ubuntu.com/desktop/en/latest/how-to/create-a-bootable-usb-stick/) for the Disks controls. Use your **TeleOS Boot** image for this project.

## Start the PC {#start}

1. With the PC off, connect the TV, keyboard and USB drive. Select the correct TV input.
2. Turn on the PC and open the manufacturer’s **one-time boot menu**. Pick the UEFI entry for the USB device. Keep it connected until the PC shuts down.
3. Press **Escape** at **Ready to play**. Open **Session details** and check that storage is temporary. Return, choose **Try TeleOS** and [play one race offline](/developers/boot/#play).
4. Quit with **Ctrl+Q**. Choose **Power → Shut down** and confirm. After the PC powers off, remove the drive. Check that the original setup still starts normally.

If the firmware skips the drive, recheck x86-64 UEFI support and the way you wrote the image. If Boot reports that the image could not start, recheck the hash and try another drive or USB port. Stop if a tool asks to repair an internal disk.

## Set up the living room {#setup}

Press **Escape** during startup and open **System settings**, or use **Settings → System → System settings** from Home. Try one change at a time. The device settings in this preview last for the session.

- **Display.** Pick the TV output and preview one supported resolution. Confirm a readable picture. Wait 15 seconds to revert a bad choice. Check the edges of Home for cropping.
- **Sound.** Choose the HDMI or speaker output and start at low volume. Check menu sounds and game audio separately. Try disconnecting the external output and selecting another.
- **Network.** Check wired status first. For supported Wi-Fi, scan, choose the network and enter its password with the keyboard or the on-screen keys. The console can play offline.
- **Bluetooth.** Start discovery, put the controller in pairing mode, select the intended device and compare any requested code. Test reconnect and forget. Pairing a device and assigning its player number are separate steps.

Choose **Play with gamepads** at Boot and confirm input and rumble. In **Settings → Controllers**, verify the player order, directions and buttons. Try [an install from a trusted shop](/developers/boot/updates/#games), Home and Resume, then reconnect the pad. Keep a record of anything that still needs a keyboard.

## Record what worked {#report}

For each test, write down the PC model, graphics chipset, Boot build and ISO checksum, console build, screen resolution, audio path, controller model and connection type. Include the exact steps and whether you used a VM or physical hardware. Omit serial numbers, Wi-Fi names, passwords, accounts and player files. Share a working setup or a reproducible problem in [Boot issues](https://github.com/someone-in-texas/TeleOS-Boot/issues). Check for an existing report on your model first.

Before handing a device to someone else, verify cold startup and shutdown several times. Explain the [storage limits and recovery steps](/developers/boot/updates/). A machine that plays a round successfully still needs separate testing for its other ports, power controls and wireless devices.

## Can I build and sell my own console? {#selling}

> **Yes.** You’re welcome to make, share or sell a device running TeleOS as it comes, or build your own fork. Name the maker and tell buyers who provides support.

**“Powered by TeleOS”** describes what runs on your device. **“Powered by a fork of TeleOS”** works for a modified version.

> [!CAUTION]
> A name like **“Official TeleOS Console”** implies project approval. Don’t claim or suggest an official affiliation, certification or endorsement from the TeleOS project.

Boot’s [MIT license](https://github.com/someone-in-texas/TeleOS-Boot/blob/main/LICENSE) covers its code and documentation. Keep the copyright and permission notice. For the complete image, read the [Boot notice](https://github.com/someone-in-texas/TeleOS-Boot/blob/main/NOTICE), [Universal notices](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/NOTICE) and `licenses.txt` on the ISO. Check the terms for the operating system, firmware, runtime, games, controller profiles and media you include. Retain required notices and [provide corresponding source where required](https://www.debian.org/CD/vendors/legal).
