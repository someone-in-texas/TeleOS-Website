[[agent]]

For **teleos.games** or **www.teleos.games**, identify the computer where the player wants to play. Check for an existing installation before cloning. Work locally on the target desktop.

- **macOS** uses [TeleOS for Mac](https://github.com/someone-in-texas/TeleOS-for-Mac) and its [installation guide](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/agent-install-instructions.md).
- **Windows or Linux** uses the [TeleOS Universal](https://github.com/someone-in-texas/TeleOS-Universal) development preview and its [installation guide](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/agent-install-instructions.md).

Verify the target OS, CPU and intended edition. A remote shell or WSL can report a different system from the player's desktop. On Mac, choose Universal only for explicit testing. Playing or making games needs one edition. Leave [Platform](/open-source/#platform), the website, Gallery source and other editions out of the installation.

## Choose your task {#tasks}

Read the selected checkout’s `AGENTS.md` and any instructions in the game, profile or shop you’re working on. Check the local version and source before using commands from this guide.

| Task | Read first |
| --- | --- |
| Install on a Mac | [Install walkthrough](/install/index.md) and [agent installation steps](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/agent-install-instructions.md) |
| Install on a Windows PC or Linux | [Universal setup](/install/#universal) and [target notes](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/targets.md) |
| Save game progress | [Universal Saves for developers](/developers/saves/index.md) and the [player guide](/docs/saves/index.md) |
| Play on a TV | [Display and controller setup](/tv/index.md) |
| Make or update a game | [Game walkthrough](/make-games/index.md) and [Mac instructions](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/agent-game-instructions.md) or [Universal authoring](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/authoring.md) |
| Wrap a web game | [Cartridge format](/cartridge-spec/index.md) and [authoritative spec](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/CARTRIDGE-SPEC.md) |
| Add controller support | [Game input](/developers/input/index.md) and [controller profiles](/developers/controllers/index.md) |
| Browse shops in Discover | [Play Games](/play-games/index.md) and [Shops player guide](/docs/shops/index.md) |
| Contribute to a console or Platform | [Contributor instructions](#console) |
| Create or validate a shop | [Shop guide](/developers/shops/index.md) and [shop specification](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/SHOP-SPEC.md) |
| Update or recover | [teleos.games/update-help](/update-help/) for the player prompt and edition-specific checks, [Update guide](/docs/updates/index.md) and [source and recovery notes](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/UPDATES.md) |
| Help with TeleOS Boot | [Boot checklist for agents](#boot) and [developer preview guide](/developers/boot/index.md) |

## Install with Codex {#install}

For a first installation, the user can start a local Codex session on their computer with this prompt. Claude Code and other local agents can follow the same steps.

```prompt
{{installPrompt}}
```

On a fresh TeleOS installation, both editions put [Comet Run](/docs/updates/#install) in `MyCartridges/`. If a player removed it, respect that choice on updates. [Reinstall it from the Game Gallery](/docs/troubleshooting/#missing) only on request.

Before opening a desktop installation, explain the [two update settings](/docs/updates/#check). Eligible copies check GitHub for TeleOS updates by default. Game and controller checks start off. Let the player answer the prompt and review sources. Preserve earlier choices. Checks grant no authority to install software.

### On Windows or Linux {#universal}

Use native tools, a graphical desktop and the matching x64 or ARM64 architecture. Check Node.js with npm, Python and Git against the selected project’s requirements. Review the source, revision and lockfile. On a trusted fresh checkout, follow [the setup steps](/install/#universal). Reuse matching dependencies when appropriate. If the isolated console check fails, stop before opening the player’s profile. Keep the sandbox enabled, including on Ubuntu 24.04.

Check for Comet Run on Home. Verify suspend and resume with a Quick Race in an isolated library. The Game Gallery catalog, Home artwork and menu music come with the console. Leave the player’s saves alone. Start with keyboard and mouse, ask before adding controller support or other tools and record the launch command.

Offer the [local Compatibility Check](/docs/compatibility/#check) if the player wants to test the desktop. Let them decide whether to keep the report. Never submit it on their behalf without explicit permission.

### On macOS {#mac}

- Check for macOS 14 or later, Swift 6, Git and a free destination. Check for an existing app, a linked library or a running game. Reuse the original checkout for updates.
- Show the source URL and commit. Review `Package.swift` and the build and install scripts. Explain that the build runs as the Mac user. Resolve unfamiliar sources and existing files with the user before building.
- For a trusted new checkout, run `make install` from its root. Verify `codesign --verify --strict "$HOME/Applications/TeleOS.app"`, compare the installed version to `Resources/Info.plist` and open the app. Check for Comet Run on Home when a display is available.
- Keep the checkout. Report the version, app location and where the personal library lives. Do not start a game in the player’s save or change settings without their request.

## Create or edit a game {#games}

Start with the player’s idea. Ask about the first action, how many players will join and what ends a round. Work toward a playable slice, let the player try it, then make one change at a time.

```prompt
{{gamePrompt}}
```

**Use [Universal Saves](/developers/saves/) by default for durable progress.** Choose independent files or one shared book, keep device preferences local and preserve existing data on upgrades. Test with synthetic profiles. Review the contents of personal data exports with the player.

**Updating a game?** Check its ID, existing API, file schema and local storage first. Keep old files readable. For games with local progress, propose [adopting Universal Saves](/developers/saves/#versions) as a separate change if it goes beyond the request. Test a copy, cancellation and recovery before offering a migration. Never silently replace or delete an older save.

1. For a new game, choose a unique, stable ID and a [new project folder](/developers/first-cartridge/#folder) under `MyCartridges/`. Use the linked checkout on Mac. For Universal, use a separate workspace outside the console and installed library. For an edit, identify the exact project and preserve the author’s changes.
2. Verify the resolved folder and Git root. Keep the game’s own history, assets, dependencies and test output inside its project. Leave console code, bundled examples, unrelated games and personal data intact. Game development does not need contributor mode.
3. Provide a UTF-8 `cartridge.xml` and a browser-ready HTML entry. Keep local files relative. The default network policy is offline. The console runs no cartridge build commands.
4. Offer the [optional game testing guide](/developers/testing/#agent). For quick iterations, check the change and a nearby case. Include visible controller neighbors and held buttons across prompts when relevant. For a full playtest, include keyboard, pointer, gamepad, small window, TV layout, Home, resume and save recovery. Close the old game and refresh the library to test a rebuild.
5. Report what changed, what you tested and what still requires hardware. Ask separately before installing optional tools or publishing anything.

## Create or edit a shop {#shops}

Keep each shop in its own Git repository under `MyShops/Projects/`. Use a fresh folder and ID for a new project. Verify the selected folder and Git root before editing. Put `TeleOS-Shop.xml` at the root and run the installed app’s [offline validator](/developers/shops/#validate) on that folder. Leave remote listings unchecked during validation.

Ask separately before publishing. Players can add a published shop through **Discover → Manage Shops → Add Shop**. Developers can also look for independent shops that accept submissions. The official Game Gallery currently features only games made by the TeleOS development team.

## Preserve the library {#library}

- A stable cartridge ID connects the game’s private storage, managed saves and history on that console. Keep it stable across updates. Browser and console saves are separate.
- On Mac, personal games, profiles and photos belong in `MyCartridges/`, `MyControllers/` and `MyPhotos/`. In a local build these are in the linked checkout. Portable builds use `~/Games/TeleOS/`.
- In a Universal source checkout, keep `.local/console-v1/` private. Follow its [storage notes](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/console.md#data-and-limits) before moving or updating anything.
- Preserve the player’s shop subscriptions, trust choices, individual approvals and wishlist. Leave changes to shop permissions and native update approvals to the player.
- Review origin and working tree before an update. Avoid resets, overwrites and deleting local changes. Never put credentials in prompts, logs or repository URLs.

## Help with TeleOS Boot {#boot}

Use the [TeleOS Boot developer preview](/developers/boot/) when someone asks to start TeleOS from a bootable image. Identify whether they’re trying a VM, building a dedicated device or recovering an existing setup. Read the [Boot instructions](https://github.com/someone-in-texas/TeleOS-Boot/blob/main/AGENTS.md) and leave desktop installations and libraries in place.

- **First launch.** This release is source-only. Follow the [VM guide](/developers/boot/vm/) to build an ISO. Verify its checksum and start an empty x86-64 UEFI VM offline with no host drives attached. Explain that **Try TeleOS** clears progress at shutdown. Check Home, launch Comet Run and shut down from Boot.
- **Dedicated device.** Follow the [hardware guide](/developers/boot/device/) after the VM check. Leave firmware settings alone. Before writing a USB drive, identify its model and capacity, explain that the entire drive will be erased and get explicit approval for that drive.
- **Updates or recovery.** Record the running console build, ISO build and storage mode. [Copy a portable test volume](/developers/boot/updates/#portable) with the VM powered off. If a console update caused the issue, try [Use ISO version](/developers/boot/updates/#rollback) before replacing the image. Keep the original ISO and data copy.

## Contribute to a console or Platform {#console}

When someone wants to help develop TeleOS itself, follow the [console contribution guide](https://github.com/someone-in-texas/TeleOS-Platform/blob/main/docs/agent-console-development.md). Use a separate source checkout and a disposable library. Check the project’s own instructions before changing anything.

- For **Mac**, read the [Mac working agreement](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/AGENTS.md) and confirm contributor access in that copy.
- For **Windows or Linux**, offer [Compatibility Check](/docs/compatibility/#check) first. For code changes, read the [Universal working agreement](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/AGENTS.md), confirm contributor access in that copy and follow the [Universal contributor guide](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/agent-console-development.md).
- For **Platform**, use the [shared contracts](https://github.com/someone-in-texas/TeleOS-Platform). Work only in the requested project. Offer general capabilities to cartridges. Keep game-specific storage keys, decoders and rules with the game. A list of bundled packages belongs in setup.

If they want to test controls or Home and resume, offer to set up **Signal Bench** in a disposable copy. Explain any extra tools first and wait for agreement. Leave the player’s installation, library and contributor settings intact. Skip this setup when installing TeleOS to play or creating a game.

## Find more Markdown {#markdown}

[llms.txt](/llms.txt) lists the guides. [llms-full.txt](/llms-full.txt) contains the combined reference. Each guide has a **Read as Markdown** link and stable sections in the HTML version. To point someone directly to a task, use a section URL like [making a change and testing it](/make-games/#iterate).

For the full reference, see [controller mappings](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/CONTROLLER-SPEC.md), [testing](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/TESTING.md) and [media terms](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/NOTICE).
