import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { guides, screens, worlds } from '../../src/catalog.mjs'

const routes = ['/', '/play-games/', '/game-gallery/', '/overview/', '/overview/release/', '/docs/', '/developers/', ...[...guides,...screens,...worlds].map(g=>g.url), '/examples/orbit-tap/', '/404.html']

test('every page fits mobile, tablet and desktop screens with working local images', async ({page}) => {
  test.setTimeout(150_000)
  const failures = new Set()
  page.on('pageerror', error => failures.add(page.url() + ' ' + error.message))
  page.on('response', response => {
    if (!response.ok()) failures.add(response.status() + ' ' + response.url())
  })
  for (const route of routes) {
    await page.setViewportSize({width:320,height:568})
    await page.goto(route)
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.images].map(img => {
        img.loading = 'eager'
        return img.decode()
      }))
    })
    for (const [width,height] of [[320,568], [390,844], [844,390], [1024,768], [1440,900]]) {
      await page.setViewportSize({width,height})
      const problem = await page.evaluate(() => {
        if (document.documentElement.scrollWidth > innerWidth + 1) return 'document overflow'
        const row = document.querySelector('.nav-row')
        if (row && row.scrollWidth > row.clientWidth + 10) return 'navigation overflow'
        for (const img of document.images) {
          if (!img.naturalWidth || !img.naturalHeight) return 'missing ' + img.src
          if (img.closest('.prose .zoomable') && img.naturalHeight !== Number(img.getAttribute('height'))) return 'wrong height for ' + img.src
        }
      })
      if (problem) failures.add([route,width,problem].join(' '))
    }
  }
  expect([...failures]).toEqual([])
})

test('main templates and dialogs meet automated accessibility checks', async ({ page }) => {
  test.setTimeout(150_000)
  const issues = {}
  async function audit(label) {
    const {violations} = await new AxeBuilder({page})
      .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']).analyze()
    for (const {id,nodes} of violations) {
      for (const node of nodes) {
        const key = id+' · '+node.target.join(' ')
        issues[key] ||= label+' · '+node.failureSummary
      }
    }
  }
  for (const route of ['/', '/play-games/', '/game-gallery/', '/docs/shops/', '/docs/saves/', '/developers/saves/', '/install/mac/', '/install/windows/', '/install/linux/', '/?os=all', '/?os=windows', '/?os=linux', '/for-artists/', '/preview/shops/', '/overview/', '/overview/release/', '/preview/', '/preview/comet-run/sunset-canyon/', '/install/', '/docs/', '/docs/terminal/', '/docs/controls/', '/docs/comet-run/', '/agents/', '/cartridge-spec/', '/tv/', '/make-games/#play', '/examples/orbit-tap/']) {
    for (const width of [1366,375]) {
      await page.setViewportSize({width,height:850})
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      if (route==='/docs/terminal/') await page.locator('.terminal-example summary').click()
      if (route==='/') await page.locator('#codex-setup summary').click()
      if (route.endsWith('#play')) await expect(page.frameLocator('iframe').locator('#play')).toBeVisible()
      await audit(route + ' ' + width)
    }
  }
  await page.goto('/?os=all')
  for (const width of [1366,375]) {
    await page.setViewportSize({width,height:850})
    await page.locator('.nav-github').click()
    await audit('GitHub repositories ' + width)
    await page.keyboard.press('Escape')
  }
  await page.goto('/game-gallery/')
  await page.locator('[data-filter="multi"]').click()
  await audit('multiplayer filter')
  await page.locator('#soccer-breaker [data-shots]').click()
  await audit('game screenshot viewer')
  await page.keyboard.press('Escape')
  await page.goto('/')
  await page.locator('[data-watch]').click()
  await audit('movie dialog')
  await page.locator('#movie-dialog [data-close]').click()
  await page.locator('.menu-button').click()
  await audit('mobile menu')
  await page.keyboard.press('Escape')
  await page.locator('.menu-button').click()
  await page.locator('.compact-search').click()
  await expect(page.locator('.results a').first()).toBeVisible()
  await audit('search')
  await page.keyboard.press('Escape')
  await page.locator('.spotlight [data-zoom]').click()
  await audit('image zoom')
  expect(issues).toEqual({})
})
