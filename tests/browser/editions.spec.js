import { test, expect } from '@playwright/test'
import { repo, universal, installPrompt } from '../../src/catalog.mjs'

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
    await expect(page.locator('.nav-github')).toHaveAttribute('href',mac ? repo : universal)
    await expect(page.locator('.nav-github')).toHaveAccessibleName(
      (mac ? 'TeleOS for Mac' : 'TeleOS Universal') + ' on GitHub (opens in a new tab)')
    await expect(page.locator('.open-row a.button')).toHaveAttribute('href',mac ? repo : universal)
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
  await expect(page.locator('.edition-link')).toContainText('Windows and Linux')
  for (const [computer,,,,os] of devices) {
    await page.goto('/?os='+os)
    await expect(page.locator('#hero-title b')).toHaveText('Your '+computer+'.')
  }
})
