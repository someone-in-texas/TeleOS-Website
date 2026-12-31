## Choose how to start {#start}

This developer preview is **source-only**. [Build the ISO](#build) with the project tools, then use the included QEMU launcher to start a disposable virtual PC. A downloadable ISO is planned for an upcoming release.

Already built an image? [Verify its SHA-256 checksum](#verify), then [attach it to an empty VM](#vm). The same image works with the project launcher and other compatible VM software.

> **What gets installed?** Boot runs as a live system. The first test needs no virtual hard drive. Leave shared folders, your computer’s drives, physical USB devices and network access disconnected.

## Build with the project tools {#build}

Use a Linux x86-64 computer or a Mac. On Linux the launcher uses KVM if it’s already accessible. On Apple Silicon it emulates a whole x86-64 PC, so a build can take a while. A VM can boot successfully even when the games run slowly.

- Install Git, Python 3.9 or later, Node.js 24, curl and cpio.
- Use QEMU with `qemu-system-x86_64`, q35, virtio graphics, PNG and a graphical display backend. Install Tesseract 5 with English data for the screen checks.
- Leave 6 GiB of memory for the guest plus enough for your desktop. Allow at least 12 GiB free **after** downloading build inputs. Keep more space for copies and test results.

In a directory for new projects, clone [TeleOS Boot](https://github.com/someone-in-texas/TeleOS-Boot). Use a fresh checkout of the revision you intend to test. Run the Python commands as your usual user. The scripts inside `builder/` and `image/` configure disposable guests and must stay inside them.

```sh
git clone https://github.com/someone-in-texas/TeleOS-Boot.git
cd TeleOS-Boot
python3 boot.py doctor
```

Review the tool report. Missing downloaded inputs are expected before the first fetch. Boot fetches Universal and Platform automatically. You can leave any existing TeleOS installation alone. Keep the source tree clean during the build.

```sh
python3 boot.py fetch
python3 boot.py verify
python3 boot.py build
```

**Fetch** downloads the pinned sources and archives. **Verify** checks the inputs and runs tests. **Build** packages Universal and assembles the ISO in offline guests. Keep the folder printed as `Candidate`. It contains the ISO, `record.json`, `manifest.json`, checksums and `build.json`. Review any failed or timed-out checks before sharing a result.

The first build selects its image when there’s no earlier selection. Check that **Home** opens and the guest shuts down. Then open a visible VM.

```sh
python3 boot.py boot --check
python3 boot.py boot
```

If you already selected an older image, use `python3 boot.py boot --image FOLDER` with the new candidate directory. The launcher expects the whole build folder inside Boot’s `.local/` directory. To try just the ISO in another VM, use the settings below.

## Verify the ISO {#verify}

Keep the original filename and checksum together. Use the filename from your build. For Developer Preview 1, run the appropriate command in the folder containing the image.

### Linux {#linux}

```sh
sha256sum -c TeleOS-Boot-DP1-amd64.iso.sha256
```

### macOS {#mac}

```sh
shasum -a 256 -c TeleOS-Boot-DP1-amd64.iso.sha256
```

### Windows PowerShell {#windows}

```powershell
Get-FileHash -Algorithm SHA256 .\TeleOS-Boot-DP1-amd64.iso
```

Compare all 64 hexadecimal digits with the digest from the trusted release or your own build. A matching checksum detects a changed file. It only helps establish origin if you trust the expected digest. Stop on any mismatch.

## Start from a virtual DVD {#vm}

Create a new VM in a manager that can run an x86-64 guest. Use emulation when the host has a different CPU. The project’s QEMU configuration is a useful starting point.

| Setting | First test |
| --- | --- |
| Machine | x86-64 PC, q35, four virtual CPUs and 6144 MiB RAM |
| Firmware | 64-bit UEFI such as OVMF, with fresh VM variables and Secure Boot off **inside the VM** |
| Optical drive | Attach the verified ISO read-only as a virtual CD/DVD and put it first in the VM boot order |
| Display | Virtio VGA at 1280 × 720, one screen |
| Input | Virtual USB keyboard and pointer |
| Other devices | No hard disk, networking, shared folders or microphone. Audio output is optional. |

Start the VM and click inside its display to direct keys to the guest. Expect the Boot screen, then **Ready to play**. Press Escape during the countdown to inspect **Session details**. Select **Try TeleOS** for [your first race](/developers/boot/#play). Use **Power → Shut down** inside Boot before closing the VM.

## Exercise the virtual hardware {#checks}

Run these from the project checkout with a selected build. Finish one session before opening the next.

| Command | What it exercises |
| --- | --- |
| `python3 boot.py boot --mute` | Start without an emulated audio card. |
| `python3 boot.py boot --usb --check` | Present the ISO as a read-only virtual USB device. No flash drive is written. |
| `python3 boot.py boot --network` | Give the interactive guest a virtual wired connection through the host. Use for a deliberate Gallery check. |
| `python3 boot.py test --suite console` | Check Home, gameplay, pause and resume with synthetic input. |
| `python3 boot.py test --suite controller` | Exercise a simulated gamepad in a separate RAM guest using a devices build. |

The standard VM has no physical pad, Wi-Fi or Bluetooth adapter. A networked VM appears **wired** even if the host uses Wi-Fi. For a library that survives guest shutdown, try the [portable volume exercise](/developers/boot/updates/#portable).

## When something looks wrong {#help}

- **UEFI shell or no boot device.** Check the guest architecture, virtual optical drive and boot order. Keep the ISO attached through shutdown. Leave your computer’s own firmware settings alone.
- **Blank screen or no sound.** Try one display with virtio VGA and the default resolution. Use `--mute` to isolate an audio backend problem.
- **Slow transitions or a pause timeout.** Give emulation time to finish drawing. Pause in the game before returning Home. Reopen the last confirmed save after a failure.
- **Unexpected build.** Check the selected folder, then compare **Session details** with **System settings → TeleOS updates**. A newer console can run over the original ISO.

### Ask Codex to help {#codex}

```prompt
Help me try the TeleOS Boot developer preview in an isolated x86-64 UEFI VM. Read the Boot README and AGENTS.md first. Check my tools, verify the selected image, run the offline Home check and explain any failures. Keep my desktop installations and drives untouched. Ask before opening a VM window. Use temporary test data and stop before any physical media or firmware changes.
```
