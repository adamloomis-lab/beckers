import { Phone, MapPin, UtensilsCrossed } from 'lucide-react'
import { Link } from 'wouter'
import { company } from '../data/site'

// Phone-only action bar: a black rail along the bottom edge with the three
// things a hungry visitor needs. Hidden from lg up, where the nav has them.
const itemCls =
  'flex min-h-14 flex-1 items-center justify-center gap-2 font-sans text-[15px] font-semibold transition-colors active:scale-[0.97]'

export default function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-cream/15 bg-ink lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex divide-x divide-cream/15">
        <a href={company.phoneHref} className={`${itemCls} text-cream active:bg-steel-3`}>
          <Phone size={18} aria-hidden="true" /> Call
        </a>
        <a
          href={company.mapsDir}
          target="_blank"
          rel="noopener noreferrer"
          className={`${itemCls} text-cream active:bg-steel-3`}
        >
          <MapPin size={18} aria-hidden="true" /> Directions
        </a>
        <Link href="/menu" className={`${itemCls} bg-brick text-on-brick active:bg-brick-dark`}>
          <UtensilsCrossed size={18} aria-hidden="true" /> Menu
        </Link>
      </div>
    </nav>
  )
}
