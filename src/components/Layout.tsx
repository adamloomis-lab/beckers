import type { ReactNode } from 'react'
import { nav, profiles, site } from '../data/site'
import { towns } from '../data/towns'
import { Icon } from './ui'

const Logo = () => (
  <img src="/logo.svg" alt="Becker’s Restaurant, home" width="1095" height="542" />
)

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  const here = (h: string) => (path === h ? { 'aria-current': 'page' as const } : {})
  return (
    <>
      <a className="skip" href="#main">Skip to the good stuff</a>
      <header className="top" data-top>
        <a className="logo" href="/" {...here('/')}><Logo /></a>
        <nav className="links" aria-label="Main">
          {nav.map((n) => <a key={n.href} href={n.href} {...here(n.href)}><span>{n.label}</span></a>)}
        </nav>
        <a className="call" href={site.tel}><span className="sr">Call us at </span>{site.phone}</a>
        <a className="burger" href="#foot" data-toggle role="button" aria-expanded="false" aria-controls="drawer">
          <i aria-hidden="true" /><span className="sr">Open the site menu</span>
        </a>
      </header>
      <div className="drawer" id="drawer" data-drawer hidden>
        <nav aria-label="Phone">
          <a href="/" {...here('/')}>Home</a>
          {nav.map((n) => <a key={n.href} href={n.href} {...here(n.href)}>{n.label}</a>)}
          <a href="/our-story/" {...here('/our-story/')}>Our story</a>
          <a href="/careers/" {...here('/careers/')}>Jobs</a>
        </nav>
        <p>{site.street}, Ashtabula<br /><a href={site.tel}>{site.phone}</a></p>
      </div>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="foot" id="foot">
        <div className="foot-in">
          <div className="foot-brand">
            <a href="/" className="logo"><Logo /></a>
            <address>{site.street}<br />Ashtabula, Ohio {site.zip}<br /><a href={site.tel}>{site.phone}</a></address>
            <p>Mon to Sat, 7 am to 9 pm<br />Sunday, 7 am to 4 pm</p>
          </div>
          <nav aria-label="Footer">
            <h2>Around the restaurant</h2>
            <ul>
              {nav.map((n) => <li key={n.href}><a href={n.href} {...here(n.href)}>{n.label}</a></li>)}
              <li><a href="/our-story/" {...here('/our-story/')}>Our story</a></li>
              <li><a href="/careers/" {...here('/careers/')}>Jobs</a></li>
            </ul>
          </nav>
          <nav aria-label="Towns nearby">
            <h2>Worth the drive from</h2>
            <ul>{towns.map((t) => <li key={t.slug}><a href={`/${t.slug}/`} {...here(`/${t.slug}/`)}>{t.name}</a></li>)}</ul>
          </nav>
          <div className="foot-tools">
            <h2>Find us elsewhere</h2>
            <ul className="social">
              {profiles.map((p) => (
                <li key={p.id}><a href={p.url} target="_blank" rel="noopener"><Icon id={p.id} /><span className="sr">Becker’s Restaurant on {p.name} (opens in a new tab)</span></a></li>
              ))}
            </ul>
            <div className="tools" data-tools hidden>
              <button type="button" data-listen>Listen to this page</button>
              <button type="button" data-comfort>Text size and contrast</button>
            </div>
          </div>
        </div>
        <div className="foot-legal">
          <p>© 2026 Becker’s Restaurant</p>
          <ul>
            <li><a href="/privacy/">Privacy</a></li><li><a href="/terms/">Terms</a></li><li><a href="/accessibility/">Accessibility</a></li>
            <li data-js><button type="button" data-consent-open>Cookies</button></li>
          </ul>
          <p>Website by <a href="https://adamloomismarketing.com" target="_blank" rel="noopener">Adam Loomis Marketing<span className="sr"> (opens in a new tab)</span></a></p>
        </div>
      </footer>
      <button className="ask" type="button" data-ask data-js><span>Ask us</span></button>
      <nav className="bar" data-bar aria-label="Quick actions">
        <a href="/menu/">Menu</a><a href={site.tel}>Call</a><a href={site.directions} target="_blank" rel="noopener">Directions<span className="sr"> (opens in a new tab)</span></a>
        <button type="button" data-ask data-js>Ask us</button>
      </nav>
      <section className="cookie" data-consent hidden aria-label="Cookie choice">
        <p>Our Google map uses <a href="/privacy/">cookies</a>. Okay?</p>
        <div><button className="btn btn-dye" type="button" data-consent-yes><span>Sure</span></button><button className="btn btn-plain" type="button" data-consent-no><span>No thanks</span></button></div>
      </section>
    </>
  )
}
