## Give your games a home {#format}

Players see your shop in **Discover** once they add it. You choose the games and controller profiles, name the shelves and set their order. TeleOS draws the menus, handles installation reviews and gives players a wishlist.

[Try it locally](#example) or [link a game you already publish on GitHub](#repository). You can also look for an independent shop that welcomes submissions. The official [TeleOS Game Gallery](/play-games/) currently features only the TeleOS team’s own games. **Every official TeleOS game is free.**

Independent developers are welcome to [sell their games](#selling) through their own shops. You might offer a free demo and a paid edition, invite players to support your next release or make everything free. You set the price and keep control of distribution.

## Try it with Orbit Tap {#example}

Make a new folder under `MyShops/Projects/` in your Mac checkout or your [separate Universal workspace](/developers/first-cartridge/#folder). We’ll call it `NightSky`. [Download Orbit Tap Classic](/downloads/orbit-tap.zip), unzip it and move the extracted `OrbitTap` folder inside.

```text
NightSky/
  TeleOS-Shop.xml
  OrbitTap/
    cartridge.xml
    index.html
```

## Name your first shelf {#catalog}

Save this as plain text in `NightSky/TeleOS-Shop.xml`. The collection name becomes the shelf title. The cartridge ID matches the one in `OrbitTap/cartridge.xml`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<shop format="1">
  <id>example.night-sky</id>
  <name>Night Sky</name>
  <publisher>Night Sky Studio</publisher>
  <version>1.0.0</version>
  <description>Short games to play before bed.</description>
  <collection name="One button">
    <cartridge id="example.orbit-tap">
      <folder>OrbitTap</folder>
    </cartridge>
  </collection>
</shop>
```

## Check your shop offline {#validate}

In Universal, [check the shop project](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/authoring.md#check-one-project) and each included game separately. On Mac, open [Terminal](/docs/terminal/) in your TeleOS checkout and run this command. You can leave the app closed.

```sh
"$HOME/Applications/TeleOS.app/Contents/MacOS/TeleOS" --validate-shop "MyShops/Projects/NightSky"
```

Look for **1 collection · 1 distinct source** and **Orbit Tap**. If the game is missing, check for an extra folder from unzipping. The validator reads local files without running the game, contacting GitHub or changing your library.

Open TeleOS in a window. Choose **Discover → Manage Shops → Local folder**, select `NightSky` and confirm **Add Shop**. Open **Night Sky** to see Orbit Tap on the **One button** shelf. Try renaming the shelf, changing the shop version to `1.0.1` and refreshing the catalog. On Mac, press **⌘R**. In Universal, choose **Review Local Files** under the shop’s refresh icon.

## Link a game on GitHub {#repository}

Already [hosting your game on GitHub](/developers/publishing/#github)? You only need the [catalog XML](#catalog) for this version. Replace the entire `<cartridge>` entry with one like this. Use the ID from your manifest, your repository address and the full 40-character commit ID of the build you played.

```xml
<cartridge id="studio.fireflies">
  <repository>https://github.com/OWNER/Fireflies</repository>
  <commit>0123456789abcdef0123456789abcdef01234567</commit>
</cartridge>
```

This pins one playable version. The offline check reports **Unchecked** for remote sources. Verify the package and commit separately before sharing. For a [controller profile](/developers/controllers/#publish), use `<controller>` with its own ID, repository and commit. [See all source options](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/SHOP-SPEC.md#select-sources-and-pin-a-build).

## Publish and share your shop {#publish}

Give the shop its own name, publisher and unique, permanent ID. Replace the sample listing with your game or profile and repeat the [offline check](#validate).

Create an empty GitHub repository just for the shop. Open Terminal in the new shop folder, run `git init -b main` and check that `git rev-parse --show-toplevel` prints that exact folder. Keep `TeleOS-Shop.xml` at its root.

For the GitHub listing above, the XML file is enough. If you use local folders or artwork, include those paths in `git add` too. Review the files and your rights to share them.

```sh
git add TeleOS-Shop.xml
git diff --cached
```

When you’re ready to publish, replace `OWNER/NightSky` with your shop’s repository.

```sh
git commit -m "Open the first shelf"
git remote add origin https://github.com/OWNER/NightSky.git
git push -u origin main
```

Give players the **shop’s address**. Here’s a message you can adapt.

> Open TeleOS in a window and choose **Discover → Manage Shops → Add Shop**. Paste `https://github.com/OWNER/NightSky` and choose **Check Shop**. Review the owner and catalog, then choose **Add Shop**. Open **Night Sky** to find our games.

Players can [trust a shop for game installs and updates](/docs/shops/#controller) when adding it or later in Settings. This is their choice. The box starts unchecked for every manually added shop. A catalog cannot request trust in XML. The included TeleOS Game Gallery starts trusted and players can turn that off.

Trust includes future listings. Keep your sources stable and review each game and update before publishing it. Players still confirm each download. A controller profile needs its own review.

Under the default update policy, raise the shop version when you change shelves, artwork or pins. Push the update to the same repository. Players can [refresh the catalog](/docs/shops/#manage) to check for changes.

## Choose how a listing looks {#presentation}

To customize one shop, add any of these fields inside a `<cartridge>` or `<controller>` entry in **TeleOS-Shop.xml**. Save the images in an `assets` folder beside that file. The player’s installed copy keeps its original artwork and description.

```xml
<description>Guide two fireflies home before sunrise.</description>
<genre>Co-op puzzle</genre>
<cover src="assets/cover.webp" mode="fallback"/>
<screenshots source="shop">
  <screenshot src="assets/still.webp" caption="Light both lanterns to open the gate."/>
</screenshots>
```

- The shop’s **description and genre** take priority in this shop. Use `<note>` for a fallback description.
- Keep `mode="fallback"` to use your **cover** when the developer has none. Choose `mode="override"` to always show your art here.
- Choose up to eight distinct **screenshots** with captions. To use images from a pinned GitHub package, set `source="repository"` and include the package ID and commit. Paths start at the root of that commit, even for a game in a subfolder.
- For **fallback previews** from the same pinned source, use `<preview src="play.jpg" caption="Open the gate."/>` in place of `<screenshots>`. These appear only when the developer provides no screenshots.

## Describe the package {#listing}

Add an optional `shopListing` directly inside `<cartridge>` or `<controller>` in the package’s own manifest. Try this in your copy of Orbit Tap.

```xml
<shopListing>
  <requirement>One key, a mouse or a gamepad</requirement>
  <detail name="Goal">Hit the gold arc five times.</detail>
</shopListing>
```

You can supply a listing icon, up to eight screenshots with captions and a recommended minimum age. Keep image paths relative to the package manifest. Recheck the catalog after adding media.

The developer’s cover can change on the default branch between releases. Keep its path, repository and package ID stable. For a pinned package, the developer’s screenshots and notes come from the reviewed commit.

## Require a console version {#compatibility}

Place this optional element directly under `<cartridge>` or `<controller>` in the release that needs it.

```xml
<minimumTeleOSVersion>2.0.0</minimumTeleOSVersion>
```

A player with an earlier version can read the listing. TeleOS directs them to Settings → Updates before installing or upgrading. Their original game or profile stays available. An age recommendation in `shopListing` describes the audience and has no effect on this check.

## Theme and access {#theme}

A `<theme>` can provide a relative background, logo, music loop, accent and text color. Test a small window, a TV, reduced motion and muted music. Keep titles out of the art. Use the [official catalog](https://github.com/someone-in-texas/TeleOS-Game-Gallery/blob/main/TeleOS-Shop.xml) as a reference for the fields. Check your rights to all media before sharing.

## Sell a game through your shop {#selling}

Start with a free demo and a full game, each with its own cartridge ID. Tell players what the demo includes, how much the full game costs and where they’ll receive it. For a paid download you can use your own checkout and deliver a cartridge ZIP, or grant buyers access to a private repository. TeleOS takes no share of a sale.

A GitHub listing in your shop can include an `access` step with type `purchase`, `age-check` or `account`. Give it a public HTTPS URL. The player reviews the destination and chooses whether to open their browser. The developer handles the transaction and enforces access separately. A public repository stays public. TeleOS never takes card details or checks ages.

For example, add this element to the full game’s listing, replacing the example URL with your checkout page.

```xml
<access type="purchase" url="https://games.example.com/night-sky"/>
```

If you deliver a ZIP, tell the player to extract it and use **Add Game → Add Manually… → Choose Local…**. If your service grants access to a private repository, have them return to the listing after checkout to check access with their GitHub account. The link alone cannot protect a download.

These listings require desktop review even when the player trusts your shop. [Controller installs](/docs/shops/#controller) never bypass an access step.

[Full shop specification](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/SHOP-SPEC.md) · [Cartridge fields](/cartridge-spec/#fields) · [Controller profiles](/developers/controllers/#publish)
