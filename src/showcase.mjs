import { repo, universal, version, installPrompt, screens, getGuide, screenshotHeight, worlds } from './catalog.mjs'
import { icon, github, esc, textLink, arrow, external, layout } from './layout.mjs'
import { macAnswers, pcAnswers, questions } from './discovery.mjs'
import { homePanels, homeTargets } from './tour.mjs'
import { movieDialog } from './movie.mjs'

export function room(interactive = false) {
  const scenes = [
    ['comet-canyon','Comet Run','Sunset Canyon race in Comet Run'],
    ['home','Home','The TeleOS Home shelf'],
    ['comet-grid','Multiplayer','Four pilots on the starting grid'],
  ]
  return `<div class="tv-demo" ${interactive ? 'data-switcher' : ''}>
    <div class="room">
      <img src="/assets/photos/living-room.webp" alt="" width="1672" height="941" ${interactive ? '' : 'loading="lazy"'}>
      <img data-display src="/assets/screens/comet-canyon.webp" alt="Comet Run playing on a living room TV" width="1440" height="782" ${interactive ? '' : 'loading="lazy"'}>
    </div>
    ${interactive ? `<div class="segments" role="group" aria-label="Change the TV picture">${scenes.map(([image, label, alt], i) =>
      `<button type="button" data-image="${image}" data-alt="${alt}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div>` : ''}
  </div>`
}

export const overview = {
  title:'TeleOS · Free Game Console for Mac, Windows PC and Linux', url:'/', label:'Home', markdown:'/index.md',
  description:'Turn your Mac, Windows PC or Linux desktop into a free, open-source game console. Play with up to four people on your TV or make games with HTML and JavaScript.',
}

function hero() {
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="wrap hero-content">
      <div class="hero-copy">
        <a class="kicker" href="/open-source/">${icon('git-branch',17)} Free &amp; open source</a>
        <h1 id="hero-title"><b data-mac="Your Mac." data-pc="Your {computer}.">Your computer.</b> <br><span>Your console.</span></h1>
        <p data-mac="TeleOS turns your Mac into a game console. Play on TV with up to four people or make your own games." data-pc="TeleOS Universal turns your {computer} into a game console. Play on TV with up to four people or make your own games.">TeleOS turns your Mac, Windows PC or Linux desktop into a game console. Play on TV with up to four people or make your own games.</p>
        <div class="actions">
          <button type="button" class="button copy-install" data-copy="#install-prompt" data-message="Prompt copied. Paste it into Codex on the computer where you’ll play.">
            <span class="copy-ready">${icon('copy',19)} Copy Codex prompt</span>
            <span class="copy-done"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"><path d="M4 12l5 5L20 6" pathLength="1" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/></svg> Prompt copied!</span>
            <i aria-hidden="true" class="glint copy-star"></i>
            <span class="copy-sparks" aria-hidden="true"></span>
          </button>
          <a href="/install/#codex" class="button fallback-install">Install with Codex ${arrow}</a>
          <a href="/overview/" class="button secondary" data-watch>${icon('circle-play',21)} Watch overview</a>
        </div>
        <p class="install-hint">Paste into Codex to install. <a href="/install/">All install options ${arrow}</a></p>
        <nav class="edition-guides" aria-label="Setup guides">
          Set up on <a href="/install/mac/">Mac</a> · <a href="/install/windows/">Windows PC</a> · <a href="/install/linux/">Linux</a>
        </nav>
        <a class="edition-link" hidden href="/install/#universal" data-pc-href="/install/#requirements">
          <span data-pc="Also available for Mac">TeleOS Universal for Windows and Linux</span> ${arrow}
        </a>
      </div>
      <div class="hero-art" aria-hidden="true">
        <i class="orbit"></i>
        <img src="/assets/photos/controller.webp" alt="" width="1536" height="1024" fetchpriority="high">
        <i class="glint g1"></i><i class="glint g2"></i><i class="glint g3"></i>
      </div>
    </div>
  </section>`
}

const tour = [
  'Choose a cover to play. Return Home to pause and pick up where you left off.',
  'Chase 42 stars in Comet Run or race a friend. The Mac edition includes it, and you can add it on Windows and Linux.',
  'Connect up to four players, test buttons and swap seats between rounds.',
  'Save a screenshot and try a filter on a copy.',
  'Browse your time by game, day or month. Your history stays on your computer.',
]
const macTour = [
  'Choose a cover to play. Press ⌘H to suspend, then press it again to resume.',
  'A space racer comes with the console. Chase 42 stars or race a friend.',
  null,
  'Save a screenshot with ⇧⌘S and try a filter on a copy.',
  'Browse your time by game, day or month. Your history stays on your Mac.',
]
const pcTour = [
  'Choose a cover to play. Press Ctrl+Enter to suspend and Enter to resume.',
  'Add the optional Comet Run game. Chase 42 stars or race a friend.',
  null,
  'Save a screenshot with Ctrl+Shift+S and try a filter on a copy.',
  'Browse your time by game, day or month. Your history stays on your {computer}.',
]
const desktopCopy = (mac,pc) => (mac ? ` data-mac="${esc(mac)}"` : '') + (pc ? ` data-pc="${esc(pc)}"` : '')

function homeTour() {
  return `<section class="wrap section overview-tour" id="tour" data-switcher aria-labelledby="tour-title">
    <div class="section-heading">
      <div><p class="eyebrow">Inside TeleOS</p><h2 id="tour-title">A closer look.</h2></div>
      ${textLink('/preview/','Open the interactive tour')}
    </div>
    <div class="spotlight">
      <div class="preview-frame">
        <button type="button" class="zoomable" data-zoom aria-label="Enlarge the selected console screen">
          <img data-display width="1440" height="810" loading="lazy" src="/assets/screens/home.webp" alt="${screens[0].alt}">
          <span>${icon('maximize-2',18)}</span>
        </button>
      </div>
      <div class="feature-tabs" role="group" aria-label="Preview a feature">
        ${screens.slice(0,5).map(({image, alt, label, icon: symbol}, i) =>
          `<button type="button" data-image="${image}" data-alt="${esc(alt)}" aria-pressed="${i === 0}">
            ${icon(symbol,23)} <span>${label}</span>
            <small${desktopCopy(macTour[i],pcTour[i])}>${esc(tour[i])}</small>
          </button>`).join('')}
      </div>
    </div>
  </section>`
}

export function home() {
  const content = hero() + homeTour() + `
  <section class="wrap section split-features" aria-label="Ways to play">
    <a class="feature tv-feature" href="/tv/">
      ${room()}
      <div class="feature-text"><p class="eyebrow">Play on TV</p><h2>Four players. One sofa.</h2>
      <p data-mac="Mirror your Mac, pick up your controllers and start a four-player race in Comet Run." data-pc="Connect your {computer} to the TV, pick up your controllers and start a four-player race in Comet Run.">Connect your computer to the TV, pick up your controllers and start a four-player race in Comet Run.</p>
      <span class="text-link">Set up your TV ${arrow}</span></div>
    </a>
    <a class="feature build-feature" href="/make-games/">
      <div class="orbit-poster" aria-hidden="true">
        <div class="poster-track"><i></i><b></b></div>
        <div class="poster-caption">Orbit<br><em>Tap</em></div>
      </div>
      <div class="feature-text"><p class="eyebrow">Make games</p><h2>Build your first cartridge.</h2>
      <p>Try Orbit Tap in the browser. Download its two files, change a rule with Codex and play your version.</p>
      <span class="text-link">Play and build ${arrow}</span></div>
    </a>
  </section>
  <section class="wrap home-games" aria-labelledby="games-title">
    <div>
      <p class="eyebrow">${icon('compass',18)} TeleOS Game Gallery</p>
      <h2 id="games-title">What should we play?</h2>
      <p data-mac="Race with friends, bring a lost rock home, light an island or record a song at a train station. Open Discover on your Mac to find more free games from the TeleOS team." data-pc="Race with friends, bring a lost rock home, light an island or record a song at a train station. Open Discover on your {computer} to find more free games from the TeleOS team.">Race with friends, bring a lost rock home, light an island or record a song at a train station. Open Discover to find more free games from the TeleOS team.</p>
      <div class="actions"><a class="button" href="/play-games/">Meet the games ${arrow}</a>${textLink('/docs/shops/','How shops work')}</div>
    </div>
    <img src="/assets/photos/game-night.webp" alt="Two controllers ready in front of the TeleOS Game Gallery on a TV." loading="lazy" width="1440" height="810">
  </section>
  <section class="section quick-install" id="install" aria-labelledby="start-title">
    <div class="wrap install-row">
      <div>
        <p class="eyebrow">Get started</p>
        <h2 id="start-title">Install with Codex.</h2>
        <p data-mac="Copy the prompt into Codex on your Mac. Review the source together, build TeleOS and open your first game." data-pc="Copy the prompt into Codex on your {computer}. Review the source together, start TeleOS Universal and open your first game.">Copy the same prompt into Codex on Mac, Windows or Linux. Review the source together and open your first game.</p>
        <p class="muted" data-mac="Requires macOS 14 or later and Swift 6. Claude Code and other local coding agents work too." data-pc="Source preview for {system} desktops on x64 or ARM64. You’ll need Git, Node.js with npm and Python.">Use TeleOS for Mac on macOS or the TeleOS Universal source preview on Windows and Linux.</p>
        ${textLink('/install/','See every install method')}
      </div>
      <div class="prompt-card">
        <div>${icon('square-terminal',22)} <strong>Codex</strong><button type="button" class="mini-copy" data-copy="#install-prompt">${icon('copy',16)} Copy prompt</button></div>
        <p id="install-prompt">${esc(installPrompt)}</p>
        <a href="/agents.md">${icon('bot',19)} Agent instructions · agents.md ${arrow}</a>
      </div>
    </div>
  </section>
  <section class="wrap section open-row" aria-labelledby="open-title">
    <div><p class="eyebrow">Free &amp; open source</p><h2 id="open-title">The code is yours to explore.</h2>
      <p>TeleOS runs games from disk. Play offline, read the MIT-licensed source or sell your own games. TeleOS takes no cut.</p>
      <div class="actions"><a class="button secondary" href="/open-source/#play" data-mac-href="${repo}" data-pc-href="${universal}">${github} <span data-mac="View on GitHub" data-pc="View on GitHub">Explore both editions</span> ${external}</a> ${textLink('/open-source/','License & media')}</div>
    </div>
    <div class="path-list">
      ${[['docs/getting-started','Player guides','/docs/'],['developers/first-cartridge','Developer guides','/developers/'],['cartridge-spec','Cartridge specification','/cartridge-spec/'],['agents','For coding agents','/agents/']].map(([id, label, href]) =>
        `<a href="${href}">${icon(getGuide(id).icon,21)} ${label} ${arrow}</a>`).join('')}
    </div>
  </section>
  <section class="wrap section questions" id="questions" aria-labelledby="questions-title">
    <div><p class="eyebrow">About TeleOS</p><h2 id="questions-title">Common questions.</h2></div>
    <div>
      ${questions.map(([id, question, answer, href, label]) => `<details id="${id}">
        <summary>${esc(question)} ${icon('chevron-down',20)}</summary>
        <p${desktopCopy(macAnswers[id],pcAnswers[id])}>${esc(answer)}</p>
        <div>${id === 'requirements'
          ? `<a class="text-link" href="${href}" data-mac-href="/install/#requirements" data-pc-href="/install/#universal"><span data-mac="Check your Mac" data-pc="Check your {computer}">${esc(label)}</span> ${arrow}</a>`
          : textLink(href,label)}
          <button type="button" class="icon-button" data-share="/#${id}" aria-label="Copy link to this answer" title="Copy link to this answer">${icon('link',17)}</button>
        </div>
      </details>`).join('')}
    </div>
  </section>`
  return layout(overview, content + movieDialog(), 'home', '<link rel="preload" as="image" href="/assets/twilight.webp">')
}

function worldList(screen) {
  return `<nav class="worlds" aria-label="Explore Comet Run worlds">${worlds.map(world =>
    `<a href="${world.url}" ${world === screen ? 'aria-current="page"' : ''}>
      <img src="/assets/thumbs/${world.image}.webp" width="320" height="${Math.round(screenshotHeight(world.image)*320/1440)}" alt="" loading="lazy">
      <span>${esc(world.heading)}</span></a>`).join('')}</nav>`
}

export function preview(screen) {
  const index = screens.findIndex(s => s.id === screen.id)
  const prev = screens.at(index-1)
  const next = screens[(index+1) % screens.length]
  const content = `<section class="wrap tour-view" data-tour>
    <div class="tour-bar">
      <h1>Console tour</h1>
      <nav aria-label="Preview screens" class="screen-list">${screens.map(item =>
        `<a href="${item.url}" ${item.id === screen.id ? 'aria-current="location"' : ''}>${icon(item.icon, 17)} ${item.label}</a>`).join('')}</nav>
      <button class="icon-button" data-share aria-label="Copy link to this preview" title="Copy preview link">${icon('link',20)}</button>
    </div>
    <div class="tour-stage">
      <div class="tour-image${screen.id === 'home' ? ' tour-home' : ''}">
        <img src="/assets/screens/${screen.image}.webp" width="1440" height="${screenshotHeight(screen.image)}" alt="${esc(screen.alt)}" fetchpriority="high">
        ${screen.id === 'home' ? homeTargets() :
          `<button class="icon-button" type="button" data-zoom aria-label="Enlarge screenshot">${icon('maximize-2',18)}</button>`}
      </div>
      <div class="tour-aside">
        <div><div class="eyebrow">${icon(screen.icon, 18)} ${screen.label} · ${index+1} / ${screens.length}</div>
          <h2>${screen.heading}</h2><p>${esc(screen.description)}</p>
          ${textLink(getGuide(screen.guide).url, 'Read the guide')}</div>
        <div class="tour-arrows">
          <a class="icon-button" href="${prev.url}" data-prev aria-label="Previous screen, ${prev.label}">${icon('arrow-left')}</a>
          <a class="button small secondary" href="${next.url}" data-next>${next.label} ${arrow}</a>
        </div>
      </div>
    </div>
    ${screen.id === 'home' ? homePanels() : ''}
    ${screen.id === 'comet-run' ? worldList(screen) : ''}
    <p class="tour-help">Interactive screenshot tour · TeleOS ${version} <span>Use ← and → to explore</span></p>
    <div class="tour-bottom"><h2>Ready to play?</h2><div class="actions"><a class="button" href="/install/">Install TeleOS ${arrow}</a>${textLink('/make-games/#play','Try a playable cartridge')}</div></div>
  </section>`
  const resources = screen.id === 'home'
    ? '<link rel="stylesheet" href="/assets/tour.css"><script type="module" src="/assets/tour.js"></script>' : ''
  return layout(screen, content, 'preview', resources)
}
