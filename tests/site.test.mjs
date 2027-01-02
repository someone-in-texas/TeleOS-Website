import test from 'node:test'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { relative, sep } from 'node:path'
import { DOMParser, parseHTML } from 'linkedom'
import { unzipSync } from 'fflate'
import { guides, guideVersion, version, macBuild, installPrompt, gamePrompt, repo, screens, site, variants, worlds, setupGuides, universal, boot, bootGuides, platform, websiteRepo } from '../src/catalog.mjs'
import { agentFiles, linkHeader, questions } from '../src/discovery.mjs'
import { games, featuredGames, artwork, filename, remote, verify, gallery } from '../src/game-gallery.mjs'
import { galleryPage } from '../src/gallery-page.mjs'
import { playPage } from '../src/play-games.mjs'
import { manifest } from '../static/assets/manifest.js'
import { preview } from '../scripts/serve.mjs'

const read = name => readFileSync('dist' + name, 'utf8')
const xml = data => new DOMParser().parseFromString(data, 'application/xml')
const files = new Set(readdirSync('dist', {recursive:true,withFileTypes:true})
  .filter(item => item.isFile())
  .map(item => '/' + relative('dist',item.parentPath+sep+item.name).split(sep).join('/')))
const pages = new Map([...files].filter(file => file.endsWith('.html')).map(file => [
  file.replace(/index\.html$/, ''), parseHTML(read(file)).document,
]))

function checkLink(source, href) {
  assert.ok(href && !href.startsWith('javascript:'), source)
  const {pathname,origin,hash} = new URL(href, site + source)
  if (origin !== site) return
  const dest = decodeURIComponent(pathname)
  const file = dest.endsWith('/') ? dest+'index.html' : dest
  assert.ok(files.has(file), `${source} links to missing ${file}`)
  if (hash) assert.ok(pages.get(dest)?.getElementById(hash.slice(1)), `${source} links to missing ${href}`)
}

test('every static destination is reachable, with correct filename case and fragment', () => {
  const visited = new Set(['/'])
  for (const path of visited) {
    const doc = pages.get(path)
    for (const el of doc.querySelectorAll('a[href], iframe[src]')) {
      const url = new URL(el.getAttribute('href') || el.getAttribute('src'), site + path)
      if (url.origin === site && pages.has(url.pathname)) visited.add(url.pathname)
    }
  }
  for (const [url,doc] of pages) {
    if (url !== '/404.html') assert.ok(visited.has(url), 'Orphan page ' + url)
    const ids = [...doc.querySelectorAll('[id]')].map(node => node.id)
    assert.equal(ids.length, new Set(ids).size, 'Duplicate id in ' + url)
    assert.equal(doc.querySelectorAll('main h1').length, 1, url)
    for (const attr of ['href','src','poster','data-src','data-poster','data-captions','data-share','data-download']) {
      for (const node of doc.querySelectorAll('[' + attr + ']')) {
        const value = node.getAttribute(attr)
        if (attr === 'data-share' && !value) continue
        checkLink(url, value)
      }
    }
    for (const node of doc.querySelectorAll('[data-image]')) checkLink(url,'/assets/screens/' + node.dataset.image + '.webp')
    for (const node of doc.querySelectorAll('[data-copy]')) assert.equal(doc.querySelectorAll(node.dataset.copy).length,1,url)
    for (const node of doc.querySelectorAll('img')) assert.ok(node.matches('[alt][width][height]'),url+' needs alt and dimensions')
  }
  for (const css of [...files].filter(file => file.endsWith('.css'))) {
    for (const match of read(css).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) checkLink(css,match[1])
  }
})

test('returning players get current scripts, styles and matching tour screenshots', () => {
  function checkVersioned(value) {
    const {pathname,search} = new URL(value,site)
    const key = createHash('sha256').update(readFileSync('dist'+pathname)).digest('hex').slice(0,12)
    assert.equal(search,'?v='+key,pathname)
  }
  for (const doc of pages.values()) {
    for (const el of doc.querySelectorAll('link[rel="stylesheet"], script[src], img[src^="/assets/screens/"], img[src^="/assets/thumbs/"]')) {
      checkVersioned(el.getAttribute('href') || el.getAttribute('src'))
    }
    for (const el of doc.querySelectorAll('button[data-image]')) {
      assert.equal(new URL(el.dataset.screenSrc,site).pathname,'/assets/screens/'+el.dataset.image+'.webp')
      checkVersioned(el.dataset.screenSrc)
    }
  }
  checkVersioned(read('/assets/guides.css').match(/url\((\/assets\/thumbs\/home\.webp[^)]+)\)/)[1])
})

test('every external link opens in an isolated new tab and internal links stay local', () => {
  const external = new Set()
  const placeholder = parseHTML(readFileSync('public/index.html','utf8')).document
  for (const [url,doc] of [...pages,['/public/',placeholder]]) {
    for (const link of doc.querySelectorAll('a')) {
      const dest = new URL(link.getAttribute('href'),site+url)
      if (dest.origin === site) {
        assert.ok(!link.hasAttribute('target'),url+' → '+dest)
        continue
      }
      external.add(dest.href)
      assert.equal(dest.protocol,'https:')
      assert.equal(link.getAttribute('target'),'_blank',url+' → '+dest)
      assert.match(link.getAttribute('rel'),/\bnoopener\b/)
      assert.match(link.getAttribute('rel'),/\bnoreferrer\b/)
      assert.match(link.getAttribute('aria-label'),/opens in a new tab/)
    }
  }
  assert.ok(external.size > 5)
})

