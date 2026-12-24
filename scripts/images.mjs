// Turns the originals in /assets into the responsive AVIF + WebP files the site
// serves from /img, plus the manifest the pages read. Run `npm run images` after
// adding or replacing a photo, then commit the result. Photos that haven't changed
// are skipped, so a rerun takes a second.
//   assets/cutouts/x.png -> key "x"      (plates with the background removed)
//   assets/photos/x.jpg  -> key "p-x"    (ordinary photos)
import sharp from 'sharp'
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, parse } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'public/img')
mkdirSync(OUT, { recursive: true })

const SETS = [
  { dir: 'photos', pre: 'p-', widths: [480, 800, 1200], webp: 74, avif: 52 },
  { dir: 'cutouts', pre: '', widths: [360, 560, 800, 1200], webp: 80, avif: 56 },
]
const manifest = {}
const jobs = []
for (const set of SETS)
  for (const file of readdirSync(join(ROOT, 'assets', set.dir)).filter((f) => /\.(webp|png|jpe?g)$/.test(f)))
    jobs.push(async () => {
      const src = join(ROOT, 'assets', set.dir, file)
      const key = set.pre + parse(file).name
      const { width, height } = await sharp(src).metadata()
      const widths = set.widths.filter((w) => w < width * 0.95)
      if (width <= set.widths.at(-1) * 1.05) widths.push(width)
      for (const w of widths) {
        const done = join(OUT, `${key}-${w}.avif`)
        if (existsSync(done) && statSync(done).mtimeMs > statSync(src).mtimeMs) continue
        const base = sharp(src).resize({ width: w })
        await base.clone().webp({ quality: set.webp, effort: 6 }).toFile(join(OUT, `${key}-${w}.webp`))
        await base.clone().avif({ quality: set.avif, effort: 6 }).toFile(join(OUT, `${key}-${w}.avif`))
      }
      manifest[key] = { w: width, h: height, widths }
    })
// A few at a time keeps the laptop usable.
await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await jobs.shift()() }))
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
writeFileSync(join(ROOT, 'src/data/images.json'), JSON.stringify(sorted, null, 1) + '\n')
console.log(`${Object.keys(sorted).length} images written to public/img`)
