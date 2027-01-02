export const site = 'https://teleos.games'
export const repo = 'https://github.com/someone-in-texas/TeleOS-for-Mac'
export const universal = 'https://github.com/someone-in-texas/TeleOS-Universal'
export const boot = 'https://github.com/someone-in-texas/TeleOS-Boot'
export const platform = 'https://github.com/someone-in-texas/TeleOS-Platform'
export const websiteRepo = 'https://github.com/someone-in-texas/TeleOS-Website'
// Historical tour captures, the current Mac release and the guide series have independent versions.
export const tourVersion = '2.1.0'
export const version = '3.0.4'
export const macBuild = 32
export const bootVersion = '3.0.3'
export const guideVersion = '3.0'
export const installPrompt = 'Use https://teleos.games/agents.md or https://github.com/someone-in-texas/TeleOS-Platform/blob/main/INSTALL.md to install and verify TeleOS on this computer. Check for an existing copy first and ask before changing it. Preserve my games and saves.'
export const gamePrompt = 'Read AGENTS.md and the game authoring guide for my edition of TeleOS. Ask about my idea, players and controls. Build a small playable prototype in a new game folder and let me try it. Use Universal Saves for progress. Help me test and polish the game.'

export const variants = [
  { arc:36, label:'Tight', suffix:'-tight' },
  { arc:64, label:'Classic', suffix:'' },
  { arc:90, label:'Wide', suffix:'-wide' },
].map(({arc,label,suffix}) => ({
  arc, label, suffix,
  game: '/examples/orbit-tap/' + (suffix ? '?arc=' + arc : ''),
  download: '/downloads/orbit-tap' + suffix + '.zip',
}))

export const groups = [
  ['Start here', [
    ['install', 'Install TeleOS', 'Install TeleOS', 'Choose TeleOS for Mac or TeleOS Universal for Windows and Linux. Use one Codex prompt or follow the steps for your computer.', 'download'],
    ['docs/getting-started', 'First steps', 'Your first game', 'Launch Comet Run, try a race, suspend it and come back to the same moment.', 'play'],
    ['tv', 'Play on TV', 'Play on the big screen', 'Connect your computer to the TV, pick up a controller and start a local game with friends.', 'tv'],
  ]],
  ['Player guide', [
    ['docs/controls', 'Controls & shortcuts', 'Controls and shortcuts', 'Navigate from the couch or keyboard, customize shortcuts and get back to Home.', 'keyboard'],
    ['docs/controllers', 'Controllers', 'Connect your controllers', 'Pair and test gamepads, hand Player 1 to a friend and check battery levels.', 'gamepad-2'],
    ['docs/games', 'Game library', 'Add and organize games', 'Open trusted local folders and GitHub cartridges. Learn what the badges and developer logs mean.', 'library'],
    ['docs/shops', 'Discover & shops', 'Find games in Discover', 'Browse games, install and update them with a controller, and decide which shops to trust.', 'compass'],
    ['docs/comet-run', 'Comet Run', 'Fly Comet Run', 'Race through seven worlds, share a starting grid and work toward all 42 stars.', 'rocket'],
    ['docs/gallery', 'Gallery', 'Capture a moment', 'Take screenshots, browse the gallery, try a filter and find your original files.', 'images'],
    ['docs/saves', 'Saves & play stats', 'Universal Saves and play stats', 'Move progress between computers, choose files to share, recover older versions and check storage use.', 'chart-no-axes-column'],
    ['docs/updates', 'Updates', 'Keep TeleOS up to date', 'Review a release, install it on your terms and recover a previous copy.', 'refresh-cw'],
    ['update-help', 'Update help', 'Update TeleOS safely', 'Keep your games, saves and settings. Choose the edition you play to see how to update it and get back to your current version.', 'shield-check'],
    ['docs/compatibility', 'Compatibility', 'Check your edition', 'Compare Mac, Windows and Linux setup. Try the five-minute Compatibility Check in TeleOS Universal and review the results privately.', 'monitor-check'],
    ['docs/troubleshooting', 'Troubleshooting', 'Fix common problems', 'Get past missing tools, a blank cover, a silent controller or an unavailable update.', 'life-buoy'],
  ]],
  ['Developer guide', [
    ['make-games', 'Make a game', 'Make your own game', 'Go from a one-sentence idea to a playable cartridge. Try a small game and change one rule at a time.', 'sparkles'],
    ['for-artists', 'For Artists', 'Make a game with your own art and music', 'Bring a drawing, a song and one thing you want a player to do. Try your files in a scene, then let Codex write the code for a TeleOS game on Mac.', 'palette'],
    ['developers/first-cartridge', 'First cartridge', 'Build your first cartridge', 'Create a two-file game with HTML and a small XML manifest. Test it in a browser and in TeleOS.', 'file-code-2'],
    ['cartridge-spec', 'Cartridge specification', 'Cartridge specification', 'Schema 1 defines the game identity, entry point, media, inputs and optional developer log. Try the manifest builder.', 'package-open'],
    ['developers/input', 'Gamepad input', 'Read gamepad input', 'Poll player slots, buffer a quick tap and use rumble when the controller supports it.', 'joystick'],
    ['developers/lifecycle', 'Runtime & suspension', 'Runtime, suspension and saves', 'Use the game bridge, pause cleanly on Home, handle full screen and protect progress.', 'pause'],
    ['developers/saves', 'Universal Saves', 'Build with Universal Saves', 'Declare a save model, validate a payload and test an offline transfer on either console edition. Includes a working API 1 example.', 'save'],
    ['developers/controllers', 'Controller profiles', 'Build a controller profile', 'Map gamepad controls or a fixed HID input report with Controller.xml.', 'sliders-horizontal'],
    ['developers/testing', 'Test & iterate', 'Test and iterate', 'Keep the feedback loop short. Verify saves, input, full screen and the offline build before sharing.', 'flask-conical'],
    ['developers/publishing', 'Share a game', 'Publish a cartridge', 'Package a ready-to-play folder, write a developer log and release updates under the same ID.', 'send'],
    ['developers/shops', 'Create a shop', 'Create your own shop', 'Start with one game and an XML file. Check your shop offline, then share its GitHub address with players.', 'store'],
    ['developers/boot', 'TeleOS Boot', 'TeleOS Boot', 'Start a spare x86-64 PC or a virtual machine directly in TeleOS, with Comet Run ready to play offline.', 'disc-3'],
  ]],
  ['Project', [
    ['agents', 'Agents & Markdown', 'TeleOS for coding agents', 'Choose the right TeleOS edition for this computer, install it with a local agent or build a game with Universal Saves.', 'bot'],
    ['open-source', 'Free & open source', 'Free and open source', 'Read the source, understand the media terms and build or sell your own games.', 'git-branch'],
  ]],
]

