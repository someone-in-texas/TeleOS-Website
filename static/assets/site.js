const one = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => [...root.querySelectorAll(selector)]
const menu = one('#site-nav')
const menuButton = one('.menu-button')
const notice = one('#notice')
let noticeTimeout

// The page works on every desktop without a script. Only personalize when
// the browser's desktop signals agree. Never change the URL, title or prompt.
function desktopSystem() {
  if (['localhost','127.0.0.1','[::1]'].includes(location.hostname)) {
    const preview = new URLSearchParams(location.search).get('os')
    if (['all','mac','windows','linux'].includes(preview)) return preview
  }
  const hints = navigator.userAgentData
  const ua = navigator.userAgent || ''
  const platforms = [hints?.platform, navigator.platform].filter(Boolean)
  if (hints?.mobile || /Android|CrOS|Chrome OS|iPhone|iPad|iPod|Mobile|Tablet|Windows Phone/i.test([ua,...platforms].join(' '))) return 'all'
  const systems = new Set()
  for (const value of platforms) {
    if (/^(Mac|MacIntel|MacARM64|macOS)$/i.test(value)) systems.add('mac')
    if (/^Win(32|64|dows)$/i.test(value)) systems.add('windows')
    if (/^Linux( |$)/i.test(value)) systems.add('linux')
  }
  if (/Macintosh/i.test(ua)) systems.add('mac')
  if (/Windows NT/i.test(ua)) systems.add('windows')
  if (/X11;.*Linux/i.test(ua)) systems.add('linux')
  // iPadOS can request a desktop site with the same platform as a Mac.
  if (systems.has('mac') && navigator.maxTouchPoints > 1) return 'all'
  return systems.size === 1 ? [...systems][0] : 'all'
}

// A visitor reading setup instructions for a different computer should
// still get that guide's source links.
const system = document.body.dataset.setup || desktopSystem()
document.documentElement.dataset.system = system
if (system !== 'all') {
  const edition = system === 'mac' ? 'mac' : 'pc'
  const name = {mac:'Mac',windows:'Windows',linux:'Linux'}[system]
  const computer = edition === 'mac' ? name : name+' PC'
  for (const el of all('[data-'+edition+']')) {
    el.textContent = el.dataset[edition].replaceAll('{computer}', computer).replaceAll('{system}', name)
  }
  for (const link of all('a[data-'+edition+'-href]')) {
    const href = link.dataset[edition+'Href']
    link.setAttribute('href', href)
    if (!href.startsWith('https://')) continue
    const label = link.textContent.trim()
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.setAttribute('aria-label', label + ' (opens in a new tab)')
  }
  const copy = one('.copy-install')
  if (copy) {
    copy.dataset.message = 'Prompt copied. Paste it into Codex on your ' + computer + '.'
    one('.edition-guides').hidden = true
    one('.edition-link').hidden = false
  }
}

// Native disclosure and ordinary links also work without JavaScript.
const repositories = one('.repositories')
const githubButton = one('.nav-github')
const repoLinks = all('a',repositories)
function closeOutside(event) {
  if (!repositories.contains(event.target)) repositories.open = false
}
document.addEventListener('click',closeOutside)
document.addEventListener('focusin',closeOutside)
repositories.addEventListener('click',event => {
  if (event.target.closest('a')) {
    repositories.open = false
    githubButton.focus({preventScroll:true})
  }
})
repositories.addEventListener('keydown',event => {
  if (event.key === 'Escape' && repositories.open) {
    event.preventDefault()
    repositories.open = false
    githubButton.focus()
    return
  }
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  if (!['ArrowDown','ArrowUp','Home','End'].includes(event.key)) return
  if (!repositories.open && ['Home','End'].includes(event.key)) return
  event.preventDefault()
  repositories.open = true
  const index = repoLinks.indexOf(event.target)
  const last = repoLinks.length - 1
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? last :
    event.key === 'ArrowDown' ? (index === last ? 0 : index+1) : (index <= 0 ? last : index-1)
  repoLinks[next].focus()
})

