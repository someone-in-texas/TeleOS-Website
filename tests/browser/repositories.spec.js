import { test, expect } from '@playwright/test'
import { repo, universal, boot, platform, websiteRepo } from '../../src/catalog.mjs'
import { gallery } from '../../src/game-gallery.mjs'

const destinations = [repo,universal,boot,platform,gallery,websiteRepo]

test('the GitHub picker exposes every repository on desktop and on a phone', async ({page,context})=>{
  await context.route('https://**/*',route=>route.fulfill({contentType:'text/html',body:'<title>Repository</title>'}))
  for (const [width,height] of [[1366,850],[390,844],[320,568],[750,325]]) {
    await page.setViewportSize({width,height})
    await page.goto('/?os=all')
    const toggle = page.locator('.nav-github')
    const panel = page.getByRole('navigation',{name:'TeleOS on GitHub'})
    await expect(toggle).toHaveAccessibleName('GitHub repositories')
    await toggle.click()
    await expect(panel).toBeInViewport({ratio:.99})
    const links = panel.getByRole('link')
    expect(await links.evaluateAll(nodes=>nodes.map(node=>node.href))).toEqual(destinations)
    await expect(links.nth(2)).toHaveAccessibleName(/TeleOS Boot.*Developer preview.*opens in a new tab/)
    expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true)
    const last = links.last()
    await expect(last).toHaveAccessibleName(/TeleOS Website.*opens in a new tab/)
    const opened = context.waitForEvent('page')
    await last.click()
    const tab = await opened
    await tab.waitForLoadState()
    await expect(tab).toHaveURL(websiteRepo)
    expect(await tab.evaluate(()=>window.opener)).toBeNull()
    await tab.close()
    await expect(panel).toBeHidden()
    await toggle.click()
    // Click the header background without navigating to another page.
    await page.locator('.masthead').click({position:{x:3,y:6}})
    await expect(panel).toBeHidden()
  }
})

test('keyboard, focus and escape keep the two navigation menus independent',async ({page})=>{
  await page.setViewportSize({width:390,height:780})
  await page.goto('/install/linux/')
  const toggle = page.locator('.nav-github')
  const panel = page.locator('.repo-panel')
  const links = panel.locator('a')
  await page.locator('.menu-button').click()
  await toggle.click()
  await expect(page.locator('#site-nav')).toBeHidden()
  await expect(panel).toBeVisible()
  await toggle.focus()
  await page.keyboard.press('ArrowDown')
  await expect(links.first()).toBeFocused()
  await page.keyboard.press('ArrowUp')
  await expect(links.last()).toBeFocused()
  await page.keyboard.press('Home')
  await expect(links.first()).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(links.nth(1)).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()
  await expect(toggle).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(panel).toBeVisible()
  await page.keyboard.press('End')
  await expect(links.last()).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(panel).toBeHidden()
  // Some WebKit keyboard settings skip links. Let the browser choose
  // the next focusable control without trapping focus in the disclosure.
  await expect(page.locator(':focus')).toBeVisible()
  expect(await page.evaluate(()=>{
    const focus = document.activeElement
    const container = document.querySelector('.repositories')
    return !container.contains(focus) &&
      !!(container.compareDocumentPosition(focus) & Node.DOCUMENT_POSITION_FOLLOWING)
  })).toBe(true)
})
