import { esc, icon } from './layout.mjs'

// Each region of the 16:9 charging Mac capture opens an explanation first.
// A disclosure can contain links and a close control, unlike an ARIA tooltip.
function tip(key, name, text, links = [], tool) {
  const position = tool === undefined ? '' : ` style="left:${50+(tool-2.5)*11.18}%"`
  return `<button type="button" class="target${position ? ' tool' : ''}"${position}
      aria-label="${esc(name)}" data-tip="${key}" aria-expanded="false" aria-controls="tip-${key}"></button>
    <div class="tour-tip" role="group" id="tip-${key}" aria-labelledby="name-${key}" hidden>
      <strong id="name-${key}">${esc(name)}</strong>
      <p>${esc(text)}</p>
      ${links.map(([label,href]) =>
        `<a href="${href}">${esc(label)} ${icon('arrow-right',15)}</a>`).join('')}
      ${key === 'expand' ? `<button type="button" data-expand aria-haspopup="dialog">
        <span>Expand the tour</span> ${icon('maximize-2',15)}</button>` : ''}
      <button type="button" data-dismiss aria-label="Dismiss ${esc(name)} tip">${icon('x',17)}</button>
    </div>`
}

export function homeTargets() {
  return [
    tip('mark','TeleOS','Your Mac becomes a console for games you can play offline, alone or with friends.',[
      ['Get to know TeleOS','/docs/getting-started/']]),
    tip('sound','Home music','The speaker mutes or unmutes Home music. Set its volume in Settings.'),
    tip('pads','Connected controllers','Each light represents one of four player slots. Open Controllers to test a gamepad or change player order.',[
      ['See the controller screen','/preview/controllers/']]),
    tip('battery','Mac battery','The lightning bolt means the Mac is charging. This example shows 68%. On battery power, TeleOS warns you below 15%.',[
      ['Read the battery indicator','/docs/controls/#battery']]),
    tip('time','Clock','Home shows the local time on your Mac. This tour shows the time the screenshot was taken.'),
    tip('power','Power Off TeleOS','After you confirm, TeleOS puts supported controllers to sleep or disconnects them, then quits. Your Mac stays on.'),
    tip('summary','Selected game','The title, genre and player count follow the selected cover. Up to four people can race together in Comet Run.',[
      ['Set up a local race','/docs/comet-run/#race']]),
    tip('comet','Comet Run','Pick a cover to start playing. Comet Run comes with TeleOS and takes you racing through seven worlds.',[
      ['Explore Comet Run','/preview/comet-run/']]),
    tip('add','Add Game','A controller opens Discover. A keyboard or mouse also lets you add a local game or use a GitHub address.',[
      ['Preview Discover','/preview/shops/'],['Add a game manually','/docs/games/#local']]),
    tip('controllers','Controllers','Connect gamepads, check batteries and test the buttons. You can change who gets Player 1 between rounds.',[
      ['Preview Controllers','/preview/controllers/']],0),
    tip('gallery','Gallery','Find your screenshots by game or date. Try filters and save a copy while keeping the original.',[
      ['Preview Gallery','/preview/gallery/']],1),
    tip('stats','Play Stats','See how long you played each game and look back on your busiest days. Your play history stays on your Mac.',[
      ['Preview Play Stats','/preview/stats/']],2),
    tip('shops','Discover','Find games, save a wishlist and add independent shops. Install free games from the TeleOS Game Gallery with your controller.',[
      ['Preview Discover','/preview/shops/'],['Browse the games','/game-gallery/']],3),
    tip('settings','Settings','Change keyboard shortcuts, set the music level or check for updates. TeleOS remembers your choices.',[
      ['Preview Settings','/preview/settings/']],4),
    tip('expand','Full Screen','Fill the display for a game on the couch. You can still return to Home without closing your game.',[],5),
    tip('library','All Games','See everything in your library. Sort games or refresh the list after adding a cartridge to your Mac.',[
      ['Explore the library','/docs/games/#refresh']]),
    tip('details','Game details','Press I on the keyboard or X on a controller to see options for the selected game, including its developer log.',[
      ['Read about game options','/docs/games/#logs']]),
    tip('play','Play','Press Return or A to start the selected game. When you suspend it, Play changes to Resume.',[
      ['Preview Comet Run','/preview/comet-run/']]),
  ].join('')
}

export function homePanels() {
  return `<dialog class="tour-wide" aria-label="Expanded TeleOS Home">
    <button type="button" class="icon-button" data-close aria-label="Close expanded Home">${icon('x',22)}</button>
  </dialog>`
}
