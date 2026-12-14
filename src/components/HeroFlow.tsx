// The moving purple field behind every page hero: slow currents of lighter
// and deeper purple, a few drifting ribbon lines, and a poured-glaze edge at
// the bottom that flows into the next section. Decorative only. All motion is
// CSS transforms, and it stops under reduced motion (see .hero-flow in
// index.css).

// One wave period is 720 units; each path spans two viewBox widths so a
// -50% translate loops without a seam.
const wave = (base: number, amp: number) => {
  let d = `M0 ${base}`
  for (let x = 0; x < 2880; x += 720) {
    d += ` C${x + 240} ${base + amp} ${x + 480} ${base - amp} ${x + 720} ${base}`
  }
  return d
}

const edgeFill = { paper: 'var(--color-paper)', ink: 'var(--color-steel)' } as const

export default function HeroFlow({ edge = 'paper' }: { readonly edge?: keyof typeof edgeFill }) {
  return (
    <div className="hero-flow__bg" aria-hidden="true">
      <span className="hero-flow__current hero-flow__current--a" />
      <span className="hero-flow__current hero-flow__current--b" />
      <span className="hero-flow__current hero-flow__current--c" />

      <svg className="hero-flow__ribbons" viewBox="0 0 2880 400" preserveAspectRatio="none">
        <path className="hero-flow__ribbon hero-flow__ribbon--1" d={wave(120, 70)} />
        <path className="hero-flow__ribbon hero-flow__ribbon--2" d={wave(210, 95)} />
        <path className="hero-flow__ribbon hero-flow__ribbon--3" d={wave(290, 55)} />
      </svg>

      <svg className="hero-flow__edge hero-flow__edge--back" viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d={`${wave(62, 46)} L2880 120 L0 120 Z`} fill="#b7a4f5" fillOpacity="0.35" />
      </svg>
      <svg className="hero-flow__edge hero-flow__edge--front" viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d={`${wave(78, 34)} L2880 121 L0 121 Z`} fill={edgeFill[edge]} />
      </svg>
    </div>
  )
}
