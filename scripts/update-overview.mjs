// Refresh the website's own copy of the film, independently of routine builds.
// This is the only step that needs network access, ffmpeg and ffprobe.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { repo } from '../src/catalog.mjs'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const run = (cmd,args) => execFileSync(cmd,args,{encoding:'utf8',stdio:['ignore','pipe','inherit']})
const ref = process.argv[2] || run('git',['ls-remote',repo+'.git','refs/heads/main']).split(/\s+/)[0]
if (!/^[a-f0-9]{40}$/.test(ref)) throw Error('Expected a full TeleOS for Mac commit hash.')
const raw = `https://raw.githubusercontent.com/${new URL(repo).pathname.slice(1)}/${ref}`
const get = (url,output) => run('curl',['--disable','-fsSL','--proto','=https','--retry','2','--max-time','180',url,...(output ? ['-o',output] : [])])
const readme = get(raw+'/README.md')
const link = [...readme.matchAll(/\]\((https:\/\/[^)\s]+\.mp4)\)/gi)]
  .map(m=>m[1]).find(url=>url.startsWith(repo+'/releases/download/'))
if (!link) throw Error('The README no longer links to a GitHub release MP4. Check the new source.')
const tag = link.split('/').at(-2)
const release = JSON.parse(get(`https://api.github.com/repos${new URL(repo).pathname}/releases/tags/${tag}`))
const asset = release.assets.find(item=>item.browser_download_url===link)
if (!asset?.digest?.startsWith('sha256:')) throw Error('Missing verified release asset.')
const captions = get(raw+'/docs/overview/TeleOS.en.vtt')
const transcript = get(raw+'/docs/overview/Transcript.md')
const title = /^# (?:TeleOS · )?(.+)$/m.exec(transcript)?.[1]
if (!title || !captions.startsWith('WEBVTT') || !transcript.includes('## Transcript')) throw Error('Check the transcript and captions.')

mkdirSync('.work',{recursive:true})
const staging = mkdtempSync('.work/film-')
try {
  const input = process.argv[3] || staging+'/source.mp4'
  if (!process.argv[3]) get(link,input)
  const checksum = 'sha256:'+createHash('sha256').update(readFileSync(input)).digest('hex')
  if (asset.digest !== checksum) throw Error('The source does not match the release asset.')
  const probe = file => JSON.parse(run('ffprobe',['-v','error','-of','json','-show_chapters','-show_streams','-show_format',file]))
  const source = probe(input)
  const seconds = Number(source.format.duration)
  const cues = [...captions.matchAll(/--> (\d+):(\d+):([\d.]+)/g)]
  if (!Number.isFinite(seconds) || seconds <= 0 || !cues.length ||
      cues.some(([,h,m,s]) => Number(h)*3600+Number(m)*60+Number(s)>seconds+.1)) {
    throw Error('The captions and film length disagree.')
  }
  const chapters = (source.chapters || []).map(chapter=>({
    title:chapter.tags?.title, start:Number(chapter.start_time),
  })).filter(c=>c.title && c.start>=0 && c.start<seconds)

  console.log(`Preparing “${title}” from ${tag}, ${seconds}s.`)
  const output = staging+'/overview.mp4'
  // Extract only picture and sound. Use the upstream WebVTT track and chapter
  // metadata separately, so players never offer the same captions twice.
  run('ffmpeg',['-hide_banner','-v','warning','-nostdin','-i',input,
    '-map','0:v:0','-map','0:a:0','-map_metadata','-1','-map_chapters','-1',
    '-c:v','libx264','-pix_fmt','yuv420p','-preset','slow','-threads','4','-crf','23',
    '-maxrate','3400k','-bufsize','6800k','-g','90','-vf',"scale='min(1920,iw)':-2",
    '-c:a','aac','-b:a','144k','-movflags','+faststart',output])
  const encoded = probe(output)
  const {width,height} = encoded.streams.find(s=>s.codec_type==='video')
  const duration = Number(encoded.format.duration)
  if (Math.abs(duration-seconds)>.1 || !encoded.streams.some(s=>s.codec_type==='audio')) throw Error('Incomplete video conversion.')
  run('ffmpeg',['-hide_banner','-v','error','-nostdin','-ss',String(seconds*.02),
    '-i',input,'-frames:v','1','-vf',"scale='min(1280,iw)':-2",'-q:v','3',staging+'/poster.jpg'])
  const metadata = {
    title, edition:transcript.match(/film shows TeleOS \*\*([\d.]+)\*\*/)?.[1] || tag.replace(/^v/,''),
    source:link, checksum, ref, uploadDate:asset.created_at, width, height, duration, chapters,
  }
  writeFileSync(staging+'/overview.en.vtt',captions)
  writeFileSync(staging+'/transcript.md',transcript)
  writeFileSync(staging+'/overview.json',JSON.stringify(metadata,null,2)+'\n')
  mkdirSync('media',{recursive:true})
  for (const file of ['overview.mp4','poster.jpg','overview.en.vtt','transcript.md','overview.json']) {
    cpSync(staging+'/'+file,'media/'+file)
  }
  console.log('Updated movie, poster, chapters, captions and transcript. Run npm test and preview /overview/.')
} finally {
  rmSync(staging,{recursive:true,force:true})
}