// Optional walkthroughs are searchable and directly linkable. Keep them out
// of the main sidebar and the previous/next reading sequence.
export const basics = {
  id:'docs/terminal', label:'Terminal basics', title:'Your first time in Terminal',
  searchTitle:'How to open Terminal and install Codex on a Mac · TeleOS',
  description:'Open Terminal on a Mac, try a simple command, install Codex and ask it to help you set up TeleOS. No coding experience needed.',
  icon:'square-terminal', group:'Optional guides', url:'/docs/terminal/', markdown:'/docs/terminal/index.md',
}
export const readingOrder = groups.flatMap(([group, items]) => items.map(([id, label, title, description, icon]) =>
  ({ id, label, title, description, icon, group, url: `/${id}/`, markdown: id === 'agents' ? '/agents.md' : `/${id}/index.md` })))
export const setupGuides = [
  ['mac','Mac setup','Install TeleOS on Mac',
    'Check macOS and Swift, find an existing copy and start a Comet Run race in the Mac app.'],
  ['windows','Windows setup','Install TeleOS on a Windows PC',
    'Check your Windows processor and PowerShell tools, try TeleOS Universal in a temporary library and play Comet Run.'],
  ['linux','Linux setup','Install TeleOS on Linux',
    'Check your Linux desktop, CPU and Node.js installation. Try TeleOS Universal, verify graphics and resume a game.'],
].map(([setup,label,title,description]) => ({
  setup, label, title, description, id:'install/'+setup, group:'Setup guides', icon:'monitor',
  url:'/install/'+setup+'/', markdown:'/install/'+setup+'/index.md',
}))
// Only the overview belongs in the main guide list. Keep the technical
// walkthroughs together when a reader enters the Boot section.
export const bootGuides = [
  ['vm','Virtual machine','Try TeleOS Boot in a VM',
    'Build a live ISO and start it in a disposable VM. Play a race offline, test a controller path and try a portable library.', 'monitor-play'],
  ['device','Dedicated device','Build a dedicated TeleOS device',
    'Start with a spare x86-64 PC, a TV and an empty USB drive. Test the live image and check each device before relying on it.', 'cpu'],
  ['updates','Updates & recovery','Update and recover TeleOS Boot',
    'Keep a known working ISO while you review game and console updates. Learn where progress lives and how to try a new image.', 'rotate-ccw'],
].map(([path,label,title,description,icon]) => {
  const id = 'developers/boot/' + path
  return { id, label, title, description, icon, group:'Developer guide', url:'/'+id+'/', markdown:'/'+id+'/index.md' }
})
export const guides = [...readingOrder, basics, ...setupGuides, ...bootGuides]
export const getGuide = id => {
  const result = guides.find(page => page.id === id)
  if (!result) throw new Error(`Unknown guide: ${id}`)
  return result
}

Object.assign(getGuide('for-artists'), {
  searchTitle:'For Artists · Make a game with your own art and music | TeleOS',
  shareImage:'/assets/artists/preview.jpg',
  shareAlt:'For Artists. A folded paper boat drifts across a painted mountain lake at sunset.',
})

