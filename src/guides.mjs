import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js/lib/core'
import xml from 'highlight.js/lib/languages/xml'
import javascript from 'highlight.js/lib/languages/javascript'
import bash from 'highlight.js/lib/languages/bash'
import { readFileSync } from 'node:fs'
import { basics, bootGuides, groups, readingOrder, screenshotHeight, site, gamePrompt, installPrompt, variants, guideVersion, version, macBuild, bootVersion } from './catalog.mjs'
import { layout, esc, icon, arrow, guideCard, searchButton, textLink, permalink } from './layout.mjs'
import { room } from './showcase.mjs'
import { studio, localFiles } from './artists.mjs'

hljs.registerLanguage('xml', xml)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('bash', bash)

function snippet(content, language, index) {
  const id = `snippet-${index}`
  const prompt = language === 'prompt'
  const label = ({ sh:'Terminal', powershell:'PowerShell', prompt:'Codex prompt', js:'JavaScript', xml:'XML', html:'HTML', text:'Files' })[language] || language
  const code = hljs.getLanguage(language) ? hljs.highlight(content, { language }).value : esc(content)
  return `<div class="snippet ${prompt ? 'prompt' : language === 'sh' ? 'terminal' : ''}">
    <div class="snippet-heading">${icon(prompt ? 'square-terminal' : 'code',17)} ${esc(label)}
      <button type="button" class="mini-copy" data-copy="#${id}">${icon('copy',15)} ${prompt ? 'Copy prompt' : 'Copy'}</button>
    </div>
    <pre tabindex="0"><code id="${id}">${code}</code></pre>
  </div>`
}

