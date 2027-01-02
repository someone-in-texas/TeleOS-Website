## Play for free {#play}

TeleOS for Mac and the TeleOS Universal **development preview** for Windows and Linux are free. Both include Comet Run, two controller profiles and the Game Gallery catalog. [Play a race offline](/docs/getting-started/#race) after setup.

[Install TeleOS](/install/) · [Mac source](https://github.com/someone-in-texas/TeleOS-for-Mac) · [Universal source](https://github.com/someone-in-texas/TeleOS-Universal)

## Which project do I need? {#platform}

**Building a dedicated device?** [TeleOS Boot](/developers/boot/) starts a PC directly in TeleOS. Try the developer preview in a virtual machine, read the [Boot source](https://github.com/someone-in-texas/TeleOS-Boot) or learn about [making and selling your own device](/developers/boot/device/#selling).

**Playing or making a game?** Choose one console. Use [TeleOS for Mac](https://github.com/someone-in-texas/TeleOS-for-Mac) on macOS, or [TeleOS Universal](https://github.com/someone-in-texas/TeleOS-Universal) on a Windows PC or Linux desktop. Both run games from a cartridge folder. Keep your own game and its assets in a separate project.

[TeleOS Platform](https://github.com/someone-in-texas/TeleOS-Platform) is where console developers agree on how the two editions should behave. It holds compatibility tests and shared specifications for things like [Universal Saves](/developers/saves/). A game developer can read a specification online without installing Platform.

You can browse the [Game Gallery](/game-gallery/) in Discover and read these guides on the web. Neither repository is required on your computer. [Choose an edition and install](/install/).

## What is open source? {#license}

Read the MIT license for the code you use in [TeleOS for Mac](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/LICENSE), [TeleOS Universal](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/LICENSE) or [Platform](https://github.com/someone-in-texas/TeleOS-Platform/blob/main/LICENSE). Keep the copyright and permission notice with copies or substantial portions. Universal also includes [notices for the runtime and other components](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/NOTICE).

The logo, screenshots, artwork, audio and video have [separate media terms](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/NOTICE). Keep the notice with permitted redistributions. Check the terms for any other game, controller profile or artwork you include.

## Sell your own game {#commercial}

All official TeleOS games are free. We encourage independent developers to [open a shop](/developers/shops/) and decide how to fund their games. Try [a free demo and a paid edition](/developers/shops/#selling), or choose your own way to sell and distribute your work. Your original game can stay private. TeleOS takes no share of sales and requires no project approval. A convenient distribution format is a ZIP containing a root `cartridge.xml` and the playable files.

[Packaging and updates](/developers/publishing/) · [Commercial use guidance](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/COMMERCIAL-USE.md)

## Get involved {#contribute}

Build a small game, share a controller profile or [open your own shop](/developers/shops/). You can give players one GitHub address for a whole collection.

To help test or build the console itself, start with the [contributor guide](/agents/#console). You can try a separate test game for controller input and resume without touching your usual games.

For an ordinary bug in [TeleOS for Mac](https://github.com/someone-in-texas/TeleOS-for-Mac/issues) or [TeleOS Universal](https://github.com/someone-in-texas/TeleOS-Universal/issues), include the TeleOS version and build, operating system, exact steps, what you expected and what happened. Remove personal details. On Universal, you can [check your computer privately](/docs/compatibility/#check) first. Keep sensitive reports and save files out of public issues.

For Universal, read its [contributor instructions](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/AGENTS.md). For Mac, read its [contributor instructions](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/AGENTS.md) and [test guide](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/TESTING.md). You can make personal games, profiles and shops with contributor mode off.

## Release notes {#releases}

[TeleOS for Mac 3.0.4, build 32](https://github.com/someone-in-texas/TeleOS-for-Mac/releases/tag/v3.0.4) and the [TeleOS Universal 3.0.4, build 102 · development preview](https://github.com/someone-in-texas/TeleOS-Universal/releases/tag/v3.0.4) let you [choose which updates to check for](/docs/updates/#check). Eligible desktop copies check for TeleOS releases by default. Checks for games and controllers start off. Keep your existing choices or change them in Settings. Checks never install updates.

Both include Game Gallery 1.2.12 and [Comet Run 5.1.0](https://github.com/someone-in-texas/Comet-Run-for-TeleOS/releases/tag/v5.1.0) for offline setup. For an existing library, [review game updates separately](/docs/updates/#install). See [update help](/update-help/) before replacing a console.

[TeleOS for Mac 3.0.3, build 31](https://github.com/someone-in-texas/TeleOS-for-Mac/releases/tag/v3.0.3) includes Game Gallery 1.2.8. When a game moves, you can [review the new source](/docs/shops/#source-change) and keep browsing. On the first shelf, press **Up** for Wishlist and Refresh. The [TeleOS Developer Log](/docs/controls/#settings) in Help & About lists the changes.

The [TeleOS Universal development preview](https://github.com/someone-in-texas/TeleOS-Universal) runs from source on Windows and Linux. Check [desktop coverage and known limits](/docs/compatibility/#universal) before you install. [TeleOS Platform](https://github.com/someone-in-texas/TeleOS-Platform) hosts the shared specifications and tests. Players only need their console edition.

[TeleOS Boot 3.0.3, build 7](/developers/boot/) is a source-only developer preview for x86-64 UEFI systems. Moving from build 6 requires a [new image and a separate copy of your test library](/developers/boot/updates/#from-6).

[TeleOS for Mac 3.0.2, build 29](https://github.com/someone-in-texas/TeleOS-for-Mac/releases/tag/v3.0.2) adds [Power in full screen](/tv/#power-off) and clearer [Play Stats controls](/docs/saves/#calendar). Closing the window or choosing Quit also runs the shutdown sequence. Game Gallery 1.2.3 includes four updates that let you [review older saves](/docs/saves/#move). Developers can [declare their own save sources](/developers/saves/#migration) and give a coding agent an [optional playtest](/developers/testing/#agent).

[TeleOS for Mac 3.0.1, build 27](https://github.com/someone-in-texas/TeleOS-for-Mac/releases/tag/v3.0.1) moved [Comet Run 5.0.0](https://github.com/someone-in-texas/Comet-Run-for-TeleOS/releases/tag/v5.0.0) into the player’s library so it can [update independently](/docs/updates/#install). It also introduced automatic first imports for supported games.

[TeleOS for Mac 3.0.0, build 21](https://github.com/someone-in-texas/TeleOS-for-Mac/releases/tag/v3.0.0) added a new [Settings menu](/docs/controls/#settings), [Universal Saves](/docs/saves/) and storage details for games and screenshots. Comet Run 4.1.0 came with six portable pilots. [Watch the 3.0 trailer](/overview/release/).

[TeleOS for Mac 2.1.0, build 20](https://github.com/someone-in-texas/TeleOS-for-Mac/releases/tag/v2.1.0) added [controller installs and updates](/docs/shops/#install) in Discover. Supported controllers also give a subtle tap when browsing. [Learn about menu haptics](/docs/controllers/#battery).

All games in the official [TeleOS Game Gallery](/game-gallery/) are free to play. Each project sets its own license for code and media.

[TeleOS 1.9.1](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/releases/v1.9.1.md) includes Comet Run 4.0.1 with a new view of the ship and clearer gate passes. Existing pilot files, checkpoints and ghosts carry over. The 1.9 series also introduces [offline shop validation](/developers/shops/).

Check **Settings → Help & About → TeleOS Developer Log** on your Mac for notes matching the installed build. See the [2.0.0 release on GitHub](https://github.com/someone-in-texas/TeleOS-for-Mac/releases/tag/v2.0.0), or jump to [Discover in the walkthrough](/overview/#chapter-discover).

[Mac releases](https://github.com/someone-in-texas/TeleOS-for-Mac/releases) · [Universal preview releases](https://github.com/someone-in-texas/TeleOS-Universal/releases) · [Website media and credits](/NOTICE.txt)
