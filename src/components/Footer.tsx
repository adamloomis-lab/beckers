import { Link } from 'wouter'
import { Facebook, Instagram, MapPin, Star } from 'lucide-react'
import Logo from './Logo'
import { company, hoursCompact } from '../data/site'

const explore = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Catering', href: '/catering' },
  { label: 'Join Our Team', href: '/careers' },
  { label: 'Get in Touch', href: '/contact' },
]

const policies = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Accessibility', href: '/accessibility' },
]

// Official profiles only (from company.social) plus the Google Maps listing.
const profiles = [
  { label: 'Facebook', name: "Becker's Restaurant on Facebook", href: company.social.facebook, Icon: Facebook },
  { label: 'Instagram', name: "Becker's Restaurant on Instagram", href: company.social.instagram, Icon: Instagram },
  { label: 'Yelp', name: "Becker's Restaurant on Yelp", href: company.social.yelp, Icon: Star },
  { label: 'Google Maps', name: "Becker's Restaurant on Google Maps", href: company.mapsDir, Icon: MapPin },
]

const headCls = 'font-sans text-[15px] font-semibold text-ink-faint'
const linkCls = 'link-draw text-ink'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-paper text-ink-soft">
      <div className="container-x grid gap-x-10 gap-y-12 pt-16 pb-12 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-5">
          <Logo className="h-28 sm:h-36" />
          <p className="mt-6 max-w-xs text-body-md">
            Homestyle cooking in the heart of Ashtabula since {company.established}.
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className={headCls}>Visit</h3>
          <p className="mt-4 text-body-md">
            <a href={company.mapsDir} target="_blank" rel="noopener noreferrer" className={linkCls}>
              {company.address.street}
            </a>
            <br />
            {company.address.city}, {company.address.state} {company.address.zip}
          </p>
          <p className="mt-3 text-body-md">
            <a href={company.phoneHref} className={`${linkCls} tabular-nums`}>
              {company.phone}
            </a>
          </p>
        </div>

        <div className="md:col-span-2">
          <h3 className={headCls}>Hours</h3>
          <ul className="mt-4 space-y-2 text-body-md">
            {hoursCompact.map((h) => (
              <li key={h.day}>
                <span className="block text-ink">{h.day}</span>
                <span className="block whitespace-nowrap tabular-nums">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className={headCls}>Explore</h3>
          <ul className="mt-4 space-y-2.5 text-body-md">
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x pb-10">
        <ul className="flex flex-wrap gap-3 border-t border-line pt-8" aria-label="Becker's elsewhere">
          {profiles.map(({ label, name, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="btn btn--outline !min-h-12 !px-4 !py-2.5 !text-[15px]"
              >
                <Icon size={18} aria-hidden="true" /> {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 font-sans text-[14px] text-ink-faint sm:flex-row">
          <span className="order-2 sm:order-1">
            © {year} {company.name}. All rights reserved.
          </span>
          <div className="order-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:order-2">
            {policies.map((p) => (
              <Link key={p.href} href={p.href} className="py-1 transition-colors hover:text-brick">
                {p.label}
              </Link>
            ))}
          </div>
          <span className="order-3">
            Website by{' '}
            <a
              href="https://adamloomismarketing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 font-semibold text-ink-soft underline underline-offset-4 transition-colors hover:text-brick"
            >
              Adam Loomis Marketing
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
