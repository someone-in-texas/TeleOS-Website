// A local audition only. No file contents, filenames or object URLs are
// copied to a prompt, persistent store, share link or network request.
const scene = document.querySelector('.studio')
const find = selector => scene.querySelector(selector)
const view = find('.studio-view')
const track = find('input[type=range]')
const run = find('[data-run]')
const status = find('[role=status]')
const lights = [...scene.querySelectorAll('.studio-lights i')]
const parts = {
  backdrop: {element:find('.studio-landscape'), types:['image/jpeg','image/png','image/webp']},
  character: {element:find('.studio-character'), types:['image/png','image/webp']},
  soundtrack: {element:new Audio(), types:['audio/wav','audio/x-wav','audio/mpeg','audio/mp4','audio/x-m4a']},
}
const music = parts.soundtrack.element
music.loop = true
music.volume = 0.55
let playing = false
let animation
// Range inputs round to their step. Measure a full crossing against the
// clock so refresh rate and keyboard step size never change its duration.
const crossing = 12000
let progress = 0
let started
let revision = 0
const defaultLabel = view.getAttribute('aria-label')

function move(value) {
  progress = value
  track.value = value
  view.style.setProperty('--x', (17 + value * .66) + '%')
  lights.forEach((light,i) => light.classList.toggle('lit',value >= (i+1)*25 - 1))
  track.setAttribute('aria-valuetext', Math.round(value) + '% across')
}

function pause() {
  playing = false
  cancelAnimationFrame(animation)
  music.pause()
  run.removeAttribute('data-playing')
  find('[data-run] span').textContent = 'Play scene'
}

function tick(now) {
  if (!playing) return
  move(Math.min(100, Math.max(progress, (now-started) * 100 / crossing)))
  if (progress < 100) animation = requestAnimationFrame(tick)
  else pause()
}

function syncMusic() {
  if (Number.isFinite(music.duration) && music.duration > 0)
    music.currentTime = (progress * crossing / 100000) % music.duration
}
music.addEventListener('loadedmetadata', syncMusic)

run.addEventListener('click', () => {
  if (playing) return pause()
  if (progress >= 100) move(0)
  if (parts.soundtrack.url) {
    syncMusic()
    music.play().catch(error => {
      if (error.name !== 'AbortError') status.textContent = 'Couldn’t play that file. Try another audio export.'
    })
  }
  playing = true
  started = performance.now() - progress * crossing / 100
  run.setAttribute('data-playing','')
  find('[data-run] span').textContent = 'Pause'
  animation = requestAnimationFrame(tick)
})

track.addEventListener('input', () => {
  pause()
  move(track.valueAsNumber)
  syncMusic()
})

function playable(url) {
  return new Promise((resolve,reject) => {
    const test = new Audio()
    const timer = setTimeout(()=>finish(false),8000)
    function finish(ok) {
      clearTimeout(timer)
      test.oncanplay = test.onerror = null
      test.removeAttribute('src')
      test.load()
      if (ok) resolve()
      else reject(new Error('Unavailable audio'))
    }
    test.oncanplay = () => finish(true)
    test.onerror = () => finish(false)
    test.src = url
    test.load()
  })
}

for (const picker of scene.querySelectorAll('[data-part]')) {
  const part = parts[picker.dataset.part]
  part.input = picker
  part.label = picker.parentElement.querySelector('[data-filename]')
  part.initialText = part.label.textContent
  part.initialFile = part.element.getAttribute('src')
  picker.addEventListener('change', async () => {
    const file = picker.files[0]
    if (!file) return
    picker.value = ''
    pause()
    const turn = ++revision
    part.turn = turn
    const audio = part.element === music
    const formats = audio ? 'MP3, M4A or WAV' : picker.dataset.part === 'backdrop' ? 'PNG, WebP or JPEG' : 'PNG or WebP'
    const type = file.type.toLowerCase()
    if (!part.types.includes(type) || !file.size || file.size > 32*1024*1024) {
      status.textContent = 'Choose a ' + formats + ' file up to 32 MB.'
      return
    }
    const url = URL.createObjectURL(file)
    try {
      if (audio) await playable(url)
      else {
        const test = new Image()
        test.src = url
        await test.decode()
        if (!test.naturalWidth || test.naturalWidth*test.naturalHeight > 32000000) throw new Error('Large image')
      }
      if (part.turn !== turn) return
      pause()
      if (part.url) URL.revokeObjectURL(part.url)
      part.url = url
      part.element.src = url
      part.label.textContent = file.name
      if (!audio) view.setAttribute('aria-label','Your scene with three guide lights along the crossing.')
      status.textContent = 'Ready to preview. Reset clears all your selections.'
    } catch {
      if (part.turn === turn) status.textContent = 'Couldn’t read that export. Try another ' + formats + ' file.'
    } finally {
      if (part.url !== url) URL.revokeObjectURL(url)
    }
  })
}

function clearScene() {
  pause()
  for (const part of Object.values(parts)) {
    part.turn = null
    if (part.url) {
      if (part.initialFile) part.element.src = part.initialFile
      else {
        music.removeAttribute('src')
        music.load()
      }
      URL.revokeObjectURL(part.url)
      part.url = null
    }
    part.input.value = ''
    part.label.textContent = part.initialText
  }
  view.setAttribute('aria-label',defaultLabel)
  status.textContent = 'Sample restored. Your selections have been cleared.'
  move(0)
}

find('[data-clear]').addEventListener('click',clearScene)
document.addEventListener('visibilitychange', () => { if (document.hidden) pause() })
window.addEventListener('pagehide',clearScene)
move(0)
find('.studio-tools').hidden = false
