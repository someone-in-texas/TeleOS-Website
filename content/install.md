## Install with Codex {#codex}

Open Codex **on the computer where you want to play**. Start a local chat and paste this prompt. It works on Mac, Windows and Linux.

```prompt
{{installPrompt}}
```

Already play TeleOS? Use [teleos.games/update-help](/update-help/) to update your existing copy and keep your library.

1. **Check this computer.** On macOS, choose [TeleOS for Mac](https://github.com/someone-in-texas/TeleOS-for-Mac). On a Windows PC or Linux desktop, choose [TeleOS Universal](https://github.com/someone-in-texas/TeleOS-Universal). If you already have a copy, keep the project and library together and follow its update instructions.
2. **Review the source.** Check the project address, revision, tools and destination with Codex. A source build runs with your account’s permissions.
3. **Verify the console.** On a fresh install, look for [Comet Run](/docs/updates/#install) on Home. Start a short race to check your controls.

When TeleOS opens, [console checks](/docs/updates/#check) are on by default for eligible desktops. Game and controller checks are optional and start off. You’ll be asked whether to enable them. Nothing installs automatically when TeleOS checks for updates.

Check your setup for [Mac](/install/mac/), [Windows PC](/install/windows/) or [Linux](/install/linux/).

Keep the project folder for future launches and updates. You only need the edition you chose. [Platform, the website and the Game Gallery](/open-source/#platform) are separate projects for contributors.

New to Terminal? [Set up Codex on your Mac](/docs/terminal/). Read the [agent guide](/agents/) or the [installation instructions on GitHub](https://github.com/someone-in-texas/TeleOS-Platform/blob/main/INSTALL.md). See the [Codex quickstart](https://developers.openai.com/codex/quickstart/) for help with Codex.

> **TeleOS Boot · Advanced setup**\
> With this source-only developer preview, you can try TeleOS in a virtual machine, start a spare PC from USB or build a dedicated console for your TV. [Explore the Boot guides](/developers/boot/).

## Windows and Linux {#universal}

> The same Codex prompt installs TeleOS on Mac, Windows and Linux.\
> [↑ Back to the install prompt](#codex)

**TeleOS Universal** is a **development preview** for Windows and Linux desktops on x64 and ARM64. You’ll run it from a project folder. Check [what’s been tested](/docs/compatibility/#universal) and the [target notes](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/targets.md) first. On Windows, use the native Windows desktop even if you usually work in WSL.

For help matching your processor to the right tools, see [Windows PowerShell setup](/install/windows/#processor) or [Linux desktop setup](/install/linux/#processor).

You’ll need **Git**, **Node.js** with npm (24 recommended, 22.12 minimum) and **Python 3.9 or later**. Use `py -3 --version` on Windows or `python3 --version` on Linux. An internet connection is needed for the initial dependencies and Electron download.

For a manual install, choose a new folder and review the [Universal setup instructions](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/agent-install-instructions.md). In PowerShell or a Linux terminal, get the source and check the revision.

```sh
git clone https://github.com/someone-in-texas/TeleOS-Universal.git
cd TeleOS-Universal
git remote -v
git rev-parse HEAD
```

Review the project and lockfile before installing. On a fresh checkout, run the two commands below. The first replaces any existing `node_modules`. The second opens a temporary console, checks the starter game and exits.

```sh
npm ci --ignore-scripts
npm run console:smoke
```

After a successful check, run `npm run console` from that folder. Choose **Comet Run → Quick Race** on Home. Press **Ctrl+Enter** to suspend, then choose the cover and press **Enter** to resume.

Try the [five-minute Compatibility Check](/docs/compatibility/#check) before connecting a TV or [setting up controllers](/docs/controllers/#support). If the console won’t launch, keep the sandbox enabled and [check your setup](/docs/troubleshooting/#universal).

### What comes with Universal? {#comet-run}

**Comet Run is included.** You can [start a race](/docs/getting-started/#race) offline after setup. You’ll also see the Home artwork, hear the menu music and find the [Game Gallery](/docs/shops/) in Discover. Other games are separate downloads.

You can play with the keyboard and mouse right away. The two bundled controller profiles describe button layouts. To use a physical gamepad, follow the [controller setup](/docs/controllers/#support). For downloads from GitHub, see [adding games](/docs/games/#local).

## Mac requirements {#requirements}

> The same Codex prompt installs TeleOS on Mac, Windows and Linux.\
> [↑ Back to the install prompt](#codex)

- A Mac running **macOS 14 Sonoma or later**.
- **Swift 6** from Xcode or Apple’s Command Line Tools, plus Git.
- An internet connection for the initial download. The included game plays offline.

[Find an existing Mac installation](/install/mac/#existing) before setting up a new copy. A keyboard or mouse is enough to start. You can pair gamepads later. The console build needs no paid developer account, Node packages or API key.

### Check your Mac {#check-your-mac}

In Terminal, check the first version is 14 or newer and that Swift reports version 6 or newer.

```sh
sw_vers -productVersion
xcode-select -p
xcrun swift --version
git --version
```

If the tools are missing, run `xcode-select --install` and finish Apple’s installation dialog. Recheck the versions before building.

## Other coding agents {#other-agents}

Claude Code and other coding agents with local file and terminal access can use the [same prompt](#codex). Ask the agent to work on the target computer and follow the instructions in the checkout. A remote cloud session cannot open an app on your desktop.

[[agent]]

## Mac setup with Git and Terminal {#terminal}

Use a new destination. Start by cloning the source and checking the address and commit.

```sh
git clone https://github.com/someone-in-texas/TeleOS-for-Mac.git "$HOME/Games/TeleOS" &&
  cd "$HOME/Games/TeleOS" &&
  git remote get-url origin &&
  git rev-parse HEAD
```

Review [Package.swift](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/Package.swift), the [build script](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/scripts/build.sh) and the [install script](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/scripts/install.sh). If you trust the source and the clone succeeded, run this from the new folder.

```sh
make install &&
  codesign --verify --strict "$HOME/Applications/TeleOS.app" &&
  open "$HOME/Applications/TeleOS.app"
```

The installer normally makes a Desktop shortcut when possible. Use `DESKTOP_SHORTCUT=0 make install` in place of `make install` to skip it. The build uses local ad hoc signing by default and does not notarize the app.

## Mac setup with curl {#curl}

This option downloads the [installer script](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/scripts/install-from-github.sh) into a temporary file and opens it in `less`. Review it before proceeding. Press **q** to leave the viewer and start the installer. It creates a new checkout at `~/Games/TeleOS`.

```sh
(
  set -euo pipefail
  file="$(mktemp -t teleos-install)"
  trap 'rm -f "$file"' EXIT
  curl --disable --proto '=https' -fsSL --max-redirs 0 \
    -H 'Accept: application/vnd.github.raw+json' \
    'https://api.github.com/repos/someone-in-texas/TeleOS-for-Mac/contents/scripts/install-from-github.sh?ref=main' \
    -o "$file"
  less "$file"
  /bin/bash "$file"
)
```

Review the commit link. Type **INSTALL** only if you’re ready to run that build. Press Return without typing anything to keep just the checkout.

## Verify and launch on Mac {#verify}

In Finder, choose **Go → Home → Applications** and open **TeleOS**. You can also check the signature, print the installed version and open it from Terminal.

```sh
app="$HOME/Applications/TeleOS.app"
codesign --verify --strict "$app" &&
  plutil -extract CFBundleShortVersionString raw "$app/Contents/Info.plist" &&
  open "$app"
```

![TeleOS Home with Comet Run selected](/assets/screens/home.webp)

Choose **Comet Run → Quick Race → Fly now**. Try **⌘H** to suspend and press it again to resume. [Learn the controls](/docs/controls/) or [set up your TV](/tv/).

## If installation stops {#troubleshooting}

An existing checkout, an older Swift toolchain or a running copy of TeleOS can stop installation. Save any active game and quit the app before rebuilding. Keep personal folders intact and [check the first error](/docs/troubleshooting/#build).
