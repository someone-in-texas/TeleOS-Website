## What makes a cartridge? {#files}

A cartridge is a folder containing a UTF-8 file named **cartridge.xml** and a browser-ready game. TeleOS reads local files in WebKit on Mac or Chromium in Universal. You can add the folder to your library without changing the console.

The smallest working layout has two files. The [first cartridge tutorial](/developers/first-cartridge/) includes a complete HTML entry.

```text
Cloudwalk/
  cartridge.xml
  index.html
```

```xml
<?xml version="1.0" encoding="UTF-8"?>
<cartridge schema="1" id="studio.cloudwalk">
  <title>Cloudwalk</title>
  <runtime type="web"/>
</cartridge>
```

## Manifest builder {#builder}

Choose a title, a unique ID and the folder that holds your built `index.html`. Save the generated `cartridge.xml` at the top of your project. This generates the manifest only. Your game supplies the HTML and handles the players you declare.

[[manifest]]

## A complete example {#example}

For an existing web project, keep build output in its own public directory. An icon path starts beside the manifest. Both the entry and log start inside the runtime root.

```text
Cloudwalk/
  cartridge.xml
  cover.jpg
  dist/
    index.html
    updates.html
    assets/
      game.js
```

```xml
<?xml version="1.0" encoding="UTF-8"?>
<cartridge schema="1" id="studio.cloudwalk">
  <title>Cloudwalk</title>
  <developer>Cloud Studio</developer>
  <version>1.0.0</version>
  <updatePolicy>version</updatePolicy>
  <updated>2026-12-16</updated>
  <genre>Adventure</genre>
  <players min="1" max="4"/>
  <description>Find the floating gardens together.</description>
  <controls>Move with the left stick. Press A to jump.</controls>
  <runtime type="web" root="dist" entry="index.html"
           viewportWidth="1440" network="offline" suspension="managed"/>
  <input gamepads="standard"/>
  <developerLog src="updates.html"/>
  <icon src="cover.jpg"/>
</cartridge>
```

## Identity and fields {#fields}

Use schema **1**. The manifest limit is **8 MiB** including embedded art. Use each optional field at most once. Escape XML characters, for example `&amp;` for an ampersand. DTDs and entity declarations are rejected.

| Field | Rules |
| --- | --- |
| `cartridge@id` | Required. Stable ID up to 120 characters. Each dot-separated part has 1–63 characters, starts with a lowercase ASCII letter and contains only lowercase letters, digits and interior hyphens. |
| `title` | Required. Up to 80 characters. Shown on Home. |
| `runtime` | Required. Use `type="web"`. |
| `developer`, `genre`, `version` | Display text up to 100, 40 and 32 characters respectively. |
| `updated` | A calendar date in `YYYY-MM-DD` format. |
| `players` | Inclusive `min` and `max` from 1 to 4. Each defaults to 1. The game manages joining within this range. |
| `description`, `controls` | Up to 480 and 360 characters respectively. Keep these readable from the couch. |
| `repository` | Optional HTTPS GitHub repository for updates to a shared folder. A Git checkout uses its own origin. |
| `updatePolicy` | Optional alert rule for an independent game. Use `version`, `release` or `commit` in lowercase. [Choose a policy](/developers/publishing/#policies). |
| `minimumTeleOSVersion` | Optional [minimum console version](/developers/shops/#compatibility) for this build. Use a numeric version such as `2.0.0`. |
| `portableSaves` | Recommended for durable progress. Choose independent files or one shared book and include a local JSON validator. [Declare Universal Saves](/developers/saves/#manifest). |
| `shopListing` | Optional details for a [shop catalog](/developers/shops/#listing), including an icon, screenshots and requirements. |

Starting in TeleOS 3.0.2, a game with Universal Saves can include `teleos-save-migration.json` in its runtime root to declare [older save keys and limits](/developers/saves/#migration).

The ID connects saved data, history and recency. Keep it fixed through renames, moves and updates. Each library can have only one game with that ID.

## Save progress across editions {#saves}

**Use [Universal Saves](/developers/saves/) by default for persistent progress.** A round that starts fresh every time can omit it. For a campaign, high score or unlock, declare [`portableSaves` and a local validator](/developers/saves/#manifest), then read and write through [API 1](/developers/saves/#code). Keep device preferences on the computer.

When updating a game, preserve the cartridge ID and every supported save version. [Plan an upgrade](/developers/saves/#versions) that leaves the original data recoverable. Test a [round trip](/developers/saves/#test) with disposable files, including an older file and a cancelled import.

## Runtime and paths {#runtime}

| Runtime attribute | Default | Accepted values |
| --- | --- | --- |
| `root` | `.` | A relative folder under the manifest directory. |
| `entry` | `index.html` | An existing .html or .htm file inside the runtime root. |
| `viewportWidth` | Omitted | 640–3840 CSS pixels. Sets the reference width for TV scaling. |
| `network` | `offline` | Local, blob and data resources. Choose `https` to also allow HTTPS and secure WebSockets under the host’s networking rules. |
| `suspension` | `managed` | Use `cooperative` only when the game handles scheduling and pause itself. |

Use plain relative names and forward slashes. No traversal, absolute paths, empty components, URL escaping or links outside the folder. Keep credentials, private notes and repository internals outside the runtime root.

The example launches at `teleos://studio.cloudwalk/index.html`. TeleOS handles local GET and HEAD requests, including single byte ranges. It serves built assets such as JavaScript modules, CSS, images, audio, WebAssembly and GLB files. Build before distributing. A backend or a localhost development server won’t come with the cartridge.

## Covers and developer logs {#media}

Use **one** cover source. A file path is relative to `cartridge.xml`. For an embedded image, use `<icon encoding="base64">` with raw base64 text. PNG, JPEG and WebP are supported up to 5 MiB decoded and 4096 pixels per side. A square 1024–1536 px cover works well. Without a cover, Home draws the title.

A `developerLog` points to a different local HTML file under the runtime root. The reader runs in a temporary store without the game’s bridge or saves. It does not add play time. [Write a release log](/developers/publishing/#log).

![Comet Run’s developer log displayed in the console](/assets/screens/developer-log.webp)

## Input and lifecycle {#bridge}

Use `<input gamepads="standard"/>` for standard button positions. `horipad-native` is a special raw profile for games written for that device. Read player slots each frame. Keep keyboard and pointer input available.

The optional `window.TeleOS` bridge exposes the cartridge ID, player limits, Home, Controllers and lifecycle events. Your game can use feature detection to run in a browser too.

[Gamepad input](/developers/input/) · [Suspension and saves](/developers/lifecycle/) · [Release checklist](/developers/testing/#release)

## Full specification {#source}

This guide covers the common schema 1 workflow. The [canonical cartridge spec](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/CARTRIDGE-SPEC.md) includes advanced log source maps, optional selectors, rumble detail and update detection. Compare the [playable Comet Run manifest](https://github.com/someone-in-texas/Comet-Run-for-TeleOS/blob/main/cartridge.xml) with [Lantern Isles](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/Examples/LanternIsles/cartridge.xml), an example of an embedded cover.
