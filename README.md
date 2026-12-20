# TeleOS website

Static website for [TeleOS for Mac](https://github.com/someone-in-texas/TeleOS-for-Mac) at [teleos.games](https://teleos.games/).

![TeleOS for Mac. Your Mac. Your console.](static/assets/preview.jpg)

## Preview the full site

Use Node.js 22.13 or newer and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [127.0.0.1:4173](http://127.0.0.1:4173/). The server listens on this computer only. Run `npm run build` after making changes and reload the page. Use `PORT=4175 npm run dev` to choose another port, or `npm run preview` to serve an existing build. There is no server process or JavaScript framework to install on the web host.

The [standalone coming-soon page](public/index.html) stays in `public/`. Open it directly to preview it. It has its own share image. The full build reuses the original logo, sky and GitHub mark from `public/assets/`.

## Explore the site

| Try | Page |
| --- | --- |
| Copy the installation prompt or install by hand | [Install TeleOS](https://teleos.games/install/#codex) |
| Open Terminal for the first time and install Codex | [Optional beginner guide](https://teleos.games/docs/terminal/#install-codex) |
| Watch the film with captions and a transcript | [Overview](https://teleos.games/overview/) |
| Explore the console and seven Comet Run worlds | [Interactive tour](https://teleos.games/preview/) |
| Connect the TV and gather four players | [Play on TV](https://teleos.games/tv/#multiplayer) |
| Play Orbit Tap and download the variation you chose | [Make a game](https://teleos.games/make-games/#play) |
| Find a control, game or save | [Player guides](https://teleos.games/docs/) |
| Build a cartridge, controller profile or catalog | [Developer guides](https://teleos.games/developers/) |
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

Source HTML contains the page text, useful questions, descriptive titles, canonicals and social preview tags. `src/discovery.mjs` describes the project, guide sections, breadcrumbs and video in JSON-LD. Keep it consistent with the visible site. [Google’s guidance for AI search features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) also applies to the indexable pages here. Search engines and agents decide what to retrieve and display.

## Edit pages

- `src/catalog.mjs` defines guide paths, navigation, the documented version, copyable prompts, game variations and tour screens. The guides follow the [public Mac project at version 1.9.1, build 16](https://github.com/someone-in-texas/TeleOS-for-Mac/tree/5f253fad8247e1e7976df034aa6bd5f7a7b97493). Check the project’s README, specs and agent guides when updating these details.
- `content/` contains the source Markdown. Register a guide in the catalog and create `content/<id>.md`. Give every level-two and level-three heading an explicit fragment, such as `## Connect a controller {#pair}`. Keep published IDs stable when rewording headings. Link with paths such as `/docs/controllers/#pair`.
- `src/guides.mjs` renders the guide body, table of contents, syntax-highlighted snippets, embedded examples and plain Markdown. Use `prompt` as the language for a copyable Codex prompt. The `[[agent]]`, `[[tv]]`, `[[play]]`, `[[terminal]]` and `[[manifest]]` blocks have HTML and text versions.
- `src/layout.mjs` holds the shared navigation, social metadata, footer and dialogs. `src/showcase.mjs` renders Home and the tour. Site styles and small browser modules are in `static/assets/`.
- `scripts/build.mjs` generates real directories with an `index.html` per route and an `index.md` per guide. The agent guide has the shorter path `/agents.md`. The build also writes the local search index, `llms.txt`, `llms-full.txt`, sitemap, credits and starter ZIPs. All external web links in generated pages open a new tab with `noopener noreferrer`.
- `static/examples/orbit-tap/` is the two-file Classic game. Tight and Wide use the same code with a different default angle and a separate manifest ID. Each ZIP works offline. The site never installs a game or modifies a Mac library.
- [Artwork sources and generation prompts](docs/artwork.md) document the two original illustrations and the Mac assets. Keep the [media notice](public/NOTICE.txt) and [Mac documentation license](docs/teleos-mac-license.txt). The build includes the font and Lucide notices in `dist/NOTICE.txt`.

## Refresh the overview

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
npx playwright install chromium firefox webkit
npm run test:browser
```

The browser install is only needed if the matching binaries are missing. The browser suite starts and stops a separate loopback server on port 48173. Use `TEST_PORT` to override it. Tests cover local links and sections, external tab behavior, prompts, clipboard fallback, deep links, search, layouts, accessibility, the builder and interactive game. They use simulated controller input. Physical controller and TV checks require the hardware.

Run `npm run share-card` after changing the hero to regenerate `static/assets/preview.jpg` from a 1200 × 630 Chromium capture. Review the result before committing.

## Hosting

The full build is the **contents of `dist/`**, including its hidden `.htaccess`. The standalone placeholder is the **contents of `public/`**. Publishing is a separate manual operation on Hostinger. No build, test, local preview or Git push deploys the site.

Keep `index.html` as the directory index. The supplied Apache-compatible rules serve Markdown as `text/markdown` with UTF-8 encoding, redirect `/AGENTS.md` to `/agents.md` and send missing paths to `/404.html` with a 404 response. Preserve byte range requests for MP4 seeking and vary any HTML cache by `Accept`. For a different host, preserve these behaviors and serve paths from the domain root. A catch-all redirect to the home page would break documentation links.
