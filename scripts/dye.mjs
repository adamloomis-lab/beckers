// Draws the purple tie-dye used behind the plates: the same dye as the crew's
// shirts, made from noise, not a stock texture. Run: node scripts/dye.mjs
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'img')
mkdirSync(OUT, { recursive: true })

const P = new Uint8Array(512)
{
  let s = 1601
  const p = Array.from({ length: 256 }, (_, i) => i)
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647
    const j = s % (i + 1)
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255]
}
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10)
const lerp = (a, b, t) => a + (b - a) * t
const grad = (h, x, y) => ((h & 1 ? -x : x) + (h & 2 ? -y : y)) * (h & 4 ? 1 : 0.7)
function noise(x, y) {
  const X = Math.floor(x), Y = Math.floor(y), xf = x - X, yf = y - Y
  const a = P[(X & 255) + P[Y & 255]], b = P[((X + 1) & 255) + P[Y & 255]]
  const c = P[(X & 255) + P[(Y + 1) & 255]], d = P[((X + 1) & 255) + P[(Y + 1) & 255]]
  const u = fade(xf), v = fade(yf)
  return lerp(lerp(grad(a, xf, yf), grad(b, xf - 1, yf), u), lerp(grad(c, xf, yf - 1), grad(d, xf - 1, yf - 1), u), v)
}
const fbm = (x, y, o = 4) => {
  let s = 0, a = 0.5
  for (let i = 0; i < o; i++) { s += a * noise(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; a *= 0.5 }
  return s
}
const clamp = (v) => Math.min(1, Math.max(0, v))
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const STOPS = [[0, [22, 9, 56]], [0.3, [46, 22, 112]], [0.5, [69, 38, 156]], [0.68, [104, 66, 190]], [0.84, [168, 138, 226]], [1, [240, 233, 252]]]
const ramp = (v) => {
  v = clamp(v)
  for (let i = 1; i < STOPS.length; i++) if (v <= STOPS[i][0]) {
    const [p, a] = STOPS[i - 1], [q, b] = STOPS[i], t = (v - p) / (q - p)
    return [0, 1, 2].map((k) => lerp(a[k], b[k], t))
  }
  return STOPS.at(-1)[1]
}
async function draw(name, w, h, fn, quality) {
  const px = Buffer.alloc(w * h * 3)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = ramp(fn(x, y)), i = (y * w + x) * 3
    px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]
  }
  const img = sharp(px, { raw: { width: w, height: h, channels: 3 } })
  await img.clone().avif({ quality, effort: 6 }).toFile(join(OUT, `${name}.avif`))
  await img.clone().webp({ quality: quality + 18, effort: 6 }).toFile(join(OUT, `${name}.webp`))
}

// Cotton: a fine weave that breaks the colour up, as it does on a real shirt.
const weave = (x, y) => (Math.sin(x * 1.9) * Math.sin(y * 1.9)) * 0.018 + noise(x * 0.33, y * 0.33) * 0.05

// The spiral: twisted cloth. Wide pie-slice bands of dye with feathered edges and blotches.
const N = 1300, ARMS = 8
const spiral = (x, y) => {
  const dx = (x - N / 2) / (N / 2), dy = (y - N / 2) / (N / 2)
  const r = Math.hypot(dx, dy) + 1e-4
  const th = Math.atan2(dy, dx) + 1.35 * Math.log(r + 0.16) + fbm(dx * 2.2 + 5, dy * 2.2, 2) * 0.34
  // Noise sampled on a circle, so the pattern has no seam where the angle wraps.
  const ring = (k, rr, o) => fbm(Math.cos(th) * k + 31, Math.sin(th) * k + rr, o)
  const feather = ring(11, r * 5, 3) * 0.75 + ring(34, r * 9, 3) * 0.6
  const wave = Math.cos(th * ARMS) + Math.cos(th * ARMS * 2 + 1.1) * 0.34 + feather * 1.5
  const blot = fbm(dx * 7 + 40, dy * 7, 5)
  const spots = smooth(0.1, 0.42, fbm(dx * 15 + 9, dy * 15 + 4, 4))
  let v = 0.4 + smooth(-0.9, 1.1, wave) * 0.52 + blot * 0.36 - spots * 0.16 + weave(x, y)
  // Bright where the plate sits, deep at the edge where the words sit.
  return v * lerp(1.08, 0.56, smooth(0.2, 0.82, r)) + smooth(0.34, 0, r) * 0.08
}
// The scrunch: cloth bunched in a fist, like the crew's shirts. Soft pale blotches.
const scrunch = (W) => (x, y) => {
  const u = x / 330, v = y / 330
  const wx = fbm(u * 0.9 + 3, v * 0.9, 3) * 1.1, wy = fbm(u * 0.9, v * 0.9 + 8, 3) * 1.1
  const pale = smooth(-0.02, 0.42, fbm(u * 1.5 + wx, v * 1.5 + wy, 5))
  const crease = smooth(0.62, 1, 1 - Math.abs(fbm(u * 1.1 + wy + 20, v * 1.1 + wx, 3)) * 3.4)
  const spots = smooth(0.08, 0.4, fbm(u * 5 + 9, v * 5 + 4, 4))
  return 0.4 + pale * 0.36 - crease * 0.1 - spots * 0.1 + fbm(u * 4, v * 4, 4) * 0.2 + weave(x, y)
}
// The base line: powdered chalk, thick in the middle, crumbling at the edges.
async function chalk() {
  const W = 40, H = 800, px = Buffer.alloc(W * H * 4)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const a = (y / H) * Math.PI * 2, cy = Math.cos(a) * 21, sy = Math.sin(a) * 21 // wraps, so it tiles
    const d = Math.abs(x - W / 2) / (W / 2), i = (y * W + x) * 4
    const grit = fbm(x * 0.42 + cy, sy + x * 0.05 + cy * 0.7, 4) * 1.5 + noise(x * 0.9 + cy * 5, sy * 5) * 0.7
    px[i] = 253; px[i + 1] = 252; px[i + 2] = 255
    px[i + 3] = Math.round(255 * smooth(0.12, 0.62, 1.12 - d * 1.15 + grit * 0.55) * 0.92)
  }
  await sharp(px, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 70, alphaQuality: 70 }).toFile(join(OUT, 'chalk.webp'))
}
await Promise.all([
  draw('dye-spiral', N, N, spiral, 52),
  draw('dye-scrunch', 1600, 900, scrunch(1600), 50),
  chalk(),
])
console.log('dye written')
