import { test, expect } from '@playwright/test'
import { repo, universal, installPrompt, setupGuides, site } from '../../src/catalog.mjs'

const devices = [
  ['Mac', 'MacIntel', 'Macintosh; Intel Mac OS X', 'macOS', 'mac'],
  ['Windows PC', 'Win32', 'Windows NT 10.0; Win64; x64', 'Windows', 'windows'],
  ['Linux PC', 'Linux aarch64', 'X11; Linux aarch64', '', 'linux'],
]
for (const [computer, platform, ua, hint, os] of devices) {
  test(computer + ' gets the matching edition and the shared install prompt', async ({page}) => {
    await page.addInitScript(({platform,ua,hint}) => {
      Object.defineProperties(navigator, {
        platform:{configurable:true,value:platform},
        userAgent:{configurable:true,value:'Mozilla/5.0 ('+ua+')'},
        userAgentData:{configurable:true,value:hint ? {platform:hint,mobile:false} : undefined},
        clipboard:{configurable:true,value:{async writeText(value){window.copied=value}}},
      })
    },{platform,ua,hint})
    const mac = os === 'mac'
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-system',os)
    await expect(page.locator('#hero-title b')).toHaveText('Your '+computer+'.')
    await expect(page.locator('.hero-copy')).toContainText('turns your '+computer+' into a game console')
    await expect(page.locator('.edition-link')).toContainText(mac ? 'Windows and Linux' : 'available for Mac')
    await expect(page).toHaveTitle('TeleOS · Free Game Console for Mac, Windows PC and Linux')
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href',site+'/')
    await expect(page.locator('.edition-guides')).toBeHidden()
    await expect(page.locator('.repo-panel a').nth(mac ? 0 : 1)).toHaveAttribute('href',mac ? repo : universal)
    await expect(page.locator('.open-row a.button')).toHaveAttribute('href',mac ? repo : universal)
    const status = page.locator('.footer-links a[data-pc="Preview status"]')
    await expect(status).toHaveAttribute('href',mac ? repo+'/releases' : '/docs/compatibility/#universal')
    if (!mac) {
      await expect(status).toHaveText('Preview status')
      await expect(status).not.toHaveAttribute('target', /./)
      await expect(page.locator('.footer-base')).toContainText('development preview')
    }
    await expect(page.locator('.home-page main')).not.toContainText('Universal Saves')
    await expect(page.locator('#install-prompt')).toHaveText(installPrompt)
    await expect(page.locator('#requirements p')).toContainText(mac?'Swift 6':'Python')
    for (const selector of ['.copy-install','.prompt-card button']) {
      await page.evaluate(()=>{window.copied=undefined})
      await page.locator(selector).click()
      expect(await page.evaluate(()=>window.copied)).toBe(installPrompt)
    }
    await page.evaluate(()=>document.fonts.ready)
    for (const width of [1440,1024,780,390,320]) {
      await page.setViewportSize({width,height:850})
      const fits = await page.locator('#hero-title b').evaluate(el=>
        el.getClientRects().length===1 && document.documentElement.scrollWidth<=innerWidth+1)
      expect(fits,computer+' at '+width).toBe(true)
    }
    await page.locator('.edition-link').click()
    await expect(page).toHaveURL(mac?/\/install\/#universal$/:/\/install\/#requirements$/)
    const tip = page.locator(mac ? '#universal + blockquote' : '#requirements + blockquote')
    await expect(tip).toBeInViewport()
    await expect(tip).toContainText('The same Codex prompt installs TeleOS on Mac, Windows and Linux.')
    await tip.getByRole('link',{name:/Back to the install prompt/}).click()
    await expect(page).toHaveURL(/\/install\/#codex$/)
    await expect(page.locator('#codex')).toBeInViewport()
    const prompt = page.locator('#codex + p + .prompt')
    await expect(prompt.locator('code')).toHaveText(installPrompt)
    await prompt.getByRole('button').click()
    expect(await page.evaluate(()=>window.copied)).toBe(installPrompt)
  })
}

test('mobile Linux never selects a desktop edition automatically and local review can compare all three', async ({page})=>{
  await page.addInitScript(()=>{
    Object.defineProperties(navigator,{
      platform:{configurable:true,value:'Linux armv8l'},
      userAgent:{configurable:true,value:'Linux Android Mobile'},
      userAgentData:{configurable:true,value:{platform:'Android',mobile:true}},
    })
  })
  await page.goto('/')
  await expectGeneric(page)
  for (const [computer,,,,os] of devices) {
    await page.goto('/?os='+os)
    await expect(page.locator('#hero-title b')).toHaveText('Your '+computer+'.')
  }
})

async function expectGeneric(page) {
  await expect(page).toHaveTitle('TeleOS · Free Game Console for Mac, Windows PC and Linux')
  await expect(page.locator('#hero-title b')).toHaveText('Your computer.')
  await expect(page.locator('.hero-copy')).toContainText('Mac, Windows PC or Linux desktop')
  await expect(page.locator('.edition-link')).toBeHidden()
  await expect(page.locator('.edition-guides')).toBeVisible()
  await expect(page.locator('.edition-guides a')).toHaveText(['Mac','Windows PC','Linux'])
  await expect(page.locator('#install-prompt')).toHaveText(installPrompt)
  await expect(page.locator('.open-row a.button')).toHaveAttribute('href','/open-source/#play')
  await expect(page.locator('#requirements p')).toContainText('Windows PC or Linux desktop')
}

test('unknown, ambiguous, iPad desktop mode and ChromeOS keep all choices', async ({page})=>{
  for (const [platform,ua,touch,hint] of [
    ['','Unknown device',0,''],
    ['MacIntel','Macintosh; Intel Mac OS X',5,''],
    ['Linux x86_64','X11; CrOS x86_64',0,'Chrome OS'],
    ['MacIntel','Windows NT 10.0',0,'Windows'],
    ['FreeBSD','X11; FreeBSD',0,''],
  ]) {
    // Use a fresh tab so each visit has exactly one set of signals.
    const visit = await page.context().newPage()
    await visit.addInitScript(({platform,ua,touch,hint})=>{
      Object.defineProperties(navigator,{
        platform:{value:platform}, userAgent:{value:ua}, maxTouchPoints:{value:touch},
        userAgentData:{value:hint ? {platform:hint, mobile:false} : undefined},
      })
    },{platform,ua,touch,hint})
    await visit.goto('/')
    await expect(visit.locator('html')).toHaveAttribute('data-system','all')
    await expectGeneric(visit)
    await visit.close()
  }
})

test('all setup links open stable OS guides with the shared Codex prompt',async ({page})=>{
  await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',
    {value:{async writeText(value){window.copied=value}}}))
  for (const guide of setupGuides) {
    await page.goto('/?os=all')
    await expectGeneric(page)
    await page.locator('.edition-guides a[href="'+guide.url+'"]').click()
    await expect(page.locator('h1')).toHaveText(guide.title)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href',site+guide.url)
    const button = page.locator('.prose .prompt button')
    await button.click()
    expect(await page.evaluate(()=>window.copied)).toBe(installPrompt)
    await expect(page.locator('.footer-links [target]').first()).toHaveAttribute('href',guide.setup==='mac'?repo:universal)
  }
})