function setMenu(open) {
  menu.classList.toggle('open', open)
  menuButton.setAttribute('aria-expanded', String(open))
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  if (open) one('a',menu).focus()
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')))
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target) && menu.classList.contains('open')) setMenu(false)
})
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && !menuButton.contains(event.target) && menu.classList.contains('open')) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false)
    menuButton.focus()
  }
})

// Open a shared answer on arrival, including same-page search results.
function showAnswer() {
  const target = document.getElementById(location.hash.slice(1))
  if (target?.matches('.questions details')) target.open = true
}
showAnswer()
addEventListener('hashchange', showAnswer)

const tableOfContents = all('.toc nav a')
const sections = tableOfContents.map(a => document.getElementById(a.hash.slice(1)))
const rail = one('.rail')
if (rail) {
  const first = one('.rail-jump[data-edge="top"]')
  const last = one('.rail-jump[data-edge="bottom"]')
  const activeGuide = one('[aria-current]', rail)
  let shown = false
  function syncEdges() {
    const height = rail.clientHeight
    // Center a deep link once, including when the mobile menu becomes a sidebar.
    if (height && !shown && activeGuide && activeGuide.offsetTop + 75 > height) {
      rail.scrollTop = activeGuide.offsetTop - height / 2
    }
    shown = height > 0
    const end = rail.scrollHeight - height
    first.hidden = !shown || rail.scrollTop <= 1
    last.hidden = !shown || end - rail.scrollTop <= 1
  }
  function jump(toEnd) {
    const links = all('button, a', rail)
    links.at(toEnd ? -1 : 0).focus({ preventScroll: true })
    rail.scrollTo({ top: toEnd ? rail.scrollHeight : 0,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  first.addEventListener('click', () => jump(false))
  last.addEventListener('click', () => jump(true))
  rail.addEventListener('scroll', syncEdges, { passive: true })
  const observer = new ResizeObserver(syncEdges)
  observer.observe(rail)
  observer.observe(one('.guide-menu', rail))
  syncEdges()
}
let previous
function syncScroll() {
  document.body.classList.toggle('scrolled', scrollY > 20)
  if (!sections.length) return
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 1
  const current = atEnd ? sections.length - 1 : sections.findLastIndex(node => node.getBoundingClientRect().top < 136)
  if (current !== previous) {
    tableOfContents[previous]?.removeAttribute('aria-current')
    tableOfContents[current]?.setAttribute('aria-current', 'location')
    previous = current
  }
}
syncScroll()
addEventListener('scroll', syncScroll, {passive:true})
addEventListener('resize', syncScroll)
addEventListener('load', syncScroll)
for (const details of all('.mobile-doc-nav details')) {
  details.addEventListener('toggle', () => {
    if (details.open) all('.mobile-doc-nav details').filter(item => item !== details).forEach(other => other.open = false)
  })
  details.addEventListener('click', event => {
    if (event.target.closest('a,button')) details.open = false
  })
  details.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      details.open = false
      one('summary', details).focus()
    }
  })
  document.addEventListener('click', event => {
    if (!details.contains(event.target)) details.open = false
  })
  details.addEventListener('focusout', event => {
    if (event.relatedTarget && !details.contains(event.relatedTarget)) details.open = false
  })
}

function toast(message, prompt = false) {
  clearTimeout(noticeTimeout)
  notice.classList.toggle('success',prompt)
  notice.textContent = message
  noticeTimeout = setTimeout(() => { notice.textContent = '' }, 3600)
}

let resetPrompt
function confirmPrompt(button) {
  clearTimeout(resetPrompt)
  const sparks = one('.copy-sparks',button)
  sparks.replaceChildren()
  button.classList.add('is-copied')
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Place the sparks around the pill, away from the prompt and the links.
    const positions = [[1,26,-15,-14,17],[11,0,-7,-21,9],[35,0,-4,-13,13],
      [64,0,8,-23,9],[88,4,12,-18,19],[98,43,10,-3,8],
      [88,96,10,12,11],[60,100,4,9,7],[18,99,-11,10,13],[3,80,-14,5,7]]
    for (const [i,[left,top,x,y,size]] of positions.entries()) {
      const star = document.createElement('i')
      star.className = 'glint'
      star.style.cssText = `left:${left}%;top:${top}%;width:${size}px;--x:${x}px;--y:${y}px;animation-delay:${(i*71)%185}ms`
      sparks.append(star)
    }
  }
  resetPrompt = setTimeout(()=>{
    sparks.replaceChildren()
    button.classList.remove('is-copied')
  },3000)
}

