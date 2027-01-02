import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseHTML } from 'linkedom'
import { preview } from '../scripts/serve.mjs'
import { site, boot, universal, repo, platform, installPrompt } from '../src/catalog.mjs'

test('both desktop choices are discoverable in HTML and Markdown and stay off the homepage', () => {
  const read = name => readFileSync('dist/' + name, 'utf8')
  for (const ext of ['html', 'md']) {
    const page = read('docs/updates/index.' + ext)
    const text = ext === 'html' ? parseHTML(page).document.querySelector('article').textContent : page.replaceAll('**', '')
    assert.match(text, /TeleOS checks are on by default/)
    assert.match(text, /Game and controller checks are off by default/)
    assert.match(text, /Yes.*Not now.*next TeleOS upgrade.*No.*stop asking/)
    assert.match(text, /Review sources/)
    assert.match(text, /npm run console.*automatically prepares/)
    assert.match(text, /Checks only.*find updates/)
    assert.doesNotMatch(text, /optional channel helper/)
    assert.match(text, /Checks never install software/)
    assert.doesNotMatch(text, /configured publisher|Automatic checks start off/)
  }
  const home = parseHTML(read('index.html')).document
  assert.doesNotMatch(home.body.textContent, /Game and controller checks|TeleOS checks|Universal console notices/)
})

test('short address reaches a static edition guide in at most one redirect', async t => {
  const { server, url } = await preview()
  t.after(() => server.close())
  const response = await fetch(url + 'update-help', {redirect:'manual'})
  if (response.status !== 200) {
    assert.ok([301,302,307,308].includes(response.status))
    assert.equal(response.headers.get('location'), '/update-help/')
  }
  const canonical = await fetch(url + 'update-help/', {redirect:'manual'})
  assert.equal(canonical.status, 200)
  const { document } = parseHTML(await canonical.text())
  assert.equal(document.querySelector('[rel=canonical]').href, site + '/update-help/')
  const picker = document.querySelector('.update-editions')
  assert.deepEqual([...picker.querySelectorAll('a')].map(a => a.getAttribute('href')), ['#universal','#boot','#mac'])
  for (const link of document.querySelectorAll('.prose a[href^="#"]')) {
    assert.ok(document.getElementById(link.getAttribute('href').slice(1)))
  }
  const prompt = document.querySelector('.prompt code').textContent
  const md = await fetch(url + 'update-help/', {headers:{Accept:'text/markdown'}})
  const text = await md.text()
  assert.ok(text.includes(prompt))
  assert.ok(prompt.split(/\s+/).length <= 45)
  for (const rule of ['only the TeleOS copy I play','games, saves and settings','backup and recovery',
    'approval before changing anything']) assert.ok(prompt.includes(rule), rule)
  const mdPath = document.querySelector('link[rel=alternate][type="text/markdown"]').getAttribute('href')
  assert.ok(prompt.includes(site + mdPath + ' or ' + platform + '/blob/main/UPDATE.md'))
  assert.ok([...document.querySelectorAll('.prose a')].some(a =>
    a.getAttribute('href') === platform + '/blob/main/UPDATE.md'))
  assert.equal(document.querySelector('.prose a[href$=".md"]').getAttribute('href'), mdPath)
  const direct = await fetch(new URL(mdPath, url), {redirect:'manual'})
  assert.equal(direct.status, 200)
  assert.match(direct.headers.get('content-type'), /^text\/markdown/)
  assert.equal(await direct.text(), text)
  for (const rule of ['several copies','publicly released','verify the backup','approve the specific plan',
    'forks','disposable data','original image and powered-off volume','Mac update and recovery guide',
    'preserve both copies','security settings','private backup']) {
    assert.ok(text.includes(rule), rule)
  }
  for (const project of [boot,universal,repo]) assert.ok(text.includes(project+'/blob/main/docs/'))
  for (const route of ['install','agents','docs/updates']) {
    const html = readFileSync('dist/' + route + '/index.html','utf8')
    assert.ok(parseHTML(html).document.querySelector('.prose a[href="/update-help/"]'), route)
  }
})

test('the compact installation prompt offers two guides and protects existing copies', () => {
  assert.ok(installPrompt.split(/\s+/).length < 42)
  assert.ok(installPrompt.includes(site + '/agents.md or ' + platform + '/blob/main/INSTALL.md'))
  for (const rule of ['install and verify TeleOS','existing copy first','ask before changing it','games and saves']) {
    assert.ok(installPrompt.includes(rule), rule)
  }
  const home = parseHTML(readFileSync('dist/index.html','utf8')).document
  assert.equal(home.querySelector('#install-prompt').textContent, installPrompt)
  assert.equal(home.querySelectorAll('[data-copy="#install-prompt"]').length, 2)
  const install = parseHTML(readFileSync('dist/install/index.html','utf8')).document
  assert.ok([...install.querySelectorAll('.prose a')].some(a =>
    a.getAttribute('href') === platform + '/blob/main/INSTALL.md'))
  for (const route of ['install','agents']) {
    const { document } = parseHTML(readFileSync('dist/' + route + '/index.html','utf8'))
    assert.equal(document.querySelector('.prompt code').textContent, installPrompt)
  }
})
