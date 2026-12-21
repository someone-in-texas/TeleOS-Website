import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { artwork, cached, cacheFile, limit, remote, verify } from '../src/game-gallery.mjs'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
mkdirSync('.work/gallery', {recursive:true})
for (const game of artwork) {
  if (cached(game)) continue
  const response = await fetch(remote(game), { redirect:'error', signal:AbortSignal.timeout(25_000) })
  if (!response.ok) throw new Error(game.name + ' artwork returned HTTP ' + response.status)
  const chunks = []
  let total = 0
  for await (const chunk of response.body) {
    total += chunk.length
    if (total > limit) throw new Error('Oversized artwork for ' + game.name)
    chunks.push(chunk)
  }
  writeFileSync(cacheFile(game), verify(game,Buffer.concat(chunks)), { flag:'wx' })
  console.log('Verified ' + game.name)
}