// The game captures use a wider viewport than the Home and Settings screens.
export function screenshotHeight(name) {
  if (name === 'developer-log') return 726
  return name.startsWith('comet-') && name !== 'comet-ghost' ? 782 : 810
}

export const screens = [
  ['home', 'Home', 'home', 'gamepad-2', 'Pick up where you left off.', 'Try any control on Home to see what it does. Follow a link in the tip when you’re ready to explore.', 'TeleOS Home with Comet Run selected, six circular tools and a Mac charging at 68%.', 'docs/getting-started'],
  ['comet-run', 'Comet Run', 'comet-run', 'rocket', 'Seven worlds to race through.', 'Comet Run comes with both editions of TeleOS. Take on 14 courses or race with up to four players. Pick a world below for a closer look.', 'The Comet Run title screen with Campaign, Endless, Daily Run and Quick Race.', 'docs/comet-run'],
  ['controllers', 'Controllers', 'controller-batteries', 'users', 'Pass Player 1 to a friend.', 'Test buttons and sticks, check battery levels and reorder up to four players. Your game stays suspended while you switch.', 'Four gamepads with player numbers, battery levels and connection status.', 'docs/controllers'],
  ['gallery', 'Gallery', 'gallery', 'images', 'Keep the good moments.', 'Press ⇧⌘S on Mac or Ctrl+Shift+S on Windows and Linux. Find your shot by game or date and try a filter on a copy.', 'TeleOS Gallery with captures of Comet Run and the console.', 'docs/gallery'],
  ['stats', 'Play Stats', 'play-stats', 'chart-no-axes-column', 'Look back at game night.', 'Explore your play time by day, month or game. This example calendar shows sample activity. Your history stays on your computer.', 'An example play calendar with time spent in Comet Run.', 'docs/saves'],
  ['shops', 'Discover', 'game-gallery', 'compass', 'Find your next game.', 'Visit the TeleOS Game Gallery for free games. View screenshots, save a favorite and return to the game you suspended.', 'Discover with the official TeleOS Game Gallery selected under a ringed planet.', 'docs/shops'],
  ['settings', 'Settings', 'keyboard-mouse', 'settings-2', 'Set your own shortcuts.', 'Change Home and Resume, choose a new key for full screen or restore the defaults. TeleOS checks for conflicts as you go.', 'Keyboard and Mouse settings with six editable shortcuts.', 'docs/controls'],
].map(([id, label, image, icon, heading, description, alt, guide]) => ({
  id, label, image, icon, heading, description, alt, guide, title: `Console tour · ${label}`,
  url: id === 'home' ? '/preview/' : `/preview/${id}/`,
}))

const comet = screens.find(screen => screen.id === 'comet-run')
export const worlds = [
  ['sunset-canyon', 'Sunset Canyon', 'ghost', 'Start with First Light. Steer through four rings and keep your ship in the air for 90 seconds. On a return flight, chase the ghost of your best run.', 'The translucent ship from a best flight lines up with a gold ring beside the current pilot.'],
  ['ember-gorge', 'Ember Gorge', 'ember', 'Fly by headlight in Firefly Pass. Choose a fork through the fireflies, then time a boost to break through the hot rocks.', 'Two gold rings flank a rock above the lava in Firefly Pass.'],
  ['aurora-fjord', 'Aurora Fjord', 'fjord', 'In Ice Dance, follow the trail of crystals as it curves across the ice. Keep an eye out for drifting obstacles on the way to Whiteout.', 'A ship heads for a gold ring beside a rock on the ice under a blue-green aurora.'],
  ['midnight-fjord', 'Midnight Fjord', 'midnight', 'Moonwake puts gates on the ice after dark. Watch the reflections ahead of your ship to see where the next gap will open.', 'A gold ring marks the gap in a red gate under the full moon.'],
  ['voltage-city', 'Voltage City', 'city', 'Thread the gates in Rush Hour and High Voltage. Boosting can save your ship in a pinch. You need a clean pass for the gate to count.', 'A Comet Run pilot approaches a glowing gate in Voltage City.'],
  ['glow-gardens', 'Glow Gardens', 'gardens', 'Grab a magnet to draw crystals in from a distance. Steer through the rings yourself to keep the streak alive in Wild Honey and Afterglow.', 'A magnetic field surrounds a ship following a trail of gold crystals through Glow Gardens.'],
  ['black-sun', 'Black Sun', 'eclipse', 'Weave between narrow gates and drifting asteroids in Solar Flare and Event Horizon. Hold a boost in reserve for a close call.', 'A ship approaches a ring between two asteroids under a solar eclipse.'],
].map(([slug, heading, image, description, alt]) => ({
  ...comet, heading, description, alt, image:'comet-' + image, title:'Comet Run · ' + heading,
  url:comet.url + slug + '/',
}))
