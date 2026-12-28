import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseHTML } from 'linkedom'
import { strToU8, zipSync } from 'fflate'
import { guides, screens, site, repo, universal, platform, variants, worlds } from '../src/catalog.mjs'
import { artwork, games, cached, filename, remote } from '../src/game-gallery.mjs'
import { galleryPage, gameGallery, galleryMarkdown } from '../src/gallery-page.mjs'
import { playPage, playGames, playMarkdown } from '../src/play-games.mjs'
import { home, overview, preview } from '../src/showcase.mjs'
import { headMetadata, layout } from '../src/layout.mjs'
import { readGuide, guide, hub, hubs } from '../src/guides.mjs'
import { homeMarkdown, linkHeader, questions } from '../src/discovery.mjs'
import { movies, watch, movieAssets } from '../src/movie.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
process.chdir(root)
const output = join(root, 'dist')
const read = name => readFileSync(name, 'utf8')
function write(name, value) {
  const file = join(output, name)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, value)
}
rmSync(output, { recursive: true, force: true })
cpSync('static', output, { recursive: true })
for (const name of movieAssets) cpSync('media/'+name,join(output,'media',name))
write('.htaccess',read('static/.htaccess').replace('{{linkHeader}}', linkHeader))
// The standalone coming-soon page and full site share these brand assets.
for (const name of ['teleos.png','twilight.webp','github.svg']) {
  cpSync('public/assets/'+name,join(output,'assets',name))
}

// The production host caches images, scripts and stylesheets for a week.
// Keep stable paths, with a new URL whenever the file's bytes change.
const assetURLs = new Map()
function assetURL(path) {
  if (!assetURLs.has(path)) {
    const key = createHash('sha256').update(readFileSync(join(output, path))).digest('hex').slice(0, 12)
    assetURLs.set(path, path + '?v=' + key)
  }
  return assetURLs.get(path)
}
write('assets/guides.css', read('static/assets/guides.css')
  .replace(/url\((thumbs\/[\w-]+\.webp)\)/g, (_, path) => 'url(' + assetURL('/assets/' + path) + ')'))

let credits = read('public/NOTICE.txt') + '\n' + read('docs/teleos-mac-license.txt')
for (const [type, font] of Object.entries({ display:'plus-jakarta-sans', body:'inter' })) {
  const dir = `node_modules/@fontsource-variable/${font}`
  write(`assets/type/${type}.woff2`, readFileSync(`${dir}/files/${font}-latin-wght-normal.woff2`))
  credits += `\n${font}\n\n${read(dir+'/LICENSE')}\n`
}
credits += `\nLucide icons\n\n${read('node_modules/lucide-static/LICENSE')}\n`
write('NOTICE.txt',credits)

const pages = []
const index = []
const markdown = new Map()
function publish(page, html) {
  const {document} = parseHTML(html)
  for (const node of document.querySelectorAll('link[rel="stylesheet"][href^="/assets/"], script[src^="/assets/"], img[src^="/assets/screens/"], img[src^="/assets/thumbs/"]')) {
    const attr = node.hasAttribute('href') ? 'href' : 'src'
    node.setAttribute(attr, assetURL(node.getAttribute(attr)))
  }
  for (const button of document.querySelectorAll('button[data-image]')) {
    button.setAttribute('data-screen-src', assetURL('/assets/screens/' + button.dataset.image + '.webp'))
  }
  // Apply the same link behavior to authored Markdown and generated navigation.
  for (const link of document.querySelectorAll('a[href]')) {
    const href = new URL(link.getAttribute('href'), site + page.url)
    if (href.origin === site) continue
    if (href.protocol !== 'https:') throw new Error(`Unexpected link ${href}`)
    link.setAttribute('target','_blank')
    link.setAttribute('rel','noopener noreferrer')
    const label = link.getAttribute('aria-label') || link.textContent.trim()
    link.setAttribute('aria-label',label + ' (opens in a new tab)')
    if (link.closest('.prose')) link.classList.add('external-link')
  }
  if (page.url === '/404.html') {
    write('404.html', document.toString())
    return
  }
  write(page.url + 'index.html', document.toString())
  pages.push(site + page.url)
  const title = page.label && !page.title.includes(page.label) ? page.label + ' · ' + page.title : page.title
  index.push({ url:page.url, title, section:'', text:page.description })
  for (const heading of document.querySelectorAll('.prose h2, .prose h3')) {
    const lines = []
    let sibling = heading.nextElementSibling
    while (sibling && !sibling.matches('h2,h3')) {
      lines.push(sibling.textContent)
      sibling = sibling.nextElementSibling
    }
    const text = lines.join(' ').replace(/\s+/g,' ').trim()
    index.push({ url:page.url+'#'+heading.id, title:page.title, section:heading.textContent, text })
  }
}
publish(overview,home())
// A cold build never needs a network connection. Local previews can use
// npm run cache:gallery to test the real artwork offline.
const images = new Map()
for (const frame of artwork) {
  const bytes = cached(frame)
  const asset = '/assets/games/' + filename(frame)
  if (bytes) write(asset,bytes)
  images.set(frame.hash, bytes ? asset : remote(frame))
}
for (const [page,render,guideText] of [[playPage,playGames,playMarkdown],[galleryPage,gameGallery,galleryMarkdown]]) {
  publish(page,render(images))
  const content = guideText()
  write(page.markdown,content)
  markdown.set(page.id,content)
}
// One result per game, even when a title is also featured on Play Games.
for (const game of games) {
  index.push({url:galleryPage.url+'#'+game.id,title:galleryPage.title,section:game.name,text:[game.genre,game.about,game.hint].join(' ')})
}
for (const movie of movies) {
  publish(movie.page,watch(movie))
  write(movie.page.markdown,movie.transcript)
}
const introduction = homeMarkdown()
write(overview.markdown, introduction)
for (const [id, section, text] of questions) {
  index.push({url:'/#'+id, title:'Common questions', section, text})
}
for (const screen of [...screens, ...worlds]) publish(screen, preview(screen))
hubs.forEach(page => publish(page,hub(page)))
for (const page of guides) {
  const article = readGuide(page)
  publish(page,guide(page, article))
  write(page.markdown, article.markdown)
  markdown.set(page.id,article.markdown)
}
const missing = {url:'/404.html',title:'Page not found',description:'Find the console, an installation walkthrough or a guide.'}
publish(missing,layout(missing,`<div class="wrap missing"><p class="eyebrow">404</p>
  <h1>Page not found</h1><p>Try the console tour or search the guides.</p>
  <div class="actions"><a class="button" href="/">Back home</a><button class="button secondary" data-search>Search guides</button></div></div>`,'error'))

