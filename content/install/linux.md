## Start in a graphical session {#codex}

Open Codex from the Linux desktop where you’ll play. The same prompt works on all three platforms. It chooses the **TeleOS Universal source preview** on Linux.

```prompt
{{installPrompt}}
```

A remote terminal can report the processor of a different computer. Use a terminal inside the desktop session that will display the game. For a Windows PC with WSL, follow [Windows setup](/install/windows/) on the Windows side.

## Check your distribution and CPU {#processor}

Use these commands to identify your system and compare it with the [Universal preview targets](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/targets.md). The Linux preview targets x64 and ARM64. Check the [desktop and sandbox notes](#check) for your distribution.

```sh
cat /etc/os-release
uname -m
node -p "process.platform + ' ' + process.arch"
node --version
npm --version
git --version
python3 --version
```

| Linux reports | Native Node.js should report |
| --- | --- |
| `x86_64` | `linux x64` |
| `aarch64` | `linux arm64` |

Use a matching Node.js installation (24 recommended, 22.12 minimum), npm, Git and Python 3.9 or later. If you switch operating systems, install dependencies in a fresh checkout for that system. Keep your original library in place.

## Test the desktop before playing {#check}

Use your existing Universal folder if you have one. For a first install, [get the source and install the locked dependencies](/install/#universal). The first launch needs a runtime download. Run the check as your regular desktop user.

```sh
npm run console:smoke
```

Look for a successful exit and the `TELEOS_CONSOLE` report. If a window or graphics check fails, review the display session and graphics driver before trying again.

> **Ubuntu 24.04** can block the sandbox at startup. Stop if you see a sandbox error. Leave the system protections and your existing library intact. [Check the Linux test results](/docs/compatibility/#universal) before continuing.

## Launch and resume a game {#play}

Run `npm run console` from the project folder. Look for the covers on Home, open **Signal Bench** and press **Enter** twice. When you see **Pulse 2**, press **Ctrl+Enter**. Select the suspended game and press **Enter** to return, then press **Enter** again for **Pulse 3**.

If your screen reader announces only the window, quit TeleOS and try the [screen reader option](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/agent-install-instructions.md#play-together).

```sh
npm run console -- --screen-reader
```

Try [Compatibility Check](/docs/compatibility/#check) to test your display, sound or controller. Use **Power Off TeleOS** to quit. Keep your project folder, including its private `.local` directory, for your next session.

[Add Comet Run](/install/#comet-run) · [Set up Windows](/install/windows/) · [Set up Mac](/install/mac/)
