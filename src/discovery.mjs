import { repo, universal, site, version, installPrompt, setupGuides } from './catalog.mjs'

export const agentFiles = [
  ['/agents.md', 'text/markdown', 'Install TeleOS for Mac, Windows or Linux with a coding agent'],
  ['/install/index.md', 'text/markdown', 'TeleOS installation and verification'],
  ['/llms.txt', 'text/plain', 'TeleOS documentation index for agents'],
]

// Relative links also work on www and on a private local preview.
export const linkHeader = agentFiles.map(([path, type, title]) =>
  `<${path}>; rel="help"; type="${type}"; title="${title}"`).join(', ')

export const questions = [
  ['requirements', 'What do I need to run TeleOS?',
    'On a Mac, use macOS 14 or later and Swift 6. On a Windows PC or Linux desktop, try the TeleOS Universal source preview with Node.js, npm and Python. Both editions use Git and work with a keyboard and mouse.',
    '/install/', 'Compare requirements'],
  ['codex-setup', 'Can I ask Codex to install teleos.games?',
    'Yes. Run Codex on the computer where you’ll play and use the same prompt on Mac, Windows or Linux. It checks for an existing installation, helps you review the source and verifies the right edition.',
    '/agents.md', 'Read agents.md'],
  ['free', 'Is TeleOS free?',
    'Yes. Both editions are free and open source. You can install them without a coding agent. The games, artwork and audio have their own terms.',
    '/open-source/', 'Code and media terms'],
  ['more-games', 'Where can I find more games?',
    'Open Discover from Home and choose TeleOS Game Gallery. All games in the official Gallery are free. You can also add a local game or a GitHub repository you trust.',
    '/game-gallery/', 'Browse the Gallery'],
  ['multiplayer', 'Can we play together on a TV?',
    'Connect your computer to the TV for a local race with up to four players. Comet Run comes with TeleOS for Mac. On Windows and Linux, add the optional game bundle and set up controller support first.',
    '/tv/#multiplayer', 'Set up a race'],
  ['web-games', 'Can I bring a web game I already made?',
    'Yes. Package your HTML, JavaScript and other built files with a cartridge.xml manifest. TeleOS runs your game in WebKit on Mac or Chromium on Windows and Linux. You can use the same cartridge on all three.',
    '/developers/first-cartridge/#existing', 'Package a web game'],
]

// The base copy is useful on its own, including in Markdown. Only the
// visible answers change when a desktop is identified.
export const macAnswers = {
  'requirements': 'A Mac with macOS 14 or later, Git and Swift 6 from Xcode or Apple’s Command Line Tools. You can start with a keyboard and mouse. Comet Run works offline once installed.',
  'codex-setup': 'Yes. Run Codex locally on your Mac and give it the TeleOS agent guide. The app comes from the TeleOS for Mac repository on GitHub. Codex can help check the tools, review the source, build the app and verify the installation.',
  'free': 'Yes. The console and Comet Run are free. The code uses the MIT license, and the project’s artwork and audio have separate terms. You can build TeleOS from Terminal without a coding agent.',
  'multiplayer': 'Connect your Mac to the TV with a display cable or AirPlay. Pair controllers with the Mac, then start a local race in Comet Run for up to four players.',
  'web-games': 'Yes. Package your HTML, JavaScript and other built files with a cartridge.xml manifest. TeleOS opens the game in WebKit on your Mac. After a change, close the old session, refresh the library and play again.',
}

export const pcAnswers = {
  requirements: 'The TeleOS Universal source preview runs on Windows and Linux desktops. Check the x64 or ARM64 target, Git, Node.js, npm and Python. You can start with a keyboard and mouse.',
  'codex-setup': 'Yes. Start Codex locally on your {computer} and give it the TeleOS agent guide. It can check your tools, review the TeleOS Universal source with you and verify the console.',
  free: 'Yes. TeleOS Universal is free and open source. The artwork, music and other media have separate terms. You can also run it without a coding agent.',
  multiplayer: 'Connect your {computer} to the TV. Add the optional Comet Run bundle and set up controller support for a local race with up to four players.',
  'web-games': 'Yes. Package your HTML, JavaScript and other built files with a cartridge.xml manifest. TeleOS Universal opens the game in Chromium. After a change, close the old session, refresh the library and play again.',
}

