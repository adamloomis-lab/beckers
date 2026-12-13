import { Phone, MapPin, FileText } from 'lucide-react'
import { company, menuSections, menuPdf, menuHero } from '../data/site'
import PageHero from '../components/PageHero'
import Button from '../components/Button'

export default function Menu() {
  return (
    <>
      <PageHero
        slides={menuHero}
        eyebrow="Breakfast, lunch and dinner"
        title="Always Cooking. Always Worth It."
        subtitle="From sunrise pancakes to dinner steaks, our menu's built on the meals you grew up loving."
      >
        <Button href={menuPdf} variant="cream" external>
          <FileText size={15} /> View Full Menu (PDF)
        </Button>
        <Button href={company.phoneHref} variant="ghost">
          Call to Order
        </Button>
      </PageHero>

      {/* ---------- INTRO ---------- */}
      <section className="bg-paper pt-16 pb-10 md:pt-20">
        <div className="container-x">
          <p className="max-w-3xl text-body-lg text-ink-soft">
            At Becker&rsquo;s, the menu reads like a Sunday morning at Grandma&rsquo;s and a Friday
            night out, all under one roof. Stop in for breakfast at 7, lunch with the crew, or dinner
            with the family. We&rsquo;ll have a seat ready.
          </p>
        </div>
      </section>

      {/* ---------- CATEGORY NAV ---------- */}
      <nav
        aria-label="Menu sections"
        className="sticky top-20 z-30 border-y border-line bg-paper"
      >
        <div className="container-x flex flex-wrap items-center gap-x-7 gap-y-1 py-3">
          {menuSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="link-draw font-sans text-[16px] font-semibold text-ink"
            >
              {s.title}
            </a>
          ))}
        </div>
      </nav>

      {/* ---------- SECTIONS ---------- */}
      <div className="bg-paper pb-8">
        {menuSections.map((section, si) => (
          <section
            key={section.id}
            id={section.id}
            className={`scroll-mt-40 py-16 md:py-20 ${si % 2 === 1 ? 'bg-paper-2' : ''}`}
          >
            <div className="container-x">
              <div className="grid items-end gap-4 border-b-4 border-ink pb-6 md:grid-cols-12">
                <h2 className="font-display text-display-lg-mobile text-ink md:col-span-7 md:text-display-lg">
                  {section.title}
                </h2>
                <p className="text-body-lg text-ink-soft md:col-span-5 md:text-right">{section.tagline}</p>
              </div>

              <div className="mt-12 space-y-12">
                {section.groups.map((group) => (
                  <div key={group.title}>
                    <h3>
                      <span className="tent tent--lg" style={{ rotate: '-1.5deg' }}>{group.title}</span>
                    </h3>
                    {group.note && (
                      <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-ink-faint">
                        {group.note}
                      </p>
                    )}
                    {group.items.length > 0 && (
                      <ul className="mt-5 grid gap-x-12 gap-y-5 md:grid-cols-2">
                        {group.items.map((item) => (
                          <li key={item.name} className="border-b border-line/70 pb-4">
                            <div className="flex items-baseline justify-between gap-3">
                              <span className="font-display text-[21px] font-bold tracking-[-0.02em] text-ink">
                                {item.name}
                              </span>
                              {item.price && (
                                <span className="shrink-0 text-[17px] font-semibold tabular-nums text-brick">{item.price}</span>
                              )}
                            </div>
                            {item.desc && (
                              <p className="mt-1 text-[16px] leading-relaxed text-ink-soft">{item.desc}</p>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* ---------- CTA ---------- */}
      <section className="steel-panel py-20 md:py-28">
        <div className="container-x">
          <h2 className="font-display text-display-lg-mobile text-cream md:text-display-xl">Hungry yet?</h2>
          <p className="mt-5 max-w-xl text-body-lg text-cream-dim">
            Walk in or call ahead. Either way, we&rsquo;ll take care of you.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={company.phoneHref} variant="cream">
              <Phone size={15} /> Call {company.phone}
            </Button>
            <Button href={company.mapsDir} variant="ghost" external>
              <MapPin size={15} /> Get Directions
            </Button>
          </div>
          <p className="mt-6 text-[13px] text-cream-faint">
            Prices and items subject to change. The{' '}
            <a href={menuPdf} target="_blank" rel="noopener noreferrer" className="underline hover:text-cream">
              printed menu (PDF)
            </a>{' '}
            is the most current.
          </p>
        </div>
      </section>
    </>
  )
}
