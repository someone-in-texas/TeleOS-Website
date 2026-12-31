import { readFileSync } from 'node:fs'
import { repo, universal, boot, platform, websiteRepo, site, version, getGuide } from './catalog.mjs'
import { gallery } from './game-gallery.mjs'
import { agentFiles, structuredData } from './discovery.mjs'

export const esc = value => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

const icons = new Map()
export function icon(name, size = 20) {
  if (!icons.has(name)) {
    const svg = readFileSync(`node_modules/lucide-static/icons/${name}.svg`, 'utf8')
    icons.set(name, svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1, svg.indexOf('</svg')).trim())
  }
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons.get(name)}</svg>`
}

export const github = '<img class="github-mark" src="/assets/github.svg" width="21" height="21" alt="">'
export const brand = `<a href="/" aria-label="TeleOS home" class="brand"><img src="/assets/teleos.png" width="50" height="50" alt="">TeleOS</a>`
export const arrow = icon('arrow-right', 18)
export const permalink = (id, label) => `<a class="permalink" href="#${id}" data-section title="Copy section link" aria-label="Copy link to ${esc(label)}">${icon('link',17)}</a>`
export const external = icon('arrow-up-right', 16)
export const textLink = (href, text) => `<a class="text-link" href="${href}">${esc(text)} ${href.startsWith('https:') ? external : arrow}</a>`
export const guideCard = id => {
  const page = getGuide(id)
  return `<a class="guide-card" href="${page.url}"><span class="card-icon">${icon(page.icon, 22)}</span>
    <div><h3>${esc(page.label)}</h3><p>${esc(page.description)}</p></div>${arrow}</a>`
}
export const searchButton = `<button type="button" class="search-button" data-search>${icon('search', 18)} <span>Search guides</span> <kbd>/</kbd></button>`

function repositories() {
  const links = [
    ['laptop', 'TeleOS for Mac', 'Native app for macOS', repo],
    ['monitor', 'TeleOS Universal', 'Windows and Linux · Development preview', universal],
    ['disc-3', 'TeleOS Boot', 'Build from source · Developer preview', boot],
    ['layers', 'TeleOS Platform', 'Shared specifications and tests', platform],
    ['library-big', 'Game Gallery', 'Official game catalog', gallery],
    ['globe', 'TeleOS Website', 'Source for teleos.games', websiteRepo],
  ]
  return `<details class="repositories">
    <summary class="icon-button nav-github" aria-label="GitHub repositories" title="GitHub repositories">${github}${icon('chevron-down',13)}</summary>
    <nav aria-label="TeleOS on GitHub" class="repo-panel">
      <p>GitHub repositories</p>
      ${links.map(([symbol,title,detail,href]) =>
        `<a href="${href}" aria-label="${title}, ${detail}">
          ${icon(symbol,20)}
          <span><strong>${title}</strong> <small>${detail}</small></span>
          ${external}
        </a>`).join('')}
    </nav>
  </details>`
}

function header(url) {
  const links = [
    ['/preview/', 'Tour'], ['/tv/', 'Play on TV'], ['/make-games/', 'Make Games'], ['/play-games/', 'Play Games'],
    ['/docs/', 'Docs'], ['/developers/', 'Developers'], ['/agents/', 'For Agents'],
  ]
  return `<a class="skip" href="#main">Skip to content</a>
    <header class="masthead"><div class="wrap nav-row">
      ${brand}
      <nav id="site-nav" aria-label="Main">${links.map(([href, text]) =>
        `<a href="${href}" ${url.startsWith(href) || (href === '/developers/' && ['/cartridge-spec/', '/for-artists/'].includes(url)) ? 'aria-current="location"' : ''}>${text}</a>`
      ).join('')}
        <a class="mobile-link" href="/agents.md">${icon('file-text', 18)} agents.md</a>
        <button class="compact-search" type="button" data-search>${icon('search',18)} Search guides</button>
      </nav>
      <div class="nav-tools">
        <button class="icon-button" data-search type="button" aria-label="Search guides" title="Search guides (/)">${icon('search', 20)}</button>
        ${repositories()}
        <a href="/install/" class="button small" aria-label="Install TeleOS"><span>Install<span class="install-name"> TeleOS</span></span> ${icon('arrow-down-to-line', 16)}</a>
        <button class="icon-button menu-button" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">${icon('menu', 24)}${icon('x', 24)}</button>
      </div>
    </div></header>`
}

function footer() {
  return `<footer class="site-footer">
    <div class="wrap">
      <div class="footer-links">
        <div>${brand}<p data-mac="A free, open-source game console for Mac." data-pc="A free, open-source game console for Windows and Linux.">A free, open-source game console for Mac, Windows and Linux.</p></div>
        <div><h2>Play</h2>
          <a href="/install/">Install TeleOS</a><a href="/overview/">Watch overview</a><a href="/preview/">Console tour</a>
          <a href="/tv/">Play on TV</a><a href="/play-games/">Play Games</a>
          <a href="/docs/shops/">Discover &amp; shops</a><a href="/docs/comet-run/">Comet Run</a>
        </div>
        <div><h2>Learn</h2>
          <a href="/install/mac/">Mac setup</a><a href="/install/windows/">Windows setup</a><a href="/install/linux/">Linux setup</a>
          <a href="/docs/">Player docs</a><a href="/developers/">Developer docs</a>
          <a href="/make-games/">Make games</a><a href="/cartridge-spec/">Cartridge spec</a>
        </div>
        <div><h2>For agents</h2><a href="/agents/">Agent guide</a>
          <a href="/agents.md">agents.md</a><a href="/llms.txt">llms.txt</a><a href="/llms-full.txt">Full text</a>
        </div>
        <div><h2>Project</h2><a href="/open-source/">Open source</a>
          <a href="/open-source/#play" data-mac-href="${repo}" data-pc-href="${universal}">GitHub ${external}</a>
          <a href="/open-source/#releases" data-mac-href="${repo}/releases" data-pc-href="/docs/compatibility/#universal" data-pc="Preview status">Releases ${external}</a>
          <a href="/open-source/#contribute" data-mac-href="${repo}/issues" data-pc-href="${universal}/issues">Report an issue ${external}</a>
        </div>
      </div>
      <div class="footer-base"><span data-mac="TeleOS for Mac · v${version}" data-pc="TeleOS Universal · {system} development preview">TeleOS for Mac · TeleOS Universal</span>
        <a href="/open-source/#license" data-mac-href="${repo}/blob/main/LICENSE" data-pc-href="${universal}/blob/main/LICENSE">MIT license ${external}</a>
        <a href="/NOTICE.txt">Media &amp; credits</a>
        <a href="#top">Back to top ${icon('arrow-up', 15)}</a>
      </div>
    </div></footer>`
}

function utilities() {
  return `<div id="notice" class="toast" role="status" aria-live="polite"></div>
  <dialog id="search" class="popup" aria-label="Search TeleOS guides">
    <div class="search-line">${icon('search', 22)}
      <input type="search" aria-label="Search TeleOS guides" id="query" placeholder="Search TeleOS guides…" autofocus autocomplete="off">
      <button class="icon-button" type="button" data-close aria-label="Close search">${icon('x')}</button>
    </div>
    <div class="results" aria-label="Search results"></div>
    <div class="search-help"><span role="status" id="result-status"></span><span>↑ ↓ Move &nbsp; ↵ Open &nbsp; Esc Close</span></div>
  </dialog>
  <dialog id="lightbox" aria-label="Larger image"><button class="icon-button" type="button" data-close aria-label="Close image">${icon('x',24)}</button><div></div></dialog>
  <dialog id="manual-copy" class="popup" aria-labelledby="copy-heading">
    <div class="search-line"><h2 id="copy-heading">Copy the selected text</h2>
    <button class="icon-button" type="button" data-close aria-label="Close">${icon('x')}</button></div>
    <textarea readonly aria-label="Text to copy"></textarea>
  </dialog>`
}

export function headMetadata(page, sections = []) {
  const title = page.searchTitle || (page.title.includes('TeleOS') ? page.title : `${page.title} · TeleOS`)
  const error = page.url === '/404.html'
  const image = page.video?.thumbnailUrl || site+(page.shareImage || '/assets/preview.jpg')
  const alt = page.video?.name || page.shareAlt || 'TeleOS, a free game console for Mac, Windows PC and Linux'
  return `<title>${esc(title)}</title>
  <meta name="description" content="${esc(page.description)}">
  ${agentFiles.map(([path, type, label]) =>
    `<link rel="help" href="${path}" type="${type}" title="${esc(label)}">`).join('\n  ')}
  ${page.markdown ? `<link rel="alternate" type="text/markdown" href="${page.markdown}" title="${esc(page.title)} in Markdown">` : ''}
  <link rel="canonical" href="${site}${page.url}">
  <meta name="robots" content="${error ? 'noindex' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
  <link rel="icon" type="image/png" href="/assets/teleos.png">
  <link rel="apple-touch-icon" href="/assets/teleos.png">
  <link rel="license" href="/NOTICE.txt">
  <meta property="og:site_name" content="TeleOS">
  <meta property="og:locale" content="en_US">
  <meta property="og:type" content="${page.group ? 'article' : 'website'}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="${site}${page.url}">
  <meta property="og:image" content="${esc(image)}">
  ${page.video ? '' : '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'}
  <meta property="og:image:alt" content="${esc(alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(page.description)}">
  <meta name="twitter:image" content="${esc(image)}">
  <meta name="twitter:image:alt" content="${esc(alt)}">
  ${error ? '' : `<script type="application/ld+json">${structuredData(page, sections)}</script>`}`
}

export function layout(page, content, type, preload = '', sections = []) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${headMetadata(page, sections)}
  <meta name="theme-color" content="#060814">
  <link rel="preload" href="/assets/type/display.woff2" as="font" type="font/woff2" crossorigin>
  ${preload}
  <link rel="stylesheet" href="/assets/site.css">
  ${type !== 'home' ? '<link rel="stylesheet" href="/assets/guides.css">' : ''}
  <script type="module" src="/assets/site.js"></script>
</head>
<body class="${type}-page" id="top"${page.setup ? ` data-setup="${page.setup}"` : ''}>
  ${header(page.url)}
  <main id="main">${content}</main>
  ${footer()}
  ${utilities()}
</body>
</html>`
}