const bootOverview = readingOrder.find(page => page.id === 'developers/boot')
const bootSection = [bootOverview, ...bootGuides]
const editions = [
  ['universal', 'Universal', 'Windows or Linux', 'monitor'],
  ['boot', 'Boot', 'Live ISO or VM', 'disc-3'],
  ['mac', 'Mac', 'TeleOS for Mac', 'laptop'],
]
const components = {
  editions: {
    html: () => `<nav class="update-editions" aria-label="Choose your TeleOS edition">${editions.map(([id,name,detail,symbol]) =>
      `<a href="#${id}">${icon(symbol,24)}<strong>${name}</strong><span>${detail}</span>${icon('arrow-down',16)}</a>`
    ).join('')}</nav>`,
    markdown: editions.map(([id,name,detail]) => `- [${name} · ${detail}](#${id})`).join('\n'),
  },
  bootpaths: {
    html: () => `<nav class="boot-paths" aria-label="TeleOS Boot guides">${bootGuides.map(page =>
      `<a href="${page.url}"><span>${icon(page.icon,22)}</span><strong>${esc(page.label)}</strong>${arrow}</a>`
    ).join('')}</nav>`,
    markdown: bootGuides.map(page => `- [${page.title}](${page.url})`).join('\n'),
  },
  studio: {
    html: studio,
    markdown: 'On the [interactive page](/for-artists/#studio), try a backdrop, transparent character and soundtrack in a local browser preview. Choose Play scene or drag the slider. Reset clears all selections.',
  },
  localfiles: {
    html: localFiles,
    markdown: '**What stays on your Mac.** TeleOS plays local cartridges from disk. It doesn’t send your art or music to the TeleOS team or use it for model training. Installed games, saves and captures can remain on your Mac. Publishing and sharing files with a coding service are separate steps.',
  },
  terminal: {
    html: () => `<details class="terminal-example">
      <summary>${icon('square-terminal',18)} See an example Terminal window ${icon('chevron-down',16)}</summary>
      <div class="terminal-screen">
        <div><span aria-hidden="true"><i></i><i></i><i></i></span>Terminal</div>
        <samp><span>alex@Mac ~ %</span> <b>pwd</b><br>/Users/alex<br><span>alex@Mac ~ %</span> <i aria-hidden="true"></i></samp>
      </div>
      <p>Alex typed <code>pwd</code> and pressed Return. Terminal printed the folder on the next line. The last <code>%</code> means it’s ready again.</p>
    </details>`,
    markdown: 'For example, after `pwd`, Terminal might print `/Users/alex`. Your Mac uses your own account name.',
  },
  tv: {
    html: () => room(true),
    markdown: '[Preview TeleOS on a TV](/tv/).',
  },
  play: {
    html: () => `<div class="game-embed">
      <div class="remix">
        <div><strong>Gold arc</strong>
          <button class="mini-copy" type="button" data-share="/make-games/#play">${icon('link',15)} Copy setup link</button>
        </div>
        <div role="group" aria-label="Change the target size and restart">
          ${variants.map(({arc,label,game,download,suffix}) => `<a href="${game}" data-arc="${arc}" data-download="${download}" ${!suffix ? 'aria-current="true"' : ''}>${label} · ${arc}°</a>`).join('')}
        </div>
      </div>
      <iframe title="Play Orbit Tap, a one-button cartridge" src="/examples/orbit-tap/" loading="lazy" allow="gamepad" width="720" height="460"></iframe>
      <div class="game-links"><a href="/examples/orbit-tap/" data-full>${icon('maximize',17)} Full page</a>
      <a href="/downloads/orbit-tap.zip" download>${icon('download',17)} <span>Download Classic</span></a></div>
    </div>`,
    markdown: variants.map(({arc,label,game,download}) =>
      `- [Play ${label} at ${arc}°](${game}) · [Download ${label} ZIP](${download})`).join('\n'),
  },
  manifest: {
    html: () => `<div class="builder" data-builder>
      <div class="fields">
        <label>Game title<input name="title" value="Orbit Tap" maxlength="80" required autocomplete="off"></label>
        <label>Cartridge ID<input name="id" value="example.orbit-tap" maxlength="120" required autocomplete="off" spellcheck="false" autocapitalize="none"></label>
        <label>Max players<select name="players" aria-label="Maximum number of players">
          <option>1</option><option>2</option><option>3</option><option>4</option>
        </select></label>
        <label>Game files<select name="root"><option value=".">Beside the XML</option><option value="dist">dist/</option><option value="site">site/</option></select></label>
      </div>
      <p role="status" class="validation"></p>
      <div class="snippet">
        <div class="snippet-heading">${icon('file-code-2',17)} cartridge.xml
          <button type="button" class="mini-copy" data-copy="#generated-xml">${icon('copy',15)} Copy</button>
        </div>
        <pre tabindex="0"><code id="generated-xml"></code></pre>
      </div>
      <div class="builder-save"><button type="button" class="button small" data-save>${icon('download',17)} Download XML</button>
      <span>Generated in your browser</span></div>
      <noscript>JavaScript powers the builder. Copy the minimal example above to get started.</noscript>
    </div>`,
    markdown: '[Open the interactive manifest builder](/cartridge-spec/#builder).',
  },
  agent: {
    html: () => `<div class="agent-banner">
      <div>${icon('bot',25)} <a href="/agents.md">agents.md</a></div>
      <button type="button" class="mini-copy" data-share="/agents.md">${icon('link',16)} Copy URL</button>
    </div>`,
    markdown: '[Agent guide](/agents.md) · [Page index](/llms.txt) · [Full documentation](/llms-full.txt)',
  },
}

