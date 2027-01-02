## Pick a shop {#open}

Choose the **Discover** compass on Home, press **⌘B** on Mac or use **Ctrl+B** on Windows and Linux. During a game, TeleOS keeps your place while you browse. Return to Home and choose **Resume** to carry on.

With a controller, press **A** on **Add Game** to go straight to Discover. With a mouse or keyboard, **Add Game** offers **Discover** and [**Add Manually…**](/docs/games/#local).

Both editions include the **[TeleOS Game Gallery](/game-gallery/)** catalog. Look for the **Official** seal. All the games are free. The Gallery never asks you to pay, sign in or verify your age.

**The included Gallery is trusted by default.** You can [install and update eligible games](#install) with a supported controller, even in full screen. To review each download yourself, [turn off trust](#controller).

[Watch Sustain go from Discover to the station piano](/overview/#chapter-discover) in the TeleOS walkthrough.

![TeleOS Game Gallery selected in Discover with the Official seal and notifications on](/assets/screens/game-gallery.webp)

## Browse and save {#browse}

Press **Up** from a shop card or **Right** past the last card to reach that shop’s controls. Keep pressing **Right** or **Up** to reach music, **Wishlist** and **Manage Shops**. Use **Left** or **Down** to step back to your card. The music button appears only when the shop has a soundtrack.

New arrivals light up the stars on **Discover**. From a shop card, press **Up** then **A** to toggle **Get notified about updates**. It starts on, and TeleOS remembers your choice for each shop. Choose **Mark as unread** for a one-time reminder on Home, even with alerts off. Visit that shop or choose **Mark as read** to clear it.

| What you want to do | Keyboard | Controller |
| --- | --- | --- |
| Reach shop options from the first shelf | ↑ | Up |
| Change collection | ↑ or ↓ | Up or Down |
| Refresh from a shelf | ⌘R on Mac, Backspace in Universal | Y |
| Choose a listing | ← or → | Left or Right |
| Open details | Return | A |
| Step through screenshots | [ or ] | Shoulder buttons |
| Save or remove a favorite | I | X |
| Open the wishlist from the shop selector | I | X |
| Toggle a shop’s music on the selector | M | Y |
| Go back | Esc | B |

In TeleOS 3.0.3, press **Up** from the first shelf or the first available row of buttons in a listing to reach **Shop options**. Move **Left** or **Right** and choose with **A** or **Return**. Press **Down** or **B** to return to the same game. Check the catalog version beside the refresh status.

If the Game Gallery still shows older games or screenshots, your saved catalog can be older than the copy included with TeleOS. Keep your subscription, [refresh the shop](#manage) and [review any change of source](#source-change).

A new arrival marks a listing added since your last visit. Moving a game to another shelf or changing its cover won’t give it a new badge. Open **About** for the developer’s notes, supported players, recommended ages and device requirements when supplied.

![A Game Gallery listing with a description, player count and captioned screenshots](/assets/screens/shop-details.webp)

The heart saves a listing on this computer. The same game in two shops can share one entry. When a listing goes away, the wishlist keeps its name so you can recognize or remove it. You can open the list offline.

![The private wishlist with games saved from the Game Gallery](/assets/screens/wishlist.webp)

## Install or update a game {#install}

**Using Universal?** The Windows and Linux launcher prepares the [channel helper](/docs/games/#github) automatically. With **Checks only**, you can browse and check for updates. Installing from a remote shop needs the native helper. For gamepad installs, enable [controller support](/docs/controllers/#support) too. If you see **Check preview first**, use **Check Preview** in a window. For an update, open **Review Update** and **Check Source** when prompted.

1. Save and close any suspended game. Wait for screenshots to finish saving.
2. Open a game in a trusted shop. Choose **Install**, or **Update** for a newer version of the same game from that shop.
3. Check the game, version and internet access. The selection starts on **Cancel**. Press **Right**, then **A** on the same controller to confirm. Press **B** to go back.
4. Choose **Play** on the listing or find your game on Home.

![Player 1 has moved right from Cancel to Install Game for Sustain, which plays offline](/assets/screens/shop-install.webp)

Trust skips the GitHub approval checkbox. You still choose each download. TeleOS checks the package and its source. Open **About** if you want to see the repository. A developer’s account, age check or purchase still needs a separate step.

If the shop isn’t trusted, use **⌃⌘F** on Mac or **F11** on Windows and Linux to return to a window. With a keyboard or mouse, check the publisher, source, version and requested access. For GitHub, review the exact address and commit before accepting.

If the game requires a newer TeleOS, check [updates for your edition](/docs/updates/) first. Your installed copy stays available.

## Review a new game source {#source-change}

In TeleOS 3.0.3 and later, a publisher can tell you when a game moves to a different GitHub repository or folder. If you see **Source Change Pending** in Discover, you can keep playing your installed copy and browse the other games while you decide. When you’re ready, close any running or suspended game, connect to the internet and choose **Review New Source** on the listing.

Compare both addresses and folders, read the publisher’s explanation if provided and check any internet access the game requests.

- **Controller review** is available for a trusted shop when the verified owner stays the same throughout the move. Press **X** for details or **B** to cancel. To accept, release the controls, move right from **Cancel** and press **A** on the same controller.
- **With a keyboard or mouse**, use a regular window. Review the links to both repositories and the proposed commit, then check the acknowledgement if you agree. This step is required when the owner changes or the shop is untrusted. A one-version approval doesn’t cover a move.

**Accept New Source** changes the listing only. For an eligible game installed from that shop, **Change Update Source** lets you review an update separately. This also changes where future updates come from. [Back up important saves](/docs/saves/) and check the game’s notes first.

If an older console can’t verify a moved game, keep the subscription, [update TeleOS](/docs/updates/) and [refresh the shop](#manage). If GitHub reports a request limit, wait and retry the same step. You can play your existing copy in the meantime. If the source still can’t be verified, check with the publisher. [Publishing a move yourself?](/developers/shops/#source-moves)

## Choose which shops to trust {#controller}

Open **Settings → Shops → Manage Shops** with a mouse or keyboard in a normal window. Select the shop and choose **Untrust** to restore source review. This works offline, including for the official Gallery. To turn trust on, choose **Trust shop**, read the warning and confirm **Trust Shop**.

![Manage Shops shows the TeleOS Game Gallery, its source and the Untrust control. Orbit Arcade is an example shop.](/assets/screens/shop-trust.webp)

**Trust includes future games and updates.** Anyone with a connected controller can install them without reviewing each repository. Games run code on your computer and may use the internet. Only trust a shop if you’re comfortable with its curator choosing those sources. On Mac, you can also trust a local shop. Consider who can edit its files. Universal asks you to review local shop packages individually. Trust never enables daily checks or automatically installs anything.

### Approve just one version {#individual}

To allow one controller install from a verified GitHub shop, leave shop trust off. Enable **Pad installs** in **Manage Shops** and use **Approve for Pad** on an eligible listing. Review the exact version on your computer. This option covers pinned games and controller profiles without an access step. Shop trust only covers games.

Press **X** on the individual confirmation to inspect the sources. **Revoke approval** removes one permission. **Revoke pad** clears the shop’s individual approvals. These are separate from shop trust and don’t carry over to new versions.

## Refresh or add a shop {#manage}

Press **Y** on a shelf or select the refresh icon.

- **Mac** starts checking the shop. Press **Y** again to cancel. You can also use **⌘R**.
- **Universal** opens the shop’s checks. Use a keyboard or mouse in a normal window to choose **Check Now**.
- **[TeleOS Boot](/developers/boot/updates/#games)** also lets you review a single check at a trusted shop with a controller. Turning on daily checks in Universal or Boot requires a keyboard or mouse.

**Missing catalog?** Keep your subscription and connect to the internet. If TeleOS still has the listing history, it can recover the catalog. On Mac, refresh the shop. In Universal or Boot, open **Discover → Manage Shops**, select the shop and choose **Refresh → Restore Catalog…** in a regular window.

If you’ve enabled automatic checks for a shop, TeleOS can check it sooner after an upgrade, then return to its daily schedule. On Mac, use **Settings → Shops → Automatic shop checks**. The game and controller prompt leaves this setting alone. You can always check manually. A failed check leaves the last verified catalog and cached images available.

**To add another shop**

1. Ask the creator for the shop’s GitHub address. In a normal window, open **Discover → Manage Shops → Add Shop**. Paste the address and choose **Check Shop**. For a catalog on your computer, use **Local folder**.
2. Review the owner, address and shop ID. On Mac, **Trust this shop for game installs and updates** starts unchecked. If you check the box, read the warning after choosing **Add Shop** and confirm **Trust Shop** to continue.
3. On Universal, choose **Add Shop** to add an untrusted shop. You can then select a GitHub shop in **Manage Shops** and choose **Trust shop**. Both editions keep per-game review until you confirm trust.

Removing a shop clears its trust and leaves installed games, controller profiles and saves in place. To restore the official shop, use [the Game Gallery address](https://github.com/someone-in-texas/TeleOS-Game-Gallery). When you add it back yourself, the trust box starts unchecked.

Another curator may ask you to visit a developer’s website for a purchase, account or age check. Review the address before you leave TeleOS. These steps belong to the developer. Never paste credentials into a shop address.

Making games? We encourage you to [open your own shop](/developers/shops/). Share your games for free, offer a demo or [sell the full game](/developers/shops/#selling) through your own service.

[Create a shop](/developers/shops/) · [Get help with updates](/docs/updates/#recovery)
