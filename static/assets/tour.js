// The first action always explains a control. Only the links in a tip can
// navigate. The tour never requests a visitor's battery or audio settings.
const home = document.querySelector('.tour-home')
const stage = home.parentElement
const wide = document.querySelector('.tour-wide')
const expand = home.querySelector('[data-expand]')
const full = home.querySelector('[data-tip="expand"]')
let active

function dismiss(restoreFocus = false) {
  if (!active) return
  const {button,tip} = active
  active = null
  button.setAttribute('aria-expanded','false')
  tip.hidden = true
  if (restoreFocus) button.focus({preventScroll:true})
}

function place() {
  if (!active) return
  const {button,tip} = active
  const frame = home.getBoundingClientRect()
  const target = button.getBoundingClientRect()
  const x = target.left - frame.left + target.width/2
  const left = Math.max(6, Math.min(x-tip.offsetWidth/2,frame.width-tip.offsetWidth-6))
  const bottom = target.bottom - frame.top + 9
  const top = target.top - frame.top - tip.offsetHeight - 9
  // On phones show the note under the picture so it leaves every target free.
  const below = frame.width < 570 && innerHeight >= 500
  const roomAbove = wide.open ? frame.top + top >= 6 : top >= 0
  const above = !below && roomAbove && bottom + tip.offsetHeight > frame.height
  const desired = below ? frame.height+8 : above ? top : bottom
  // Expanded Home is in a fixed dialog. A phone in landscape may have
  // no space on either side of the trigger, so use the whole viewport.
  const y = wide.open ? Math.max(6-frame.top,Math.min(desired,
    innerHeight - frame.top - tip.offsetHeight - 6)) : desired
  tip.classList.toggle('detached',y !== desired)
  tip.style.left = left + 'px'
  tip.style.top = y + 'px'
  tip.style.setProperty('--arrow', Math.max(17,Math.min(x-left,tip.offsetWidth-17)) + 'px')
  tip.classList.toggle('above',above)
}

for (const button of home.querySelectorAll('[data-tip]')) {
  const tip = document.getElementById(button.getAttribute('aria-controls'))
  button.addEventListener('click', () => {
    const wasOpen = active?.button === button
    dismiss()
    if (wasOpen) return
    active = {button,tip}
    button.setAttribute('aria-expanded','true')
    tip.hidden = false
    place()
    if (!wide.open) {
      const box = tip.getBoundingClientRect()
      const edge = document.querySelector('.masthead').getBoundingClientRect().bottom
      const delta = box.top < edge ? box.top-edge-5 : Math.max(0,box.bottom-innerHeight+5)
      if (delta) window.scrollBy({top:delta,behavior:'instant'})
    }
  })
  tip.querySelector('[data-dismiss]').addEventListener('click', () => dismiss(true))
}

function outside(event) {
  if (!active || active.button.contains(event.target) || active.tip.contains(event.target)) return
  dismiss()
}
document.addEventListener('pointerdown',outside)
document.addEventListener('focusin',outside)
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && active) {
    event.preventDefault()
    dismiss(true)
  }
})
window.addEventListener('pagehide', () => dismiss())
window.addEventListener('resize',place)
new ResizeObserver(place).observe(home)

// Keep the same interactive screenshot, reading order and event handlers
// when the visitor explicitly chooses to expand the tour.
expand.addEventListener('click', () => {
  dismiss()
  if (wide.open) return wide.close()
  wide.append(home)
  expand.querySelector('span').textContent = 'Return to the page'
  wide.showModal()
})
wide.addEventListener('close', () => {
  dismiss()
  stage.prepend(home)
  expand.querySelector('span').textContent = 'Expand the tour'
  full.focus({preventScroll:true})
})
