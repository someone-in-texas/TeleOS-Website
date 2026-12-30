import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { parseHTML } from 'linkedom'
import { repo, universal, platform } from '../src/catalog.mjs'

const read = file => readFileSync('dist/' + file, 'utf8')
const guide = read('developers/saves/index.md')
const fence = String.fromCharCode(96).repeat(3)
const example = type => guide.split(fence + type + '\n')[1].split(fence)[0]
const openCounter = runInNewContext(example('js') + '\nopenCounter', Object.create(null))

test('one site points agents, readers and search engines to both editions and puts saves in the guides', () => {
  for (const file of ['index.md','agents.md','llms.txt']) {
    const intro = read(file).slice(0,1024)
    for (const url of [repo,universal]) assert.ok(intro.includes(url),file + ' needs ' + url)
    assert.match(intro,/Windows/)
    assert.match(intro,/Linux/)
  }
  const { document } = parseHTML(read('index.html'))
  const graph = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph']
  const source = graph.filter(item => item['@type'] === 'SoftwareSourceCode')
  assert.deepEqual(source.map(item => item.codeRepository).sort(),[repo,universal].sort())
  assert.doesNotMatch(document.querySelector('main').textContent,/Universal Saves/)
  assert.ok(read('open-source/index.md').includes(platform))
  const index = JSON.parse(read('assets/search.json'))
  for (const url of ['/docs/saves/','/developers/saves/']) {
    assert.ok(index.some(item => item.url === url && item.title.includes('Universal Saves')))
  }
  const player = read('docs/saves/index.md')
  assert.match(player,/Export Selected.*leave the calendar unchecked/)
  assert.match(player,/Back Up All Saves includes every eligible calendar/)
  assert.match(player,/read the dates and names of activities/)
  assert.match(guide,/Specification 1 and API 1.*indefinitely/)
})

function host() {
  let token = 'empty'
  let entry = null
  const api = {
    version:1, schema:1, model:'independent', capacity:1,
    async list() { return [{slot:1,token,status:entry ? 'ready' : 'empty'}] },
    async read(slot) {
      assert.equal(slot,1)
      return {token,entry}
    },
    setCheckpointProvider(fn) { api.checkpoint = fn },
    async write(request) {
      assert.equal(request.slot,1)
      assert.equal(request.token,token)
      entry = structuredClone(request)
      token = 'saved-' + entry.payload.count
      return {token}
    },
  }
  return api
}

test('the published counter uses a bounded integer, carries the latest token and reopens confirmed progress', async () => {
  assert.match(example('xml'),/api="1" model="independent" slots="1"\s+schema="1" validator="counter-v1.json"/)
  const rules = JSON.parse(example('json'))
  assert.equal(rules.additionalProperties,false)
  assert.deepEqual(rules.required,['count'])
  assert.deepEqual(rules.properties.count,{type:'integer',minimum:0,maximum:999999})
  const api = host()
  const counter = await openCounter(api)
  assert.equal(counter.count,0)
  const first = counter.increment()
  assert.equal(api.checkpoint().payload.count,1)
  assert.equal(api.checkpoint().token,'empty')
  await assert.rejects(counter.increment(),/unavailable/)
  assert.equal(await first,1)
  assert.equal(api.checkpoint(),null)
  assert.equal(await counter.increment(),2)
  assert.equal((await openCounter(api)).count,2)
})

test('unavailable, stale and unreadable files never silently start a new counter', async () => {
  assert.equal(await openCounter(null),null)
  for (const override of [{version:2},{schema:2},{model:'shared'},{capacity:2}]) {
    await assert.rejects(openCounter({...host(),...override}),/needs Universal Saves/)
  }
  for (const status of ['damaged','unsupported']) {
    await assert.rejects(openCounter({...host(),list:async()=>[{slot:1,status}]}),/recovery/)
  }
  const api = host()
  await assert.rejects(openCounter({...api,read:async()=>({token:'new',entry:null})}),/changed/)
  await assert.rejects(openCounter({...api,read:async()=>{throw Error('IO')}}),/IO/)
  for (const count of [-1,1.2,1000000]) {
    await assert.rejects(openCounter({...api,
      list:async()=>[{slot:1,token:'saved',status:'ready'}],
      read:async()=>({token:'saved',entry:{payload:{count}}}),
    }),/Unexpected/)
  }
})

test('a failed counter write preserves the last value and the pending checkpoint', async () => {
  const api = host()
  const counter = await openCounter(api)
  await counter.increment()
  api.write = async () => { throw Error('QUOTA') }
  await assert.rejects(counter.increment(),/QUOTA/)
  assert.equal(counter.count,1)
  assert.equal(api.checkpoint().payload.count,2)
  assert.equal(api.checkpoint().token,'saved-1')
  await assert.rejects(counter.increment(),/unavailable/)
  assert.equal((await openCounter(api)).count,1)
})

test('3.0.2 release instructions reach players and agents in plain Markdown', () => {
  const tests = read('developers/testing/index.md')
  for (const file of ['agents.md','make-games/index.md']) {
    assert.ok(read(file).includes('/developers/testing/#agent'))
  }
  assert.match(tests,/GAME-TESTING\.md/)
  assert.match(tests,/quick pass.*minute.*neighbor.*rapid taps/)
  assert.match(tests,/release before accepting a new press/)
  const player = read('docs/saves/index.md')
  assert.match(player,/3\.0\.2.*Cancel.*Continue.*Save History/)
  assert.match(player,/Comet Run and earlier game versions.*automatically/)
  assert.match(player,/Splitstone 1\.3\.1.*Soccer Breaker: Rebound 1\.1\.1.*Lantern Isles 1\.4\.1.*Sustain 1\.3\.1/)
  assert.doesNotMatch([player,tests,read('tv/index.md'),guide].join('\n'),/3\.0\.2 preview/i)
  assert.match(read('docs/controls/index.md'),/Power Off TeleOS \| P on Home \| P on Home/)
  assert.match(read('open-source/index.md'),/Universal development preview.*3\.0\.2, build 98/)
  assert.match(player,/same date.*leave/)
  assert.match(read('tv/index.md'),/try to disconnect supported controllers.*Cancel/)
  assert.match(read('cartridge-spec/index.md'),/teleos-save-migration\.json.*#migration/)
  const example = guide.match(/teleos-save-migration\.json[\s\S]*?```json\n([^`]+)```/)
  assert.ok(example)
  assert.deepEqual(JSON.parse(example[1]), {version:1,slots:[
    {slot:1,keys:['counter.v1','counter.v1.backup'],maxBytes:4096,versions:{version:1}}
  ]})
})
