import Button from '../components/Button'
import HeroFlow from '../components/HeroFlow'

// 404: an empty tray in the case, with its card still standing.
export default function NotFound() {
  return (
    <section className="hero-flow flex min-h-[86vh] items-center pt-20">
      <HeroFlow />
      <div className="container-x grid w-full items-center gap-x-12 gap-y-12 pt-16 pb-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-sans text-[16px] font-semibold text-brick-light">Page not found (404)</p>
          <h1 className="mt-4 font-display text-display-lg-mobile text-cream md:text-display-xl">
            This tray is empty.
          </h1>
          <p className="mt-6 max-w-md text-body-lg text-cream">
            The page you were looking for isn&rsquo;t in the case. The rest of the shelves are full.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/" variant="cream">
              Back home
            </Button>
            <Button href="/menu" variant="ghost">
              See the menu
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5" aria-hidden="true">
          <div className="glass px-3">
            <div className="relative aspect-[4/3] rounded-t-[4px] bg-card">
              <span className="absolute inset-4 rounded-[3px] border-2 border-dashed border-line-dark" />
              <span className="tent tent--lg absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap" style={{ rotate: '-3deg' }}>
                Sold out
              </span>
            </div>
          </div>
          <div className="rail" />
        </div>
      </div>
    </section>
  )
}