test('pages have unique titles, canonical routes and share metadata', () => {
  const sitemap = xml(read('/sitemap.xml'))
  const urls = [...sitemap.querySelectorAll('loc')].map(el=>el.textContent)
  assert.deepEqual(urls.sort(), [...pages.keys()].filter(url=>url!=='/404.html').map(url=>site+url).sort())
  const titles = new Set()
  for (const [url,doc] of pages) {
    assert.ok(doc.title && !titles.has(doc.title),doc.title)
    titles.add(doc.title)
    assert.ok(doc.querySelector('meta[name=description]').getAttribute('content'))
    assert.equal(doc.querySelector('link[rel=canonical]').getAttribute('href'),site + url)
    assert.equal(doc.querySelector('meta[property="og:url"]').getAttribute('content'),site + url)
    checkLink(url,doc.querySelector('meta[property="og:image"]').getAttribute('content'))
    for (const item of ['title','description','image','image:alt']) {
      assert.equal(doc.querySelector(`meta[name="twitter:${item}"]`).getAttribute('content'),
        doc.querySelector(`meta[property="og:${item}"]`).getAttribute('content'),url)
    }
    assert.equal(doc.querySelectorAll('meta[name=robots]').length,1)
    const first = Buffer.from(doc.toString()).subarray(0,1024).toString()
    for (const [href,type] of agentFiles) {
      assert.ok(first.includes(`href="${href}"`),url+' early discovery of '+href)
      assert.ok(doc.head.querySelector(`link[rel=help][href="${href}"][type="${type}"]`),url)
    }
    const ld = doc.querySelector('script[type="application/ld+json"]')
    if (url==='/404.html') { assert.equal(ld,null); continue }
    const data = JSON.parse(ld.textContent)
    assert.equal(data['@context'],'https://schema.org')
    const graph = data['@graph']
    const web = graph.find(entry=>entry['@id']===site+url+'#page')
    assert.equal(web.url, site+url)
    assert.equal(web.description,doc.querySelector('meta[name=description]').getAttribute('content'))
    assert.ok(web.relatedLink.includes(site+'/agents.md'))
    if (url==='/') {
      assert.equal(graph.find(entry=>entry['@type']==='WebSite').name,'TeleOS')
      assert.equal(graph.find(entry=>entry['@type']==='SoftwareSourceCode').codeRepository,repo)
    } else {
      const crumbs = web.breadcrumb.itemListElement
      assert.equal(crumbs.at(-1).item,site+url)
      for (const {item} of crumbs) checkLink(url,item)
    }
    if (guides.some(g=>g.url===url)) {
      assert.equal(web.mainEntity['@type'],'TechArticle')
      assert.deepEqual(web.mainEntity.hasPart.map(section=>section.url),
        [...doc.querySelectorAll('.prose h2,.prose h3')].map(node=>site+url+'#'+node.id))
      assert.equal(web.mainEntity.encoding.contentUrl,site+doc.querySelector('[rel=alternate]').getAttribute('href'))
    }
  }
  assert.equal(pages.get('/404.html').querySelector('meta[name=robots]').getAttribute('content'),'noindex')
})

