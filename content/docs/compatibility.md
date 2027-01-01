## Which version do I have? {#version}

On Mac, choose **TeleOS → About TeleOS** from the menu bar or **Settings → System → About TeleOS for Mac**. In Universal, open **Settings → Help & About → About TeleOS Universal**. Check the version and build before following a guide or moving a save.

| Computer | Edition | First game |
| --- | --- | --- |
| [Mac](/install/mac/) | TeleOS for Mac | Comet Run |
| [Windows PC](/install/windows/) | TeleOS Universal development preview | Comet Run |
| [Linux desktop](/install/linux/) | TeleOS Universal development preview | Comet Run |

These guides describe TeleOS {{guideVersion}}. The [current Mac release](/open-source/#releases) is {{macVersion}}, build {{macBuild}}. If you’re on 2.1, your Settings menu looks different and you won’t see **Save Data**. Keep your existing library and follow the instructions for your installed version.

Both editions use the same cartridge folders. A game can still require a newer version or a feature your computer lacks. Check the game’s requirements before installing. [Moving progress between computers](/docs/saves/#transfer) takes a separate step.

For a spare x86-64 PC with UEFI, the [TeleOS Boot developer preview](/developers/boot/) runs the Linux version of Universal from a live ISO. Start in a VM. A successful VM check covers the virtual devices you tested.

## Before trying Universal {#universal}

TeleOS Universal is a **development preview** for x64 and ARM64. You run it from a project folder. Use a native desktop session, keep your current installation intact and [try a temporary library first](/install/#universal).

[Build 100 passed the core software checks](https://github.com/someone-in-texas/TeleOS-Platform/blob/main/docs/universal-progress.md#preview-status) on four virtual desktops. Each imported a test pilot from all four, including itself. All 16 save transfers preserved the original data.

- **Windows** · Comet Run, storage and shutdown passed tests with virtual controllers on Windows Server 2025 x64 and Windows 11 ARM64. Windows 11 x64 and physical controllers still need testing. Start with a keyboard and mouse.
- **Linux** · The desktop checks ran on Ubuntu 22.04 under X11. The virtual displays couldn’t verify WebGL effects. Ubuntu 24.04 can block the sandbox at launch. If that happens, stop and leave the protections enabled.
- **On your computer** · A test in a virtual machine can’t tell you how your TV, speakers or controller will behave. Check those separately. A physical gamepad needs [additional controller support](/docs/controllers/#support) in Universal.

[Comet Run and the Game Gallery catalog](/install/#comet-run) come with Universal. Keep the same project folder for future launches. To try the preview and share feedback, start with the check below.

## Try the five-minute check {#check}

In Universal, open **Settings → Help & About → About TeleOS Universal → Compatibility Check**. You can do this offline. The test uses a temporary game and leaves your library and play history alone.

1. Select your computer type or **Not sure**. Choose **Start Star Trail**.
2. Light two stars, then choose **Go Home**. Choose **Resume Star Trail**. Both stars should still be lit.
3. Light the third star and finish. Check full screen, sound or an already connected controller if you like. You can skip any of these.
4. Review the results. Choose **Finish** to leave without saving a report.

## Share only what you choose {#report}

Nothing is sent automatically. To keep a copy, use the mouse or keyboard in a window. Open **Preview local report**, review the JSON, choose **Save report…** and confirm. Select a folder without an existing `TeleOS-Compatibility.json`.

The report includes your OS family, CPU type, display and controller categories, build and test results. It leaves out saves, screenshots, paths and accounts. Read the [reporting guide](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/testing.md) before sharing.

For a bug, [search existing reports](https://github.com/someone-in-texas/TeleOS-Universal/issues) first. If you find a match, add the steps you tried. Otherwise, [open the compatibility form](https://github.com/someone-in-texas/TeleOS-Universal/issues/new?template=compatibility.yml) and describe what you expected and what happened. You can skip the attachment.

For a possible security or data loss problem, stop the test. Preserve your files and use the [private reporting instructions](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/SECURITY.md). Keep sensitive details out of public issues.
