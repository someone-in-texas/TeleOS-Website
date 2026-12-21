import {icon} from './layout.mjs'

// A simple paper landscape, drawn in layers. All three inputs are optional.
export function studio() {
  const picker = (key,label,art,type,initial) =>
    `<label class="studio-file">
      <span>${icon(art,18)} ${label}</span>
      <input type="file" data-part="${key}" aria-label="Choose ${label.toLowerCase()}" accept="${type}">
      <span data-filename>${initial}</span>
    </label>`
  return `<section class="studio" aria-label="Paper Crossing scene preview">
    <div class="studio-view" role="img" aria-label="A paper boat crosses a lake at sunset. Three lights mark its route.">
      <img class="studio-landscape" src="/assets/artists/lake.svg" width="1200" height="620" alt="">
      <div class="studio-lights" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="studio-subject">
        <img class="studio-character" src="/assets/artists/boat.svg" width="240" height="160" alt="">
      </div>
    </div>
    <div class="studio-tools" hidden>
      <div class="studio-timeline">
        <button data-run type="button">${icon('play',17)}${icon('pause',17)}<span>Play scene</span></button>
        <input type="range" min="0" max="100" value="0" step="1" aria-label="Boat position">
        <button data-clear type="button">${icon('rotate-ccw',16)} Reset</button>
      </div>
      <div class="studio-files">
        ${picker('backdrop','Backdrop','image-plus','image/jpeg,image/webp,image/png','Choose image')}
        ${picker('character','Character','sailboat','image/webp,image/png','Choose cutout')}
        ${picker('soundtrack','Music','music','audio/mpeg,audio/wav,audio/x-wav,audio/mp4,.m4a','Choose audio')}
      </div>
      <div class="studio-status" role="status">Try your own files here. Nothing is uploaded.</div>
    </div>
    <noscript>Enable JavaScript to preview files on this device or follow the guide below with stand-ins.</noscript>
  </section>`
}

export function localFiles() {
  return `<aside class="studio-note" aria-label="Where your files go">
    ${icon('shield-check',20)}
    <p><strong>What stays on your Mac</strong> This preview keeps no server copy of your files. TeleOS plays local cartridges from disk. It doesn’t send your art or music to the TeleOS team or use it for model training. Your installed game, saves and any captures can remain on your Mac. Publishing a game or sharing files with a coding service is a separate step.</p>
  </aside>`
}