test('guides distinguish the Mac reference, the guide series and the Universal development preview', () => {
  const article = pages.get('/docs/compatibility/').querySelector('.prose').textContent
  assert.ok(article.includes('TeleOS '+guideVersion))
  assert.ok(article.includes(version+', build '+macBuild))
  assert.match(article,/Start Star Trail/)
  assert.match(article,/Nothing is sent automatically/)
  assert.match(article,/Ubuntu 24\.04/)
  assert.match(article,/Build 102 passed the core software checks.*All 16 save transfers/)
  assert.match(read('/docs/compatibility/index.md'),/x64 and ARM64/)
  for (const path of ['/agents.md','/llms.txt','/install/index.md','/install/linux/index.md','/install/windows/index.md']) {
    assert.match(read(path),/development preview/i,path)
  }
  for (const {markdown} of guides) assert.doesNotMatch(read(markdown),/\{\{(?:macBuild|macVersion|guideVersion|installPrompt|gamePrompt)\}\}/)
  const releases = read('/open-source/index.md')
  assert.ok(releases.includes('[TeleOS Universal '+version+', build 102 · development preview]('+universal+'/releases/tag/v'+version+')'))
  assert.ok(releases.includes(universal+'/releases)'))
  assert.match(releases,/Game Gallery 1\.2\.12.*Comet Run 5\.1\.0.*releases\/tag\/v5\.1\.0/)
  assert.ok(releases.includes('/update-help/'))
  assert.match(releases,/TeleOS Boot 3\.0\.3, build 7.*#from-6/)
  assert.match(releases,/Game Gallery 1\.2\.8.*#source-change/)
  assert.match(read('/docs/controls/index.md'),/Help & About → TeleOS Developer Log.*Game Details/)
  assert.match(read('/docs/shops/index.md'),/saved catalog can be older.*Keep your subscription/)
  assert.ok(releases.includes('TeleOS for Mac '+version+', build '+macBuild))
  assert.ok(releases.includes('https://github.com/someone-in-texas/Comet-Run-for-TeleOS/releases/tag/v5.0.0'))
  for (const tag of ['2.0.0','2.1.0','3.0.0','3.0.1','3.0.2','3.0.3',version]) assert.ok(releases.includes(repo+'/releases/tag/v'+tag))
  assert.match(read('/preview/index.html'), /Interactive screenshot tour · TeleOS for Mac 2\.1\.0/)
  const files = read('/docs/saves/index.md')
  for (const title of ['Comet Run 4.1.0','Lantern Isles 1.4.0','Soccer Breaker: Rebound 1.1.0','Splitstone 1.3.0','Sustain 1.3.0']) {
    assert.ok(files.includes(title))
  }
  assert.ok(!read('/index.html').includes(universal+'/releases'))
  const install = read('/install/index.md')
  assert.match(install,/npm run console:smoke/)
  assert.match(install,/Comet Run is included/)
  assert.doesNotMatch(install,/--bundle|tools\/official|Signal Bench/i)
  for (const {markdown} of guides) {
    assert.doesNotMatch(read(markdown),/source preview|optional (?:Comet Run|game bundle)|Pulse [23]/i,markdown)
  }
  for (const os of ['windows','linux']) {
    const doc = read('/install/'+os+'/index.md')
    assert.match(doc,/Comet Run → Quick Race/)
    assert.match(doc,/Ctrl\+Enter/)
  }
  for (const doc of ['/agents.md','/make-games/index.md']) {
    assert.match(read(doc),/Use Universal Saves for progress\./)
  }
  assert.match(read('/agents.md'),/Updating a game\?[^\n]*adopting Universal Saves/)
  assert.match(read('/agents.md'),/For Universal, use a separate workspace outside the console/)
  assert.match(read('/agents.md'),/Never silently replace or delete an older save\./)
  assert.match(read('/agents.md'),/Signal Bench[^\n]*disposable copy/)
  assert.ok(read('/cartridge-spec/index.md').includes('https://github.com/someone-in-texas/Comet-Run-for-TeleOS/blob/main/cartridge.xml'))
  assert.match(read('/cartridge-spec/index.md'),/Universal Saves[^\n]*by default for persistent progress/)
  const header = pages.get('/').querySelector('header a[href="/preview/"]')
  assert.equal(header.textContent.trim(),'Tour')
  assert.doesNotMatch(install,/--theme|optional theme/i)
})

test('the guides protect a live session and distinguish save warnings from a checkpoint', () => {
  const article = path => pages.get('/docs/'+path+'/').querySelector('.prose')
  const close = article('getting-started').querySelector('#close').nextElementSibling
  assert.match(close.textContent,/Cancel.*Esc.*keep the session open.*resume/)
  assert.match(close.nextElementSibling.textContent,/Tab.*Close Game.*Enter/)
  const log = article('games').textContent
  assert.match(log,/Universal.*F6.*Tab.*Enter/)
  const problem = article('troubleshooting').textContent
  for (const message of ['Could not save. Free disk space', 'Pilot data unavailable', 'Pilot changed']) {
    assert.ok(problem.includes(message),message)
  }
  for (const path of ['comet-run','saves']) {
    const target = article(path).querySelector('a[href="/docs/troubleshooting/#pilot"]')
    assert.ok(target,path)
    assert.ok(read('/docs/'+path+'/index.md').includes('/docs/troubleshooting/#pilot'))
  }
  assert.ok(article('troubleshooting').querySelector('#pilot'))
  assert.match(article('troubleshooting').textContent,/removed Comet Run.*Discover.*Game Gallery/)
  assert.match(article('updates').textContent,/Comet Run.*independently/)
  for (const text of [article('saves').textContent, read('/docs/saves/index.md')]) {
    assert.match(text,/automatically.*checkmark.*full screen/)
    assert.match(text,/Cancel.*original files/)
    assert.match(text,/Launch once to check old files.*receiving computer.*Close the game, then reopen the index/)
  }
})

test('the console guides explain both desktop input paths and the limits of Universal', () => {
  const keys = pages.get('/docs/controls/').querySelector('.prose')
  const rows = [...keys.querySelectorAll('tbody tr')].map(row=>[...row.querySelectorAll('td')].map(cell=>cell.textContent))
  for (const pair of [['⌘H','Ctrl+H'],['⌘ Return','Ctrl+Enter'],['⇧⌘W','Ctrl+Shift+W'],
    ['⇧⌘H','Ctrl+Shift+H'],['⇧⌘S','Ctrl+Shift+S'],['⌃⌘F','F11']]) {
    assert.ok(rows.some(([,mac,other])=>mac.includes(pair[0]) && other.includes(pair[1])),pair.join(' / '))
  }
  for (const [path,facts] of [
    ['docs/controls',['import, export or delete','keyboard or mouse']],
    ['docs/controllers',['controller input off','SDL helper']],
    ['docs/games',['channel helper','Play Offline','Ctrl+O']],
    ['docs/gallery',['Ctrl+Shift+G','MyPhotos','Export gallery','Back Up All Saves']],
    ['docs/shops',['Ctrl+B','Check Preview','channel helper']],
    ['docs/updates',['Managed Locally','Show Previous Copy','Mac checkout only']],
    ['tv',['turn off your controllers manually']],
    ['developers/first-cartridge',['separate workspace','Ctrl+Enter']],
    ['developers/testing',['Ctrl+H','F11','Star Trail']],
    ['developers/saves',['indefinitely','Exchange version 2','calendar']],
  ]) {
    const page = pages.get('/'+path+'/').querySelector('main').textContent
    const markdown = read('/'+path+'/index.md')
    for (const fact of facts) {
      assert.ok(page.includes(fact) && markdown.includes(fact),path+' · '+fact)
    }
  }
})

test('the initial response covers every desktop and links to one searchable guide per system',()=>{
  const home = pages.get('/')
  const title = 'TeleOS · Free Game Console for Mac, Windows PC and Linux'
  assert.equal(home.title,title)
  for (const selector of ['meta[property="og:title"]','meta[name="twitter:title"]']) {
    assert.equal(home.querySelector(selector).getAttribute('content'),title)
  }
  assert.match(home.querySelector('meta[name=description]').getAttribute('content'),/Mac, Windows PC or Linux/)
  assert.match(home.querySelector('.hero-copy p').textContent,/Mac, Windows PC or Linux/)
  assert.deepEqual([...home.querySelectorAll('.edition-guides a')].map(a=>a.getAttribute('href')),setupGuides.map(g=>g.url))
  const graph = doc => JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent)['@graph']
  const projects = graph(home).filter(e=>e['@type']==='SoftwareSourceCode')
  assert.equal(graph(home).find(e=>e['@type']==='WebPage').name,title)
  assert.doesNotMatch(read('/sitemap.xml'),/\?os=|#(universal|requirements)/)
  for(const g of setupGuides) {
    const page = pages.get(g.url)
    const project = projects.find(e=>e.codeRepository===(g.setup==='mac'?repo:universal))
    assert.ok(project.subjectOf.some(entry=>entry.url===site+g.url && entry.name===g.title))
    assert.equal(page.querySelector('h1').textContent,g.title)
    assert.equal(page.querySelector('.prompt code').textContent,installPrompt)
    assert.equal(page.querySelectorAll('.prompt').length,1)
    assert.ok(pages.get('/install/').querySelector('a[href="'+g.url+'"]'))
    assert.ok(read('/index.md').includes(site+g.markdown))
    const item=graph(page).find(e=>e['@type']==='WebPage')
    assert.deepEqual(item.about,[{'@id':project['@id']}])
    assert.deepEqual(item.breadcrumb.itemListElement.map(e=>e.item),[site+'/',site+'/install/',site+g.url])
    assert.ok(read(g.markdown).includes(installPrompt))
  }
})

test('the GitHub disclosure includes Boot immediately after Universal',()=>{
  for(const [url,doc] of pages) {
    if(!doc.querySelector('.masthead')) continue
    assert.deepEqual([...doc.querySelectorAll('.repositories a')].map(a=>a.getAttribute('href')),
      [repo,universal,boot,platform,gallery,websiteRepo],url)
  }
})

test('Boot has a separate developer path, technical steps and independent device guidance', () => {
  const hub = '/developers/boot/'
  const entry = pages.get(hub)
  assert.ok(pages.get('/developers/').querySelector(`.guide-card[href="${hub}"]`))
  assert.equal(pages.get('/').querySelector('.edition-guides [href*="boot"]'),null)
  assert.equal(pages.get('/install/').querySelector('.prose .prompt code').textContent,installPrompt)
  assert.deepEqual([...entry.querySelectorAll('.boot-paths a')].map(a=>a.getAttribute('href')),bootGuides.map(g=>g.url))
  for (const url of [hub,...bootGuides.map(g=>g.url)]) {
    const page = pages.get(url)
    assert.match(page.querySelector('.boot-preview').textContent,/Developer preview 3\.0\.3/)
    assert.equal(page.querySelector('.rail a[aria-current="page"]').getAttribute('href'),url)
    assert.match(read(url+'index.md'),/ISO/)
    assert.doesNotMatch(read(url+'index.md'),/\[\[bootpaths\]\]/)
  }
  for (const page of [read(hub+'index.md'),read(hub+'vm/index.md')]) {
    assert.match(page,/downloadable ISO is planned for an upcoming release/)
    assert.doesNotMatch(page,/github\.com\/[^ )]+\/releases\/download\/[^ )]+\.iso/i)
  }
  assert.match(read(hub+'index.md'),/boot-integration/)
  const vm = read(hub+'vm/index.md')
  assert.match(vm,/source-only/)
  for (const text of ['UEFI','boot.py boot --check','--network','no virtual hard drive','SHA-256']) assert.ok(vm.includes(text),text)
  const device = read(hub+'device/index.md')
  assert.match(device,/TeleOS team will be testing.*physical hardware/)
  assert.ok(device.includes(boot+'/issues'))
  const note = pages.get(hub+'device/').querySelector('.guide-caution[role=note]')
  assert.ok(note.querySelector('svg[aria-hidden=true] circle'))
  assert.match(note.textContent,/Official TeleOS Console.*affiliation, certification or endorsement/)
  assert.doesNotMatch(note.textContent,/Powered by|\[!CAUTION\]/)
  assert.match(device,/> \[!CAUTION\]\n> A name like/)
  for (const text of ['erases the entire selected drive','Powered by TeleOS','Official TeleOS Console','endorsement',
    boot+'/blob/main/LICENSE','corresponding source']) assert.ok(device.includes(text),text)
  const updates = read(hub+'updates/index.md')
  assert.match(updates,/Online console updates are off/)
  assert.match(updates,/snapshot trial trial-303 --upgrade-from-6\npython3 boot\.py boot --image FOLDER --portable trial-303/)
  assert.match(updates,/return to the original build 6 image and volume/)
  for (const text of ['Use ISO version','Try TeleOS','snapshot trial','trusted shop','portable','signature']) assert.ok(updates.includes(text),text)
})

