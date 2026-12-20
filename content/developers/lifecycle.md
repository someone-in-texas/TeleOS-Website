## Run from disk {#runtime}

Each game opens in an embedded WebKit view. The game’s HTML, scripts, images and other assets load under a `teleos://` URL with the cartridge ID as its host. Bundle dependencies and test without a development server. Keep local links inside the runtime root.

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
| `suspended`, `fullscreen` | Inspect current console state |
| `home()`, `showControllers()` | Return Home or suspend and open Controllers |

## Suspend and resume {#suspension}

**Managed** suspension is the default. It pauses main-window animation frames, function timers, running document animations and the game’s performance clock. **Cooperative** suspension leaves timing to the game. Specify `suspension="cooperative"` when your engine needs its own scheduling.

In either mode, handle independent workers, outstanding promises, wall-clock time and network operations yourself. Pause background work, clear held inputs and reset frame deltas on resume. The example uses game-specific `saveProgress` and `heldKeys` values.

```js
window.addEventListener('teleos:suspend', () => {
  heldKeys.clear()
  saveProgress()
})
window.addEventListener('teleos:resume', () => {
  lastFrame = undefined
})
window.addEventListener('teleos:close', saveProgress)
```

Home keeps one game in memory. Closing sends a close event and a non-persisted `pagehide` when the renderer can respond. Save during play as well.

## Persist a score {#saves}

Each cartridge ID has its own persistent store. Use a small versioned record and handle unavailable or malformed storage. Here is a replacement for the score logic in [Moon Counter](/developers/first-cartridge/#html).

```js
const moon = document.querySelector('button')
const key = 'moons-v1'
let count = 0
try {
  const saved = JSON.parse(localStorage.getItem(key))
  if (Number.isSafeInteger(saved?.count) && saved.count >= 0) count = saved.count
} catch { /* Start a clean session. */ }

function draw() { moon.textContent = 'Moons: ' + count }
moon.onclick = () => {
  count++
  draw()
  try {
    localStorage.setItem(key, JSON.stringify({ count }))
  } catch { moon.textContent += ' (session only)' }
}
draw()
```

Keep the cartridge ID stable. Standalone browsers and TeleOS use separate stores. A manual export can move data between them when your game supports it.

## Full-screen restrictions {#full-screen}

File pickers and downloads require windowed mode. Mark custom file controls with `data-teleos-windowed`. For canvas actions, check `window.TeleOS?.fullscreen` and listen for `teleos:fullscreenchange` even while suspended. In-game storage still works in both modes.

```html
<button data-teleos-windowed>Import save</button>
```

[TV layout](/tv/#full-screen) · [Lifecycle preflight](/developers/testing/#suspend)
