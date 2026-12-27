import { site } from './catalog.mjs'
import { gallery, games, origin, playerLabel } from './game-gallery.mjs'
import { gameDialog, gameSpotlight } from './play-games.mjs'
import { layout, icon, arrow, textLink } from './layout.mjs'

export const galleryPage = {
  id:'game-gallery', url:'/game-gallery/', label:'Game Gallery', markdown:'/game-gallery/index.md',
  title:'TeleOS Game Gallery',
  description:'Browse free games from the TeleOS team. See screenshots, find first moves and choose a solo adventure or a local multiplayer game for Mac, Windows or Linux.',
}

export function gameGallery(images) {
  const intro = `<div class="catalog-intro">
    <div class="wrap">
      <a class="eyebrow" href="/play-games/">${icon('arrow-left',16)} Play Games</a>
      <h1>TeleOS <span>Game Gallery</span></h1>
      <p>Every game here is free. Open <a href="/docs/shops/">Discover</a>, choose <strong>TeleOS Game Gallery</strong> and select <strong>Install</strong>. On Windows and Linux, <a href="/docs/shops/#install">check your Universal setup</a> first. <a href="/docs/saves/#files">See what you can save and transfer in each game.</a></p>
    </div>
  </div>`
  const filters = `<div class="catalog-tools">
    <div role="group" aria-label="Filter games by player count" hidden data-game-filters>
      <button type="button" data-filter="all" aria-pressed="true">All games</button>
      <button type="button" data-filter="multi" aria-pressed="false">${icon('users-round',17)} Multiplayer</button>
      <button type="button" data-filter="solo" aria-pressed="false">${icon('user-round',17)} Solo only</button>
    </div>
    <span role="status" data-game-count>${games.length} games</span>
  </div>`
  const catalog = `<div class="wrap">
    ${filters}
    <div class="catalog-grid">
      ${games.map((game,i) => gameSpotlight(game,images,playerLabel(game),i===0)).join('')}
    </div>
    <aside class="catalog-callout" aria-labelledby="publish-games">
      <div>
        <p class="eyebrow">${icon('store',19)} Shops in Discover</p>
        <h2 id="publish-games">Have a game to share?</h2>
        <p>Publish your own shop and share its address. Players can add it to Discover and get your games and updates in one place.</p>
      </div>
      <div class="actions">
        <a class="button" href="/developers/shops/">Start your own shop ${arrow}</a>
        ${textLink('/docs/shops/','How shops work')}
      </div>
    </aside>
  </div>`
  const dialogs = games.map(game => gameDialog(game, images, playerLabel(game))).join('')
  return layout(galleryPage, intro + catalog + dialogs, 'games',
    '<link rel="stylesheet" href="/assets/games.css">', games.map(({id,name}) => ({id,title:name})))
}

export function galleryMarkdown() {
  return `# TeleOS Game Gallery

Every game is free. Open [Discover](${site}/docs/shops/index.md), choose TeleOS Game Gallery and select Install. On Windows and Linux, [check your Universal setup](${site}/docs/shops/index.md#install) first. [See what you can save and transfer in each game.](${site}/docs/saves/#files)

[Featured games](${site}/play-games/index.md) · [Install TeleOS](${site}/install/index.md) · [Shop repository](${gallery})

${games.map(game => `## [${game.name}](${site}${galleryPage.url}#${game.id})

${game.genre} · ${playerLabel(game)}

${game.about}

**First move** · ${game.hint}

[Source](${game.source || origin(game)})`).join('\n\n')}

## Share your own games

[Start your own shop](${site}/developers/shops/index.md) · [How shops work](${site}/docs/shops/index.md)
`
}
