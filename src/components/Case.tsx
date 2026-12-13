import { Link } from 'wouter'
import { caseItems } from '../data/site'

// The signature of the site: the bakery case by the door. Six real plates on
// stainless shelves, each behind its black tent card, under glass with a slow
// reflection. Every tray links to its part of the menu.
export default function Case() {
  return (
    <div className="relative">
      <div
        className="glass rounded-t-[36px] rounded-b-[6px] border-[10px] border-b-[18px] border-[#d5d1c9] bg-steel-2 shadow-[0_40px_70px_-40px_rgba(23,20,26,0.7)]"
      >
        <ul className="grid grid-cols-2 sm:grid-cols-3">
          {caseItems.map((item, i) => (
            <li key={item.src} className="flex flex-col">
              <Link
                href={item.href}
                className="tips group relative flex flex-1 flex-col px-2.5 pt-5 sm:px-3 sm:pt-6"
              >
                <span className="block overflow-hidden rounded-t-[4px] bg-card">
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={480}
                    height={360}
                    loading="lazy"
                    className="tray-photo aspect-[4/3] w-full object-cover"
                  />
                </span>
                <span
                  className="tent tent--sm absolute bottom-1.5 left-1/2 max-w-[92%] -translate-x-1/2 whitespace-nowrap sm:text-[1.02rem]"
                  style={{ rotate: `${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg` }}
                >
                  {item.label}
                </span>
              </Link>
              <span className="rail" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
      {/* The case's stainless base */}
      <div
        className="mx-3 h-4 rounded-b-[6px] bg-gradient-to-b from-[#bdb8af] to-[#8f8a82]"
        aria-hidden="true"
      />
    </div>
  )
}
