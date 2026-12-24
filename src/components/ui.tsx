import type { CSSProperties, ReactNode } from 'react'
import images from '../data/images.json'
import icons from '../data/icons.json'

type Img = { w: number; h: number; widths: number[] }
const all = images as Record<string, Img>

// Responsive AVIF + WebP from the manifest. `sizes` is what the picture really takes up.
export function Pic({ src, alt, sizes, eager, className, lazySoon }: {
  src: string; alt: string; sizes: string; eager?: boolean; className?: string; lazySoon?: boolean
}) {
  const m = all[src]
  if (!m) throw new Error(`No image called ${src}`)
  const set = (ext: string) => m.widths.map((w) => `/img/${src}-${w}.${ext} ${w}w`).join(', ')
  const mid = m.widths[Math.min(1, m.widths.length - 1)]
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img src={`/img/${src}-${mid}.webp`} srcSet={set('webp')} sizes={sizes} alt={alt} width={m.w} height={m.h}
        decoding="async" loading={eager ? 'eager' : 'lazy'} {...(eager ? { fetchPriority: 'high' as const } : {})}
        {...(lazySoon ? { 'data-soon': '' } : {})} />
    </picture>
  )
}

export function Btn({ href, children, kind = 'chalk', ...rest }: {
  href: string; children: ReactNode; kind?: 'chalk' | 'line' | 'dye' | 'plain'; [k: string]: unknown
}) {
  return (
    <a className={`btn btn-${kind}`} href={href} {...rest}>
      <span>{children}</span>
    </a>
  )
}
export const Submit = ({ children }: { children: ReactNode }) => (
  <button className="btn btn-dye" type="submit"><span data-label>{children}</span></button>
)

/* Every photo here is cropped by its own frame somewhere. So the base does the
   cropping instead: its straight edges trim the sides and bottom, and whatever is
   tall spills out over the top. Scale, then shift right, then shift up, in percent. */
const FIT: Record<string, [number, number, number]> = {
  pancakes: [1.5, 7, 0], 'pork-chop': [1.36, -3, 0], 'strawberry-pie': [1.3, 0, 0],
  pasta: [1.36, 4, 0], quesadilla: [1.75, 6, 0], 'strawberry-cake': [1.26, 0, 0],
}
// Plain photos fill the base. This says which part of the photo to keep.
const KEEP: Record<string, string> = { 'p-bread-bowl': '100% 50%', 'p-french-toast': '50% 78%', 'p-raspberry-cocktail': '50% 62%', 'p-rib-plate': '36% 50%' }
export const Cut = ({ src, alt, sizes, ...rest }: { src: string; alt: string; sizes: string; eager?: boolean; lazySoon?: boolean }) => {
  const [s, x, y] = FIT[src] ?? [0, 0, 0]
  return (
    <div className={s ? 'cut' : 'cut full'} style={{ '--s': s, '--x': x, '--y': y, '--keep': KEEP[src] } as CSSProperties}>
      <div className="drift" data-drift><Pic src={src} alt={alt} sizes={sizes} {...rest} /></div>
    </div>
  )
}

// A base (square) or home plate (five sides), with a dish that slides in and stops on it.
export function Base({ shape = 'base', from = 'right', children, className = '' }: {
  shape?: 'base' | 'home'; from?: 'left' | 'right'; children: ReactNode; className?: string
}) {
  return (
    <div className={`bag bag-${shape} ${className}`} data-base>
      <div className="burst" aria-hidden="true" />
      <div className="bag-top" aria-hidden="true"><i /></div>
      <div className="scuff" data-from={from} aria-hidden="true" />
      <div className="dish" data-slide={from}>{children}</div>
    </div>
  )
}

export const Icon = ({ id }: { id: string }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d={(icons as Record<string, string>)[id]} /></svg>
)

export const Quote = ({ r, className = '' }: { r: { name: string; text: string }; className?: string }) => (
  <blockquote className={`quote ${className}`}>
    <p>“{r.text}”</p>
    <footer>{r.name}, on Google</footer>
  </blockquote>
)

// Menu lines used on the home page: name, dots, price.
export const Lines = ({ items }: { items: [string, string][] }) => (
  <ul className="lines">
    {items.map(([n, p]) => <li key={n}><span>{n}</span><i aria-hidden="true" /><b>{p}</b></li>)}
  </ul>
)