test('Boot is an advanced install option with a task and recovery checklist for agents', () => {
  const install = pages.get('/install/')
  const callout = install.querySelector('.prose blockquote a[href="/developers/boot/"]').closest('blockquote')
  assert.match(callout.textContent,/TeleOS Boot.*Advanced setup/)
  for (const term of ['developer preview','virtual machine','USB','TV']) assert.ok(callout.textContent.includes(term))
  assert.equal(callout.nextElementSibling.id,'universal')
  assert.match(read('/install/index.md'),/Explore the Boot guides\]\(https:\/\/teleos\.games\/developers\/boot\/\)/)
  const agents = pages.get('/agents/')
  const task = agents.querySelector('.prose tbody a[href="#boot"]').closest('tr')
  assert.equal(task.previousElementSibling.querySelector('td').textContent,'Update or recover')
  assert.equal(task.querySelector('td').textContent,agents.querySelector('#boot').firstChild.textContent)
  const list = agents.querySelector('#boot + p + ul')
  assert.equal(list.children.length,3)
  for (const path of ['vm/','device/','updates/#portable','updates/#rollback']) {
    assert.ok(list.querySelector('a[href="/developers/boot/'+path+'"]'),path)
  }
  assert.match(read('/agents.md'),/\| Update or recover .*\n\| Help with TeleOS Boot .*\/agents\/#boot\)/)
})

