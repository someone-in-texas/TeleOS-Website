## Start with what the player wants to move {#model}

**Use Universal Saves by default for durable progress.** A player should be able to finish a level on a Mac, take a file to a Windows PC or Linux desktop and return with their progress intact. The same cartridge runs on both console editions. [Try the player workflow](/docs/saves/#transfer) before designing your files.

| Model | Use it when | Example |
| --- | --- | --- |
| `independent` | Each of 1–32 files can stand alone. Keep all data needed to resume in that file. | Six Comet Run pilots or a single Sustain cassette |
| `shared` | Players, records and unlocks depend on each other. Use exactly one logical slot. | One Soccer Breaker club for 12 players |

Keep sound, input bindings, display settings, account data, credentials and caches on the device. Give linked players permanent IDs. Reject duplicate IDs and references to missing players. A file’s local slot can change between computers. TeleOS owns the file identity.

**Optional personal data** can deserve its own file. In Lantern Isles, you can export a journey without the mindfulness calendar, or take just the calendar. Back Up All Saves includes both. Tell players what is recorded and who can read a plaintext copy. Lantern Isles has specific host support to keep calendar and journey positions separate. Treat independent slots as interchangeable unless both hosts enforce a placement rule for your game.

## Declare a save file {#manifest}

Start with [Moon Counter](/developers/first-cartridge/#html) and keep its cartridge ID stable. Add this child directly under `<cartridge>` in `cartridge.xml`, alongside `runtime`.

```xml
<portableSaves api="1" model="independent" slots="1"
               schema="1" validator="counter-v1.json"/>
```

Put **counter-v1.json** under the runtime root, beside the HTML entry in this example. This validator accepts a single bounded integer. Ship it in the playable package and every preview.

```json
{
  "type": "object",
  "properties": {
    "count": { "type": "integer", "minimum": 0, "maximum": 999999 }
  },
  "required": ["count"],
  "additionalProperties": false
}
```

The validator uses a closed JSON subset. Declare every type. Require `additionalProperties: false` on objects, `maxItems` and `items` on arrays, and `maxLength` on strings. Keep the schema within 128 KiB, 32 levels and 4,096 nodes. Check your game rules too. A valid room number can still point to the wrong campaign.

## Read and write with API 1 {#code}

Call this once in the main frame before enabling input. Only a confirmed empty file starts at zero. The helper accepts one increment at a time and exposes the pending snapshot synchronously for Home or close.

```js
async function openCounter(saves = window.TeleOS?.saves) {
  if (!saves) return null
  if (saves.version !== 1 || saves.schema !== 1 ||
      saves.model !== 'independent' || saves.capacity !== 1) {
    throw Error('This game needs Universal Saves 1')
  }
  const [file] = await saves.list()
  if (file.slot !== 1 || !['ready', 'empty'].includes(file.status)) {
    throw Error('Keep this file for recovery')
  }
  const result = await saves.read(1)
  const { entry } = result
  if (file.token !== result.token ||
      (file.status === 'empty') !== (entry === null)) {
    throw Error('Save changed. Reopen this game')
  }
  let token = result.token
  let count = entry === null ? 0 : entry.payload.count
  if (!Number.isSafeInteger(count) || count < 0 || count > 999999) {
    throw Error('Unexpected counter value')
  }
  let pending = null
  saves.setCheckpointProvider(() => pending)
  return {
    get count() { return count },
    async increment() {
      if (pending || count === 999999) throw Error('Counter unavailable')
      const payload = { count: count + 1 }
      pending = { slot: 1, token, label: 'Moon Counter', payload }
      const ack = await saves.write(pending)
      token = ack.token
      count = payload.count
      pending = null
      return count
    }
  }
}
```

Use `const counter = await openCounter()` in an async startup function. If the result is `null`, you’re in a browser or on a host without the feature. Keep your existing browser path there. Otherwise render `counter.count`, disable the button while awaiting `counter.increment()` and display the returned number after success.

If an operation throws, show the problem, keep input disabled and preserve the last confirmed file. Never treat a failed read as an empty file. A failed write leaves the pending snapshot available for recovery. After [suspension](/developers/lifecycle/#suspension), drain outstanding work, check the latest descriptor and reopen the helper before accepting input. Discard old callbacks when you reopen.

## Keep one source of progress {#api}

| Operation | Contract |
| --- | --- |
| `list()` | Ordered one-based slots. Check `ready`, `empty`, `damaged` or `unsupported` before playing. |
| `read(slot)` | Returns a detached entry and its current token. Only an empty file has a null entry. |
| `write({slot, token, label, payload})` | Resolves with the new token, save ID and time after durable storage. Carry the new token forward only for that file. |
| `erase({slot, token})` | Requests a separate native confirmation. A confirmed removal returns an empty descriptor and keeps a recovery copy. Respect cancellation. |
| `setCheckpointProvider(fn)` | Return one pending write or null synchronously. Do no I/O here. Pass null to unregister. |

Save during play. Serialize writes per file and wait for acknowledgment before telling the player a save succeeded. Handle `STALE`, `BUSY`, `INVALID`, `UNSUPPORTED`, `QUOTA`, `IO` and `CANCELLED`. Recheck the file when a token changes. Never retry against a new occupant or write to two stores after adoption.

Let players browse all information with a controller. Reserve export, import from disk, deletion and replacement for mouse or keyboard input in a window. Put **Cancel** first and explain exactly what will change. The console manages transfers and history. Never use a gameplay write to overwrite another save.

## Upgrade without stranding an older game {#versions}

The console release, save API, transfer file and game payload have separate versions.

- **Specification 1 and API 1** stay supported indefinitely for games that declare them. A later feature can use a new API without requiring an update to an older game.
- **Exchange version 2** is the `teleos.save` envelope used by spec 1. TeleOS handles ancestry, checksums and conflicts. A payload is a plain JSON object, up to 8 MiB in canonical UTF-8, inside a package up to 16 MiB. Keep it small enough for a quick checkpoint.
- **Game schema 1** belongs to your cartridge ID. Keep it stable across cosmetic changes. Increase it before changing persisted meaning or shape incompatibly. Preserve fixtures and arrange a validated migration for both hosts before distributing the change.

For an existing game, first inventory your own supported keys and custom backups. Declaring the API alone cannot move old data. Plan an explicit, reviewed transfer, preserve original bytes and prove a second launch cannot restore an erased file by accident. Keep unreadable or newer data available for recovery.

## Bring in an older save {#migration}

The **3.0.2 preview** lets a cartridge declare the older files in its own web storage. Keep your ID and `portableSaves` declaration. Include `teleos-save-migration.json` in the built runtime root, such as `site/teleos-save-migration.json` for `root="site"`. A one-file counter could use this declaration.

```json
  {"version":1,"slots":[
    {"slot":1,"keys":["counter.v1","counter.v1.backup"],
     "maxBytes":4096,"versions":{"version":1}}
  ]}
```

List the primary key first, then up to three backups per slot. TeleOS reads only the named keys from the game’s own origin. It checks the size and version limits before passing detached copies to the game. An unsupported newer copy protects the slot.

Before the first save request, register a synchronous `teleos:saves-legacy-v1` listener. Validate the copies and propose a source index, label and complete payload, or report damaged or unsupported data. The host checks the installed validator, shows a Cancel-first review and rechecks the originals and proposal. Later changes can go to History. The game must never silently start over after a failed open.

An existing Universal Saves game can declare a receipt key per slot. Check that the marker describes that slot and its actual copies before reporting a completed transfer or deletion. Try interruption, a missing acknowledgment, cancellation, recovery from a backup and reopening after deletion. See `docs/save-migration.md` in the [Mac source](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/save-migration.md) or [Universal source](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/save-migration.md) for the decoder example and limits.

## Test the round trip {#test}

1. Use two disposable profiles and one identical cartridge. Save, suspend, resume, close and relaunch. Check the result after every transition.
2. Export from the first profile. Import into an empty position in the second. Continue playing and return the file. Repeat the same import and check that nothing duplicates.
3. Change both copies independently. Check that TeleOS offers a choice, keeps the outgoing version in history and leaves the current file alone on Cancel.
4. Try a damaged file, newer schema, full storage, missing player link and stale token. For a linked book, switch the whole club and restore the previous one. Check that device settings stayed local.

Read [the versioned specification](https://github.com/someone-in-texas/TeleOS-Platform/blob/main/docs/SAVE-SPEC.md), the [Mac authoring guide](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/SAVE-AUTHORING.md) or the [Universal authoring guide](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/game-saves.md). You only need your chosen console and game project to build and test a game.