/* A muffin seen from above, in the shirt colors. The paper is folded, the top tells you the flavor. */
export function Muffin({ id }: { id: string }) {
  const D = '#2b1466', B = '#45269c', L = '#b9a0ec', W = '#fbf9ff', K = '#120a24', M = '#7d57cf'
  const dots = (pts: number[][], r: number, f: string) => pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} fill={f} />)
  const nuts = (pts: number[][], f: string) => pts.map(([x, y, a], i) => <rect key={i} x={x - 4} y={y - 2.5} width="8" height="5" rx="2" fill={f} transform={`rotate(${a} ${x} ${y})`} />)
  const swirl = (c1: string, c2: string) => (
    <>
      <circle cx="50" cy="50" r="27" fill={c1} />
      <path d="M50 30c12 0 20 8 20 19s-8 18-19 18-17-7-17-16 6-14 15-14 12 6 12 12-5 9-10 9-7-3-7-7" fill="none" stroke={c2} strokeWidth="3.4" strokeLinecap="round" />
    </>
  )
  const top: Record<string, ReactNode> = {
    blueberry: <>{dots([[40, 38], [58, 34], [66, 50], [50, 52], [36, 56], [60, 66], [45, 68]], 5.4, D)}{dots([[38.5, 36.5], [56.5, 32.5], [64.5, 48.5], [48.5, 50.5], [34.5, 54.5], [58.5, 64.5], [43.5, 66.5]], 1.5, L)}</>,
    'double-chocolate': <><circle cx="50" cy="50" r="34" fill={K} />{nuts([[38, 38, 20], [56, 34, -30], [66, 50, 60], [50, 52, 10], [36, 58, -50], [60, 66, 25], [44, 70, 80]], M)}</>,
    'apple-cinnamon': <>{nuts([[40, 40, 45], [60, 38, -20], [64, 58, 70], [44, 62, 10], [52, 50, -50]], W)}{dots([[48, 32], [34, 50], [68, 47], [55, 70], [38, 70], [56, 58], [47, 44]], 1.8, B)}</>,
    'banana-nut': <>{[[42, 40], [62, 47], [45, 63]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="8.5" fill={W} stroke={M} strokeWidth="1.6" /><path d={`M${x} ${y - 4}v2.4M${x - 3.4} ${y + 2}l2-1.2M${x + 3.4} ${y + 2}l-2-1.2`} stroke={B} strokeWidth="1.8" strokeLinecap="round" /></g>)}{nuts([[58, 32, 30], [32, 52, -40], [62, 64, 15], [52, 53, 80]], D)}</>,
    'boston-cream': <>{swirl(K, M)}<circle cx="50" cy="50" r="7" fill={W} /></>,
    'black-forest': <><circle cx="50" cy="50" r="34" fill={K} />{swirl(W, L)}<circle cx="50" cy="49" r="7" fill={B} /><circle cx="48" cy="47" r="2" fill={W} /></>,
    'cranberry-orange-nut': <>{dots([[40, 38], [62, 40], [52, 54], [38, 62], [64, 62]], 4.6, B)}<path d="M50 30a16 16 0 0 1 14 8M34 46a18 18 0 0 0 4 12" stroke={W} strokeWidth="3.2" fill="none" strokeLinecap="round" />{nuts([[52, 42, 30], [46, 68, -20], [66, 52, 70]], D)}</>,
    'chocolate-peanut-butter': <><circle cx="50" cy="50" r="34" fill={K} /><path d="M28 40l44-8M24 50l52-9M26 60l50-9M32 69l40-7" stroke={L} strokeWidth="3.6" strokeLinecap="round" /></>,
    'morning-glory': <>{nuts([[38, 38, 20], [54, 34, -30], [66, 46, 60], [48, 48, 10], [36, 58, -50], [60, 62, 25], [46, 68, 80]], B)}{nuts([[46, 38, 60], [62, 54, 0], [52, 58, -40], [40, 48, 30], [56, 44, 80]], W)}</>,
  }
  return (
    <svg className="muffin" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path d="M50 5 63 11l13-2 5 12 11 7-1 13 6 11-8 10-1 13-13 4-8 10-13-4-12 5-10-8-13-1-3-13-10-9 5-12-3-13 10-8 4-13 13-1Z" fill={W} />
      <path d="M50 5v14M76 9 68 21M92 28 79 35M97 52 83 53M88 75 77 68M67 89 62 78M42 90l3-11M19 81l9-10M6 59l12-3M8 34l13 6M24 13l8 12" stroke={L} strokeWidth="1.8" />
      <circle cx="50" cy="51" r="36" fill={M} /><circle cx="50" cy="49.5" r="34" fill={L} />
      {top[id]}
    </svg>
  )
}

/* The crew's shirt, drawn from the real one: purple spiral dye, logo on the chest. */
export const Shirt = () => (
  <svg className="shirt" viewBox="0 0 640 640" role="img" aria-label="A purple tie-dye Becker’s crew shirt">
    <defs>
      <clipPath id="tee"><path d="M214 40c28 34 184 34 212 0l92 34c22 9 38 24 50 48l58 118c5 11 1 21-9 26l-88 42c-10 5-19 1-23-9l-18-40c-7 58-6 226 5 326 1 12-5 20-17 21-104 12-208 12-312 0-12-1-18-9-17-21 11-100 12-268 5-326l-18 40c-4 10-13 14-23 9l-88-42c-10-5-14-15-9-26l58-118c12-24 28-39 50-48Z" /></clipPath>
      <linearGradient id="fold" x1="0" x2="1"><stop offset="0" stopColor="#0b0614" stopOpacity=".5" /><stop offset=".22" stopColor="#0b0614" stopOpacity="0" /><stop offset=".8" stopColor="#0b0614" stopOpacity="0" /><stop offset="1" stopColor="#0b0614" stopOpacity=".5" /></linearGradient>
    </defs>
    <g clipPath="url(#tee)">
      <image className="shirt-dye" href="/img/dye-spiral.webp" x="-180" y="-200" width="1000" height="1000" />
      <rect width="640" height="640" fill="url(#fold)" opacity=".75" />
      <path d="M214 40c28 40 184 40 212 0l14 6c-26 58-214 58-240 0Z" fill="#2b1466" />
      <path d="M200 46c26 58 214 58 240 0" fill="none" stroke="#0b0614" strokeOpacity=".4" strokeWidth="3" />
    </g>
    <image href="/logo.svg" x="182" y="176" width="276" height="137" />
  </svg>
)

/* Forty seats, one little plate each. Pick a head count and it goes into the form below. */
export const Seats = ({ max = 40, start = 24 }: { max?: number; start?: number }) => (
  <div className="seats" data-seats>
    <div className="seat-grid" aria-hidden="true">
      {Array.from({ length: max }, (_, i) => <i key={i} className="on" style={{ '--n': i } as CSSProperties} />)}
    </div>
    <p className="seat-count"><b data-seat-n>{max}</b> <span data-seat-words>seats, all yours</span></p>
    <label data-js><span>How many are coming?</span><input type="range" min="2" max={max} defaultValue={start} data-seat-range /></label>
  </div>
)
