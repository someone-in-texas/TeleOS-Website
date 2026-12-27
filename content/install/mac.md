## Start with TeleOS for Mac {#codex}

Open Codex on the Mac where you want to play. This is the same prompt for all three desktops. On macOS it selects the native app, which includes Comet Run.

```prompt
{{installPrompt}}
```

If Codex is new to you, [open Terminal and set up Codex](/docs/terminal/#install-codex). You can also [build with Git and Terminal](/install/#terminal).

## Find an existing copy {#existing}

In Finder, choose **Go → Home → Applications** and look for **TeleOS**. You might also have a shortcut on your Desktop. If the app is already there, open it and choose **TeleOS → About TeleOS** from the Mac menu bar. [Check the version](/docs/compatibility/#version) and use the [update guide](/docs/updates/) for that copy.

The usual project folder is `~/Games/TeleOS`. Keep it alongside the app. It can contain games and screenshots. If you see the folder but can’t find the app, show Codex that folder before creating another copy.

## Check your Mac {#tools}

Choose **Apple menu → About This Mac**. You need macOS 14 Sonoma or later, Git and Swift 6. These commands check what Terminal can find.

```sh
sw_vers -productVersion
xcode-select -p
xcrun swift --version
git --version
```

If a tool is missing, follow the [Command Line Tools instructions](/install/#check-your-mac). You can review the [Mac source](https://github.com/someone-in-texas/TeleOS-for-Mac) before building. A regular Mac setup needs just this project.

## Try the included game {#first-race}

Open **TeleOS** and choose **Comet Run → Quick Race → Fly now**. Press **⌘H** during a race. Your game should pause and the Home screen should appear. Press **⌘H** again to return to the same race.

If the app won’t open, [verify the local build](/install/#verify). For a second player, [connect a controller](/docs/controllers/). To play on a larger screen, [connect your TV](/tv/).

Setting up another computer? See [Windows PC](/install/windows/) or [Linux](/install/linux/).
