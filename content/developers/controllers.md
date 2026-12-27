## Choose a driver {#drivers}

TeleOS loads controller profiles from **Controller.xml** with an uppercase C. Use **gamecontroller** for a macOS extended gamepad and **hid** for a fixed raw input report. A profile describes data. It cannot install a driver or run companion code.

On Windows or Linux, use [Universal’s controller list](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/controllers.md#list-controller-identities) to check SDL names before writing a match. The same controller can have a different name on Mac. Keep device details private. On Mac, run the following command to check the names macOS reports.

```sh
console="$HOME/Applications/TeleOS.app/Contents/MacOS/TeleOS"
"$console" --list-controllers
```

## Start with a profile {#profile}

Make a fresh folder in **MyControllers**. Place one UTF-8 `Controller.xml` in it. This example swaps the bottom and right face buttons and uses the right stick click for Capture. Replace the fictional vendor, name and ID with your own.

```xml
<controller schema="1" id="example.arcade-stick" name="Arcade Stick"
            version="1.0" driver="gamecontroller" layout="standard">
  <match vendor="Example Arcade Stick"/>
  <buttons south="east" east="south" rightStick="none" capture="rightStick"/>
  <axes leftY="-leftY"/>
</controller>
```

- Use a unique dotted identifier with at least two lowercase labels. The prefix `teleos.` is reserved. Limit the ID to 96 characters and the XML to 64 KiB.
- Use a descriptive name of at most 64 characters and 240 UTF-8 bytes. Version text can be up to 24 characters. Choose `standard` or `switch` layout.
- A match uses one exact vendor or category. Button attributes are destinations and their values are input sources. Disable a previous assignment with `none` when redirecting it.

## Validate and import {#validate}

In Universal, use the [project checker](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/authoring.md#check-one-project) on your separate `MyControllers` project. On Mac, run this command in the TeleOS checkout. Replace the example path with your own folder after testing the sample.

```sh
console="$HOME/Applications/TeleOS.app/Contents/MacOS/TeleOS"
"$console" --validate-controller 'Examples/Controllers/Arcade Stick'
```

For a profile in **MyControllers**, refresh **Settings → Controllers → Controller Types**. For an external file choose **Settings → Controllers → Import Controller → Choose Local** in a window. Open **Test Buttons & Sticks** for the connected player. Check neutral positions and held-button release.

![Controller Types showing a personal profile and the built-in controllers](/assets/screens/controller-types.webp)

## Fixed HID input {#hid}

Use the [Cloud Pad example](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/Examples/Controllers/Cloud%20Pad/Controller.xml) for fixed-size reports. This Mac command checks neutral sticks and a pressed Capture button. In Universal, use the [input report checks](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/controllers.md#input-report-checks).

```sh
console="$HOME/Applications/TeleOS.app/Contents/MacOS/TeleOS"
"$console" --validate-controller 'Examples/Controllers/Cloud Pad/Controller.xml' \
  --report '01 00 08 08 80 80 80 80 00 00'
```

A custom mapping handles input only. Handshakes, variable-length protocols and output need a native driver. The [full controller specification](https://github.com/someone-in-texas/TeleOS-for-Mac/blob/main/CONTROLLER-SPEC.md) covers match priority, controls and report layout.

## Publish a mapping {#publish}

For a GitHub profile, add `updatePolicy="version"` to the opening `<controller>` tag if you want alerts only when the version goes up. A controller stores the policy in an **attribute**. A game uses a child element. The [three policies](/developers/publishing/#policies) work for both. Keep a controller version within 24 characters.

A profile can include `<minimumTeleOSVersion>2.0.0</minimumTeleOSVersion>` as a child of `<controller>`. Only set it when needed. [Compatibility checks](/developers/shops/#compatibility) apply to new versions too.

Add an optional [`<shopListing>`](/developers/shops/#listing) to describe your profile. [Create a shop](/developers/shops/#repository) with a `<controller>` entry and share the shop’s GitHub address. Players can add it in **Discover → Manage Shops → Add Shop**. Device matching and access stay the same.
