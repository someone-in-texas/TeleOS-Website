import { chromium } from '@playwright/test'
import { writeFileSync } from 'node:fs'
import { preview } from './serve.mjs'

// Capture the actual page so the art, headline and brand stay in sync.
const { server, url } = await preview()
let browser
try {
  browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })
  await page.goto(url)
  await page.addStyleTag({content: `
    #site-nav, .nav-tools, .hero-copy .actions, .install-hint, main > section:not(.hero), footer { display: none }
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
    await Promise.all([...document.querySelectorAll('.brand img, .hero-art img')].map(img => img.decode()))
  })
  const data = await page.screenshot({ type:'jpeg', quality:92 })
  for (const dir of ['static', 'dist']) writeFileSync(dir + '/assets/preview.jpg', data)
  console.log('Updated static/assets/preview.jpg and dist/assets/preview.jpg')
} finally {
  await browser?.close()
  server.close()
}
