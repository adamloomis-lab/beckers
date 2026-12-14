import type { ReactNode } from 'react'
import type { Photo } from '../data/site'
import HeroFlow from './HeroFlow'

// Page header for the inner pages: a flowing purple field (HeroFlow), the
// page name on a tent card, a big left-aligned title, and three real photos
// sitting on a shelf rail (shown small so they stay sharp).
// Children render below the subtitle (e.g. buttons).
export default function PageHero({
  slides,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  readonly slides: Photo[]
  readonly eyebrow: string
  readonly title: ReactNode
  readonly subtitle?: ReactNode
  readonly children?: ReactNode
}) {
  const shelf = slides.slice(0, 3)
  return (
    <section id="hero" className="hero-flow pt-20">
      <HeroFlow />
      <div className="container-x grid items-end gap-x-10 gap-y-12 pt-14 pb-28 md:pt-20 md:pb-36 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="rise rise-1">
            <span className="tent tent--chalk">{eyebrow}</span>
          </p>
          <h1 className="rise rise-2 mt-7 font-display text-display-lg-mobile text-cream md:text-display-lg">
            {title}
          </h1>
          {subtitle && <p className="rise rise-3 mt-6 max-w-xl text-body-lg text-cream">{subtitle}</p>}
          {children && <div className="rise rise-4 mt-9 flex flex-wrap gap-4">{children}</div>}
        </div>

        <div className="rise rise-3 lg:col-span-5">
          <div className="glass rounded-[6px] bg-steel/35 pt-3 shadow-[0_40px_70px_-36px_rgba(12,4,40,0.9)]">
            <ul className="grid grid-cols-3 gap-3 px-3">
              {shelf.map((s, i) => (
                <li key={s.src} className="overflow-hidden rounded-t-[4px] bg-card">
                  <img
                    src={s.src}
                    alt={s.alt}
                    width={480}
                    height={360}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className="aspect-[4/5] h-full w-full object-cover"
                  />
                </li>
              ))}
            </ul>
            <div className="rail" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
