## Capture the screen {#capture}

Press **⇧⌘S** on Mac or **Ctrl+Shift+S** on Windows and Linux, choose **Game → Take Screenshot** or press **Capture** on a supported controller. This works in a window and in full screen. Look for the save confirmation. You can turn the shutter chime off in **Settings → Sound → Menu sounds**.

TeleOS pauses screenshot capture in Discover and during software reviews. The **Gallery** tool holds your photos. The **TeleOS Game Gallery** is a [shop in Discover](/docs/shops/).

A capture during play records the game ID, title and supplied version. A capture on Home or in a console menu belongs to TeleOS, even with a game suspended.

## Browse photos {#browse}

Open **Gallery** on Home or press **V** there. You can also use **⇧⌘G** on Mac or **Ctrl+Shift+G** on Windows and Linux. Choose a photo with Enter, **A** or a click.

![Universal’s Gallery with five Comet Run captures and one Home screen, sorted newest first](/assets/screens/gallery.webp)

| Action | Keyboard | Controller |
| --- | --- | --- |
| Move | Arrows | D-pad or stick |
| Page | Page Up or Page Down | L or R |
| Cycle sort | I | X |
| Hide controls | H | Y |
| Bring controls back | Esc or click | B |

## Make a filtered copy {#filters}

Open a shot and select **Filters**. Choose Sepia, B&W, Wireframe, Neon Glow, Pixel, Twilight, Halftone or Instant. Toggle **Before / After** with **I** or **X**. **Save a Copy** writes a new full-resolution PNG. Your original is preserved. Press **Esc** or **B** to leave without saving.

![Universal previews Neon Glow on a four-player Comet Run race, with Save a Copy at the lower right](/assets/screens/photo-filters.webp)

## Move your Gallery {#transfer}

Open **Settings → Save Data → Gallery** to see how many screenshots each game has and how much space they use together. TeleOS groups console captures separately. Use **Sort by** to compare size, screenshot count or title.

Select a game to browse dated thumbnails, newest first, 12 per page. Each row shows the size of one PNG. Select it for the exact byte count. You can browse all of this with a controller.

Use a mouse or keyboard in a window for transfers and deletion. Choose **Export gallery** for all readable pictures or open a game and choose **Export screenshots** for that game across all pages. If the group is too large, use **Export this page** on each page. Check the count and any skipped items. Screenshots and their descriptions can reveal names or messages. Keep this copy private.

Move the entire `.teleos-gallery` folder. Choose **Import gallery** and select its `index.json`. Review the count and size before confirming. Only new photos are added. Duplicates are skipped and conflicting pictures keep the current copy. Verify the result before deleting any originals. Deletion is permanent.

**Delete all screenshots in group** permanently removes the listed pictures on every page of the selected group. Check the game, count and size before confirming. Other groups and game saves are unaffected. Gallery exports are separate from [Back Up All Saves](/docs/saves/#backup).

## Find and back up captures {#files}

Use the folder button in windowed Gallery to see the original PNG files. Copy the files intact to keep their capture information. TeleOS skips files without valid capture metadata.

- **Mac** stores pictures in **MyPhotos** in the linked checkout. Portable builds use `~/Games/TeleOS/MyPhotos/`. Press **⌘R** in Gallery to refresh.
- **Universal** stores pictures in `.local/console-v1/MyPhotos/` when you run from a checkout. Press **Ctrl+R** on Windows and Linux to refresh.

Before moving a library or changing computers, use [Export gallery](#transfer) and [Back Up All Saves](/docs/saves/#backup). Check both copies before retiring the old library.
