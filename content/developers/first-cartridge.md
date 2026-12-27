## Pick a starting point {#start}

Prefer to start with a working game? [Play Orbit Tap](/make-games/#play) or [download the two-file starter](/downloads/orbit-tap.zip). To build one from scratch, follow the small example below. You’ll make a counter that responds to a click or key press.

This counter starts fresh each session. If a best score or unlock should survive quitting, follow [Universal Saves](/developers/saves/) as you add it.

## Create a folder {#folder}

Make a new folder such as `MyCartridges/MoonCounter/`. If that name already exists, pick a different one. Keep the game, build steps, assets, tests and Git history together in that folder.

- **TeleOS for Mac** looks for `MyCartridges/` in the linked checkout.
- **Universal** uses a [separate workspace](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/authoring.md#choose-a-workspace) you own, outside the console and installed library. Create `MyCartridges/` there, then add the game from disk.

You need just one edition. The same files can travel to the other one.

```text
MoonCounter/
  cartridge.xml
  index.html
```

## Name the cartridge {#manifest}

Save this as `cartridge.xml` in the new folder. Choose your own stable ID before you start keeping progress. The title can change independently.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<cartridge schema="1" id="example.moon-counter">
  <title>Moon Counter</title>
  <controls>Click the moon or press Space.</controls>
  <runtime type="web"/>
</cartridge>
```

## Build the first interaction {#html}

Place this `index.html` beside the manifest. A native button handles keyboard and pointer input. The local score resets when you reload.

```html
<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Moon Counter</title>
<style>
  body { margin:0; min-height:100vh; display:grid; place-items:center; background:#090d25 }
  button { font:700 6vmin system-ui; padding:1em; border-radius:3em; background:#a4eeff; color:#07122b }
</style>
<button autofocus>Moons: 0</button>
<script>
  const moon = document.querySelector('button')
  let count = 0
  moon.onclick = () => { moon.textContent = 'Moons: ' + (++count) }
</script>
</html>
```

## Play and change it {#test}

1. Open the HTML file in your browser. Click the button and press Space. Both should add one moon.
2. In TeleOS, choose **All Games → Refresh Library**. For a project outside your library, use **Add Game → Add Manually… → Choose Local…** in a normal window and select `cartridge.xml`.
3. Launch the game, add a few moons, then suspend and resume with **⌘H** on Mac or **Ctrl+Enter** on Windows and Linux. Your count should still be there.
4. Close the game. Change the label, refresh and launch again. Try a [portable score](/developers/saves/#manifest) or [gamepad input](/developers/input/#poll) next.

## Bring an existing game {#existing}

Build your static web project, then place a manifest beside the output folder. For `dist/index.html`, use `<runtime type="web" root="dist" entry="index.html"/>`. Bundle dependencies and test local paths. Keep project secrets outside that root. [Generate the manifest](/cartridge-spec/#builder).