test('each guide heading has a copyable, searchable anchor and a table of contents link', () => {
  const data = JSON.parse(read('/assets/search.json'))
  const indexed = new Set(data.map(item=>item.url))
  assert.equal(indexed.size,data.length)
  for (const url of indexed) checkLink('/',url)
  for (const {url,markdown} of guides) {
    const doc = pages.get(url)
    assert.equal(doc.querySelector('link[rel=alternate]').getAttribute('href'),markdown)
    const headers = doc.querySelectorAll('.prose h2, .prose h3')
    assert.ok(headers.length, url)
    for (const el of headers) {
      const id = el.id
      assert.match(id,/^[a-z0-9-]+$/)
      assert.equal(el.querySelector('a[data-section]').getAttribute('href'),'#'+id)
      assert.equal(doc.querySelectorAll('.toc nav a[href="#'+id+'"]').length,1)
      assert.equal(doc.querySelectorAll('.mobile-doc-nav a[href="#'+id+'"]').length,1)
      assert.ok(indexed.has(url+'#'+id),url+'#'+id)
    }
  }
})

test('agent index, plain Markdown and HTML share working links and matching prompts', () => {
  const all = read('/llms-full.txt')
  const contents = read('/llms.txt')
  for (const source of ['/index.md','/agents.md']) {
    const start = read(source).slice(0,1024)
    assert.ok(start.includes('www.teleos.games'))
    assert.ok(start.includes(repo))
    assert.ok(start.includes('/docs/agent-install-instructions.md'))
  }
  assert.ok(contents.slice(0,512).includes(site+'/agents.md'))
  assert.ok(all.startsWith(read('/index.md')))
  for (const path of ['/index.md','/llms.txt','/overview/index.md']) {
    for (const [,link] of read(path).matchAll(/\]\(([^)]+)\)/g)) checkLink(path,link)
  }
  for (const [id,question,answer] of questions) {
    const el = pages.get('/').getElementById(id)
    assert.equal(el.querySelector('summary').textContent.trim(),question)
    assert.equal(el.querySelector('p').textContent,answer)
    assert.ok(all.includes(answer))
  }
  for (const {markdown,title} of guides) {
    const text = read(markdown)
    assert.ok(text.startsWith('# '+title))
    assert.ok(contents.includes(site + markdown))
    assert.ok(all.includes(text))
    assert.doesNotMatch(text,/\[\[\w+\]\]|\{\{\w+\}\}|\{#[a-z-]+\}/)
    for (const [,link] of text.matchAll(/\]\(([^)]+)\)/g)) {
      assert.match(link,/^https:\/\//)
      checkLink(markdown,link)
    }
  }
  assert.equal(pages.get('/').querySelector('#install-prompt').textContent,installPrompt)
  assert.equal(pages.get('/install/').querySelector('.prompt code').textContent,installPrompt)
  for (const prompt of [installPrompt,gamePrompt]) assert.ok(read('/agents.md').includes(prompt))
})

test('Play Games features selected titles and links to the full Gallery outside the main navigation', () => {
  const featured = pages.get(playPage.url)
  const catalog = pages.get(galleryPage.url)
  assert.deepEqual(featuredGames.map(({id})=>id),['comet-run','splitstone','lantern-isles','sustain'])
  assert.equal(featured.querySelectorAll('article.game-pick').length,featuredGames.length)
  assert.match(featured.querySelector('main').textContent,/featured games/i)
  assert.ok([...featured.querySelectorAll('a[href="/game-gallery/"]')].some(link=>link.textContent.trim()==='TeleOS Game Gallery'))
  assert.ok(!featured.getElementById('soccer-breaker'))
  assert.ok(catalog.getElementById('soccer-breaker'))
  assert.ok(catalog.querySelector('aside a[href="/docs/shops/"]'))
  assert.ok(catalog.querySelector('aside a[href="/developers/shops/"]'))
  assert.ok(read('/sitemap.xml').includes(site+galleryPage.url))
  assert.ok(read('/llms.txt').includes(site+galleryPage.markdown))
  for (const page of pages.values()) assert.ok(!page.querySelector('#site-nav a[href="/game-gallery/"]'))
})

test('shop instructions describe manual trust, revocation and both installation routes', () => {
  const guide = pages.get('/docs/shops/').querySelector('main')
  for (const phrase of ['trusted by default','Manage Shops','Untrust','starts unchecked','Trust Shop','future games and updates','Approve for Pad',
    'review local shop packages individually','Trust never enables daily checks','untrusted shop']) {
    assert.ok(guide.textContent.includes(phrase),phrase)
  }
  for (const setting of ['Get notified about updates', 'Mark as unread', 'Mark as read']) {
    assert.ok(guide.textContent.includes(setting), setting)
  }
  const controls = Array.from(guide.querySelectorAll('table tr'), row =>
    Array.from(row.querySelectorAll('td'), cell => cell.textContent))
  for (const [label, pad] of [['Reach shop options from the first shelf', 'Up'], ['Refresh from a shelf', 'Y'],
    ['Save or remove a favorite', 'X']]) {
    assert.ok(controls.some(([action, , button]) => action === label && button === pad), label)
  }
  assert.ok(guide.querySelector('img[src*="shop-install.webp"]'))
  assert.ok(guide.querySelector('img[src*="shop-trust.webp"]'))
  assert.ok(pages.get('/docs/controllers/').querySelector('main').textContent.includes('Menu haptics'))
})

