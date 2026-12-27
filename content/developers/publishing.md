## Prepare the release {#release}

Give your game a unique ID before its first release. Preserve that ID for every update so saves and play history follow the game. Bump the version for each new build you share, even twice on the same day. Set the local release date in `YYYY-MM-DD` format.

```xml
<version>1.1.0</version>
<updated>2026-12-20</updated>
```

These elements go inside `<cartridge>`. [See a complete example](/cartridge-spec/#example). [Back up saves](/docs/saves/#backup) before testing a new format. For a game with progress, ship the [Universal Saves declaration and validator](/developers/saves/#manifest) together. Test an older file and a round trip with disposable progress. Change the game’s save schema only when the stored data needs a new format.

## Add a developer log {#log}

Write the release notes as a separate local HTML page inside your runtime root. Tell players what changed, what to try and whether they need to do anything with an old save.

```xml
<developerLog src="updates.html"/>
```

Here is a small `updates.html` for a game with `index.html` beside it.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Orbit Tap updates</title>
<style>
  body { margin: 6vw; color: white; background: #10142b; font: 22px/1.6 system-ui }
  a { color: #87efff }
</style>
<h1>Orbit Tap 1.1</h1>
<p>Try Slow mode for a longer window to hit the gold arc.</p>
<a href="index.html">Play Orbit Tap</a>
</html>
```

Select the cover on Home and press **L** to read it. Use **⌘R** on Mac or **Ctrl+R** on Windows and Linux to reload the log after edits. A link to the entry launches or resumes the game. The reader runs in its own temporary store with no game bridge or save access. Keep navigation local.

![Comet Run release notes in the TeleOS developer log reader](/assets/screens/developer-log.webp)

## Make a playable ZIP {#zip}

Create a clean release folder with `cartridge.xml` at its top level. Include the compiled game, log, cover and every file the game uses. Use relative links. Leave out Git history, credentials, caches, test saves and private material. Check the rights to your art, fonts, music and dependencies.

In Finder, select the folder, then choose **File → Compress**. [Test a fresh copy](/developers/testing/#release) before sending it. Players unzip the download, open TeleOS in a window and use **Add Game → Add Manually… → Choose Local…** to select the folder.

[Download an example ZIP](/downloads/orbit-tap.zip) · [Licensing your game](/open-source/#commercial)

## Offer GitHub installation {#github}

Publish only from your game’s own repository. Review its visibility, history, license and files first. The root needs a `cartridge.xml` with a working entry in that checkout. Include built output even if your source uses a bundler. TeleOS installs playable files and never runs the game’s package scripts.

Give players the repository URL, such as `https://github.com/OWNER/REPO`. They can choose **Add Game → Add Manually… → From GitHub…** in a window and review the exact source. Branch links, archive URLs, submodules and symbolic links are unsupported for this flow.

## List your game in a shop {#shops}

All official TeleOS games are free. For your own games, we encourage you to [create a shop](/developers/shops/) with one XML file linking to your game. Share a free version or [sell the full game through your own service](/developers/shops/#selling). Give players the shop’s GitHub address and invite them to choose **Discover → Manage Shops → Add Shop**.

You can also find an independent shop that accepts submissions and share the exact playable commit with its curator. The [official Game Gallery](/play-games/) currently features only games made by the TeleOS development team.

Add an icon, captioned previews, device requirements or a recommended age to [your package listing](/developers/shops/#listing). If a new feature requires a newer console, set a [minimum TeleOS version](/developers/shops/#compatibility) so players can update first.

## Deliver updates {#updates}

To let players with a shared folder check for your releases, add the GitHub source to the manifest before packaging.

```xml
<repository>https://github.com/OWNER/REPO</repository>
```

Replace both placeholders. A shared folder uses this repository’s default branch for update checks. A Git checkout follows its own origin and branch. Players choose when to [check, review and install](/docs/updates/).

A gold badge on Home means an update is available. A blue dot on a played cover means the local revision changed or was marked unread. TeleOS compares the version, release date and entry HTML for revision changes. Update the version when you change only an external script or asset. Editing the log alone leaves the dot unchanged.

## Choose when to alert players {#policies}

For a game that changes often, put these two children inside `<cartridge>`. Keep the version steady as you experiment. Raise it when you have a new playable build.

```xml
<version>1.1.0</version>
<updatePolicy>version</updatePolicy>
```

| Policy | When players hear from you |
| --- | --- |
| `version` | The branch contains a higher game version. A fresh install can still include work in progress. |
| `release` | A new stable GitHub release has a matching package ID and version. Publish the release with a tag like `v1.1.0` and include the policy in both the branch and the tag. |
| `commit` | Each eligible commit can trigger an alert, including edits to documentation. |
| Omitted | A clone follows commits. A shared folder with a source checks the version or, without a version, the manifest. |

For `version` and `release`, use one to three numeric components without leading zeroes. `1.10` follows `1.9`. A prerelease sorts below the corresponding stable version. Build metadata alone does not increase the version.

When changing the policy, ship that change through the **current** channel. For example, publish a new stable release to move from `release` to `version`. Never move a published tag. [Read the full update rules](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/docs/UPDATES.md#package-update-policies).
