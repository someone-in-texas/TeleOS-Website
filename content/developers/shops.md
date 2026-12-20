## What is a shop? {#format}

A TeleOS shop is an ordered catalog of games and controller profiles. Its author chooses the collections. Each game or controller author supplies their own package and listing.

TeleOS 1.9 includes a **local validator** and a complete sample. Browsing and installing from a shop are planned features. Checking a catalog leaves your installed library untouched.

## Try Orbit Arcade {#example}

With TeleOS installed, open Terminal and run this command. The console can stay closed.

```sh
"$HOME/Applications/TeleOS.app/Contents/MacOS/TeleOS" --validate-shop --example
```

Expect three collections and two distinct packages. Orbit Relay appears on two shelves. Orbit Pad is a sample controller. [Read the Orbit Arcade catalog](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/Shops/Orbit%20Arcade/TeleOS-Shop.xml).

## Make a one-game catalog {#catalog}

Create an independent folder under `MyShops/Projects/` in your linked checkout. Name it `NightSky` for this example. [Download Orbit Tap Classic](/downloads/orbit-tap.zip) and unzip it into that folder. Check the spelling and capitalization.

```text
NightSky/
  TeleOS-Shop.xml
  OrbitTap/
    cartridge.xml
    index.html
```

Save the following text as `TeleOS-Shop.xml`. Use your own stable ID and publisher for a new project. A collection can contain games and controllers.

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

## Validate your files {#validate}

From the checkout root, run the validator with the path to your catalog.

```sh
"$HOME/Applications/TeleOS.app/Contents/MacOS/TeleOS" --validate-shop "MyShops/Projects/NightSky"
```

Expect one collection and one game. If validation fails, compare the ID with `OrbitTap/cartridge.xml` and check for an extra folder from unzipping.

The validator checks local files without running the game. A remote repository can also appear in a collection. It stays **Unchecked** until a separate review of the exact source and package. See [remote sources and commit pins](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/SHOP-SPEC.md#select-sources-and-pin-a-build).

## Describe the package {#listing}

Add an optional `shopListing` directly inside `<cartridge>` or `<controller>` in the package’s own manifest. Try this in your copy of Orbit Tap.

```xml
<shopListing>
  <requirement>One key, a mouse or a gamepad</requirement>
  <detail name="Goal">Hit the gold arc five times.</detail>
</shopListing>
```

You can supply a listing icon, up to eight screenshots with captions and a recommended minimum age. Keep image paths relative to the package manifest. Recheck the catalog after adding media.

[Full shop specification](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/SHOP-SPEC.md) · [Cartridge fields](/cartridge-spec/#fields) · [Controller profiles](/developers/controllers/#publish)