async function copy(trigger, text, message) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    if (trigger.classList.contains('copy-install')) {
      clearTimeout(resetPrompt)
      trigger.classList.remove('is-copied')
      one('.copy-sparks',trigger).replaceChildren()
    }
    notice.textContent = ''
    const dialog = one('#manual-copy')
    const field = one('textarea',dialog)
    field.value = text
    // Safari doesn't focus a pointer-activated button by default.
    dialog.addEventListener('close', () => trigger.focus({preventScroll:true}), {once:true})
    dialog.showModal()
    field.focus()
    field.select()
    return
  }
  const hero = trigger.classList.contains('copy-install')
  toast(message,hero)
  if (hero) confirmPrompt(trigger)
}

for (const button of all('[data-copy]')) {
  button.addEventListener('click', () => {
    const text = one(button.dataset.copy).textContent
    copy(button, text, button.dataset.message || (button.closest('.prompt,.prompt-card') ? 'Prompt copied' : 'Copied to clipboard'))
  })
}
for (const button of all('[data-share]')) {
  button.addEventListener('click', () => {
    const url = new URL(button.dataset.share || location.pathname, location.href)
    copy(button, url.href,'Link copied')
  })
}
for (const link of all('[data-section]')) {
  link.addEventListener('click', event => {
    if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
      const url = link.hash === '#play' && game ? one('[data-share]',game).dataset.share : location.pathname + link.hash
      copy(link, new URL(url, location.origin).href, 'Section link copied')
    }
  })
}
for (const dialog of all('dialog')) {
  one('[data-close]',dialog).addEventListener('click',()=>dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const { left, right, top, bottom } = dialog.getBoundingClientRect()
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close()
  })
}

// The full catalog and deep links work even when scripting is unavailable.
const gameFilters = one('[data-game-filters]')
if (gameFilters) {
  const filters = all('[data-filter]', gameFilters)
  const games = all('[data-players]', one('.catalog-grid'))
  function filterGames(mode) {
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === mode))
    for (const game of games) game.hidden = mode !== 'all' && game.dataset.players !== mode
    const count = games.filter(game => !game.hidden).length
    one('[data-game-count]').textContent = count + (count === 1 ? ' game' : ' games')
  }
  gameFilters.hidden = false
  for (const button of filters) button.addEventListener('click', () => filterGames(button.dataset.filter))
  window.addEventListener('hashchange', () => {
    const target = games.find(game => '#' + game.id === location.hash)
    if (target?.hidden) {
      filterGames('all')
      target.scrollIntoView()
    }
  })
}

for (const scene of all('.game-scene')) {
  const image = one('img', scene)
  function showCaption() {
    image.hidden = true
    one('figcaption', scene).hidden = false
  }
  image.addEventListener('error', showCaption, {once:true})
  if (image.complete && !image.naturalWidth) showCaption()
}

