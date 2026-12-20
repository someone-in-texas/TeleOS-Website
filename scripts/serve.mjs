import http from 'node:http'
import { createReadStream } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import { extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { linkHeader } from '../src/discovery.mjs'

const root = fileURLToPath(new URL('../dist/', import.meta.url))
const types = {
  '.html':'text/html; charset=utf-8', '.md':'text/markdown; charset=utf-8',
  '.txt':'text/plain; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css', '.woff2':'font/woff2', '.png':'image/png', '.svg':'image/svg+xml',
  '.jpg':'image/jpeg', '.webp':'image/webp', '.json':'application/json',
  '.zip':'application/zip', '.xml':'application/xml',
  '.vtt':'text/vtt; charset=utf-8', '.mp4':'video/mp4',
}

// Static web hosts serve byte ranges. Mirror that here so mobile playback
// and seeking don't require reading the whole movie into memory.
async function streamMovie(req, res, file) {
  const {size} = await stat(file)
  const headers = {'Content-Type':types['.mp4'], 'Accept-Ranges':'bytes'}
  let start = 0, end = size - 1
  const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range)
  if (match) {
    if (!match[1]) start = Math.max(0,size-Number(match[2]))
    else {
      start = Number(match[1])
      if (match[2]) end = Math.min(end,Number(match[2]))
    }
    if (start>end) {
      res.writeHead(416, {...headers,'Content-Range':'bytes */'+size})
      return res.end()
    }
    headers['Content-Range'] = `bytes ${start}-${end}/${size}`
  }
  res.writeHead(match ? 206 : 200, {...headers,'Content-Length':end-start+1})
  if (req.method==='HEAD') return res.end()
  const stream = createReadStream(file, {start,end})
  res.on('close',()=>stream.destroy())
  stream.on('error',error=>res.destroy(error))
  stream.pipe(res)
}

async function serveFile(req, res) {
  const reply = (code, file, data) => {
    if (/\.(html|md)$/.test(file)) {
      res.setHeader('Vary','Accept')
      res.setHeader('Link',linkHeader)
    }
    if (file.endsWith('.md')) res.setHeader('Content-Disposition','inline')
    res.writeHead(code, {'Content-Type':types[extname(file)] || 'application/octet-stream',
      'Content-Length':data.length, 'Cache-Control':'no-store'})
    res.end(req.method === 'HEAD' ? undefined : data)
  }
  try {
    const url = new URL(req.url,'http://localhost/')
    let pathname = decodeURIComponent(url.pathname)
    if (pathname === '/AGENTS.md') {
      res.writeHead(301,{Location:'/agents.md'+url.search})
      return res.end()
    }
    if (pathname.split('/').some(part => part.startsWith('.'))) throw Error('Invalid path')
    const file = resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''))
    if (!file.startsWith(root)) throw Error('Invalid path')
    if (file.endsWith('.mp4')) return await streamMovie(req,res,file)
    if (file.endsWith('/index.html') && /^text\/markdown(?:\s*;\s*q=1(?:\.0{0,3})?)?\s*(?:,|$)/i.test(req.headers.accept)) {
      const markdown = file === resolve(root,'agents/index.html') ? resolve(root,'agents.md') : file.slice(0,-4)+'md'
      try {
        return reply(200, markdown, await readFile(markdown))
      } catch (error) {
        if (error.code !== 'ENOENT') throw error
      }
    }
    try {
      reply(200, file, await readFile(file))
    } catch (error) {
      if (error.code !== 'EISDIR') throw error
      res.writeHead(301,{Location:'/'+url.pathname.replace(/^\/+/,'')+'/'+url.search})
      res.end()
    }
  } catch {
    const page = await readFile(resolve(root,'404.html')).catch(()=>Buffer.from('Run npm run build first.'))
    reply(404,'404.html',page)
  }
}

export async function preview(port = 0) {
  const server = http.createServer(serveFile)
  await new Promise((resolve, reject) => server.once('error', reject).listen(port, '127.0.0.1', resolve))
  return {server, url:`http://127.0.0.1:${server.address().port}/`}
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const {url} = await preview(Number(process.env.PORT || 4173))
  console.log(`TeleOS preview at ${url}`)
}
