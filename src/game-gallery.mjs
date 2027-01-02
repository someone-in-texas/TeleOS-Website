import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

export const gallery = 'https://github.com/someone-in-texas/TeleOS-Game-Gallery'

// Match the reviewed TeleOS-Shop.xml. Captions and first moves are editorial.
// The site is a reading guide. The console performs its own live reviews.
// Put new games at the top. Only the explicit picks below appear on Play Games.
export const games = [
  {
    id:'soccer-breaker', name:'Soccer Breaker: Rebound', maxPlayers:4, genre:'Arcade',
    about:'One tap sends your ball rolling. Break a tile, bounce off the wall and turn through the gap. Take on 100 rooms solo or challenge friends on six courts.',
    hint:'In Sky, tap Up to crack the tile beneath the door. Tap Up again as the ball rebounds to slip through the opening.',
    slug:'Soccer-Breaker-for-TeleOS', commit:'7596ba82f34f520da281e600c9d000d0b6c1422c',
    frames:[
      { file:'site/journal/roof-garden.png', hash:'8828fa5093de5261e330338049da55c22baf4c9536732402e10614627295c61a', width:1280, height:720,
        caption:'Cross the lit ring, then score in either net on Roof Garden.', alt:'Four soccer balls race between planters on a rooftop court at sunset.' },
      { file:'site/journal/first-break.png', hash:'daddbb253244c6e494ae24ab253bb1cd6f2c52a1dce947d9665ee8ae0985b5fe', width:1280, height:720,
        caption:'Tap Up again to reach the door in Sky.', alt:'A ball below a floating doorway surrounded by blocks, stars and clouds.' },
      { file:'site/journal/front-porch.png', hash:'16e74e6c24d97e10f362512d716cf42ab5f64694a860036bb0d5d9eaaec9eed9', width:1280, height:720,
        caption:'Take a detour for both stars on the Front Porch.', alt:'Two stars sit at opposite corners of a red maze with a door at the lower right.' },
      { file:'site/journal/tap-test.png', hash:'57a167df00135c6b9f058373081d229814433a7b41d8cd340f5d3c93d9cf1cb7', width:1280, height:720,
        caption:'Roll over the numbered pads in order to play the organ.', alt:'Two organ pipes cast pools of light over pads numbered one and two.' },
      { file:'site/journal/first-battle.png', hash:'990233c05b9026ce98edf9f3d085d64b1ffc2bb2da791edaaa0896189d3900ce', width:1280, height:720,
        caption:'Dodge the rollers until the clock runs out.', alt:'A countdown flashes beside Targ as rollers drop onto metal tracks.' },
      { file:'site/journal/rink-night.png', hash:'4a3045e1cdcd2ce74e05e10c199f4019e584efb0ef374b8d4939f08443c7e344', width:1280, height:720,
        caption:'Duck around an icy corner in Fuseball.', alt:'Four players navigate a maze of ice and neon tiles on Rink Night.' },
    ],
  },
  {
    id:'comet-run', name:'Comet Run', maxPlayers:4, genre:'Arcade racing',
    about:'Thread the gold rings at sunset, then weave between the gates on a frozen fjord. Race a ghost or share the screen with up to three friends across 14 courses.',
    hint:'Comet Run comes with both editions of TeleOS. Pick First Light for a solo flight or Quick Race to line up with friends.',
    guide:'/docs/comet-run/', link:'Race guide',
    slug:'Comet-Run-for-TeleOS', commit:'bdea7440bc73122929ba80ed659dadbc21ddc281',
    frames:[
      { file:'docs/images/comet-canyon.jpg', hash:'5249ed46cb95872cb10c7083278b540ea6cebaf89910bb1a0a5dfe683b69cc46', width:1440, height:782,
        caption:'Light up a gold ring with a perfect pass in Sunset Canyon.', alt:'Blue lights flash around a gold ring as a ship earns 150 points in First Light.' },
      { file:'docs/images/comet-city.jpg', hash:'1f97d7aa52ec129222a4c8bbed19ce41fabff51bf64f4c97df6ca012a35d324a', width:1440, height:782,
        caption:'Pick a path through the neon gates.', alt:'A pilot lines up with a gold ring between red barriers in Voltage City.' },
      { file:'docs/images/comet-crew.jpg', hash:'107b4528d19cca9799355618fada8ca59be9a975517fb62544de03a58c56e860', width:1440, height:782,
        caption:'Four pilots race above Midnight Fjord.', alt:'Four ships share an icy track beneath a full moon and an aurora.' },
      { file:'docs/images/comet-finish.jpg', hash:'f53a519264006c9922523981feebd0564a1797b5b79bd56f1f02cd573d4ec783', width:1440, height:782,
        caption:'Race to the checkered line in Sunset Canyon.', alt:'Four ships approach the finish side by side with one second left.' },
      { file:'docs/images/comet-radio.jpg', hash:'f9d68a36c27c353261e6626bfec42f3e565c0b99a8fb3b6fd56d4e4f42d5929d', width:1440, height:782,
        caption:'Choose from 14 race songs on Flight Radio.', alt:'Flight Radio plays Wild Meridian beside a list of new and original songs for each world.' },
      { file:'docs/images/comet-hangar.jpg', hash:'866504446bfe00c9190b5a865fb420a041d99256c8c8cc62177687ada8d895d7', width:1440, height:782,
        caption:'Choose a finish and upgrade a ship in the Hangar.', alt:'A ship and its upgrade choices in the Hangar.' },
    ],
  },
  {
    id:'splitstone', name:'Splitstone', maxPlayers:4, genre:'Puzzle platformer',
    about:'Four little rocks are missing a friend. Hold down a piston to raise a bridge for someone else, then swap roles. Play all four rocks yourself or hand a controller to a friend.',
    hint:'Start with Story for a rescue mission. For a quick round, try Moonball in Arcade and keep the ball in the air.',
    slug:'Splitstone-for-TeleOS', commit:'9e7d01e50090ee59ba73647827f628611b02baa5',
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
  {
    id:'lantern-isles', name:'Lantern Isles', maxPlayers:1, genre:'Puzzle adventure',
    about:'Carry a lantern across six shores. Wake a flower, visit a neighbor or set sail after dark. There are 113 puzzles to discover, and you can leave a tricky one for another evening.',
    hint:'Try Hint for a single move. If you’d like to keep exploring, Help me offers to finish the puzzle with you.',
    slug:'Lantern-Isles-For-TeleOS', commit:'2f9289ecaa21452de769353666e218755a12908c',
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
    id:'sustain', name:'Sustain', maxPlayers:1, genre:'Musical adventure',
    about:'Bellweather, Colorado, 1997. Your train is running late. A cassette recorder sits on the station piano. Start a tape and listen for what the town plays back.',
    hint:'Knock five times on the wood and leave a long gap between two taps. For a longer walk, follow the road past the motel.',
    slug:'Sustain', imageRepo:'TeleOS-Game-Gallery', commit:'d4f60d1031bfd92b2383f74b055f55595f4de880',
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
]

export const playerLabel = game => game.maxPlayers === 1 ? '1 player' : '1–' + game.maxPlayers + ' players'

export const shelves = [
  { id:'together', name:'Play together', icon:'users-round', picks:['comet-run','splitstone'] },
  { id:'solo', name:'Play solo', icon:'user-round', picks:['lantern-isles','sustain'] },
].map(shelf => {
  const picks = shelf.picks.map(id => games.find(game => game.id === id))
  return { ...shelf, games:picks, players:playerLabel(picks[0]) }
})
export const featuredGames = shelves.flatMap(shelf => shelf.games)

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
