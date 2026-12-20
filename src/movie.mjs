import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import MarkdownIt from 'markdown-it'
import { site } from './catalog.mjs'
import { icon, esc, layout, textLink, permalink } from './layout.mjs'

const film = JSON.parse(readFileSync('media/overview.json','utf8'))
export const transcript = readFileSync('media/transcript.md','utf8')
function asset(name) {
  const path = '/media/'+name
  const key = createHash('sha256').update(readFileSync('.'+path)).digest('hex').slice(0,12)
  return path+'?v='+key
}
const src = asset('overview.mp4')
const poster = asset('poster.jpg')
const captions = asset('overview.en.vtt')
const label = `TeleOS ${film.edition} overview`
const name = `TeleOS for Mac overview · ${film.title}`
const description = 'Watch TeleOS turn a Mac into a game console. See a multiplayer race, TV play and a first game made with Codex. Includes English captions and a transcript.'
const time = seconds => [Math.floor(seconds/60), Math.floor(seconds%60)].map(t=>String(t).padStart(2,'0')).join(':')
const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const used = new Set()
const chapters = film.chapters.map(({title,start},i)=>{
  const base = 'chapter-'+(slug(title) || (i+1))
  let id = base
  let suffix = 1
  while (used.has(id)) id = base+'-'+(++suffix)
  used.add(id)
  return {title,start,id}
})

export const moviePage = {
  url:'/overview/', title:film.title, searchTitle:name, label:'Watch overview', description, markdown:'/overview/index.md',
  video:{
    '@type':'VideoObject', name, description, thumbnailUrl:site+poster,
    uploadDate:film.uploadDate, duration:`PT${film.duration}S`, contentUrl:site+src,
    inLanguage:'en', isAccessibleForFree:true, encodingFormat:'video/mp4',
  },
}

const fallback = `<p class="movie-fallback" hidden role="status">Playback unavailable. <a href="${src}" download>Download the video</a> or <a href="/overview/#transcript">read the transcript</a>.</p>`

// On Home there is no media element or preload. A normal link still works
// with scripts disabled, in a new tab or when a browser lacks dialog support.
export function movieDialog() {
  return `<dialog id="movie-dialog" aria-labelledby="movie-title">
    <div class="movie-toolbar">
      <h2 id="movie-title">${esc(label)}</h2>
      <a class="text-link" href="/overview/">Chapters &amp; transcript ${icon('arrow-right',16)}</a>
      <button type="button" data-close class="icon-button" aria-label="Close video" autofocus>${icon('x',22)}</button>
    </div>
    <div class="player" data-src="${src}" data-poster="${poster}" data-captions="${captions}"></div>
    ${fallback}
  </dialog>`
}

function renderTranscript() {
  const body = new MarkdownIt().render(transcript.replace(/^# .+\n/,''))
  return body.replace(/<h2>(.+?)<\/h2>/g, (_,title)=>{
    const id = slug(title)
    return `<h2 id="${id}">${title}${permalink(id,title)}</h2>`
  }).replace(/<p><strong>(\d+):(\d+)<\/strong><\/p>\s*<p>(.*?)<\/p>/gs,(_,m,s,text)=>{
    const start = Number(m)*60+Number(s)
    return `<div class="spoken-line"><a href="#at-${start}" id="at-${start}" data-cue="${start}" aria-label="Play from ${m}:${s}">${m}:${s}</a><p>${text}</p></div>`
  })
}

export function watch() {
  const content = `<div class="wrap film">
    <div class="film-intro">
      <div><p class="eyebrow">${esc(label)}</p><h1>${esc(film.title)}</h1></div>
      <button type="button" class="mini-copy" data-share="/overview/">${icon('link',16)} Copy link</button>
    </div>
    <div class="film-grid">
      <div>
        <div id="watch" class="player">
          <video aria-label="${esc(name)}" controls playsinline preload="metadata" poster="${poster}" src="${src}" width="${film.width}" height="${film.height}">
            <track kind="captions" src="${captions}" srclang="en" label="English">
            <a href="${src}" download>Download video</a>
          </video>
        </div>
        ${fallback}
        <div class="film-links">
          <a href="#transcript">${icon('captions',18)} English transcript</a>
          <a download href="${src}">${icon('download',17)} Download MP4</a>
        </div>
      </div>
      ${chapters.length ? `<nav class="chapter-list" aria-label="Video chapters">
        <h2>Chapters</h2>
        <div>${chapters.map(({title,start,id})=>`<a href="#${id}" id="${id}" data-cue="${start}"><span>${time(start)}</span>${esc(title)}</a>`).join('')}</div>
      </nav>` : ''}
    </div>
    <section class="film-script prose" aria-label="Video transcript">
      ${renderTranscript()}
      <div class="markdown-link"><a href="${moviePage.markdown}">${icon('file-text',16)} Read as Markdown</a>
        <a href="${captions}" download>${icon('download',16)} English captions</a></div>
    </section>
    <div class="tour-bottom"><h2>Try TeleOS.</h2><div class="actions">
      <a class="button" href="/install/">Install with Codex ${icon('arrow-right',18)}</a>
      ${textLink('/preview/', 'Take the tour')}</div></div>
  </div>`
  return layout(moviePage,content,'film')
}
