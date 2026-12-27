## Choose the Windows desktop {#codex}

Open Codex on your Windows PC. Use the same prompt as on Mac or Linux. It selects the **TeleOS Universal source preview** for Windows.

```prompt
{{installPrompt}}
```

If you usually work in Windows Subsystem for Linux (WSL), switch to a **Windows PowerShell** session for this setup. Keep the project and its tools on the Windows side. An existing Linux checkout may have dependencies built for a different operating system.

## Check Windows and your processor {#processor}

Open **Settings → System → About**. Look at **System type** to see whether the PC has an x64 or ARM64 processor. The [current preview targets](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/targets.md) include Windows 11 on both processors. Check those notes before choosing a build.

Run the following in PowerShell. Use native Node.js 24 if available (minimum 22.12), npm, Git and Python 3.9 or later.

```powershell
node -p "process.platform + ' ' + process.arch"
node --version
npm --version
git --version
py -3 --version
```

Expect `win32 x64` or `win32 arm64`. The first word is Node’s name for Windows on both processors. If you see `linux`, check which terminal you opened. If an ARM64 PC reports `x64`, check which Node installation PowerShell found with `Get-Command node`.

## Try a temporary library {#check}

Already have TeleOS Universal? Open PowerShell in that project folder. Keep its `.local` directory private. For a first install, [get the Universal source and review its dependencies](/install/#universal) in a new folder. The first run downloads the desktop runtime.

Once the dependencies are present, run the check in the project folder.

```powershell
npm run console:smoke
```

Look for a `TELEOS_CONSOLE` report and a successful exit. If the check stops, review the error and your processor and tool versions before opening your library. Keep the desktop sandbox enabled.

## Play on your PC {#play}

Run `npm run console` in the same PowerShell window. Select **Signal Bench**, press **Enter** twice and look for **Pulse 2**. Press **Ctrl+Enter** to return Home. Select the suspended game and press **Enter** to resume. Press it once more for **Pulse 3**.

Try [Compatibility Check](/docs/compatibility/#check) to test your display, sound or controller. Full gamepad and power checks are [still open on Windows](/docs/compatibility/#universal). Use **Power Off TeleOS** to quit. To play again, return to the same folder and run `npm run console`. You can [add Comet Run](/install/#comet-run) later.

Setting up another computer? See [Mac](/install/mac/) or [Linux](/install/linux/).
