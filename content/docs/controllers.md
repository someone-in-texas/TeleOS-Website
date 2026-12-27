## Pair a controller {#pair}

**On Windows and Linux**, start with the keyboard and mouse. The Universal development preview needs [controller support](#support) before a physical gamepad can control TeleOS. You can still use the keyboard to open Settings.

Use a mouse or keyboard in **windowed mode**. Press **C** on Home to open Controllers. Use this panel for player order, connections and button tests. Open **Settings → Controllers** for lights, Bluetooth and profiles. For a paired pad, press and release a button to wake it.

1. Put the new pad in pairing mode. On Mac, choose **Find Controllers** to search for it.
2. For Windows or Linux, or if your Mac needs to finish the connection, choose **Settings → Controllers → Bluetooth Settings**. Pair in your computer’s Bluetooth panel, then return to TeleOS.
3. Select the player and open **Test Buttons & Sticks**. Release the controls first, then test each input. Hold **B** to finish.

![Controllers with four connected players and battery indicators](/assets/screens/controller-batteries.webp)

## Supported gamepads {#support}

- **TeleOS for Mac** includes profiles for the original **Nintendo Switch Pro Controller** and wireless **HORIPAD** (Lic Pro Controller) over Bluetooth. Other extended gamepads use the controls and features exposed by macOS.
- **TeleOS Universal** starts with physical controller input off. Follow the [Universal controller setup](https://github.com/someone-in-texas/TeleOS-Universal/blob/main/docs/controllers.md#device-build-and-limits) for the optional SDL helper before trying a device. Pairing alone won’t enable it. A profile tells TeleOS how to read a pad. Test your buttons and sticks on your own computer before starting a game.

Lights, battery readings, Home and vibration depend on the device and driver. Keep a keyboard handy if a button is missing.

Use **Menu + View** together if the pad has no usable Home button. On Home, pause navigation for two seconds to let someone else take over. The mouse and keyboard take priority.

## Change player order {#order}

A solo game receives Player 1. A two-player game receives the first two seats. Other controllers stay connected and can always open Home.

1. Suspend the game and choose **Controllers → Change Order**. A player who sees a seat hint can press **Home** while it’s visible to go straight there.
2. Press **X** on the pad that should become Player 1. You can also select a controller and a destination. Occupied seats swap.
3. Resume the game. The order applies across games for this console session.

![Change Order with the third controller selected](/assets/screens/controller-order.webp)

## Battery, lights and rumble {#battery}

The player number identifies the pad. Supported Pro Controllers show one steady light per seat number. The **Restore lights on connect** setting in **Settings → Controllers** reapplies the number after pairing settles.

Switch controllers report up to four bars. Other devices may report a percentage. One bar or 10% or less on a discharging pad triggers a four-second warning. Green indicates charging. A pad without a battery reading won’t trigger a warning.

Look for **Rumble** to see whether a controller supports vibration. The wireless HORIPAD has no rumble. Home stops active effects.

**Settings → Controllers → Menu haptics** gives supported controllers a light tap as you move through TeleOS. Moving between covers, choosing an item and going back feel slightly different. Turn it off to stop menu vibration. Game rumble and menu sounds have their own controls.

## Import a profile {#import}

Open **Settings → Controllers → Import Controller** in a window. Choose **From GitHub** for a trusted repository with `Controller.xml` at its root, or **Choose Local** for a file or folder. TeleOS validates and copies the XML.

In Universal you can select the local XML file directly. [GitHub imports](/docs/games/#github) require extra setup. Restart with controller support enabled to apply changed mappings.

In **Settings → Controllers → Controller Types**, refresh after an edit and open **Review Skipped Profiles** if a mapping is missing.

[Create a controller profile](/developers/controllers/) · [Troubleshoot input](/docs/troubleshooting/#controller)
