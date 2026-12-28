# TeleOS site artwork

The TeleOS logo, twilight background and original Comet Run captures come from the [public TeleOS for Mac project](https://github.com/someone-in-texas/TeleOS-for-Mac/tree/5f253fad8247e1e7976df034aa6bd5f7a7b97493). Keep [the project’s media notice](../public/NOTICE.txt) with redistributed media. The console tour uses real screenshots. The TV previews combine screenshots with an illustrative room in CSS. The Orbit Tap cover and playable scene use CSS and SVG.

The new screenshots and flight scenes come from [Comet Run 5.0.0](https://github.com/someone-in-texas/Comet-Run-for-TeleOS/tree/91a4250f5a5adeff37ee7ddf550b48f5dfb5940d). See the [art guide](https://github.com/someone-in-texas/Comet-Run-for-TeleOS/blob/91a4250f5a5adeff37ee7ddf550b48f5dfb5940d/docs/ART.md) for the landscape paintings, Blender assets and lighting. The Home cover is unchanged.

Only Comet Run footage changed in the [two films](../media/). Both keep their original timing, narration, music and captions. The [overview manifest](../media/overview.json) records the local master, checksum, edition and chapters. The poster is a frame from the film. See [refresh instructions](../README.md#refresh-the-overview) for a replacement.

Two illustrations were made for the site with the built-in image generation tool, then encoded as WebP. The controller is an illustration of the idea of a game console. TeleOS is software for Mac and does not come with hardware.

## TeleOS 2.0 and Play Games

The shop details, controller confirmation and Manage Shops screens use a disposable TeleOS 2.1 build. The 2.0 menu images come from isolated TeleOS smoke checks with disposable data. The room in `static/assets/photos/game-night.webp` is a Blender scene with the Game Gallery on the TV. The pearl-white controller is a concept render based on the illustration below. TeleOS is software for existing controllers.

The ringed planet and aurora come from the [official Game Gallery](https://github.com/someone-in-texas/TeleOS-Game-Gallery/tree/68b0440d763733f66d3e31f004d6ea4168243fb9), with the original [media notice](https://github.com/someone-in-texas/TeleOS-Game-Gallery/blob/68b0440d763733f66d3e31f004d6ea4168243fb9/NOTICE). It is a TeleOS illustration made with OpenAI image generation and encoded here as WebP. The shop score stays in TeleOS.

The Play Games page shares its featured titles with the full Game Gallery. Soccer Breaker: Rebound has six captioned screenshots from its [game journal](https://github.com/someone-in-texas/Soccer-Breaker-for-TeleOS/tree/69fb944cef72de0a3ba236fa483a2bed5a672a3f/site/journal). Comet Run, Splitstone and Lantern Isles use stills from the reviewed game repositories. Sustain uses gameplay captures hosted in the Game Gallery. [Reviewed paths and digests](../src/game-gallery.mjs) match the catalog. These works appear with the creator’s permission and keep their original terms. [Local preview instructions](../README.md#update-the-game-gallery).

## For Artists

The [Paper Crossing preview](../src/artists.mjs) uses original [landscape and boat drawings](../static/assets/artists/). Its [social card](../static/assets/artists/preview.jpg) uses the same scene in Chromium with the built-in artwork. Run `npm run share-card -- --artists` to refresh it. Files chosen in a visitor’s browser never enter the shared page, card or build.

## Controller

[static/assets/photos/controller.webp](../static/assets/photos/controller.webp)

```text
Use case: stylized-concept
Asset type: transparent cutout for the right half of the TeleOS for Mac website hero.
Create one beautifully art-directed, original 3D gamepad floating in space, photographed as a premium product. Isolate the complete controller on genuine transparency. A friendly, compact, beautifully proportioned pearl-white ergonomic game controller with two gently curved hand grips. Matte ceramic white upper shell with a very fine texture, midnight indigo inner chassis and shoulder triggers, two symmetrical tactile midnight thumbsticks with subtle knurled edges set into recessed wells and a hairline ice-blue ring. One deep-indigo plus-shaped D-pad at upper left, a diamond cluster of exactly four glossy unlettered circular face buttons at upper right in icy cyan, cobalt, violet and periwinkle. Between them just one small dark circular button bearing a simple bright four-point sparkle, and two tiny narrow menu buttons. A very thin cyan light seam along the bottom of the shell. It is seen from above the front in dramatic gentle three-quarter perspective, with the front controls very legible. Tilted diagonally by about 18 degrees counterclockwise like a spacecraft taking off to the upper right, the left grip is closest to the viewer. The left grip is lower in the image and the right grip higher. The silhouette is bold, clean and instantly clear at small scale. Premium industrial design, subtly playful proportions and immaculate precise tactile detail, studio ray-traced lighting. Luminous pearly key light from top left, electric turquoise bounce on the left edge, saturated violet reflective rim along the right hand grip, deep indigo shadows and rich lavender bounce underneath. Wide landscape framing, centered as a single large object with all edges fully visible. Transparent alpha background right up to the object. No external cast shadow, no scenery, no stage, no decorative effects, no rings outside the controller, no additional objects, no hands, no letters, no logos or words, no watermark.
```

## Living room

[static/assets/photos/living-room.webp](../static/assets/photos/living-room.webp)

```text
Use case: photorealistic-natural
Asset type: cinematic wide 16:9 photograph for the TV play section of a polished Mac gaming website. An inviting real living room at blue hour, looking directly at the centered television from the sofa. Carefully composed architectural photograph with straight verticals and a perfectly rectangular screen, dead-on and level with the wall. A large modern ultra thin bezel widescreen 16:9 television, front on without any perspective distortion, occupies about 61 percent of the image width, centered horizontally. The entire blank TV screen must be visible with no occlusions and no glare. The display is uniform flat very dark navy black, ready for separately inserting real screen content later. Soft violet blue bias lighting from behind the TV haloing onto a dark blue wall. A beautiful low walnut slatted media console underneath, a single small silver Mac mini and a small black soundbar. At the far left edge floor-to-ceiling window and a glimpse of a pastel indigo sunset. A tall indoor leafy plant and a dim amber mushroom lamp at far right. In the out-of-focus bottom foreground on a low walnut coffee table rest two modest off-white game controllers and a soft knitted throw on the edge of a charcoal couch. Warm amber practical light and cinematic cyan and lavender spill, welcoming, moody, editorial design magazine, restrained natural materials, realistic light with soft shadow, no purple neon strips. Frame the television and table, not the ceiling. No people, no text, no visible branding, no floating objects, no subtitles, no logos, nothing on the screen.
```

## Link preview

[static/assets/preview.jpg](../static/assets/preview.jpg) is a 1200 × 630 browser capture of the landing page with navigation and controls hidden for sharing.
