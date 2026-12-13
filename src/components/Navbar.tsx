import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { Menu, Phone } from 'lucide-react'
import Logo from './Logo'
import MobileMenu from './MobileMenu'
import { company } from '../data/site'
import { useScrolled } from '../hooks/useScrolled'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Catering', href: '/catering' },
  { label: 'Join Our Team', href: '/careers' },
  { label: 'Get in Touch', href: '/contact' },
]

// Always a solid light bar: the logo, four links and the phone number are on
// screen on every page. A hairline appears once the page has scrolled.
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [location] = useLocation()
  const scrolled = useScrolled(8)

  return (
    <header
      className={`fixed top-0 z-50 w-full bg-paper transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_1px_0_var(--color-line),0_12px_24px_-20px_rgba(23,20,26,0.5)]' : ''
      }`}
    >
      <nav className="container-x flex h-20 items-center justify-between" aria-label="Main">
        <Logo />

        <div className="hidden items-center gap-9 lg:flex">
          {links
            .filter((l) => l.href !== '/')
            .map((l) => {
              const active = l.href === location
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className="link-draw font-sans text-[17px] font-semibold text-ink"
                >
                  {l.label}
                </Link>
              )
            })}
          <a href={company.phoneHref} className="btn btn--ink !min-h-11 !px-5 !py-2.5 tabular-nums">
            <Phone size={16} aria-hidden="true" /> {company.phone}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="-mr-2 flex h-12 items-center gap-2 px-2 font-sans text-[16px] font-semibold text-ink lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu size={24} aria-hidden="true" /> Menu
        </button>
      </nav>

      <MobileMenu open={open} onClose={() => setOpen(false)} links={links} />
    </header>
  )
}