// Keep each game's full set off the network until its gallery opens.
// Native scroll snapping supports touch and trackpads without blocking zoom.
for (const trigger of all('[data-shots]')) {
  const dialog = document.getElementById(trigger.getAttribute('aria-controls'))
  const track = one('.game-track',dialog)
  const buttons = all('[data-still]',dialog)
  let selected = 0
  function populate() {
    for (const [i, button] of buttons.entries()) {
      const {src,alt,width,height} = button.dataset
      const frame = document.createElement('div')
      frame.className = 'game-frame'
      const image = new Image(Number(width),Number(height))
      image.alt = alt
      image.referrerPolicy = 'no-referrer'
      const thumb = new Image()
      thumb.alt = ''
      thumb.referrerPolicy = 'no-referrer'
      image.addEventListener('error', () => {
        frame.textContent = 'Screenshot unavailable'
        button.textContent = i + 1
      }, {once:true})
      thumb.addEventListener('error', () => { button.textContent = i + 1 }, {once:true})
      frame.append(image)
      track.append(frame)
      button.replaceChildren(thumb)
      image.src = thumb.src = src
    }
  }
  function show(i, scroll = true) {
    selected = (i + buttons.length) % buttons.length
    const slide = track.children[selected]
    if (scroll) track.scrollLeft = slide.offsetLeft
    buttons.forEach((button,j) => {
      button.setAttribute('aria-current',String(j === selected))
      track.children[j].setAttribute('aria-hidden',String(j !== selected))
    })
    one('[data-caption]',dialog).textContent = buttons[selected].dataset.text
    one('[data-count]',dialog).textContent = (selected + 1) + ' / ' + buttons.length
  }
  trigger.addEventListener('click', () => {
    if (!track.childElementCount) populate()
    dialog.showModal()
    dialog.scrollTop = 0
    show(0)
  })
  dialog.addEventListener('close', () => trigger.focus({preventScroll:true}))
  buttons.forEach((button,i) => button.addEventListener('click', () => show(i)))
  one('[data-previous]',dialog).addEventListener('click', () => show(selected-1))
  one('[data-next]',dialog).addEventListener('click', () => show(selected+1))
  dialog.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
    const keys = {ArrowLeft:selected-1, ArrowRight:selected+1, Home:0, End:buttons.length-1}
    if (!Object.hasOwn(keys,event.key)) return
    event.preventDefault()
    show(keys[event.key])
    if (buttons.includes(event.target)) buttons[selected].focus({preventScroll:true})
  })
  track.addEventListener('scroll', () => {
    if (!dialog.open || !track.clientWidth) return
    const i = Math.max(0, Math.min(buttons.length-1, Math.round(track.scrollLeft/track.clientWidth)))
    if (i !== selected) show(i,false)
  }, {passive:true})
}

const lightbox = one('#lightbox')
for (const button of all('[data-zoom]')) {
  button.addEventListener('click', () => {
    const original = one('img', button) || one('img', button.parentElement)
    const large = new Image()
    large.referrerPolicy = 'no-referrer'
    large.addEventListener('error', () => {
      if (!lightbox.contains(large)) return
      const fallback = document.createElement('p')
      fallback.textContent = 'Preview unavailable'
      large.replaceWith(fallback)
    }, {once:true})
    large.src = original.src
    large.alt = original.alt
    one('div', lightbox).replaceChildren(large)
    lightbox.addEventListener('close', () => button.focus({preventScroll:true}), {once:true})
    lightbox.showModal()
  })
}

const movie = one('#movie-dialog')
if (movie?.showModal) {
  const trigger = one('[data-watch]')
  const player = one('.player',movie)
  const fallback = one('.movie-fallback',movie)
  trigger.setAttribute('aria-haspopup','dialog')
  trigger.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const video = document.createElement('video')
    video.setAttribute('aria-label',one('h2',movie).textContent)
    video.controls = true
    video.setAttribute('playsinline','')
    video.poster = player.dataset.poster
    const track = document.createElement('track')
    Object.assign(track,{kind:'captions',label:'English',srclang:'en',src:player.dataset.captions})
    video.append(track)
    fallback.hidden = true
    video.onerror = () => { fallback.hidden = false }
    player.replaceChildren(video)
    movie.showModal()
    video.src = player.dataset.src
    // Native controls remain available when a browser disallows play().
    video.play().catch(()=>{})
  })
  movie.addEventListener('close', () => {
    const video = one('video',player)
    if (video) {
      video.onerror = null
      video.pause()
      video.removeAttribute('src')
      video.load()
      video.remove()
    }
    trigger.focus({preventScroll:true})
  })
  addEventListener('pagehide', () => { if (movie.open) movie.close() })
}

