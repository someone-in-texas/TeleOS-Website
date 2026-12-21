import { test, expect } from '@playwright/test'

// A quiet 100 ms tone, mono PCM, 8 kHz. No user files or sample downloads.
function tone() {
  const wav = Buffer.alloc(44 + 1600)
  wav.write('RIFF')
  wav.writeUInt32LE(wav.length - 8,4)
  wav.write('WAVEfmt ',8)
  wav.writeUInt32LE(16,16)
  wav.writeUInt16LE(1,20)
  wav.writeUInt16LE(1,22)
  wav.writeUInt32LE(8000,24)
  wav.writeUInt32LE(16000,28)
  wav.writeUInt16LE(2,32)
  wav.writeUInt16LE(16,34)
  wav.write('data',36)
  wav.writeUInt32LE(wav.length - 44,40)
  for (let i = 0; i < 800; i++) wav.writeInt16LE(200 * Math.sin(i * Math.PI / 10),44 + i * 2)
  return wav
}

test('For Artists is reachable by name, with links to privacy and selling from its FAQ', async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  await page.goto('/make-games/')
  await page.locator('.prose').getByRole('link',{name:'For Artists'}).click()
  await expect(page).toHaveTitle(/For Artists/)
  await expect(page.getByRole('heading',{name:/Frequently asked questions/})).toBeVisible()
  await page.getByRole('link',{name:'stand-in workflow'}).click()
  await expect(page.locator('#privacy')).toBeInViewport()
  await page.getByRole('link',{name:'sell their work'}).click()
  await expect(page).toHaveURL(/\/developers\/shops\/#selling$/)
  await expect(page.locator('#selling')).toBeInViewport()
  await page.keyboard.press('/')
  await page.locator('#query').fill('For Artists')
  const result = page.locator('#search a[href="/for-artists/"]')
  await expect(result).toBeVisible()
  await result.click()
  await expect(page.getByRole('heading',{level:1})).toContainText('your own art and music')
})

test('chosen images and audio play locally, pause together and clear on reset', async ({page,context}) => {
  // Observe playback on the detached audio element without replacing its decoder.
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function() {
      window.audition = this
      return play.call(this)
    }
  })
  await page.goto('/for-artists/#studio')
  const scene = page.getByRole('region',{name:'Paper Crossing scene preview'})
  const slider = scene.getByRole('slider')
  const files = scene.locator('[data-filename]')
  const png = await page.evaluate(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 2
    canvas.getContext('2d').fillRect(0,0,1,2)
    return canvas.toDataURL().split(',')[1]
  })
  await page.evaluate(() => document.fonts.ready)
  const transfers = []
  page.on('request', req => { if (/^https?:/.test(req.url())) transfers.push(req.url()) })
  for (const part of ['backdrop','character']) {
    const name = 'private-'+part+'.png'
    await scene.getByLabel('Choose '+part).setInputFiles({name,mimeType:'image/png',buffer:Buffer.from(png,'base64')})
    await expect(scene.getByText(name)).toBeVisible()
  }
  await expect(scene.locator('img[src^="blob:"]')).toHaveCount(2)
  await scene.getByLabel('Choose music').setInputFiles({name:'private-loop.wav',mimeType:'audio/wav',buffer:tone()})
  await expect(scene.getByText('private-loop.wav')).toBeVisible()
  await scene.getByRole('button',{name:'Play scene'}).press('Enter')
  await expect.poll(() => page.evaluate(() => window.audition?.currentTime || 0)).toBeGreaterThan(0)
  await expect(slider).not.toHaveValue('0')
  await scene.getByRole('button',{name:'Pause'}).press('Space')
  expect(await page.evaluate(() => window.audition.paused)).toBe(true)
  expect(transfers).toEqual([])
  expect(await context.storageState({indexedDB:true})).toEqual({cookies:[],origins:[]})
  expect(await page.evaluate(() => sessionStorage.length)).toBe(0)
  await expect(page).toHaveURL(/\/for-artists\/#studio$/)
  await expect(page.locator('.prompt code').filter({hasText:'private-'})).toHaveCount(0)
  await scene.getByRole('button',{name:'Reset'}).click()
  await expect(files).toHaveText(['Choose image','Choose cutout','Choose audio'])
  await expect(scene.locator('img[src^="blob:"]')).toHaveCount(0)
  await expect(slider).toHaveValue('0')
  expect(await page.evaluate(() => window.audition.hasAttribute('src'))).toBe(false)
})

test('an unreadable export leaves the sample and keyboard controls usable', async ({page}) => {
  await page.goto('/for-artists/#studio')
  const scene = page.locator('.studio')
  const slider = scene.getByRole('slider',{name:'Boat position'})
  await scene.getByLabel('Choose character').setInputFiles({
    name:'broken.png',mimeType:'image/png',buffer:Buffer.from('invalid image')
  })
  await expect(scene.getByRole('status')).toContainText('Try another PNG or WebP')
  await expect(scene.locator('.studio-character')).toHaveAttribute('src','/assets/artists/boat.svg')
  await slider.press('ArrowRight')
  await expect(slider).toHaveAttribute('aria-valuetext','1% across')
  await slider.press('End')
  await expect(slider).toHaveAttribute('aria-valuetext','100% across')
  await expect(scene.locator('.studio-lights .lit')).toHaveCount(3)
  await scene.getByRole('button',{name:'Play scene'}).click()
  await expect(scene.getByRole('button',{name:'Pause'})).toBeVisible()
  await expect(slider).not.toHaveValue('0')
  await slider.press('Home')
  await expect(slider).toHaveValue('0')
  await expect(scene.getByRole('button',{name:'Play scene'})).toBeVisible()
  await expect(scene.locator('.studio-lights .lit')).toHaveCount(0)
})

test('the crossing reaches halfway after six seconds and stops at twelve', async ({page}) => {
  const start = Date.now()
  await page.clock.install({time:start})
  await page.goto('/for-artists/#studio')
  await page.clock.pauseAt(start+60000)
  const slider = page.getByRole('slider',{name:'Boat position'})
  const play = page.getByRole('button',{name:'Play scene'})
  await play.press('Enter')
  await page.clock.runFor(6000)
  await expect(slider).toHaveAttribute('aria-valuetext','50% across')
  await page.clock.runFor(6020)
  await expect(slider).toHaveValue('100')
  await expect(play).toBeVisible()
})
