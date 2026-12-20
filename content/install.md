## Install with Codex {#codex}

Open **Codex on the Mac where you want to play**. Start a local chat in a folder where you can create a new project. Copy this prompt, paste it into the chat and send it.

```prompt
{{installPrompt}}
```

1. **Choose a new folder.** A good starting point is `~/Games/TeleOS` if it’s available. Already have TeleOS? [Update the existing copy](/docs/updates/).
2. **Review the source.** Codex should show you the [Mac repository](https://github.com/someone-in-texas/TeleOS-for-Mac), the revision and the scripts it will run. A source build runs with your Mac account’s permissions.
3. **Build and open.** After you approve the source, Codex can build the app, check the local signature and open TeleOS. Look for Comet Run on Home.

Keep the project folder. Your installed app uses it for updates, personal games, controller profiles and photos.

New to Terminal? [Set up Codex from scratch on your Mac](/docs/terminal/).

[Codex quickstart](https://developers.openai.com/codex/quickstart/) · [Read the install guide for agents](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/agent-install-instructions.md)

## What you need {#requirements}

- A Mac running **macOS 14 Sonoma or later**.
- **Swift 6** from Xcode or Apple’s Command Line Tools, plus Git.
- An internet connection for the initial download. The included game plays offline.

A keyboard or mouse is enough to start. You can pair gamepads later. The console build needs no paid developer account, Node packages or API key.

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

Claude Code and other coding agents with local file and terminal access can use the [same prompt](#codex). Ask the agent to work on your Mac and follow the instructions in the checkout. A remote cloud session cannot open an app on your desktop.

[[agent]]

## Install with Git and Terminal {#terminal}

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

## Install with curl {#curl}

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

## Verify and launch {#verify}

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
