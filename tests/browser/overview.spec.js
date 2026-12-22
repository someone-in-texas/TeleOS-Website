import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

const film = JSON.parse(readFileSync('media/overview.json','utf8'))

test('Home requests no movie assets until activation, then plays inline and releases the player on close', async ({page}) => {
  const fetched = []
  page.on('request',req=>{ if(new URL(req.url()).pathname.startsWith('/media/')) fetched.push(req.url()) })
  await page.setViewportSize({width:390,height:844})
  await page.goto('/')
  const trigger = page.locator('[data-watch]')
  await expect(trigger).toHaveAttribute('href','/overview/')
  await expect(page.locator('video, source, track')).toHaveCount(0)
  expect(fetched).toHaveLength(0)
  await trigger.click()
  const modal = page.locator('#movie-dialog')
  const video = modal.locator('video')
  await expect(modal).toBeVisible()
  await expect(video).toHaveAttribute('playsinline','')
  await expect.poll(()=>video.evaluate(el=>el.currentTime),{timeout:9000}).toBeGreaterThan(0)
  expect(fetched.some(url=>url.includes('overview.mp4'))).toBe(true)
  expect(await video.evaluate(el=>el.duration)).toBeCloseTo(film.duration,1)
  await video.evaluate(el=>el.textTracks[0].mode='showing')
  await expect.poll(()=>video.evaluate(el=>el.textTracks[0].cues?.length||0)).toBeGreaterThan(0)
  await modal.locator('[data-close]').click()
  await expect(video).toHaveCount(0)
  await expect(trigger).toBeFocused()
  await trigger.click()
  await expect(video).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(video).toHaveCount(0)
  await expect(trigger).toBeFocused()
})

test('a chapter and transcript timestamp select the right moment and a shared link survives a reload', async ({page}) => {
  await page.goto('/overview/')
  const video = page.locator('video')
  const item = page.locator('.chapter-list a').nth(Math.floor(film.chapters.length/2))
  if (film.chapters.length) {
    const start = Number(await item.getAttribute('data-cue'))
    const id = await item.getAttribute('id')
    await item.click()
    await expect(page).toHaveURL(new RegExp('#'+id+'$'))
    await expect(item).toHaveAttribute('aria-current','time')
    await expect.poll(()=>video.evaluate(el=>el.currentTime)).toBeGreaterThanOrEqual(start-.02)
    await page.reload()
    await expect.poll(()=>video.evaluate(el=>el.currentTime)).toBeCloseTo(start,1)
    await expect(video).toBeInViewport()
    await expect(item).toHaveAttribute('aria-current','time')
  }
  const cue = page.locator('.spoken-line a').last()
  if (await cue.count()) {
    const start = Number(await cue.getAttribute('data-cue'))
    await cue.click()
    await expect.poll(()=>video.evaluate(el=>el.currentTime)).toBeGreaterThanOrEqual(start-.02)
    await expect(video).toBeInViewport()
  }
  await page.getByRole('link',{name:'English transcript'}).click()
  await expect(page.locator('#transcript')).toBeInViewport()
})

test('a direct mobile transcript link brings the player into view after native fragment navigation', async ({page}) => {
  await page.setViewportSize({width:375,height:700})
  await page.goto('/overview/')
  const cue = page.locator('.spoken-line a').last()
  test.skip(!await cue.count(),'The film has no transcript timestamps.')
  const id = await cue.getAttribute('id')
  const start = Number(await cue.getAttribute('data-cue'))
  await page.goto('/')
  await page.goto('/overview/#'+id)
  const video = page.locator('video')
  await expect.poll(()=>video.evaluate(el=>el.currentTime)).toBeCloseTo(start,1)
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  })
  await expect(video).toBeInViewport({ratio:.9})
  await expect(video).toHaveJSProperty('paused',true)
})

