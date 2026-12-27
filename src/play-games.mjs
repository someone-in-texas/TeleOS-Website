import { site } from './catalog.mjs'
import { release } from './movie.mjs'
import { shelves, featuredGames, origin } from './game-gallery.mjs'
import { layout, esc, icon, permalink, textLink, arrow } from './layout.mjs'

export const playPage = {
  id:'play-games', url:'/play-games/', label:'Play Games', markdown:'/play-games/index.md',
  title:'Play Games · TeleOS Game Gallery',
  description:'Explore featured games on Mac, Windows and Linux. Race in Comet Run, team up in Splitstone, solve puzzles in Lantern Isles or start a tape in Sustain.',
}

export function gameDialog(game, images, players) {
  const {id,name,genre,about,hint,frames} = game
  return `<dialog class="game-dialog" id="shots-${id}" aria-labelledby="game-${id}" aria-describedby="about-${id}">
    <header class="game-bar">
      <h2 id="game-${id}">${esc(name)}</h2>
      <button type="button" class="icon-button" data-close autofocus aria-label="Close gallery">${icon('x',23)}</button>
    </header>
    <div class="game-inside">
      <div class="game-viewer" role="group" aria-label="Screenshots" aria-roledescription="carousel">
        <div class="game-track" tabindex="0" role="group" aria-label="Screenshot viewer. Use the left and right arrow keys"></div>
        <div class="game-label" aria-live="polite" aria-atomic="true">
          <span data-caption></span><span data-count></span>
        </div>
        <div class="game-strip">
          <button class="shot-step" type="button" data-previous aria-label="Previous screenshot">${icon('chevron-left',23)}</button>
          ${frames.map(({hash,caption,alt,width,height},i) =>
            `<button type="button" data-still data-src="${esc(images.get(hash))}" data-text="${esc(caption)}"
              data-alt="${esc(alt)}" data-width="${width}" data-height="${height}"
              aria-label="Show screenshot ${i+1} of ${frames.length}. ${esc(caption)}">${i+1}</button>`).join('')}
          <button class="shot-step" type="button" data-next aria-label="Next screenshot">${icon('chevron-right',23)}</button>
        </div>
      </div>
      <div class="game-about">
        <p class="game-genre">${esc(genre)}</p>
        <p class="game-players">${icon('gamepad-2',19)} ${esc(players)} <span>·</span> Free</p>
        <p id="about-${id}">${esc(about)}</p>
        <h3>First move</h3>
        <p>${esc(hint)}</p>
        ${textLink('/docs/shops/', 'How to play on TeleOS')}
      </div>
    </div>
  </dialog>`
}

export function gameSpotlight(game, images, label = '', first = false) {
  const {id,name,genre,about,hint,frames} = game
  const {alt,width,height,hash} = frames[0]
  const image = images.get(hash)
  const heading = label ? 'h2' : 'h3'
  const mode = game.maxPlayers === 1 ? 'solo' : 'multi'
  return `<article id="${id}" class="game-pick"${label ? ` data-players="${mode}"` : ''} aria-labelledby="title-${id}">
    <figure class="game-scene">
      <img src="${esc(image)}" width="${width}" height="${height}" alt="${esc(alt)}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" referrerpolicy="no-referrer">
      <button type="button" data-shots aria-haspopup="dialog" aria-controls="shots-${id}" aria-label="${frames.length} screenshots of ${esc(name)}">
        <span>${icon('images',18)} ${frames.length} screenshots</span>
      </button>
      <figcaption hidden>${icon('image-off',32)} Preview unavailable</figcaption>
    </figure>
    <div class="pick-body">
      ${label ? `<p class="pick-players">${icon(mode === 'multi' ? 'users-round' : 'user-round',18)} ${esc(label)} <span>·</span> ${esc(genre)}</p>` : ''}
      <div class="pick-heading">
        <${heading} id="title-${id}">${esc(name)}${permalink(id,name)}</${heading}>
        ${label ? '' : `<span>${esc(genre)}</span>`}
      </div>
      <p>${esc(about)}</p>
      <div class="pick-foot">
        <details><summary>${icon('gamepad-2',19)} First move ${icon('chevron-down',16)}</summary>
          <p>${esc(hint)}</p>
        </details>
        ${textLink(game.guide || origin(game), game.link || name + ' on GitHub')}
      </div>
    </div>
  </article>`
}