const film = one('#watch video')
if (film) {
  const chapters = all('.chapter-list [data-cue]')
  const check = () => { one('.movie-fallback').hidden = !film.error }
  check()
  film.addEventListener('error', check)
  let current
  function markChapter() {
    const selected = chapters.findLast(a=>Number(a.dataset.cue)<=film.currentTime+.001)
    if (selected === current) return
    current?.removeAttribute('aria-current')
    selected?.setAttribute('aria-current','time')
    current = selected
    if (!selected) return
    const list = selected.parentElement
    // Scroll only the chapter pane. Leave readers browsing earlier chapters alone.
    if (!film.paused && list.matches(':hover, :focus-within')) return
    const viewport = list.getBoundingClientRect(), row = selected.getBoundingClientRect()
    if (row.top < viewport.top || row.bottom > viewport.bottom)
      list.scrollTop += row.top - viewport.top - (viewport.height-row.height)/2
  }
  function jump(link,play) {
    if (!link?.hasAttribute('data-cue')) return
    const start = Number(link.dataset.cue)
    film.currentTime = Number.isFinite(film.duration) ? Math.min(start,film.duration) : start
    if (play) {
      film.focus({preventScroll:true})
      film.play().catch(()=>{})
    }
    film.scrollIntoView({block:'nearest'})
    markChapter()
  }
  // Published timestamps refer to the old edits. Keep them distinct from
  // current transcript links, even when a timestamp is reused for a new scene.
  const overview = location.pathname === '/overview/'
  const previousLines = overview
    ? {1:1, 16:18, 31:34, 48:51, 65:68, 66:100, 73:76, 78:84, 79:113,
       81:84, 85:88, 88:90, 92:94, 98:100, 99:134, 111:113, 117:151, 131:134, 149:151}
    : {0:0, 2:2, 5:5, 8:7, 10:10, 13:13, 16:16, 18:18, 21:22,
       24:59, 27:65, 31:67, 34:70, 40:70, 41:76}
  const previous = new Map(Object.entries(previousLines).map(([old,now])=>['at-'+old,'line-'+now]))
  if (overview) previous.set('chapter-review-and-install','chapter-install-sustain')
  else {
    previous.set('chapter-four-free-games','chapter-five-free-games')
    previous.set('chapter-play-on-mac','chapter-play-on-your-computer')
  }
  // WebKit can perform its native fragment scroll after load, leaving the
  // player above the selected transcript line. Reveal it on the next frame.
  const followLink = () => requestAnimationFrame(()=>{
    const id = location.hash.slice(1)
    jump(document.getElementById(previous.get(id) ?? id),false)
  })
  film.addEventListener('timeupdate', markChapter)
  film.addEventListener('seeked', markChapter)
  for (const link of all('[data-cue]')) {
    link.addEventListener('click',event=>{
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      history.replaceState(null,'',link.hash)
      jump(link,true)
    })
  }
  addEventListener('hashchange',followLink)
  addEventListener('pageshow',followLink,{once:true})
  markChapter()
}

for (const set of all('[data-switcher]')) {
  const display = one('[data-display]', set)
  const options = all('[data-image]', set)
  options.forEach(option => option.addEventListener('click', () => {
    display.src = option.dataset.screenSrc || '/assets/screens/' + option.dataset.image + '.webp'
    display.alt = option.dataset.alt
    options.forEach(item => item.setAttribute('aria-pressed',String(item === option)))
  }))
}
const tour = one('[data-tour]')
if (tour) {
  function step(next) { one(next ? '[data-next]' : '[data-prev]',tour).click() }
  addEventListener('keydown', event => {
    if (event.defaultPrevented || event.metaKey || event.altKey || event.ctrlKey || one('dialog[open]') || menu.classList.contains('open')) return
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      step(event.key === 'ArrowRight')
    }
  })
  const screen = one('.tour-image', tour)
  let start
  screen.addEventListener('touchstart', e => {start = e.touches.length === 1 ? e.touches[0] : null}, {passive:true})
  screen.addEventListener('touchend', e => {
    if (!start || one('dialog[open]')) return
    const [end] = e.changedTouches
    const dx = end.clientX - start.clientX
    if (Math.abs(dx) > 54 && Math.abs(dx) > 1.5 * Math.abs(end.clientY - start.clientY)) step(dx < 0)
    start = null
  }, {passive:true})
}

if (one('[data-builder]')) {
  const { mountBuilder } = await import('./manifest.js')
  mountBuilder(one('[data-builder]'))
}