// Keep site-specific metadata out of the two-file offline cartridge.
const game = read('static/examples/orbit-tap/index.html')
const {document: gameDoc} = parseHTML(game)
const description = gameDoc.querySelector('meta[name=description]')
const gamePage = {url:'/examples/orbit-tap/', title:gameDoc.title, description:description.getAttribute('content')}
description.remove()
gameDoc.querySelector('title').outerHTML = headMetadata(gamePage)
publish(gamePage,gameDoc.toString())

write('assets/search.json',JSON.stringify(index))
write('llms.txt', `# TeleOS

> Free, open-source game console. Choose TeleOS for Mac on macOS or the TeleOS Universal development preview on Windows and Linux. Use the selected checkout for version-specific instructions.

## Start here

- [Install TeleOS with Codex or another local agent](${site}/agents.md)
- [Install and verify TeleOS](${site}/install/index.md)
- [TeleOS for Mac](${repo}) · [Mac installation instructions](https://raw.githubusercontent.com/someone-in-texas/TeleOS-for-Mac/main/docs/agent-install-instructions.md)
- [TeleOS Universal](${universal}) · [Windows and Linux installation instructions](https://raw.githubusercontent.com/someone-in-texas/TeleOS-Universal/main/docs/agent-install-instructions.md)
- [Overview and common questions](${site}/index.md)
- [Featured games](${site}/play-games/index.md) · [TeleOS Game Gallery](${site}/game-gallery/index.md)
- [Overview transcript](${site}/overview/index.md)
- [Follow the compass transcript](${site}/overview/release/index.md)
- [Complete guides in one text file](${site}/llms-full.txt)
- [Universal game authoring](${universal}/blob/main/docs/authoring.md)
- [Universal Saves for players](${site}/docs/saves/index.md) · [Game developer guide](${site}/developers/saves/index.md)
- [TeleOS Platform](${platform}) holds shared contracts. Only the selected console is needed to play or develop games.
- [Mac repository instructions](https://raw.githubusercontent.com/someone-in-texas/TeleOS-for-Mac/main/AGENTS.md)
- [Make games on Mac with an agent](https://raw.githubusercontent.com/someone-in-texas/TeleOS-for-Mac/main/docs/agent-game-instructions.md)

## Guides

${guides.filter(p => !['agents','install'].includes(p.id)).map(p => `- [${p.title}](${site}${p.markdown}) — ${p.description}`).join('\n')}
`)
const agentGuide = markdown.get('agents')
markdown.delete('agents')
write('llms-full.txt', [introduction,agentGuide,...markdown.values(),...movies.map(movie=>movie.transcript)].join('\n---\n\n'))
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>\n`)
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`)

// Classic is byte-for-byte the embedded game. The other variants only
// change the default target size and give each experiment its own identity.
const xml = read('static/examples/orbit-tap/cartridge.xml')
for (const {arc, label, suffix, download} of variants) {
  const folder = 'OrbitTap' + (suffix ? '-' + label : '')
  const manifest = suffix ? xml
    .replace('id="example.orbit-tap"', `id="example.orbit-tap${suffix}"`)
    .replace('<title>Orbit Tap</title>', `<title>Orbit Tap · ${label}</title>`) : xml
  const files = {
    [folder + '/cartridge.xml']: strToU8(manifest),
    [folder + '/index.html']: strToU8(game.replace('const defaultArc = 64', 'const defaultArc = ' + arc)),
  }
  write(download,zipSync(files,{mtime:new Date(2026,0,1)}))
}
console.log(`Built ${pages.length} pages, ${guides.length} Markdown guides and a playable starter in dist/`)
