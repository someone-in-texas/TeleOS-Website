## Poll once per frame {#poll}

TeleOS supplies four gamepad slots. A missing controller appears as `null`. The index is the seat number minus one, even when identical controllers are connected. Read fresh snapshots every frame and share them across your input handlers.

This example connects Player 1’s primary button to the button in [Moon Counter](/developers/first-cartridge/#html). Put it in the same script as the counter.

```js
let wasPressed = false
function poll() {
  const pads = window.TeleOS?.pollGamepads?.() ?? navigator.getGamepads?.() ?? []
  const pad = pads[0]
  const action = pad?.switchLayout ? 1 : 0
  const pressed = pad?.buttons[action]?.pressed ?? false
  if (pressed && !wasPressed) moon.click()
  wasPressed = pressed
  requestAnimationFrame(poll)
}
requestAnimationFrame(poll)
```

The optional TeleOS poll buffers a button tap that starts and ends between frames. The first poll within 80 ms sees that tap once. In a browser the standard API supplies current input. Clear held keys and pointer state on blur, suspend and disconnect.

## Map the controls {#buttons}

Standard gamepads report positions. The right face button is **A** on a Switch layout, while many other pads put **A** at the bottom.

| Index | Standard input |
| --- | --- |
| 0–3 | Bottom, right, left and top face buttons |
| 4–7 | Left and right shoulders, left and right triggers |
| 8–11 | View, Menu, left and right stick clicks |
| 12–15 | D-pad up, down, left and right |
| 16 | Home, reserved and always neutral |
| Axes 0–3 | Left X/Y and right X/Y, positive right and down |

Keep **Home** and **Capture** for the console. Provide keyboard and pointer controls for players without a pad.

## Handle player limits {#players}

Declare the highest supported count in the manifest. With `<players min="1" max="4"/>` you can temporarily narrow input during solo play and reopen seats for a lobby.

```js
function setMode(multiplayer) {
  const slots = multiplayer ? 4 : 1
  window.TeleOS?.setPlayerCount?.(slots)
  return slots
}
```

The host accepts integers from one through `maxPlayers`. Hidden seats return `null`. After a seat change, wait for fresh inputs. Apply the same limits yourself when running in a browser.

## Add a short vibration {#rumble}

Read the current pad at the moment of impact. A supported Bluetooth Switch Pro Controller or a gamepad with macOS haptics can expose a vibration actuator. In Universal, [controller support](/docs/controllers/#support) can expose dual rumble on compatible hardware. The wireless HORIPAD has no rumble. Keep the hit visible even when vibration is unavailable.

```js
async function onLanding(pad) {
  const motor = pad?.vibrationActuator
  if (!motor?.playEffect) return
  try {
    await motor.playEffect('dual-rumble', {
      duration: 120, startDelay: 0,
      strongMagnitude: 0.6, weakMagnitude: 0.2
    })
  } catch {
    // Keep play available when the browser declines haptics.
  }
}
```

Use magnitudes from zero to one. TeleOS caps effect length and delay at 5000 ms each. `window.TeleOS?.getRumbleCapabilities?.(index)` reports the visible player’s available strengths or returns `null` for unsupported input. Home cancels active vibration.

[Controller profiles](/developers/controllers/) · [Full input reference](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/CARTRIDGE-SPEC.md#controllers)