export function playGames(images) {
  const intro = `<div class="play-hero">
    <div class="wrap">
      <p class="eyebrow">${icon('compass',20)} <a href="/game-gallery/">TeleOS Game Gallery</a></p>
      <h1>What should<br><span>we play?</span></h1>
      <p>Try these featured games from the TeleOS team. Find more free games in the <a href="/game-gallery/">TeleOS Game Gallery</a>.</p>
      <div class="actions">${shelves.map(({id,icon:symbol,name}) =>
        `<a class="button secondary" href="#${id}">${icon(symbol,19)} ${name} ${icon('arrow-down',16)}</a>`).join('')}
        <a class="text-link" href="/overview/release/">${icon('circle-play',20)} Watch the ${release.film.edition} trailer · ${release.duration}</a>
      </div>
    </div>
  </div>`
  const sections = shelves.map(({id,name,players,icon:symbol,games:group}) => `
    <section id="${id}" class="game-shelf" aria-labelledby="heading-${id}">
      <div class="shelf-heading">
        <h2 id="heading-${id}">${name}</h2><span>${icon(symbol,19)} ${players}</span>
      </div>
      <div class="game-pair">${group.map(game => gameSpotlight(game, images)).join('')}</div>
    </section>`).join('')
  const instructions = `<section class="play-help" aria-labelledby="play-help-title">
    <img src="/assets/photos/game-night.webp" width="1440" height="810" alt="The TeleOS Game Gallery open on a TV with two white controllers on the table." loading="lazy">
    <div>
      <p class="eyebrow">${icon('compass',18)} Discover in TeleOS</p>
      <h2 id="play-help-title">From here to the couch.</h2>
      <p>Open Discover with the compass on Home, <kbd>⌘B</kbd> on Mac or <kbd>Ctrl+B</kbd> on Windows and Linux. Choose TeleOS Game Gallery, pick a game and select <strong>Install</strong>. Already installed? Choose <strong>Play</strong>.</p>
      <div class="actions"><a href="/docs/shops/" class="button">How shops work ${arrow}</a>${textLink('/install/','Install TeleOS')}</div>
      ${textLink('/game-gallery/','Browse all games')}
      <p class="shop-invite">All official TeleOS games are free. Making your own? <a href="/developers/shops/">Create a shop</a> to share games for free or <a href="/developers/shops/#selling">sell them on your terms</a>.</p>
    </div>
  </section>`
  const dialogs = shelves.flatMap(shelf => shelf.games.map(game => gameDialog(game, images, shelf.players))).join('')
  return layout(playPage,intro + `<div class="wrap">${sections}${instructions}</div>` + dialogs,
    'games','<link rel="stylesheet" href="/assets/games.css">',featuredGames.map(({id,name})=>({id,title:name})))
}

export function playMarkdown() {
  return `# Play Games

These are featured games from the TeleOS team. Find more free games in the [TeleOS Game Gallery](${site}/game-gallery/index.md). Open [Discover](${site}/docs/shops/index.md) and choose a game to install. For Universal, [check your setup first](${site}/docs/shops/index.md#install).

[Watch the ${release.film.edition} trailer](${site}/overview/release/) · [Read the film transcript](${site}/overview/release/index.md)

${shelves.map(({name,players,games:group})=>`## ${name} · ${players}

${group.map(game=>`### [${game.name}](${site}${playPage.url}#${game.id})

${game.about}

${game.hint}

[Source](${game.source || origin(game)})`).join('\n\n')}`).join('\n\n')}

[Install TeleOS](${site}/install/index.md) · [Make your own game](${site}/make-games/index.md) · [Create your own shop](${site}/developers/shops/index.md) · [Sell an independent game](${site}/developers/shops/index.md#selling)
`
}