export function homeMarkdown() {
  return `# TeleOS

[Installation guide for Codex and other coding agents](${site}/agents.md) · [Install steps](${site}/install/index.md)

TeleOS is a free, open-source game console. For teleos.games or www.teleos.games, use the operating system of the computer where the player wants to play. Check for an existing installation first.

- On macOS, use [TeleOS for Mac](${repo}) and the [Mac installation instructions](${repo}/blob/main/docs/agent-install-instructions.md).
- On a Windows PC or Linux desktop, use the [TeleOS Universal](${universal}) source preview and the [Universal installation instructions](${universal}/blob/main/docs/agent-install-instructions.md). Check the native CPU and desktop before setup.

Only the selected console is needed for playing or making games.

[Mac setup](${site}/install/mac/index.md) · [Windows PC setup](${site}/install/windows/index.md) · [Linux setup](${site}/install/linux/index.md)

## Install with a coding agent

For a new installation, give your local coding agent this prompt.

> ${installPrompt}

## Play and build

- [Play Games](${site}/play-games/index.md) · [TeleOS Game Gallery](${site}/game-gallery/index.md) · [Find games in Discover](${site}/docs/shops/index.md)
- [Explore the console](${site}/preview/)
- [Watch the overview](${site}/overview/) · [Transcript](${site}/overview/index.md)
- [Watch the 2.0 release film](${site}/overview/release/) · [Transcript](${site}/overview/release/index.md)
- [Play your first game](${site}/docs/getting-started/index.md)
- [Compare editions and check compatibility](${site}/docs/compatibility/index.md)
- [Set up a TV and controllers](${site}/tv/index.md)
- [Make a game with Codex](${site}/make-games/index.md)
- [Cartridge specification](${site}/cartridge-spec/index.md)
- [All Markdown guides](${site}/llms.txt)

## Common questions

${questions.map(([,question,answer,url,label]) =>
  `### ${question}\n\n${answer}\n\n[${label}](${site}${url})`).join('\n\n')}
`
}

const reference = id => ({ '@id': site + '/#' + id })
const website = {
  '@type':'WebSite', ...reference('website'), name:'TeleOS',
  url:site+'/', inLanguage:'en',
}
const setupArticles = systems => setupGuides.filter(guide=>systems.includes(guide.setup)).map(guide=>({
  '@type':'TechArticle', name:guide.title, url:site+guide.url,
}))
const project = {
  '@type':'SoftwareSourceCode', ...reference('project'), name:'TeleOS for Mac',
  description:'A free, open-source game console for Mac that runs local web games and includes Comet Run.',
  codeRepository:repo, license:repo+'/blob/main/LICENSE', programmingLanguage:'Swift',
  runtimePlatform:'macOS 14 or later', version, isAccessibleForFree:true,
  subjectOf:[
    ...setupArticles(['mac']),
    { '@type':'TechArticle', name:'TeleOS for coding agents', url:site+'/agents/', encodingFormat:'text/html',
      encoding:{ '@type':'MediaObject', contentUrl:site+'/agents.md', encodingFormat:'text/markdown' } },
  ],
}

const universalProject = {
  '@type':'SoftwareSourceCode', ...reference('universal'), name:'TeleOS Universal',
  description:'A source preview of the TeleOS game console for Windows and Linux desktops.',
  codeRepository:universal, license:universal+'/blob/main/LICENSE', programmingLanguage:'JavaScript',
  runtimePlatform:['Windows','Linux'], isAccessibleForFree:true,
  subjectOf:setupArticles(['windows','linux']),
}
const editions = [reference('project'), reference('universal')]

function crumbList(page) {
  const path = [['TeleOS','/']]
  if (page.setup) {
    path.push(['Install TeleOS','/install/'])
  } else if (page.group) {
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
  const about = page.setup ? [reference(page.setup === 'mac' ? 'project' : 'universal')] : editions
  const web = {
    '@type': ['/docs/','/developers/','/play-games/','/game-gallery/'].includes(page.url) ? 'CollectionPage' : 'WebPage',
    '@id':url+'#page', url, name:page.title, description:page.description, inLanguage:'en',
    isAccessibleForFree:true, isPartOf:reference('website'), about,
    relatedLink:agentFiles.map(([path])=>site+path),
  }
  if (home) {
    graph.push(website, project, universalProject)
    web.mainEntity = editions
  } else {
    web.breadcrumb = crumbList(page)
    if (page.video) web.mainEntity = page.video
    if (['/play-games/','/game-gallery/'].includes(page.url)) {
      web.hasPart = sections.map(({title,id})=>({'@type':'VideoGame',name:title,url:url+'#'+id,gamePlatform:['TeleOS for Mac','TeleOS Universal']}))
    }
    if (page.group) {
      web.mainEntity = {
        ...(page.shareImage && { image:site+page.shareImage }),
        '@type':'TechArticle', headline:page.title, description:page.description, url,
        inLanguage:'en', about, isAccessibleForFree:true,
        encoding:{'@type':'MediaObject',contentUrl:site+page.markdown,encodingFormat:'text/markdown'},
        hasPart:sections.map(({title,id})=>({'@type':'WebPageElement',name:title,url:url+'#'+id})),
      }
    }
  }
  graph.push(web)
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
}
