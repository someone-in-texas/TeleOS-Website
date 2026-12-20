import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { unzipSync } from 'fflate'

test('download a valid manifest and reject broken IDs without stale output', async ({page}) => {
  await page.goto('/cartridge-spec/#builder')
  const builder = page.locator('[data-builder]')
  const save = builder.getByRole('button',{name:'Download XML'})
  const xml = builder.locator('code')
  await expect(xml).toContainText('example.orbit-tap')
  await builder.locator('[name=id]').fill('bad..id')
  await expect(save).toBeDisabled()
  await expect(builder.locator('[data-copy]')).toBeDisabled()
  await expect(xml).toBeEmpty()
  await expect(builder.locator('[role=status]')).toHaveText(/lowercase/)
  await builder.locator('[name=id]').fill('studio.wave-1')
  await builder.locator('[name=title]').fill('Waves <&> Tides')
  await builder.locator('[name=players]').selectOption('3')
  await builder.locator('[name=root]').selectOption('site')
  await expect(save).toBeEnabled()
  const download = page.waitForEvent('download')
  await save.click()
  const file = await download
  expect(file.suggestedFilename()).toBe('cartridge.xml')
  const data = await readFile(await file.path(),'utf8')
  expect(data.trim()).toBe(await xml.textContent())
  expect(data).toContain('Waves &lt;&amp;&gt; Tides')
  expect(data).toContain('id="studio.wave-1"')
  expect(data).toContain('max="3"')
  expect(data).toContain('root="site"')
})

test('play, pause, lose and restart inside the mobile guide with gamepads blocked', async ({page}) => {
  const errors = []
  page.on('pageerror',error=>errors.push(error.message))
  await page.setViewportSize({width:360,height:780})
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'getGamepads', {value: () => { throw new Error('Gamepad access blocked') }})
  })
  await page.goto('/make-games/#play')
  const game = page.frameLocator('iframe')
  const play = game.locator('#play')
  await expect(play).toHaveText('Start')
  await game.locator('#pace').selectOption({label:'Slow'})
  await play.click()
  await expect(play).toHaveText('Tap')
  await expect(game.locator('#spark')).not.toHaveAttribute('transform','rotate(0)')
  await game.locator('#pause').click()
  await expect(play).toHaveText('Resume')
  await play.press('Space')
  await expect(play).toHaveText('Tap')
  await game.locator('#dial').click()
  await expect(game.locator('#misses')).toHaveText('1 / 3')
  await play.press('Space')
  await play.click()
  await expect(play).toHaveText('Play again')
  await expect(game.locator('#misses')).toHaveText('3 / 3')
  await play.click()
  await expect(game.locator('#misses')).toHaveText('0 / 3')
  expect(errors).toEqual([])
})

test('the downloadable two-file game matches the demo and can be won', async ({page}) => {
  await page.goto('/make-games/#play')
  const download = page.waitForEvent('download')
  await page.locator('.game-embed a[download]').click()
  const zip = await download
  const files = unzipSync(await readFile(await zip.path()))
  expect(Object.keys(files).sort()).toEqual(['OrbitTap/cartridge.xml','OrbitTap/index.html'])
  const response = await page.goto('/examples/orbit-tap/')
  const standalone = Buffer.from(files['OrbitTap/index.html']).toString()
  const [offline, online] = await page.evaluate(sources=>sources.map(html=>{
    const doc = new DOMParser().parseFromString(html,'text/html')
    return [doc.querySelector('style').textContent,doc.body.innerHTML]
  }),[standalone,await response.text()])
  expect(offline).toEqual(online)
  // Play the actual downloaded copy, independent of the website's metadata.
  await page.goto('about:blank')
  await page.setContent(standalone)
  await page.locator('#pace').selectOption({label:'Fast'})
  await page.locator('#play').click()
  for (let i=1; i<=5; i++) {
    // Time a click using only the positions that are visible to a player.
    await page.waitForFunction(() => {
      const rotation = id => Number(document.getElementById(id).getAttribute('transform').slice(7,-1))
      const offset = (rotation('spark') - rotation('target') + 360) % 360
      if (offset < 14 || offset > 50) return false
      document.getElementById('play').click()
      return true
    },undefined,{timeout:8000})
    await expect(page.locator('#hits')).toHaveText(i+' / 5')
  }
  await expect(page.locator('#hint')).toHaveText('Perfect orbit! You win.')
  await expect(page.locator('#play')).toHaveText('Play again')
})

test('TeleOS input takes precedence and a held button fires once', async ({page}) => {
  await page.addInitScript(() => {
    window.TeleOS = { pollGamepads: () => [{switchLayout:true,buttons:[{pressed:false},{pressed:window.pressed}]}] }
  })
  await page.goto('/examples/orbit-tap/')
  await page.bringToFront()
  await page.evaluate(() => { window.pressed = true })
  await expect(page.locator('#play')).toHaveText('Tap')
  await expect(page.locator('#spark')).not.toHaveAttribute('transform','rotate(0)')
  await expect(page.locator('#misses')).toHaveText('0 / 3')
  await page.evaluate(() => window.dispatchEvent(new Event('teleos:suspend')))
  await expect(page.locator('#play')).toHaveText('Resume')
  await page.keyboard.press('Space')
  await expect(page.locator('#play')).toHaveText('Tap')
})
