// Pre-generates the "Listen to this page" narration audio in Adam's
// ElevenLabs voice by driving a real puppeteer render of each prerendered
// page, then extracting the exact same chunks the browser player would.
//
// Key-free path (default): posts each expanded chunk to the deployed
// /api/tts (which holds ELEVENLABS_API_KEY server-side).
//   NARRATE_ENDPOINT="https://beckers-ashtabula.netlify.app/api/tts" node scripts/narrate.mjs
//
// Direct-key path: set ELEVENLABS_API_KEY to hit ElevenLabs directly.
// Cost control: audio is named by the sha1 of the EXPANDED text and
// manifest.json tracks which files exist; only new/edited chunks bill.

import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer'

import { expandForSpeech, chunkForSpeech } from '../shared/speech.mjs'
import { collectSections } from '../shared/narrationDom.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const DIST = join(ROOT, 'dist')
const OUT = join(ROOT, 'public', 'audio', 'narration')
const MANIFEST = join(OUT, 'manifest.json')

const VOICE_ID = 'XAc0FruUymIjvICmNYkM'
const MODEL_ID = 'eleven_turbo_v2_5'

const key = process.env.ELEVENLABS_API_KEY
const endpoint = process.env.NARRATE_ENDPOINT
if (!key && !endpoint) {
  console.error(
    'Set NARRATE_ENDPOINT (preferred, no key on this machine) or ELEVENLABS_API_KEY.\n' +
      '  NARRATE_ENDPOINT="https://<site>/api/tts" node scripts/narrate.mjs',
  )
  process.exit(1)
}

// Routes to narrate: every page people read, minus the policy and town pages.
const ROUTES = ['/', '/menu/', '/bakery/', '/catering/', '/private-room/', '/our-story/', '/careers/', '/contact/']

const slugFor = (path) => (path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '-'))
const hash = (spoken) => createHash('sha1').update(spoken).digest('hex').slice(0, 12)

// Load prerendered HTML from dist for a route.
function htmlFor(route) {
  const p = route === '/' ? join(DIST, 'index.html') : join(DIST, route.replace(/^\//, ''), 'index.html')
  return existsSync(p) ? readFileSync(p, 'utf8') : null
}

let manifest = {}
if (existsSync(MANIFEST)) {
  try { manifest = JSON.parse(readFileSync(MANIFEST, 'utf8')) } catch { manifest = {} }
}

let generated = 0
let skipped = 0
let chars = 0
const usedHashes = new Set() // slug/hash we referenced this run

console.log('Launching headless Chrome...')
const browser = await puppeteer.launch({ headless: 'new' })

for (const route of ROUTES) {
  const slug = slugFor(route)
  const dir = join(OUT, slug)
  mkdirSync(dir, { recursive: true })

  const html = htmlFor(route)
  if (!html) {
    console.warn(`no prerendered html for ${route} — skipping`)
    continue
  }

  const page = await browser.newPage()
  await page.setRequestInterception(true)
  // Analytics scripts hang headless Chrome (defer + never-loads blocks DOMContentLoaded).
  page.on('request', (req) => {
    const u = req.url()
    if (/simplyvisible\.online|clarity\.ms|metricool|google-analytics|googletagmanager/.test(u)) {
      req.abort()
    } else req.continue()
  })
  await page.setContent(html, { waitUntil: 'domcontentloaded' })
  // Wait for the app to hydrate + sections to exist.
  try {
    await page.waitForSelector('main section', { timeout: 12000 })
  } catch {
    console.warn(`${route}: no <main section> after 12s`)
  }
  // Mutation-quiet: wait until 900ms passes with no DOM changes, or 12s cap.
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let t = setTimeout(resolve, 900)
      const cap = setTimeout(() => { obs.disconnect(); resolve() }, 12000)
      const obs = new MutationObserver(() => {
        clearTimeout(t)
        t = setTimeout(() => { obs.disconnect(); clearTimeout(cap); resolve() }, 900)
      })
      obs.observe(document.querySelector('main') || document.body, { subtree: true, childList: true, characterData: true })
    })
  })

  // Run the SAME extraction the player uses.
  const sections = await page.evaluate(
    // eslint-disable-next-line no-new-func
    new Function(`return (${collectSections.toString()})({ forGeneration: true })`),
  )
  await page.close()

  console.log(`\n== ${route} — ${sections.length} sections ==`)
  for (const s of sections) {
    const parts = chunkForSpeech(s.text, 760)
    for (const raw of parts) {
      const spoken = expandForSpeech(raw)
      if (spoken.length > 800) {
        console.error(`FAIL: ${route} "${s.title}" chunk expanded to ${spoken.length} chars (>800). Split the source copy.`)
        process.exit(1)
      }
      const h = hash(spoken)
      const id = `${slug}/${h}`
      usedHashes.add(id)
      const file = join(dir, `${h}.mp3`)
      if (manifest[id] && existsSync(file)) {
        skipped += 1
        continue
      }
      process.stdout.write(`generating ${id} (${spoken.length} spoken chars)... `)
      const res = endpoint
        ? await fetch(endpoint, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ text: raw }), // endpoint expands too; hash of expanded is stable
          })
        : await fetch(
            `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`,
            {
              method: 'POST',
              headers: { 'xi-api-key': key, 'content-type': 'application/json' },
              body: JSON.stringify({
                text: spoken,
                model_id: MODEL_ID,
                voice_settings: { stability: 0.5, similarity_boost: 0.75 },
              }),
            },
          )
      if (!res.ok) {
        console.error(`FAILED (${res.status}): ${await res.text().catch(() => '')}`)
        process.exit(1)
      }
      writeFileSync(file, Buffer.from(await res.arrayBuffer()))
      manifest[id] = h
      writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2))
      generated += 1
      chars += spoken.length
      console.log('done')
    }
  }
}

await browser.close()

// Prune orphans: files + manifest keys that this run did not reference.
let pruned = 0
for (const id of Object.keys(manifest)) {
  if (!usedHashes.has(id)) {
    delete manifest[id]
    const [slug, h] = id.split('/')
    const f = join(OUT, slug, `${h}.mp3`)
    if (existsSync(f)) { rmSync(f); pruned += 1 }
  }
}
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2))
// Silence lint for imported-but-not-used helpers on some paths.
void pathToFileURL
void readdirSync

console.log(
  `\nNarration audio complete: ${generated} generated (${chars.toLocaleString()} chars billed), ${skipped} unchanged, ${pruned} pruned.`,
)