export function readGuide(page) {
  const source = readFileSync(`content/${page.id}.md`,'utf8').trim()
    .replaceAll('{{installPrompt}}',installPrompt).replaceAll('{{gamePrompt}}',gamePrompt)
    .replaceAll('{{guideVersion}}',guideVersion).replaceAll('{{macVersion}}',version).replaceAll('{{macBuild}}',String(macBuild))
  const headings = []
  const seen = new Set()
  let number = 0
  const md = new MarkdownIt({ typographer: false })
  md.renderer.rules.fence = (tokens, i) => snippet(tokens[i].content.trimEnd(),tokens[i].info.trim(),++number)
  md.renderer.rules.image = (tokens, i) => {
    const token = tokens[i]
    const title = esc(token.content)
    const src = token.attrGet('src')
    const name = src.split('/').at(-1).replace(/\.webp$/, '')
    return `<button class="zoomable" type="button" data-zoom aria-label="Enlarge image. ${title}">
        <img alt="${title}" src="${esc(src)}" width="1440" height="${screenshotHeight(name)}" loading="lazy">
        <span>${icon('maximize-2',18)}</span>
      </button>`
  }
  const clean = source.replace(/^(#{2,3}) (.*?) \{#([a-z0-9-]+)\}$/gm, (_, prefix, title, id) => {
    if (seen.has(id)) throw new Error(`Duplicate #${id} in ${page.url}`)
    seen.add(id)
    headings.push({ title, id, level: prefix.length })
    return `${prefix} ${title}`
  })
  let index = 0
  const html = md.render(clean)
    .replace(/<h([1-6])>(.*?)<\/h\1>/g, (_, level, inline) => {
      const heading = headings[index++]
      if (!heading || heading.level !== Number(level)) throw new Error(`Missing anchor in ${page.url}: ${inline}`)
      return `<h${level} id="${heading.id}">${inline}${permalink(heading.id, heading.title)}</h${level}>`
    })
    .replaceAll('<table>', '<div class="table-wrap" tabindex="0"><table>').replaceAll('</table>', '</table></div>')
    .replace(/<blockquote>\n<p>\[!CAUTION\]\n([^\n]+)<\/p>\n<\/blockquote>/g,
      (_, text) => `<div class="guide-caution" role="note">${icon('circle-x',20)}<p>${text}</p></div>`)
    .replace(/<p>\[\[(\w+)\]\]<\/p>/g, (_, key) => components[key].html())
  if (!headings.length || index !== headings.length) throw new Error(`Bad headings for ${page.id}`)
  const markdown = `# ${page.title}\n\n${page.description}\n\n[Read on the web](${site}${page.url}) · [TeleOS ${guideVersion} guide](${site}/docs/compatibility/index.md)\n\n` + clean
    .replace(/\[\[(\w+)\]\]/g, (_, key) => page.id === 'agents' && key === 'agent'
      ? '[Install TeleOS](/install/index.md) · [Page index](/llms.txt) · [Full documentation](/llms-full.txt)'
      : components[key].markdown)
    .replace(/\]\((\/(?!\/)|#)([^)]*)\)/g, (_, start, rest) => `](${new URL(start + rest, site + page.url)})`) + '\n'
  return { html, headings, markdown }
}

const sideNav = page => `<nav class="guide-menu" aria-label="Guide navigation">
  ${searchButton}
  ${groups.map(([name]) => `<div><h2>${name}</h2>
    ${readingOrder.filter(guide => guide.group === name)
      .flatMap(item => item === bootOverview && bootSection.includes(page) ? bootSection : [item]).map(item =>
      `<a href="${item.url}" ${bootGuides.includes(item) ? 'class="boot-subguide"' : ''} ${item.id === page.id ? 'aria-current="page"' : ''}>${icon(item.icon,17)} ${esc(item.label)}</a>`
    ).join('')}</div>`).join('')}
</nav>`

export function guide(page, {html, headings}) {
  const isBoot = bootSection.includes(page)
  const order = isBoot ? bootSection : readingOrder
  const index = order.indexOf(page)
  const prev = index >= 0 ? order[index-1] : undefined
  const next = index >= 0 ? order[index+1] : order[0]
  const developer = page.group === 'Developer guide'
  const hub = bootGuides.includes(page) ? bootOverview.url : page.setup ? '/install/' : developer ? '/developers/' : '/docs/'
  const hubLabel = bootGuides.includes(page) ? bootOverview.label : page.setup ? 'Install TeleOS' : developer ? 'Developers' : 'Docs'
  const toc = `<nav aria-label="Page sections">${headings.map(({id,title,level}) =>
    `<a href="#${id}" class="level-${level}">${esc(title)}</a>`).join('')}</nav>`
  const content = `<div class="docs-layout wrap">
    <div class="guide-sidebar">
      <button type="button" class="rail-jump" data-edge="top" aria-label="Jump to the top of the guide list"
        title="Top of guide list" aria-controls="guide-list" hidden>${icon('chevron-up',18)}</button>
      <div class="rail" id="guide-list">${sideNav(page)}</div>
      <button type="button" class="rail-jump" data-edge="bottom" aria-label="Jump to the bottom of the guide list"
        title="Bottom of guide list" aria-controls="guide-list" hidden>${icon('chevron-down',18)}</button>
    </div>
    <article class="article">
      <div class="breadcrumbs"><a href="${hub}">${hubLabel}</a> ${icon('chevron-right',15)} <span>${esc(page.label)}</span>
        <button data-share type="button" aria-label="Copy link to this page" title="Copy link to this page">${icon('link',16)}<span>Copy link</span></button>
      </div>
      <div class="mobile-doc-nav">
        <details><summary>Guides ${icon('chevron-down',16)}</summary>${sideNav(page)}</details>
        <details><summary>On this page ${icon('chevron-down',16)}</summary>${toc}</details>
      </div>
      ${isBoot ? `<p class="boot-preview">${icon('disc-3',17)} Developer preview <span>${esc(bootVersion)}</span></p>` : ''}
      <div class="article-head">
        <div><h1>${esc(page.title)}</h1>
        <p class="lead">${esc(page.description)}</p></div>
        ${page.id === 'docs/comet-run' ? '<a class="box-art" href="/preview/comet-run/" aria-label="Preview Comet Run"><img src="/assets/photos/comet-run.webp" width="840" height="840" alt="Comet Run cover"></a>' : ''}
      </div>
      <div class="prose">${html}</div>
      <div class="markdown-link"><a href="/docs/compatibility/#version">TeleOS ${guideVersion} guide</a><a href="${page.markdown}">${icon('file-text',16)} Read as Markdown</a></div>
      <nav class="guide-steps" aria-label="Continue reading">
        ${prev ? `<a href="${prev.url}">${icon('arrow-left',18)} ${esc(prev.label)}</a>` : '<span></span>'}
        ${next ? `<a href="${next.url}">${esc(next.label)} ${arrow}</a>` : ''}
      </nav>
    </article>
    <aside class="toc"><p>On this page</p>${toc}
      ${page.id !== 'agents' ? `<a class="raw-doc" href="${page.markdown}">${icon('file-text',16)} Markdown</a>` : ''}
      <a class="raw-doc" href="/agents.md">${icon('bot',16)} agents.md</a>
    </aside>
  </div>`
  const resources = page.id === 'for-artists'
    ? '<link rel="stylesheet" href="/assets/artists/scene.css"><script type="module" src="/assets/artists/scene.js"></script>'
    : ''
  return layout(page,content,'docs',resources,headings)
}

export const hubs = [
  {url:'/docs/', title:'Player guides', description:'Set up your console, start your first game and get to know TeleOS.', sections:['Start here','Player guide']},
  {url:'/developers/', title:'Developer guides', description:'Turn a web game into a cartridge, build a controller profile and share your work.', sections:['Developer guide']},
]
export function hub(page) {
  const hubHeading = name => {
    const title = name === 'Developer guide' ? 'Build for TeleOS' : name
    const id = name.toLowerCase().replaceAll(' ','-')
    return `<h2 id="${id}">${title}${permalink(id, title)}</h2>`
  }
  return layout(page, `<div class="wrap hub">
    <header class="hub-header">
      <div><p class="eyebrow">TeleOS ${guideVersion} guides</p><h1>${page.title}</h1><p>${page.description}</p></div>
      ${searchButton}
    </header>
    <div class="agent-callout">${icon('bot',26)}
      <div><h2>Working with Codex?</h2><p>Give your coding agent the guides in Markdown.</p></div>
      <a class="text-link" href="/agents.md">agents.md ${arrow}</a>
      <button type="button" class="mini-copy" data-share="/agents.md">${icon('link',16)} Copy URL</button>
    </div>
    ${page.sections.map(name => `<section>${hubHeading(name)}
      <div class="guide-grid${name === 'Start here' ? ' start-guides' : ''}">${readingOrder.filter(g => g.group === name).map(g => guideCard(g.id)).join('')}</div></section>`).join('')}
    <section>${hubHeading('More resources')}<div class="guide-grid">${['agents','open-source',page.url === '/docs/' ? 'make-games' : 'docs/getting-started'].map(guideCard).join('')}</div></section>
    <div class="hub-more">
      ${page.url === '/docs/' ? textLink('/developers/','Browse developer guides') : textLink('/docs/','Browse player guides')}
      ${textLink(basics.url,'New to Terminal? Start with the basics')}
    </div>
  </div>`,'hub')
}