test('shop source examples pair the listing with one companion and a separate player review', () => {
  const guide = pages.get('/developers/shops/').querySelector('main')
  const help = pages.get('/docs/shops/').querySelector('main')
  assert.ok(guide.querySelector('#source-moves'))
  assert.ok(help.querySelector('#source-change'))
  assert.ok(guide.querySelector('a[href="/docs/shops/#source-change"]'))
  assert.ok(help.querySelector('a[href="/developers/shops/#source-moves"]'))
  assert.ok(help.querySelector('a[href="/developers/boot/updates/#games"]'))
  assert.ok(help.textContent.includes('Refresh → Restore Catalog…'))
  assert.ok(help.textContent.includes('review a single check at a trusted shop with a controller'))
  const examples = [...guide.querySelectorAll('pre code')].map(el => el.textContent.trim())
  const listing = examples.find(example => example.startsWith('<cartridge id="studio.fireflies">') &&
    example.includes('<identity '))
  const moves = examples.find(example => example.startsWith('<sourceMoves format="1" shop="example.night-sky">'))
  assert.ok(listing && moves)
  const destination = listing.match(/<repository>([^<]+)<\/repository>/)[1]
  assert.ok(moves.includes('<to url="' + destination + '"'))
  assert.ok(moves.includes('<move id="studio.fireflies" kind="cartridge">'))
  const identity = listing.match(/<identity ([^>]+)\/>/)[1]
  assert.ok(moves.includes(identity))
  assert.equal(moves.match(/<move /g).length, 1)
  assert.ok(/<commit>[a-f0-9]{40}<\/commit>/.test(listing))
  assert.ok(!moves.includes('<commit>'))
  assert.ok(examples.includes('node "UNIVERSAL/tools/project.cjs" --check shop "WORKSPACE/MyShops/Projects/NightSky"'))
  assert.ok(guide.textContent.includes('Source Moves 1 · declarations checked'))
  assert.ok(guide.querySelector('a[href$="/docs/SOURCE-MOVES.md#wire-contract"]'))
  assert.ok(guide.textContent.includes('ignore the companion file'))
  for (const phrase of ['Shop options', 'first shelf', 'version beside the refresh status', 'enabled automatic checks',
    'Review New Source', 'Accept New Source', 'Change Update Source']) {
    assert.ok(help.textContent.includes(phrase), phrase)
  }
})

