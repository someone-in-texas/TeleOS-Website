import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('Install and For Agents link to Boot from the relevant task', async ({page})=>{
  test.setTimeout(90_000)
  for (const width of [360,1280]) {
    await page.setViewportSize({width,height:820})
    await page.goto('/install/')
    const note = page.locator('.prose blockquote').filter({hasText:'TeleOS Boot'})
    await expect(note).toContainText('Advanced setup')
    await note.getByRole('link',{name:'Explore the Boot guides'}).click()
    await expect(page).toHaveURL(/\/developers\/boot\/$/)
    await page.goto('/agents/')
    const task = page.getByRole('row',{name:/Help with TeleOS Boot/})
    await task.getByRole('link',{name:'Boot checklist for agents'}).click()
    await expect(page.locator('#boot')).toBeInViewport()
    const list = page.locator('#boot + p + ul')
    await list.getByRole('link',{name:'Use ISO version'}).click()
    await expect(page).toHaveURL(/\/developers\/boot\/updates\/#rollback$/)
    await expect(page.locator('#rollback')).toBeInViewport()
  }
})

test('Boot keeps device guidance and independent branding legible on a phone and desktop',async ({page})=>{
  test.setTimeout(90_000)
  for (const width of [360,1280]) {
    await page.setViewportSize({width,height:820})
    await page.goto('/developers/boot/')
    const paths = page.getByRole('navigation',{name:'TeleOS Boot guides'})
    await expect(paths.getByRole('link')).toHaveCount(3)
    await paths.getByRole('link',{name:'Dedicated device'}).click()
    await expect(page.locator('.boot-preview')).toContainText('Developer preview')
    const note = page.getByRole('note')
    await note.scrollIntoViewIfNeeded()
    await expect(note).toBeInViewport({ratio:.99})
    await expect(note).toContainText('Official TeleOS Console')
    await expect(note.locator('svg')).toBeVisible()
    expect(await note.evaluate(el=>el.scrollWidth <= el.clientWidth)).toBe(true)
    const audit = await new AxeBuilder({page}).include('.guide-caution').analyze()
    expect(audit.violations).toEqual([])
    await page.locator('.guide-steps').getByRole('link',{name:'Updates & recovery'}).click()
    await expect(page.locator('#rollback')).toHaveText(/Return to the ISO version/)
  }
})