test('a Linux reader can reach the local compatibility guide and included game steps',async ({page})=>{
  await page.goto('/install/linux/')
  await page.locator('.footer-links').getByRole('link',{name:'Preview status'}).click()
  await expect(page).toHaveURL(/\/docs\/compatibility\/#universal$/)
  await expect(page.locator('#universal')).toBeInViewport()
  await expect(page.locator('.prose')).toContainText('Nothing is sent automatically.')
  await page.locator('.prose a[href="/install/#comet-run"]').click()
  await expect(page.locator('#comet-run')).toBeInViewport()
  await expect(page.locator('#comet-run + p')).toContainText('Comet Run is included.')
  await expect(page.locator('#comet-run + p a').first()).toHaveAttribute('href','/docs/getting-started/#race')
})

test('production URL ignores preview parameters and never redirects on platform detection',async ({page,baseURL})=>{
  await page.addInitScript(()=>Object.defineProperties(navigator,{
    userAgentData:{value:{platform:'Windows',mobile:false}},
    userAgent:{value:'Windows NT 10.0'},platform:{value:'Win32'},
  }))
  // Serve the local build in place of every production-origin request.
  await page.route(site+'/**',async route=>{
    const request = new URL(route.request().url())
    const response = await page.request.get(baseURL+request.pathname+request.search)
    await route.fulfill({response})
  })
  await page.goto(site+'/?os=mac')
  await expect(page).toHaveURL(site+'/?os=mac')
  await expect(page.locator('#hero-title b')).toHaveText('Your Windows PC.')
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href',site+'/')
  await expect(page).toHaveTitle('TeleOS · Free Game Console for Mac, Windows PC and Linux')
})

test.describe('without JavaScript',()=>{
  test.use({javaScriptEnabled:false})
  test('all platforms, source links and the manual prompt remain reachable', async ({page})=>{
    await page.goto('/?os=windows')
    await expectGeneric(page)
    await page.locator('.nav-github').click()
    await expect(page.locator('.repo-panel a')).toHaveCount(6)
    await expect(page.locator('.repo-panel a').last()).toBeVisible()
    await page.locator('.nav-github').click()
    await page.locator('.edition-guides a').last().click()
    await expect(page.locator('h1')).toHaveText('Install TeleOS on Linux')
    await expect(page.locator('.prose .prompt code')).toHaveText(installPrompt)
  })
})
