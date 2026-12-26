## Run from disk {#runtime}

Each game opens in WebKit on Mac or Chromium in TeleOS Universal. The game’s HTML, scripts, images and other assets load under a `teleos://` URL with the cartridge ID as its host. Bundle dependencies and test without a development server. Keep local links inside the runtime root.

Offline is the default. A game that requires HTTPS or secure WebSockets can request `network="https"`, subject to browser rules. Embedded frames, plug-ins, form submissions and external navigation are blocked.

## Detect the bridge {#bridge}

The main game document receives an optional `window.TeleOS` object at document start. You can run the same game in a browser by checking for it before use.

| Member | Use |
| --- | --- |
| `version`, `id` | Bridge version 1 and the stable cartridge ID |
| `maxPlayers`, `playerCount` | Declared maximum and currently eligible seats |
| `setPlayerCount(n)` | Narrow or restore the input limit |
| `pollGamepads()` | Read the current slots with short-tap buffering |
| `getRumbleCapabilities(index)` | Query a visible player’s haptics |
| `saves` | Optional [Universal Saves API](/developers/saves/#api) for games with a compatible declaration |
| `suspended`, `fullscreen` | Inspect current console state |
| `home()`, `showControllers()` | Return Home or suspend and open Controllers |

## Suspend and resume {#suspension}

**Managed** suspension is the default. It pauses main-window animation frames, function timers, running document animations and the game’s performance clock. **Cooperative** suspension leaves timing to the game. Specify `suspension="cooperative"` when your engine needs its own scheduling.

In either mode, handle independent workers, outstanding promises, wall-clock time and network operations yourself. Pause background work, clear held inputs and reset frame deltas on resume. The example handles input and timing. For managed saves, register the [synchronous checkpoint provider](/developers/saves/#code) during startup. The console can freeze new writes before notifying your game.

```js
window.addEventListener('teleos:suspend', () => {
  heldKeys.clear()
})
window.addEventListener('teleos:resume', () => {
  lastFrame = undefined
})
```

Home keeps one game in memory. Closing sends a close event and a non-persisted `pagehide` when the renderer can respond. Save during play as well.

## Persist a score {#saves}

For durable progress, use [Universal Saves](/developers/saves/). The [Moon Counter example](/developers/saves/#manifest) adds a validator, checks for API 1 and waits for a confirmed write before updating the score. Use the same cartridge ID on both editions so the player can move the file.

Keep standalone browser storage separate. Only use the game’s previous storage path when the capability is absent or the player explicitly declines a first transfer. If a managed file cannot be read, preserve it for recovery. Never initialize a replacement in response to an error.

## Full-screen restrictions {#full-screen}

File pickers and downloads require windowed mode. Mark custom file controls with `data-teleos-windowed`. For canvas actions, check `window.TeleOS?.fullscreen` and listen for `teleos:fullscreenchange` even while suspended. In-game storage still works in both modes.

```html
<button data-teleos-windowed>Import save</button>
```

[TV layout](/tv/#full-screen) · [Lifecycle preflight](/developers/testing/#suspend)
