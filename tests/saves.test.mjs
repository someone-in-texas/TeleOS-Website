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
