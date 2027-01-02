# TeleOS website

Static website for [TeleOS for Mac](https://github.com/someone-in-texas/TeleOS-for-Mac), [TeleOS Universal](https://github.com/someone-in-texas/TeleOS-Universal) and [TeleOS Boot](https://github.com/someone-in-texas/TeleOS-Boot) at [teleos.games](https://teleos.games/).

![TeleOS. A free game console for Mac, Windows PC and Linux.](static/assets/preview.jpg)

## Preview the full site

Use Node.js 22.13 or newer and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [127.0.0.1:4173](http://127.0.0.1:4173/). The server listens on this computer only. Run `npm run build` after making changes and reload the page. Use `PORT=4175 npm run dev` to choose another port, or `npm run preview` to serve an existing build. There is no server process or JavaScript framework to install on the web host.

The [standalone coming-soon page](public/index.html) stays in `public/`. Open it directly to preview it. It has its own share image. The full build reuses the original logo, sky and GitHub mark from `public/assets/`.

The static homepage covers Mac, Windows PC and Linux. It keeps one title, canonical URL and sharing image. JavaScript personalizes visible copy when desktop signals agree. Mobile, ambiguous and script-free visits keep all three choices. Try `/?os=all`, `/?os=mac`, `/?os=windows` and `/?os=linux` on the loopback preview. The override is ignored on public hosts. The install prompt stays identical. Agents check the intended computer before selecting an edition.

## Explore the site

| Try | Page |
| --- | --- |
| Copy the installation prompt or install by hand | [Install TeleOS](https://teleos.games/install/#codex) |
| Update an existing copy and keep the library | [Update help](https://teleos.games/update-help/) and the [agent checklist](https://teleos.games/update-help/index.md) |
| Check a specific computer | [Mac](https://teleos.games/install/mac/) · [Windows PC](https://teleos.games/install/windows/) · [Linux](https://teleos.games/install/linux/) |
| Open Terminal for the first time and install Codex | [Optional beginner guide](https://teleos.games/docs/terminal/#install-codex) |
| Watch the films with captions and transcripts | [Overview](https://teleos.games/overview/) · [Follow the compass](https://teleos.games/overview/release/) |
| Choose a game | [Play Games](https://teleos.games/play-games/) and [Discover](https://teleos.games/docs/shops/) |
| Explore the console and seven Comet Run worlds | [Interactive tour](https://teleos.games/preview/) |
| Connect the TV and gather four players | [Play on TV](https://teleos.games/tv/#multiplayer) |
| Play Orbit Tap and download the variation you chose | [Make a game](https://teleos.games/make-games/#play) |
| Make a game with your own artwork or music | [For Artists](https://teleos.games/for-artists/) |
| Transfer progress or implement the save spec | [Player instructions](https://teleos.games/docs/saves/) · [Developer example](https://teleos.games/developers/saves/) |
| Find a control, game or save | [Player guides](https://teleos.games/docs/) |
| Compare editions or test a computer | [Compatibility Check](https://teleos.games/docs/compatibility/) |
| Build a cartridge, controller profile or catalog | [Developer guides](https://teleos.games/developers/) |
| Try a live ISO or build a dedicated device | [TeleOS Boot developer preview](https://teleos.games/developers/boot/) · [VM](https://teleos.games/developers/boot/vm/) · [Hardware](https://teleos.games/developers/boot/device/) · [Updates](https://teleos.games/developers/boot/updates/) |
| Generate and download a schema 1 manifest | [Cartridge specification](https://teleos.games/cartridge-spec/#builder) |
| Give a coding agent the site guide | [Agents](https://teleos.games/agents/) · [agents.md](https://teleos.games/agents.md) · [llms.txt](https://teleos.games/llms.txt) · [Full reference](https://teleos.games/llms-full.txt) |

Page and section copy buttons use the current host so links can be tried locally. Canonical metadata, the sitemap and the Markdown guides use the production domain.

## Agent discovery and search

Both `teleos.games` and `www.teleos.games` serve the same site. The apex is canonical. Every page has early HTML help links and the host can also advertise them in an HTTP `Link` header. These point to the [agent guide](https://teleos.games/agents.md), the installation walkthrough and a compact index. The homepage, watch page and guides have Markdown alternatives. An explicit `Accept: text/markdown` request for one of these pages returns its text version. Normal browser requests receive HTML. Try both locally.

```sh
curl -I http://127.0.0.1:4173/
curl -H 'Accept: text/markdown' http://127.0.0.1:4173/
curl http://127.0.0.1:4173/agents.md
```

The GitHub menu links to TeleOS for Mac, Universal, Boot, Platform, the Game Gallery and the website. It uses a native disclosure with direct links. Check every destination without a GitHub login before publication. Each setup guide has a stable URL and names its intended OS, even when someone is reading it on another device.

Source HTML contains the page text, useful questions, descriptive titles, canonicals and social preview tags. `src/discovery.mjs` describes the project, guide sections, breadcrumbs and video in JSON-LD. Keep it consistent with the visible site. [Google’s guidance for AI search features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) also applies to the indexable pages here. Search engines and agents decide what to retrieve and display.

## Edit pages

Before changing availability, check the [compatibility guide](content/docs/compatibility.md) against the selected builds. Keep `guideVersion` separate from the published Mac `version` and `macBuild` in `src/catalog.mjs`. The same Codex prompt routes by the intended desktop. Universal is labeled as a development preview. Keep the preview status link until there is a verified release for the selected platform. Verify the release history and update the agent guide and matching Markdown with each change.

- `src/catalog.mjs` defines guide paths, navigation, the documented version, copyable prompts, game variations and tour screens. The guides target TeleOS 3.0. The published Mac reference is 3.0.4, build 32. Update the Boot preview badge separately with `bootVersion`. Keep the screenshot tour labeled as Mac 2.1.0 until those captures are replaced. [Universal](https://github.com/someone-in-texas/TeleOS-Universal) is a development preview. [Platform](https://github.com/someone-in-texas/TeleOS-Platform) holds the shared contracts. Verify all three repositories and review the published Mac version separately before deploying. Check the project’s README, specs and agent guides when updating these details.
- `content/` contains the source Markdown. Register a guide in the catalog and create `content/<id>.md`. Give every level-two and level-three heading an explicit fragment, such as `## Connect a controller {#pair}`. Keep published IDs stable when rewording headings. Link with paths such as `/docs/controllers/#pair`.
- `src/guides.mjs` renders the guide body, table of contents, syntax-highlighted snippets, embedded examples and plain Markdown. Use `prompt` as the language for a copyable Codex prompt. The `[[agent]]`, `[[tv]]`, `[[play]]`, `[[terminal]]`, `[[studio]]`, `[[localfiles]]` and `[[manifest]]` blocks have HTML and text versions.
- `src/layout.mjs` holds the shared navigation, social metadata, footer and dialogs. `src/showcase.mjs` renders Home and the tour. [Home controls](src/tour.mjs) align with a real 16∶9 screen capture. After changing that capture, check the tips, links, keyboard focus and charging indicator at phone and desktop sizes. The tour uses no device controls. Site styles and small browser modules are in `static/assets/`.
- `scripts/build.mjs` generates real directories with an `index.html` per route and an `index.md` per guide. The agent guide has the shorter path `/agents.md`. The build also writes the local search index, `llms.txt`, `llms-full.txt`, sitemap, credits and starter ZIPs. All external web links in generated pages open a new tab with `noopener noreferrer`.
- `static/examples/orbit-tap/` is the two-file Classic game. Tight and Wide use the same code with a different default angle and a separate manifest ID. Each ZIP works offline. The site never installs a game or modifies a Mac library.
- [Artwork sources and generation prompts](docs/artwork.md) document the two original illustrations and the Mac assets. Keep the [media notice](public/NOTICE.txt) and [Mac documentation license](docs/teleos-mac-license.txt). The build includes the font and Lucide notices in `dist/NOTICE.txt`.

## Review the Boot developer preview

The [Boot source](https://github.com/someone-in-texas/TeleOS-Boot) and its guides have a separate publication decision. Developer Preview 1 ships as source. Keep the ISO build instructions prominent until a downloadable image is published. Check that the public revision, license, notices and setup inputs are available before publishing these links. Verify the commands and supported hardware against that revision. Keep the regular installation prompt focused on desktop editions. The Boot overview appears in the developer guide list. Its three walkthroughs appear together inside the section.

## Update the Game Gallery

[Play Games](src/play-games.mjs) keeps a short set of featured picks. The [Game Gallery](src/gallery-page.mjs) at `/game-gallery/` lists all the games we want to feature from the [official shop](https://github.com/someone-in-texas/TeleOS-Game-Gallery/blob/main/TeleOS-Shop.xml). It is linked from Play Games and the guides, outside the main navigation.

To add a title, put a new entry at the top of `games` in [src/game-gallery.mjs](src/game-gallery.mjs). Check its ID, player count, first move and source against the reviewed game. Verify media permission and record the commit, screenshot paths, pixel dimensions, SHA-256 hashes, captions and image descriptions. The build generates the catalog, image viewers, search entries, Markdown and structured data. Change `shelves` only when the curated picks change. Leave the homepage and films as they are.

Test the player filters, deep links, keyboard, touch controls, small screens and the links to [shop publishing](content/developers/shops.md). The screenshot count follows each game’s frames.

By default an offline build writes lazy image links to pinned revisions in the game repositories and the Game Gallery for Sustain. To preview the same images offline, run `npm run cache:gallery` while connected, then rebuild. This checks the pinned bytes, keeps them in ignored `.work/gallery/` and copies only matching artwork into the next local `dist/`. Do a clean build without that cache for a site using the original URLs. Keep game images out of Git.

## Review and refresh the films

The homepage’s **Watch overview** button and `/overview/` play **Pass the controller** (2:55). It introduces the Universal preview on Windows and Linux, then follows a Mac player through a game night, installation and game creation. **Follow the compass** (1:21) is the narrated TeleOS 3.0 trailer on Play Games and at `/overview/release/`. It features all five Gallery games, a pilot transfer with Universal Saves and a separate Gallery export. Both cuts combine earlier Mac footage and new development recordings.

Each film has chapters, a transcript, English captions, a poster and a stereo MP4 download. Keep the transcript and chapter links working when timings change. Older `#at-` links are mapped in `static/assets/site.js`. Current transcript links use `#line-`. Check the website, both console READMEs and each film’s captions and downloads against the same approved cut.

Review both pages in the local preview before publishing. When the source field in the media metadata is a filename, it identifies a local master. The checksum covers that master. Keep the public upload date unset until the corresponding media is actually published. A console release and a website deployment require separate approval. Avoid refreshing a pending review cut from an earlier GitHub release.

The release film uses `launch.mp4`, `launch.json`, `launch.en.vtt`, `launch-poster.jpg` and `launch-transcript.md`. Replace those together from the approved production bundle. Set the film’s `name` and `description` in its metadata when the featured editions or content change. The play link uses the duration in the same file. Check captions, transcript timestamps and bookmarked chapters in both cuts. The update command below only refreshes the featured overview.

The homepage creates a player only after **Watch overview** is activated. The standalone page at `/overview/` also works without JavaScript. Its chapters link by name, so links keep working when the times shift. A build uses the files in `media/` and requires no video tools or GitHub connection.

To pick up a replacement from the [Mac project’s README](https://github.com/someone-in-texas/TeleOS-for-Mac), use a local installation of Git, curl, FFmpeg with libx264, and ffprobe.

```sh
npm run update:overview
npm test
npm run test:browser
```

To choose a specific revision, pass `npm run update:overview -- <full-commit-hash>`. Optionally supply a downloaded source MP4 as the second argument. The command verifies the release digest, reads chapter timing and duration, creates a web copy and poster, and brings over the matching English captions and transcript. Review these files together, including the version shown in the film. The film version can differ from the current app. Media URLs include a content fingerprint so replacing an asset refreshes cached players.

## Verify

```sh
npm test
npm run cache:gallery
npx playwright install chromium firefox webkit
npm run test:browser
```

The browser install is only needed if the matching binaries are missing. The browser suite starts and stops a separate loopback server on port 48173. Use `TEST_PORT` to override it. Tests cover local links and sections, external tab behavior, prompts, clipboard fallback, deep links, search, layouts, accessibility, the builder and interactive game. They use simulated controller input. Physical controller and TV checks require the hardware.

Run `npm run share-card` after changing the hero to regenerate `static/assets/preview.jpg` from a 1200 × 630 Chromium capture. Run `npm run share-card -- --artists` for the artist guide’s separate card. Review the results before committing.

## Hosting

The full build is the **contents of `dist/`**, including its hidden `.htaccess`. The standalone placeholder is the **contents of `public/`**. Publishing is a separate manual operation on Hostinger. No build, test, local preview or Git push deploys the site.

Keep `index.html` as the directory index. The supplied Apache-compatible rules serve Markdown as `text/markdown` with UTF-8 encoding, redirect `/AGENTS.md` to `/agents.md` and send missing paths to `/404.html` with a 404 response. Preserve byte range requests for MP4 seeking and vary any HTML cache by `Accept`. For a different host, preserve these behaviors and serve paths from the domain root. A catch-all redirect to the home page would break documentation links.