test('the Gallery shares its titles, anchors and approved artwork with search and Markdown', () => {
  const page = pages.get(galleryPage.url)
  const search = JSON.parse(read('/assets/search.json'))
  const md = read(galleryPage.markdown)
  const graph = JSON.parse(page.querySelector('script[type="application/ld+json"]').textContent)['@graph']
  const collection = graph.find(entry=>entry['@type']==='CollectionPage')
  assert.equal(new Set(games.map(game=>game.id)).size,games.length)
  assert.ok(games.length > featuredGames.length)
  assert.ok(featuredGames.every(game => games.includes(game)))
  assert.deepEqual(collection.hasPart.map(item=>item.name),games.map(game=>game.name))
  for (const game of games) {
    const url = galleryPage.url + '#' + game.id
    assert.ok(md.includes(site+url))
    assert.equal(search.find(entry=>entry.url===url).section,game.name)
    const pick = page.getElementById(game.id)
    assert.ok(pick.querySelector('summary'))
    const img = pick.querySelector('img')
    assert.equal(img.getAttribute('referrerpolicy'),'no-referrer')
    if (game === games[0]) assert.equal(img.getAttribute('fetchpriority'),'high')
    else assert.equal(img.getAttribute('loading'),'lazy')
    const dialog = page.getElementById('shots-'+game.id)
    assert.equal(pick.querySelector('[data-shots]').getAttribute('aria-controls'),dialog.id)
    assert.equal(dialog.localName,'dialog')
    assert.ok(dialog.querySelector('[data-close]'))
    assert.ok(dialog.textContent.includes(game.about))
    const choices = [...dialog.querySelectorAll('[data-still]')]
    assert.ok(choices.length>1)
    assert.equal(choices.length,game.frames.length)
    assert.equal(img.getAttribute('src'),choices[0].getAttribute('data-src'))
    for (const [i, choice] of choices.entries()) {
      const frame = artwork.find(f => f.hash === game.frames[i].hash)
      assert.equal(frame.name,game.name)
      for (const [attr,key] of [['alt','alt'],['text','caption'],['width','width'],['height','height']]) {
        assert.equal(choice.getAttribute('data-'+attr),String(frame[key]))
      }
      const path = choice.getAttribute('data-src')
      if (path.startsWith('/')) {
        assert.equal(path,'/assets/games/'+filename(frame))
        verify(frame,readFileSync('dist'+path))
      } else assert.equal(path,remote(frame))
    }
  }
  for (const game of artwork) {
    assert.match(remote(game),/^https:\/\/raw\.githubusercontent\.com\/someone-in-texas\/[\w-]+\/[a-f0-9]{40}\//)
    assert.throws(()=>verify(game,Buffer.from('incorrect source bytes')),/reviewed artwork/)
  }
})

test('For Artists is discoverable in the guides, with a local preview, a privacy tip and FAQ', () => {
  const path = '/for-artists/'
  const page = pages.get(path)
  assert.match(page.title,/For Artists.*art and music/)
  assert.ok(!pages.get('/').querySelector('a[href="/for-artists/"]'))
  assert.ok(pages.get('/make-games/').querySelector('a[href="/for-artists/"]'))
  for (const doc of pages.values()) {
    const link = doc.querySelector('#site-nav a[href="/agents/"]')
    if (doc.querySelector('#site-nav')) assert.equal(link.textContent,'For Agents')
  }
  const guide = guides.find(g=>g.url===path)
  const md = read(guide.markdown)
  const graph = JSON.parse(page.querySelector('script[type="application/ld+json"]').textContent)['@graph']
  const article = graph.find(item=>item.url===site+path).mainEntity
  assert.equal(article['@type'],'TechArticle')
  assert.equal(article.headline,guide.title)
  assert.equal(article.image,site+'/assets/artists/preview.jpg')
  assert.equal(page.querySelector('meta[property="og:image"]').getAttribute('content'),article.image)
  assert.ok(article.hasPart.some(item=>item.url===site+path+'#privacy'))
  assert.ok(JSON.parse(read('/assets/search.json')).find(row=>row.url===path).title.includes('For Artists'))
  assert.ok(read('/sitemap.xml').includes(site+path))
  assert.ok(page.querySelector('#privacy') && page.querySelector('#faq'))
  assert.equal(page.querySelectorAll('.studio input[type="file"]').length,3)
  assert.ok(page.querySelector('.studio-note').textContent.includes('model training'))
  for (const term of ['stand-ins','training','Data Controls','retention','help.openai.com','Can I sell the game?']) {
    assert.ok(md.includes(term),term)
    assert.ok(page.querySelector('main').innerHTML.includes(term),term)
  }
})

test('tour navigation is circular and every world has a direct link', () => {
  for (const {id,url} of [...screens,...worlds]) {
    const doc = pages.get(url)
    const i = screens.findIndex(item=>item.id===id)
    assert.equal(doc.querySelector('.screen-list [aria-current]').getAttribute('href'),screens[i].url)
    assert.equal(doc.querySelector('[data-prev]').getAttribute('href'),screens.at(i-1).url)
    assert.equal(doc.querySelector('[data-next]').getAttribute('href'),screens[(i+1)%screens.length].url)
    if (url !== screens[i].url) assert.equal(doc.querySelector('.worlds [aria-current]').getAttribute('href'),url)
  }
})

test('each starter ZIP has two offline files, a unique ID and the selected rule', () => {
  const ids = new Set()
  for (const {download,suffix,arc} of variants) {
    const archive = unzipSync(readFileSync('dist'+download))
    const names = Object.keys(archive)
    const folder = names[0].split('/')[0] + '/'
    assert.deepEqual(names.sort(),[folder+'cartridge.xml',folder+'index.html'])
    const html = Buffer.from(archive[folder+'index.html']).toString()
    const source = Buffer.from(archive[folder+'cartridge.xml']).toString()
    const original = readFileSync('static/examples/orbit-tap/index.html','utf8')
    assert.equal(html,original.replace('const defaultArc = 64','const defaultArc = '+arc))
    assert.equal(pages.get('/examples/orbit-tap/').body.innerHTML,parseHTML(original).document.body.innerHTML)
    assert.ok(html.includes('const defaultArc = '+arc))
    if (!suffix) assert.equal(source,read('/examples/orbit-tap/cartridge.xml'))
    const doc = xml(source)
    assert.equal(doc.querySelector('cartridge').getAttribute('schema'),'1')
    assert.equal(doc.querySelector('runtime').getAttribute('network'),'offline')
    ids.add(doc.querySelector('cartridge').getAttribute('id'))
  }
  assert.equal(ids.size,variants.length)
})

test('manifest XML escapes display text, validates identifiers and constrains input', () => {
  const valid = {title:'Joy < & > "🌙"',id:'studio.moon-2',players:'4',root:'dist'}
  const doc = xml(manifest(valid))
  assert.equal(doc.querySelector('title').textContent,valid.title)
  assert.equal(doc.querySelector('cartridge').getAttribute('id'),valid.id)
  assert.equal(doc.querySelector('players').getAttribute('max'),'4')
  assert.equal(doc.querySelector('runtime').getAttribute('root'),'dist')
  assert.equal(doc.querySelector('runtime').getAttribute('entry'),'index.html')
  const invalid = {id:['','Upper','a..b','a.-b','a.b-','0.a','a.x_y','a'.repeat(64),'a'.repeat(60)+'.'+'b'.repeat(60)],
    title:['',' ','hi\u0007','x'.repeat(81)],players:['0','5','2.1'],root:['../private','/site','']}
  for (const [key,values] of Object.entries(invalid)) {
    for (const value of values) assert.throws(() => manifest({...valid,[key]:value}))
  }
})

test('preview host supports direct URLs, case alias, Markdown, downloads and 404s', async t => {
  const {server,url} = await preview()
  t.after(() => server.close())
  const get = (path,options) => fetch(new URL(path,url),options)
  const direct = await get('/docs/comet-run', {redirect:'manual'})
  assert.equal(direct.status,301)
  assert.equal(direct.headers.get('location'),'/docs/comet-run/')
  for (const name of ['/AGENTS.md','/agents.md','/llms.txt','/llms-full.txt','/docs/games/index.md']) {
    const response = await get(name)
    assert.equal(response.status,200)
    assert.equal(response.headers.get('content-type'),name.endsWith('.md')?'text/markdown; charset=utf-8':'text/plain; charset=utf-8')
    assert.equal(await response.text(),read(name==='/AGENTS.md'?'/agents.md':name))
  }
  const file = await get('/downloads/orbit-tap.zip',{method:'HEAD'})
  assert.equal(file.headers.get('content-type'),'application/zip')
  for (const name of ['/no/such/page','/.htaccess','/%2egit/config','/package.json','/static/','/bad%ZZ']) {
    const response = await get(name)
    assert.equal(response.status,404,name)
    assert.match(await response.text(),/Page not found/)
  }
})

test('agent requests can negotiate Markdown while Safari, crawlers and ordinary visits receive HTML', async t => {
  const {server,url} = await preview()
  t.after(()=>server.close())
  const get = (path,Accept) => fetch(new URL(path,url),{headers:{Accept}})
  const sources = [{url:'/',markdown:'/index.md'},{url:'/overview/',markdown:'/overview/index.md'},{url:'/overview/release/',markdown:'/overview/release/index.md'},playPage,...guides]
  for (const {url:path,markdown} of sources) {
    for (const accept of ['text/markdown','text/markdown, text/html;q=0.9','text/markdown; q=1']) {
      const response = await get(path,accept)
      assert.equal(response.status,200)
      assert.equal(response.headers.get('link'),linkHeader)
      assert.equal(response.headers.get('vary'),'Accept')
      assert.equal(response.headers.get('content-disposition'),'inline')
      assert.equal(response.headers.get('content-type'),'text/markdown; charset=utf-8')
      assert.equal(await response.text(),read(markdown))
    }
  }
  for (const accept of ['text/html,application/xhtml+xml,*/*;q=0.8','*/*','text/markdown;q=0, text/html']) {
    const response = await get('/',accept)
    assert.equal(response.headers.get('link'),linkHeader)
    assert.equal(response.headers.get('vary'),'Accept')
    assert.equal(await response.text(),read('/index.html'))
  }
  assert.equal(await (await get('/preview/','text/markdown')).text(),read('/preview/index.html'))
  assert.equal((await get('/missing/','text/markdown')).status,404)
  assert.ok(read('/.htaccess').includes(linkHeader))
  assert.ok(read('/robots.txt').includes('Sitemap: '+site+'/sitemap.xml'))
})

for (const [id,route] of [['overview','/overview/'],['launch','/overview/release/']]) test(id+' has a matching poster, captions, chapters and seekable video', async t => {
  const {server,url} = await preview()
  t.after(()=>server.close())
  const media = JSON.parse(readFileSync('media/'+id+'.json','utf8'))
  const doc = pages.get(route)
  const data = JSON.parse(doc.querySelector('[type="application/ld+json"]').textContent)['@graph'].at(-1).mainEntity
  const video = doc.querySelector('video')
  assert.equal(data['@type'],'VideoObject')
  assert.equal(data.duration,'PT'+media.duration+'S')
  if (media.name) assert.equal(data.name,media.name)
  if (media.description) assert.equal(data.description,media.description)
  if (id==='launch') {
    const link = pages.get('/play-games/').querySelector('.play-hero a[href="/overview/release/"]')
    assert.ok(link.textContent.trim().endsWith(Math.floor(media.duration/60)+':'+String(Math.floor(media.duration%60)).padStart(2,'0')))
  }
  assert.equal(data.contentUrl,site+video.getAttribute('src'))
  assert.equal(data.thumbnailUrl,site+video.getAttribute('poster'))
  assert.equal(pages.get('/').querySelector('video'),null)
  if (id==='overview') assert.equal(pages.get('/').querySelector('[data-src]').dataset.src,video.getAttribute('src'))
  assert.equal(doc.querySelector('.film-tools a').getAttribute('href'), id==='overview'?'/overview/release/':'/overview/')
  assert.deepEqual(data.hasPart.map(clip=>[clip.name,clip.startOffset]),media.chapters.map(({title,start})=>[title,start]))
  for (const clip of data.hasPart) {
    assert.ok(clip.endOffset>clip.startOffset && clip.endOffset<=media.duration)
    assert.equal(doc.getElementById(new URL(clip.url).hash.slice(1)).dataset.cue,String(clip.startOffset))
  }
  const track = video.querySelector('track[kind=captions][srclang=en]')
  const captionFile = await fetch(new URL(track.getAttribute('src'),url))
  assert.match(captionFile.headers.get('content-type'),/^text\/vtt/)
  assert.match(await captionFile.text(),/^WEBVTT/)
  assert.deepEqual([...doc.querySelectorAll('.chapter-list a')].map(a=>Number(a.dataset.cue)),media.chapters.map(c=>c.start))
  for (const cue of doc.querySelectorAll('[data-cue]')) assert.ok(Number(cue.dataset.cue)<media.duration)
  const src = new URL(video.getAttribute('src'),url)
  const head = await fetch(src,{method:'HEAD'})
  assert.equal(head.headers.get('accept-ranges'),'bytes')
  assert.equal(head.headers.get('content-type'),'video/mp4')
  const size = Number(head.headers.get('content-length'))
  if (media.source === id+'.mp4') {
    const master = readFileSync('dist/media/'+id+'.mp4')
    assert.equal(size,master.length)
    assert.equal(media.checksum,'sha256:'+createHash('sha256').update(master).digest('hex'))
    assert.equal(data.uploadDate,media.uploadDate)
  }
  for (const [Range,start,end] of [['bytes=0-127',0,127],['bytes=-16',size-16,size-1],['bytes='+(size-10)+'-',size-10,size-1]]) {
    const response = await fetch(src,{headers:{Range}})
    assert.equal(response.status,206)
    assert.equal(response.headers.get('content-range'),`bytes ${start}-${end}/${size}`)
    const bytes = await response.arrayBuffer()
    assert.equal(bytes.byteLength,end-start+1)
    if (!start) assert.ok(Buffer.from(bytes).includes('moov'),'fast-start metadata')
  }
  assert.equal((await fetch(src,{headers:{Range:'bytes='+size+'-'}})).status,416)
})

test('the films preserve the short overview and the controller installation sequence', () => {
  for (const [id,route] of [['overview','/overview/'],['launch','/overview/release/']]) {
    const film = JSON.parse(readFileSync('media/'+id+'.json','utf8'))
    const transcript = read(route+'index.md')
    assert.equal(film.edition,'3.0')
    assert.equal(film.duration,id==='overview' ? 174.5 : 81)
    assert.match(transcript,/Universal preview/)
    assert.doesNotMatch(transcript,/source preview|private draft|local review/i)
    if (id==='launch') {
      for (const title of ['Universal Saves','Import Saves','Export the Gallery']) assert.ok(film.chapters.some(c=>c.title===title))
    } else {
      assert.match(transcript,/Windows and Linux/)
      assert.ok(film.chapters.some(c=>c.title==='Meet TeleOS Universal' && c.start<15))
    }
    assert.match(transcript,/Install Game/)
    assert.match(transcript,/controller/)
    assert.doesNotMatch(transcript,/confirms trust|review the source|checks the source|clicks Install Game/i)
    assert.doesNotMatch(read('/media/'+id+'.en.vtt'),/review the source|on your Mac|confirms trust/i)
    assert.ok(film.chapters.some(chapter=>chapter.title==='Install Sustain'))
  }
})
