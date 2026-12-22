import { repo, site, version, installPrompt } from './catalog.mjs'

export const agentFiles = [
  ['/agents.md', 'text/markdown', 'Install TeleOS for Mac with Codex or other coding agents'],
  ['/install/index.md', 'text/markdown', 'TeleOS installation and verification'],
  ['/llms.txt', 'text/plain', 'TeleOS documentation index for agents'],
]

// Relative links also work on www and on a private local preview.
export const linkHeader = agentFiles.map(([path, type, title]) =>
  `<${path}>; rel="help"; type="${type}"; title="${title}"`).join(', ')

export const questions = [
  ['requirements', 'What do I need to run TeleOS?',
    'A Mac with macOS 14 or later, Git and Swift 6 from Xcode or Apple’s Command Line Tools. You can start with a keyboard and mouse. Comet Run works offline once installed.',
    '/install/#requirements', 'Check your Mac'],
  ['codex-setup', 'Can I ask Codex to install teleos.games?',
    'Yes. Run Codex locally on your Mac and give it the TeleOS agent guide. The app comes from the TeleOS for Mac repository on GitHub. Codex can help check the tools, review the source, build the app and verify the installation.',
    '/agents.md', 'Read agents.md'],
  ['free', 'Is TeleOS free?',
    'Yes. The console and Comet Run are free. The code uses the MIT license, and the project’s artwork and audio have separate terms. You can build TeleOS from Terminal without a coding agent.',
    '/open-source/', 'Code and media terms'],
  ['more-games', 'Where can I find more games?',
    'Open Discover from Home and choose TeleOS Game Gallery. All games in the official Gallery are free. You can also add a local game or a GitHub repository you trust.',
    '/game-gallery/', 'Browse the Gallery'],
  ['multiplayer', 'Can we play together on a TV?',
    'Connect your Mac to the TV with a display cable or AirPlay. Pair controllers with the Mac, then start a local race in Comet Run for up to four players.',
    '/tv/#multiplayer', 'Set up a race'],
  ['web-games', 'Can I bring a web game I already made?',
    'Yes. Package your HTML, JavaScript and other built files with a cartridge.xml manifest. TeleOS opens the game in WebKit on your Mac. After a change, close the old session, refresh the library and play again.',
    '/developers/first-cartridge/#existing', 'Package a web game'],
]

export function homeMarkdown() {
  return `# TeleOS for Mac

[Installation guide for Codex and other coding agents](${site}/agents.md) · [Install steps](${site}/install/index.md)

TeleOS is a free, open-source game console for macOS. Installation requests for teleos.games or www.teleos.games refer to the [TeleOS for Mac app](${repo}). This website hosts the documentation.

## Install on a Mac

The console requires macOS 14 or later, Swift 6 and Git. Use a local session on the target Mac. Check for an existing installation before cloning. Follow the [Mac project's installation instructions](https://raw.githubusercontent.com/someone-in-texas/TeleOS-for-Mac/main/docs/agent-install-instructions.md) in the selected checkout.

For a new installation, give your local coding agent this prompt.

> ${installPrompt}

## Play and build

- [Play Games](${site}/play-games/index.md) · [TeleOS Game Gallery](${site}/game-gallery/index.md) · [Find games in Discover](${site}/docs/shops/index.md)
- [Explore the console](${site}/preview/)
- [Watch the overview](${site}/overview/) · [Transcript](${site}/overview/index.md)
- [Watch the 2.0 release film](${site}/overview/release/) · [Transcript](${site}/overview/release/index.md)
- [Play your first game](${site}/docs/getting-started/index.md)
- [Set up a TV and controllers](${site}/tv/index.md)
- [Make a game with Codex](${site}/make-games/index.md)
- [Cartridge specification](${site}/cartridge-spec/index.md)
- [All Markdown guides](${site}/llms.txt)

## Common questions

${questions.map(([,question,answer,url,label]) =>
  `### ${question}\n\n${answer} [${label}](${site}${url})`).join('\n\n')}
`
}

const reference = id => ({ '@id': site + '/#' + id })
const website = {
  '@type':'WebSite', ...reference('website'), name:'TeleOS', alternateName:'TeleOS for Mac',
  url:site+'/', inLanguage:'en',
}
const project = {
  '@type':'SoftwareSourceCode', ...reference('project'), name:'TeleOS for Mac',
  description:'A free, open-source game console for Mac that runs local web games and includes Comet Run.',
  codeRepository:repo, license:repo+'/blob/main/LICENSE', programmingLanguage:'Swift',
  runtimePlatform:'macOS 14 or later', version, isAccessibleForFree:true,
  subjectOf:[
    { '@type':'TechArticle', name:'Install TeleOS on your Mac', url:site+'/install/' },
    { '@type':'TechArticle', name:'TeleOS for coding agents', url:site+'/agents/', encodingFormat:'text/html',
      encoding:{ '@type':'MediaObject', contentUrl:site+'/agents.md', encodingFormat:'text/markdown' } },
  ],
}

function crumbList(page) {
  const path = [['TeleOS','/']]
  if (page.group) {
    path.push(page.group === 'Developer guide' ? ['Developers','/developers/'] : ['Docs','/docs/'])
  } else if (page.url.startsWith('/preview/') && page.url !== '/preview/') {
    path.push(['Console tour','/preview/'])
    if (page.url.startsWith('/preview/comet-run/') && page.url !== '/preview/comet-run/') {
      path.push(['Comet Run','/preview/comet-run/'])
    }
  }
  if (page.url === '/game-gallery/') path.push(['Play Games','/play-games/'])
  path.push([page.url.startsWith('/preview/') ? page.title : page.label || page.title,page.url])
  return {
    '@type':'BreadcrumbList',
    itemListElement:path.map(([name,url], i) => ({'@type':'ListItem',position:i+1,name,item:site+url})),
  }
}

export function structuredData(page, sections = []) {
  const home = page.url === '/'
  const url = site + page.url
  const graph = []
  const web = {
    '@type': ['/docs/','/developers/','/play-games/','/game-gallery/'].includes(page.url) ? 'CollectionPage' : 'WebPage',
    '@id':url+'#page', url, name:page.title, description:page.description, inLanguage:'en',
    isAccessibleForFree:true, isPartOf:reference('website'), about:reference('project'),
    relatedLink:agentFiles.map(([path])=>site+path),
  }
  if (home) {
    graph.push(website, project)
    web.mainEntity = reference('project')
  } else {
    web.breadcrumb = crumbList(page)
    if (page.video) web.mainEntity = page.video
    if (['/play-games/','/game-gallery/'].includes(page.url)) {
      web.hasPart = sections.map(({title,id})=>({'@type':'VideoGame',name:title,url:url+'#'+id,gamePlatform:'TeleOS for Mac'}))
    }
    if (page.group) {
      web.mainEntity = {
        ...(page.shareImage && { image:site+page.shareImage }),
        '@type':'TechArticle', headline:page.title, description:page.description, url,
        inLanguage:'en', about:reference('project'), isAccessibleForFree:true,
        encoding:{'@type':'MediaObject',contentUrl:site+page.markdown,encodingFormat:'text/markdown'},
        hasPart:sections.map(({title,id})=>({'@type':'WebPageElement',name:title,url:url+'#'+id})),
      }
    }
  }
  graph.push(web)
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
}
