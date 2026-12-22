[[agent]]

An installation request for **teleos.games** or **www.teleos.games** refers to [TeleOS for Mac](https://github.com/someone-in-texas/TeleOS-for-Mac). Start with the [Mac project's agent installation instructions](https://raw.githubusercontent.com/someone-in-texas/TeleOS-for-Mac/main/docs/agent-install-instructions.md). Work locally on the intended Mac. Check for an existing copy first.

## Choose your task {#tasks}

Read the [checkout’s AGENTS.md](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/AGENTS.md) and any instructions in the game, profile or shop you’re working on. Check the local version and source before using commands from this guide.

| Task | Read first |
| --- | --- |
| Install on a Mac | [Install walkthrough](/install/index.md) and [agent installation steps](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/agent-install-instructions.md) |
| Play on a TV | [Display and controller setup](/tv/index.md) |
| Make a game | [Game walkthrough](/make-games/index.md) and [project game instructions](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/agent-game-instructions.md) |
| Wrap a web game | [Cartridge format](/cartridge-spec/index.md) and [authoritative spec](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/CARTRIDGE-SPEC.md) |
| Add controller support | [Game input](/developers/input/index.md) and [controller profiles](/developers/controllers/index.md) |
| Browse shops in Discover | [Play Games](/play-games/index.md) and [Shops player guide](/docs/shops/index.md) |
| Create or validate a shop | [Shop guide](/developers/shops/index.md) and [shop specification](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/SHOP-SPEC.md) |
| Update or recover | [Update guide](/docs/updates/index.md) and [source and recovery notes](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/UPDATES.md) |

## Install with Codex {#install}

For a first installation, the user can start a local Codex session on their Mac with this prompt. Claude Code and other local agents can follow the same steps.

```prompt
{{installPrompt}}
```

- Check for macOS 14 or later, Swift 6, Git and a free destination. Check for an existing app, a linked library or a running game. Reuse the original checkout for updates.
- Show the source URL and commit. Review `Package.swift` and the build and install scripts. Explain that the build runs as the Mac user. Resolve unfamiliar sources and existing files with the user before building.
- For a trusted new checkout, run `make install` from its root. Verify `codesign --verify --strict "$HOME/Applications/TeleOS.app"`, compare the installed version to `Resources/Info.plist` and open the app. Check for Comet Run on Home when a display is available.
- Keep the checkout. Report the version, app location and where the personal library lives. Do not start a game in the player’s save or change settings without their request.

## Create or edit a game {#games}

Start with the player’s idea. Ask about the first action, how many players will join and what ends a round. Work toward a playable slice, let the player try it, then make one change at a time.

```prompt
{{gamePrompt}}
```

1. For a new game, select a fresh folder under `MyCartridges/` and a unique stable ID. For an edit, identify the exact existing game and preserve its changes.
2. Verify the resolved folder and Git root. Keep the game’s own history, assets, dependencies and test output inside its project. Leave console code, bundled examples, unrelated games and personal data intact. Game development does not need contributor mode.
3. Provide a UTF-8 `cartridge.xml` and a browser-ready HTML entry. Keep local files relative. The default network policy is offline. The console runs no cartridge build commands.
4. Test keyboard and pointer controls, then gamepads when available. Check a small window, TV layout, Home, resume and save recovery. Close the old game and refresh the library to test a rebuild.
5. Report what changed, what you tested and what still requires hardware. Ask separately before installing optional tools or publishing anything.

## Create or edit a shop {#shops}

Keep each shop in its own Git repository under `MyShops/Projects/`. Use a fresh folder and ID for a new project. Verify the selected folder and Git root before editing. Put `TeleOS-Shop.xml` at the root and run the installed app’s [offline validator](/developers/shops/#validate) on that folder. Leave remote listings unchecked during validation.

Ask separately before publishing. Players can add a published shop through **Discover → Manage Shops → Add Shop**. Developers can also look for independent shops that accept submissions. The official Game Gallery currently features only games made by the TeleOS development team.

## Preserve the library {#library}

- A cartridge ID owns the game’s persistent WebKit store and history. Keep it stable across updates. Browser and console saves are separate.
- Personal games, profiles and photos belong in `MyCartridges/`, `MyControllers/` and `MyPhotos/`. In a local build these are in the linked checkout. Portable builds use `~/Games/TeleOS/`.
- Preserve the player’s shop subscriptions, trust choices, individual approvals and wishlist. Leave changes to shop permissions and native update approvals to the player.
- Review origin and working tree before an update. Avoid resets, overwrites and deleting local changes. Never put credentials in prompts, logs or repository URLs.

## Find more Markdown {#markdown}

[llms.txt](/llms.txt) lists the guides. [llms-full.txt](/llms-full.txt) contains the combined reference. Each guide has a **Read as Markdown** link and stable sections in the HTML version. To point someone directly to a task, use a section URL like [making a change and testing it](/make-games/#iterate).

For the full reference, see [controller mappings](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/CONTROLLER-SPEC.md), [testing](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/TESTING.md) and [media terms](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/NOTICE).