test('the watch link works without JavaScript and playback failure offers an accessible transcript', async ({context,browser,baseURL}) => {
  const offline = await browser.newPage({javaScriptEnabled:false})
  try {
    await offline.goto(baseURL)
    await offline.locator('[data-watch]').click()
    await expect(offline).toHaveURL(/\/overview\/$/)
    await expect(offline.locator('video[controls]')).toBeVisible()
    await expect(offline.locator('#transcript')).toBeVisible()
  } finally { await offline.close() }
  const page = await context.newPage()
  await page.route('**/media/overview.mp4*',route=>route.abort())
  await page.goto('/')
  await page.locator('[data-watch]').click()
  await expect(page.locator('.movie-fallback')).toBeVisible()
  await page.getByRole('link',{name:'read the transcript'}).click()
  await expect(page).toHaveURL(/\/overview\/#transcript$/)
})

test('the release film opens from Play Games, plays with descriptive captions and links back to the overview', async ({page})=>{
  const release = JSON.parse(readFileSync('media/launch.json','utf8'))
  await page.goto('/play-games/')
  await page.locator('.play-hero a[href="/overview/release/"]').click()
  await expect(page).toHaveURL(/\/overview\/release\/$/)
  const video = page.locator('#watch video')
  await expect.poll(()=>video.evaluate(el=>el.duration)).toBeCloseTo(release.duration,1)
  await video.evaluate(el=>el.textTracks[0].mode='showing')
  await page.locator('#chapter-eight-notes').click()
  await expect.poll(()=>video.evaluate(el=>el.currentTime)).toBeGreaterThan(34.86)
  await expect.poll(()=>video.evaluate(el=>el.textTracks[0].activeCues?.[0]?.text)).toContain('piano')
  await expect(page.locator('#chapter-eight-notes')).toHaveAttribute('aria-current','time')
  await page.locator('.film-tools a').click()
  await expect(page).toHaveURL(/\/overview\/$/)
  await expect(page.locator('#watch video')).toHaveAttribute('src',/\/media\/overview\.mp4\?v=/)
  await page.locator('.film-tools a').click()
  await expect(page.locator('h1')).toHaveText(release.title)
})

test('the shop guide opens the new Discover chapter, then the player can seek to installation and Home',async ({page})=>{
  await page.goto('/docs/shops/')
  await page.locator('main a[href="/overview/#chapter-discover"]').first().click()
  const video = page.locator('#watch video')
  for (const id of ['discover','install-sustain','sustain-on-home','at-the-station-piano']) {
    const chapter = page.locator('#chapter-'+id)
    if (id!=='discover') await chapter.click()
    const start = Number(await chapter.getAttribute('data-cue'))
    await expect.poll(()=>video.evaluate(el=>el.currentTime)).toBeGreaterThanOrEqual(start-.02)
    await expect(chapter).toHaveAttribute('aria-current','time')
    await expect(video).toBeInViewport()
    if (id==='discover') await expect(video).toHaveJSProperty('paused', true)
  }
})

test('older transcript links follow the same words through the new Discover segment',async ({page})=>{
  await page.goto('/overview/#at-117')
  const video = page.locator('#watch video')
  await expect.poll(()=>video.evaluate(el=>el.currentTime)).toBeCloseTo(149,1)
  await expect(video).toHaveJSProperty('paused', true)
  await expect(page.locator('#at-149').locator('..')).toContainText('For updates to the console')
  await video.evaluate(v=>{v.currentTime=v.duration-3})
  await expect(page.locator('#chapter-pass-it-on')).toHaveAttribute('aria-current','time')
  await expect(page.locator('#chapter-pass-it-on')).toBeInViewport()
  await expect(video).toBeInViewport()
})

test('the previous installation links still seek to the controller sequence',async ({page})=>{
  await page.goto('/overview/#chapter-review-and-install')
  const video = page.locator('#watch video')
  await expect.poll(()=>video.evaluate(el=>el.currentTime)).toBeCloseTo(80.1,1)
  await expect(page.locator('#chapter-install-sustain')).toHaveAttribute('aria-current','time')
  await page.goto('/overview/#at-78')
  await expect.poll(()=>video.evaluate(el=>el.currentTime)).toBeCloseTo(81,1)
})
