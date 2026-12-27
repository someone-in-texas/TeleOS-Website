import { chromium } from '@playwright/test'
import { writeFileSync } from 'node:fs'
import { preview } from './serve.mjs'

// Capture the actual page so the art, headline and brand stay in sync.
const artists = process.argv.includes('--artists')
const { server, url } = await preview()
let browser
try {
  browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })
  // Capture the same default page on all build machines.
  await page.goto(artists ? url+'for-artists/' : url+'?os=all')
  if (artists) {
    await page.evaluate(() => {
      const label = document.createElement('p')
      label.textContent = 'For Artists'
      document.body.replaceChildren(document.querySelector('.studio-view'),
        document.querySelector('.brand'),label,document.querySelector('h1'))
    })
    await page.addStyleTag({content:`
      .studio-view { position:absolute; inset:0; height:100%; width:100%; z-index:-1 }
      .studio-view::after { content:""; position:absolute; inset:0; background:linear-gradient(92deg,#080d29fa,#090c26d6 30%,#19093120 64%,transparent) }
      .studio-lights { display:none }
      .studio-subject { left:72%; bottom:14%; width:20% }
      body { padding:64px 84px; isolation:isolate; height:630px }
      .brand { font-size:2rem }
      p { font-size:1.65rem; font-weight:650; letter-spacing:.015em; color:#95f4df; margin:84px 0 22px }
      h1 { font-size:4.25rem; max-width:540px; line-height:1.09; margin:0; text-wrap:balance }
    `})
  } else await page.addStyleTag({content: `
    #site-nav, .nav-tools, .hero-copy .actions, .install-hint, .edition-guides, main > section:not(.hero), footer { display: none }
    .masthead { pointer-events: none }
    .nav-row { height: 132px }
    .brand { font-size: 2rem }
    .hero { margin-top: -132px }
    .hero-content { min-height: 630px; padding-block: 92px 50px }
    .kicker { font-size: .98rem }
    .hero h1 { font-size: 4.85rem; margin-block: 22px }
    .hero-copy > p:not(.install-hint) { font-size: 1.325rem; max-width: 24em; line-height: 1.48 }
    .hero-art { margin-left: 0; margin-top: -4% }
  `})
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.querySelectorAll('.brand img, .hero-art img, .studio-view img')].map(img => img.decode()))
  })
  const data = await page.screenshot({ type:'jpeg', quality:92 })
  const path = artists ? '/assets/artists/preview.jpg' : '/assets/preview.jpg'
  for (const dir of ['static', 'dist']) writeFileSync(dir + path, data)
  console.log('Updated static' + path + ' and dist' + path)
} finally {
  await browser?.close()
  server.close()
}