const game = one('.game-embed')
if (game) {
  const options = all('[data-arc]', game)
  let frame = one('iframe', game)
  const download = one('a[download]', game)
  function previewVariant(option, updateURL) {
    const src = new URL(option.href)
    const guide = location.pathname + src.search + '#play'
    options.forEach(item => item.removeAttribute('aria-current'))
    option.setAttribute('aria-current','true')
    one('[data-share]',game).dataset.share = guide
    one('[data-full]',game).href = src.href
    download.href = option.dataset.download
    one('span',download).textContent = 'Download ' + option.textContent.split(' · ')[0]
    if (updateURL) history.replaceState(null, '', guide)
    if (frame.src !== src.href) {
      // Replace the frame, avoiding an extra browser Back entry per round.
      const next = frame.cloneNode(false)
      next.src = src.href
      frame.replaceWith(next)
      frame = next
    }
  }
  const requestedArc = new URLSearchParams(location.search).get('arc')
  const selected = options.find(option => option.dataset.arc === requestedArc)
  if (selected) previewVariant(selected, false)
  for (const option of options) {
    option.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      event.preventDefault()
      previewVariant(option, true)
    })
  }
}

// The documentation index is fetched only when someone searches.
const search = one('#search')
const input = one('#query')
const results = one('.results')
const status = one('#result-status')
let entries
let selected = 0
const normalize = text => text.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

function selectResult(index) {
  const links = all('a',results)
  if (!links.length) return
  selected = (index + links.length) % links.length
  links.forEach((link, i) => link.classList.toggle('selected',i === selected))
  links[selected].scrollIntoView({block:'nearest'})
  status.textContent = `${selected+1} of ${links.length} · ${links[selected].firstChild.textContent}`
}

function renderSearch() {
  if (!entries) return
  const query = normalize(input.value)
  const words = query.split(' ')
  let matches = entries.filter(entry => !entry.section && ['/install/','/tv/','/make-games/','/play-games/','/docs/shops/','/docs/','/developers/','/cartridge-spec/','/agents/'].includes(entry.url))
  if (query) {
    matches = entries.map(entry => {
      const section = normalize(entry.section)
      const title = normalize(entry.title)
      const full = section + ' ' + title + ' ' + normalize(entry.text)
      if (!words.every(word => full.includes(word))) return null
      const rank = (section === query ? 25 : section.includes(query) ? 13 : 0)
        + (title.includes(query) ? (section ? 4 : 16) : 0)
        + (normalize(entry.url).includes(query) ? 3 : 0)
        + words.reduce((total, word) => total + (section.includes(word) ? 3 : title.includes(word) ? 2 : 0),0)
      return { ...entry, rank }
    }).filter(Boolean).sort((a,b) => b.rank - a.rank).slice(0,16)
  }
  results.replaceChildren()
  if (!matches.length) {
    const p = document.createElement('p')
    p.textContent = 'No matching guides. Try “controllers”, “AirPlay” or “cartridge”.'
    results.append(p)
    status.textContent = 'No matches'
    return
  }
  for (const entry of matches) {
    const link = document.createElement('a')
    link.href = entry.url
    const title = document.createElement('strong')
    title.textContent = entry.section || entry.title
    const description = document.createElement('span')
    description.textContent = entry.section ? entry.title : entry.text
    link.append(title,description)
    link.addEventListener('click',()=>{
      search.close()
      // Choosing the same fragment twice doesn't fire hashchange.
      if (link.pathname === location.pathname && link.hash === location.hash) showAnswer()
    })
    results.append(link)
  }
  selectResult(0)
}

async function openSearch() {
  if (one('dialog[open]')) return
  setMenu(false)
  input.value = ''
  search.showModal()
  input.focus()
  if (!entries) {
    status.textContent = 'Loading guides…'
    try {
      const request = await fetch('/assets/search.json')
      if (!request.ok) throw Error()
      entries = await request.json()
    } catch {
      status.textContent = 'Search unavailable'
      results.innerHTML = '<a href="/docs/">Browse all guides</a>'
      return
    }
  }
  renderSearch()
}
all('[data-search]').forEach(el => el.addEventListener('click', openSearch))
document.addEventListener('keydown', event => {
  if (event.target.closest('input, select, textarea, [contenteditable]') || one('dialog[open]')) return
  if (event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
    event.preventDefault()
    openSearch()
  }
})
input.addEventListener('input', renderSearch)
input.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    selectResult(selected + (e.key === 'ArrowDown' ? 1 : -1))
  } else if (e.key === 'Enter') one('a.selected',results)?.click()
})
