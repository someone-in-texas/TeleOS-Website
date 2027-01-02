import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('edition links, prompt and keyboard copy work from phone to TV', async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    value:{writeText: async text => { window.copiedPrompt = text }},
  }))
  await page.goto('/update-help')
  const picker = page.getByRole('navigation',{name:'Choose your TeleOS edition'})
  const prompt = page.locator('.prompt code')
  for (const width of [320,390,1366,1920]) {
    await page.setViewportSize({width,height:width > 1400 ? 1080 : 800})
    await expect(picker.getByRole('link')).toHaveCount(3)
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    expect(await prompt.evaluate(el=>el.parentElement.scrollWidth <= el.parentElement.clientWidth)).toBe(true)
  }
  const audit = await new AxeBuilder({page}).include('.prose').analyze()
  expect(audit.violations).toEqual([])
  for (const id of ['universal','boot','mac']) {
    await picker.locator('[href="#'+id+'"]').press('Enter')
    await expect(page.locator('#'+id)).toBeInViewport()
  }
  await page.getByRole('button',{name:'Copy prompt'}).press('Enter')
  await expect(page.locator('#notice')).toHaveText('Prompt copied')
  expect(await page.evaluate(()=>window.copiedPrompt)).toEqual(await prompt.textContent())
})

test('denied clipboard leaves the full prompt selected and returns focus', async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {value:undefined}))
  await page.goto('/update-help/')
  const copy = page.getByRole('button',{name:'Copy prompt'})
  await copy.press('Space')
  const field = page.getByRole('textbox',{name:'Text to copy'})
  await expect(field).toBeFocused()
  const text = await page.locator('.prompt code').textContent()
  expect(await field.evaluate(el=>el.value.slice(el.selectionStart,el.selectionEnd))).toEqual(text)
  await page.keyboard.press('Escape')
  await expect(copy).toBeFocused()
})

test.describe('without scripts', () => {
  test.use({javaScriptEnabled:false})
  test('the prompt remains selectable and the edition links work', async ({page}) => {
    await page.goto('/update-help')
    const code = page.locator('.prompt code')
    await expect(code).toContainText('https://teleos.games/update-help/index.md')
    await expect(code).toContainText('approval before changing anything')
    await expect(page.locator('.prompt button')).toBeHidden()
    await code.selectText()
    expect(await page.evaluate(()=>window.getSelection().toString())).toEqual(await code.textContent())
    await page.locator('.update-editions a[href="#boot"]').press('Enter')
    await expect(page.locator('#boot')).toBeInViewport()
  })
})
