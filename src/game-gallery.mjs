import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { repo } from './catalog.mjs'

export const gallery = 'https://github.com/someone-in-texas/TeleOS-Game-Gallery'

// Match the reviewed TeleOS-Shop.xml. Captions and first moves are editorial.
// The site is a reading guide. The console performs its own live reviews.
export const shelves = [
  { id:'together', name:'Play together', players:'1–4 players', icon:'users-round', games:[
    {
      id:'comet-run', name:'Comet Run', genre:'Arcade racing', source:repo + '/tree/main/Cartridges/CometRun',
      about:'Thread the gold rings at sunset, then weave between the gates on a frozen fjord. Race a ghost or share the screen with up to three friends across 14 courses.',
      hint:'Comet Run comes with TeleOS. Pick First Light for a solo flight or Quick Race to line up with friends.',
      guide:'/docs/comet-run/', link:'Race guide',
      slug:'TeleOS-for-Mac', commit:'5f253fad8247e1e7976df034aa6bd5f7a7b97493',
      frames:[
        { file:'docs/images/comet-canyon.jpg', hash:'ce6aff3058804b53a15caa576ed9202a537880dafbe000a1d88615d3b49f5415', width:1440, height:782,
          caption:'Line up a golden ring in the canyon sunset.', alt:'A blue ship approaches a gold ring over a sunlit canyon.' },
        { file:'docs/images/comet-city.jpg', hash:'7a17fada44dafa93c1d55e49845accf4c9927558295c4f3f41646c4aea2cb578', width:1440, height:782,
          caption:'Pick a path through the neon gates.', alt:'A pilot banks between glowing gates in a neon city.' },
        { file:'docs/images/comet-crew.jpg', hash:'b394718d4db02bbf59d620799ffc5e3c4d71678cd19b3b6514868a6b70eba3ea', width:1440, height:782,
          caption:'Four pilots race above Midnight Fjord.', alt:'Four split-screen racers fly above a moonlit fjord.' },
        { file:'docs/images/comet-hangar.jpg', hash:'b2f2b79a8af66893253d528724a607b92e33d3f84c3e0a0639ffa508f2ecce69', width:1440, height:782,
          caption:'Choose a finish and upgrade a ship in the Hangar.', alt:'A ship and its upgrade choices in the Hangar.' },
      ],
    },
    {
      id:'splitstone', name:'Splitstone', genre:'Puzzle platformer',
      about:'Four little rocks are missing a friend. Hold down a piston to raise a bridge for someone else, then swap roles. Play all four rocks yourself or hand a controller to a friend.',
      hint:'Start with Story for a rescue mission. For a quick round, try Moonball in Arcade and keep the ball in the air.',
      slug:'Splitstone-for-TeleOS', commit:'d0ab8e782e9a96fc5376fcd05ee5158d8426ebb0',
      frames:[
        { file:'site/scenes/spring.png', hash:'20f15852d5432b989a9df3dce8e53429f27ede6f57c1ed16b533ccb94530bcec', width:1280, height:720,
          caption:'Spring past the festival flags.', alt:'Four colorful rocks jump among festival flags and stone platforms.' },
        { file:'site/scenes/pilot.png', hash:'1bfe406cd2bff34be6f761a349dbb01db03e5e11fc794d6110463f554e68c4de', width:1280, height:720,
          caption:'Steer a paper boat through the caves.', alt:'A rock rides a paper boat through a cave.' },
        { file:'site/scenes/junction.png', hash:'b9a64e880646f71f08dcaf4ca56970883f16b8fa0631698b9ada8549ab9433d2', width:1280, height:720,
          caption:'Four views of the Midnight Local.', alt:'Four split screens follow the rocks on the Midnight Local.' },
        { file:'site/scenes/moonball.png', hash:'828d3731379ae414fc69c8aca01b4ad6bf95152e458d1ed0e91b7dee25c2f00b', width:1920, height:1080,
          caption:'Keep a four-player rally going in the moonlight.', alt:'Four players take to the Moonball court under a night sky.' },
      ],
    },
  ]},
  { id:'solo', name:'Play solo', players:'1 player', icon:'user-round', games:[
    {
      id:'lantern-isles', name:'Lantern Isles', genre:'Puzzle adventure',
      about:'Carry a lantern across six shores. Wake a flower, visit a neighbor or set sail after dark. There are 113 puzzles to discover, and you can leave a tricky one for another evening.',
      hint:'Try Hint for a single move. If you’d like to keep exploring, Help me offers to finish the puzzle with you.',
      slug:'Lantern-Isles-For-TeleOS', commit:'978d8ee5e78913ce8372900269e7615b41671436',
      frames:[
        { file:'screenshots/blue-bank.jpg', hash:'38fd83cce7c67dae7c1e3a25981e77df2ece6d2f69d3d55852bbaf8e7a0313b4', width:1280, height:720,
          caption:'Offer light to a blue bud beside the bridge.', alt:'A small traveler offers light to a blue bud beside a wooden bridge.' },
        { file:'screenshots/violet-village.jpg', hash:'6b1bbd7edb0abd0075151a6f9f631b5ac7bae14b724fa7e6600242459e916835', width:1280, height:720,
          caption:'Follow the lanterns past the warm windows of Violet Village.', alt:'Lanterns light the path past cottages in Violet Village.' },
        { file:'site/journal/bellwater.jpg', hash:'88ac599cc6280892f36abcd0a16c5dfb952ad0cfb1803d35035a9e1ff917ae08', width:1440, height:810,
          caption:'Sail beside a whale at Bellwater.', alt:'A little boat sails beside a whale at Bellwater.' },
        { file:'site/journal/sunset.jpg', hash:'f0d28b3a80cc8361ca8962f9b4281a9a6f856b7196f468619c0cec8789fc13ba', width:1440, height:810,
          caption:'Count your way across the lake at sunset.', alt:'An orange sunset over a lake and a number puzzle.' },
      ],
    },
    {
      id:'sustain', name:'Sustain', genre:'Musical adventure',
      about:'Bellweather, Colorado, 1997. Your train is running late. A cassette recorder sits on the station piano. Start a tape and listen for what the town plays back.',
      hint:'Knock five times on the wood and leave a long gap between two taps. For a longer walk, follow the road past the motel.',
      slug:'Sustain', imageRepo:'TeleOS-Game-Gallery', commit:'68b0440d763733f66d3e31f004d6ea4168243fb9',
      frames:[
        { file:'assets/sustain-piano.webp', hash:'5c6d8de15319a9a66ec8c0171dfc4c1ae40314e351ad05f9d1dcbe33d6962c1a', width:1280, height:720,
          caption:'Record eight notes on the piano at Bellweather station.', alt:'A girl plays an upright piano on a mountain train platform at sunset.' },
        { file:'assets/sustain-station.webp', hash:'453990b231a755201ddbd5952c1ff2c26c315adb1517a8e76dff1f9e77abb574', width:1280, height:720,
          caption:'Take a seat while you wait for the westbound train.', alt:'The traveler and her stuffed rabbit pass a bench and the late train sign.' },
        { file:'assets/sustain-motel.webp', hash:'1eaf882fd54bf3ff4a967ceacd60d5e69a686d03f703d8d0bfe394feca9ac1a9', width:1280, height:720,
          caption:'Try the key outside room 27.', alt:'A girl with a backpack stands at room 27 beside a neon motel sign.' },
        { file:'assets/sustain-lake.webp', hash:'c478cebed80ed3bd9e1f7d57677d52f70acc325cabd828e559dbfde8db3cb03b', width:1280, height:720,
          caption:'Hold the sustain pedal on the dock and listen.', alt:'A wooden dock stretches over a lake reflecting a violet sky.' },
      ],
    },
  ]},
]

export const games = shelves.flatMap(shelf => shelf.games)
// Each frame has its own cache key. A title can use Gallery-hosted stills
// while linking to its developer’s separate game repository.
export const artwork = games.flatMap(game => game.frames.map(frame => ({
  ...frame, name:game.name, slug:game.imageRepo || game.slug, commit:game.commit,
})))
export const origin = game => 'https://github.com/someone-in-texas/' + game.slug
export const remote = game => 'https://raw.githubusercontent.com/someone-in-texas/' + [game.slug, game.commit, game.file].join('/')
export const filename = game => game.hash + '.' + game.file.split('.').pop()
export const cacheFile = game => '.work/gallery/' + filename(game)
export const limit = 4 * 1024 * 1024
export function verify(game, bytes) {
  if (bytes.length > limit || createHash('sha256').update(bytes).digest('hex') !== game.hash) {
    throw new Error('Check the reviewed artwork for ' + game.name)
  }
  return bytes
}

export function cached(game) {
  try {
    return verify(game, readFileSync(cacheFile(game)))
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}
