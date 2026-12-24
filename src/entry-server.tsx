import { renderToStaticMarkup } from 'react-dom/server'
import { Layout } from './components/Layout'
import { towns } from './data/towns'
import { Home } from './pages/Home'
import { Bakery, Careers, Catering, NotFound, PrivateRoom, Story, Thanks, TownPage, Visit } from './pages/Inside'
import { Accessibility, Privacy, Terms } from './pages/Legal'
import { Menu } from './pages/Menu'

export { jsonLd, llms, metaFor, SITE_URL } from './lib/seo'

const pages: Record<string, () => React.JSX.Element> = {
  '/': Home, '/menu/': Menu, '/bakery/': Bakery, '/catering/': Catering, '/private-room/': PrivateRoom,
  '/our-story/': Story, '/careers/': Careers, '/contact/': Visit,
  ...Object.fromEntries(towns.map((t) => [`/${t.slug}/`, () => <TownPage t={t} />])),
  '/privacy/': Privacy, '/terms/': Terms, '/accessibility/': Accessibility, '/thank-you/': Thanks,
}
export const routes = Object.keys(pages)
export const render = (path: string) => {
  const P = pages[path] ?? NotFound
  return renderToStaticMarkup(<Layout path={path}><P /></Layout>)
}
