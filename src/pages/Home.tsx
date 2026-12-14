import { Link } from 'wouter'
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react'
import {
  company,
  reviews,
  ratingSummary,
  muffinFlavors,
  homeIndex,
  plateWall,
} from '../data/site'
import Button from '../components/Button'
import HoursList from '../components/HoursList'
import VisitStrip from '../components/VisitStrip'
import Case from '../components/Case'
import HeroFlow from '../components/HeroFlow'
import { useOpenStatus } from '../hooks/useOpenStatus'

// Hand-placed tilt for the tent cards on the flavour shelf.
const tilt = [-2, 1.5, -1, 2.5, -1.5, 1, -2.5, 1.5, -1]

// Plate wall: where each photo hangs on the 12-column grid (desktop).
const wallSpans = [
  'md:col-span-5',
  'md:col-span-4',
  'md:col-span-3',
  'md:col-span-3 md:col-start-2',
  'md:col-span-4',
  'md:col-span-4',
]

export default function Home() {
  const status = useOpenStatus()
  const [lead, ...rest] = [reviews[5], ...reviews.slice(0, 5)]

  return (
    <>
      {/* ---------- HERO: THE CASE ---------- */}
      <section id="hero" className="hero-flow pt-20">
        <HeroFlow edge="ink" />
        <div className="container-x grid items-center gap-x-12 gap-y-12 pt-10 pb-28 md:pt-16 md:pb-36 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p
              className="rise rise-1 flex min-h-7 flex-wrap pr-14 lg:pr-0 items-center gap-x-3 gap-y-1 font-sans text-[16px] font-semibold text-cream"
              aria-live="polite"
              data-narrate-skip
            >
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-full ${status && !status.open ? 'bg-cream/45' : 'bg-brick-light'}`}
              />
              {status ? status.line : 'Open seven days from 7 am'}
              {status?.meal && <span className="text-brick-light">{status.meal}</span>}
            </p>
            <h1 className="mt-5 -ml-[0.04em] font-display text-display-xl text-cream">
              Real food.
              <br />
              Real people.
              <br />
              Real <span className="text-brick-light">Ashtabula.</span>
            </h1>
            <p className="rise rise-3 mt-7 max-w-md text-body-lg text-cream">
              Three meals a day, seven days a week. Homestyle cooking and big portions since{' '}
              {company.established}.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3">
              <Button href="/menu" variant="cream">
                See the menu <ArrowRight size={18} aria-hidden="true" />
              </Button>
              <Button href={company.phoneHref} variant="ghost">
                <Phone size={17} aria-hidden="true" /> Call ahead
              </Button>
            </div>
          </div>

          <div className="rise rise-3 lg:col-span-6">
            <Case />
          </div>
        </div>
      </section>

      {/* ---------- THE RAIL: WHERE / CALL / TODAY ---------- */}
      <VisitStrip />

      {/* ---------- THE MUFFIN SHELF ---------- */}
      <section className="bg-paper py-20 md:py-32">
        <div className="container-x grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
          <figure className="reveal glass rounded-[6px] lg:col-span-5">
            <img
              src="/images/bakery-case.jpg"
              alt="The bakery case at Becker's, full of mammoth muffins behind hand-lettered cards"
              width={1080}
              height={1440}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>

          <div className="lg:col-span-7">
            <div className="reveal from-right">
              <h2 className="font-display text-display-lg-mobile text-ink md:text-display-lg">
                The mammoth muffin shelf.
              </h2>
              <p className="mt-6 max-w-xl text-body-lg text-ink-soft">
                Baked in-house every day and sitting in the case by the door. Take one with breakfast
                or grab a few for the road. Ask what came out of the oven this morning.
              </p>
            </div>

            <ul className="reveal-group mt-10 flex flex-wrap gap-x-3 gap-y-4" aria-label="Muffin flavours">
              {muffinFlavors.map((f, i) => (
                <li key={f}>
                  <span className="tent tent--lg" style={{ rotate: `${tilt[i % tilt.length]}deg` }}>
                    {f}
                  </span>
                </li>
              ))}
              <li>
                <span className="tent tent--lg tent--red" style={{ rotate: '2deg' }}>
                  Buy 3, get 3 free
                </span>
              </li>
            </ul>

            <div className="reveal from-right mt-10">
              <Button href="/menu#bakery-bar" variant="outline">
                See the bakery and bar <ArrowRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- EVERYTHING ON THE CARD (index rows) ---------- */}
      <section className="border-t border-line bg-paper pb-20 md:pb-28">
        <div className="container-x">
          <h2 className="sr-only">Everything at Becker&rsquo;s</h2>
          <ul>
            {homeIndex.map((row) => (
              <li key={row.title} className="border-b border-line">
                <Link
                  href={row.href}
                  className="tray-row grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 md:grid-cols-12 md:py-8"
                >
                  <span className="font-display text-[2.1rem] font-extrabold leading-none tracking-[-0.04em] md:col-span-5 md:text-[clamp(2.5rem,1rem+3.4vw,4.25rem)]">
                    {row.title}
                  </span>
                  <span className="tray-row__sub col-start-1 row-start-2 text-[17px] md:col-span-4 md:col-start-6 md:row-start-1 md:text-body-md">
                    {row.sub}
                  </span>
                  <span className="relative hidden h-0 md:col-span-2 md:col-start-10 md:block" aria-hidden="true">
                    <img
                      src={row.img}
                      alt=""
                      width={320}
                      height={240}
                      loading="lazy"
                      className="tray-row__img absolute left-0 top-1/2 aspect-[4/3] w-44 -translate-y-1/2 rounded-[4px] border-4 border-cream object-cover shadow-[0_18px_30px_-14px_rgba(0,0,0,0.6)]"
                    />
                  </span>
                  <span className="row-span-2 row-start-1 justify-self-end md:col-start-12 md:row-span-1">
                    <ArrowRight className="tray-row__arrow" size={28} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- THE PLATE WALL ---------- */}
      <section className="bg-paper-2 py-20 md:py-28">
        <div className="container-x">
          <div className="reveal grid items-end gap-6 md:grid-cols-12">
            <h2 className="font-display text-display-lg-mobile text-ink md:col-span-7 md:text-display-lg">
              Big portions, off the line.
            </h2>
            <p className="text-body-lg text-ink-soft md:col-span-5">
              Real plates from our kitchen, the way they land on the table.
            </p>
          </div>

          <ul className="snap-row reveal-group mt-12 md:grid md:grid-cols-12 md:gap-x-5 md:gap-y-12 md:overflow-visible md:pb-0">
            {plateWall.slice(0, 6).map((p, i) => (
              <li key={p.src} className={wallSpans[i]}>
                <figure className="tips relative">
                  <span className="block overflow-hidden rounded-[6px]">
                    <img
                      src={p.src}
                      alt={p.alt}
                      width={640}
                      height={480}
                      loading="lazy"
                      className="tray-photo aspect-[4/3] w-full object-cover"
                    />
                  </span>
                  <figcaption
                    className="tent absolute -bottom-3 left-4"
                    style={{ rotate: `${tilt[(i + 2) % tilt.length]}deg` }}
                  >
                    {p.label}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <div className="reveal mt-14">
            <Button href="/menu" variant="ink">
              See the full menu <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- EVENTS + PRIVATE ROOM (the purple room) ---------- */}
      <section className="bg-breakroom text-cream">
        <div className="container-x grid items-stretch gap-x-12 gap-y-10 py-20 md:py-28 lg:grid-cols-12">
          <div className="reveal flex flex-col justify-center lg:col-span-5">
            <h2 className="font-display text-display-lg-mobile md:text-display-lg">
              More than just dinner.
            </h2>
            <p className="mt-6 text-body-lg text-cream/85">
              From our crowd-favorite Murder Mystery dinner theater to private celebrations,
              there&rsquo;s always something happening. Follow along on Facebook for what&rsquo;s
              coming up next.
            </p>
            <h3 className="mt-10 font-display text-headline-md">Got something to celebrate?</h3>
            <p className="mt-3 text-body-md text-cream/85">
              Our private room is built for birthdays, showers, work lunches, and everything in
              between.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="cream">
                Reserve the room <ArrowRight size={18} aria-hidden="true" />
              </Button>
              <Button href={company.social.facebook} variant="ghost" external>
                Events on Facebook <ArrowUpRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="reveal from-right grid grid-cols-5 gap-4 lg:col-span-7">
            <figure className="relative col-span-3">
            <img
              src="/images/drinks.jpg"
              alt="Chocolate-dipped party treats wrapped on sticks at Becker's"
              width={1280}
              height={960}
              loading="lazy"
              className="h-full min-h-[320px] w-full rounded-[6px] object-cover"
            />
              <figcaption className="tent tent--chalk absolute -bottom-3 left-4" style={{ rotate: '-2deg' }}>
                Party treats
              </figcaption>
            </figure>
            <figure className="relative col-span-2 mt-12">
            <img
              src="/images/catering-roast.jpg"
              alt="A carved roast for a celebration spread"
              width={1280}
              height={960}
              loading="lazy"
              className="h-full min-h-[280px] w-full rounded-[6px] object-cover"
            />
              <figcaption className="tent tent--chalk absolute -bottom-3 left-4" style={{ rotate: '1.5deg' }}>
                Carved roast
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---------- WHAT FOLKS SAY (one large quote) ---------- */}
      <section className="bg-paper py-20 md:py-32">
        <div className="container-x">
          <h2 className="reveal font-sans text-[17px] font-semibold text-brick">
            Rated {ratingSummary.value} from {ratingSummary.count}+ reviews on Google
          </h2>
          <figure className="reveal mt-6 max-w-5xl">
            <blockquote className="font-display text-[clamp(2rem,1.1rem+3.6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.04em] text-ink [hanging-punctuation:first] [text-indent:-0.42em]">
              &ldquo;{lead.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-3 font-sans text-[17px] font-semibold text-ink">
              <span className="h-1 w-10 bg-brick" aria-hidden="true" />
              {lead.name}
            </figcaption>
          </figure>

          <ul className="reveal-group mt-16 grid gap-x-10 gap-y-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((r) => (
              <li key={r.name}>
                <figure>
                  <blockquote className="text-body-md text-ink-soft">&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption className="mt-4">
                    <span className="tent tent--sm" style={{ rotate: '-1.5deg' }}>{r.name}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- COME SEE US (finale) ---------- */}
      <section className="steel-panel py-20 md:py-28">
        <div className="container-x grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="reveal lg:col-span-7">
            <p className="text-body-lg text-cream-dim">A seat is ready at</p>
            <h2 className="mt-3 font-display text-display-lg-mobile text-cream md:text-display-xl">
              <a
                href={company.mapsDir}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline"
              >
                <span className="link-draw">1601 West Prospect Road</span>
              </a>
            </h2>
            <p className="mt-6 max-w-lg text-body-lg text-cream-dim">
              Sunrise breakfast, a working lunch, or dinner with the family. Plenty of parking right
              out front.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={company.mapsDir} variant="cream" external>
                Get directions <ArrowUpRight size={18} aria-hidden="true" />
              </Button>
              <Button href={company.phoneHref} variant="ghost">
                <Phone size={17} aria-hidden="true" /> {company.phone}
              </Button>
            </div>
          </div>

          <div className="reveal from-right surface-card p-6 md:p-8 lg:col-span-5">
            <h3 className="font-display text-headline-md text-ink">Hours</h3>
            <HoursList className="mt-4 -mx-2 !text-[16px]" />
            <p className="mt-4 px-1 text-[15px] text-ink-faint">
              Breakfast, lunch and dinner served every day.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
