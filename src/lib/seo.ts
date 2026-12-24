import { menuSections } from '../data/menu'
import { profiles, reviews, site, week } from '../data/site'
import { towns } from '../data/towns'

export const SITE_URL = site.url
type Meta = { title: string; description: string; noindex?: boolean }

const meta: Record<string, Meta> = {
  '/': { title: 'Becker’s Restaurant | Homestyle food in Ashtabula, Ohio', description: 'Breakfast all day, lunch in a bread bowl, and homestyle dinners at Becker’s in Ashtabula, Ohio. Open seven days a week from 7 am. See the menu.' },
  '/menu/': { title: 'Menu and prices | Becker’s Restaurant, Ashtabula', description: 'The full Becker’s menu with prices: all day breakfast, burgers, bread bowl salads, homestyle dinners, 55+ plates, bakery and bar in Ashtabula, Ohio.' },
  '/bakery/': { title: 'Fresh muffins, pies and cakes | Becker’s, Ashtabula', description: 'Mammoth muffins, fruit pies, cookies and cakes baked at Becker’s in Ashtabula, Ohio. Buy three mammoth muffins and get three free.' },
  '/catering/': { title: 'Catering in Ashtabula County | Becker’s Restaurant', description: 'Homestyle catering for reunions, work lunches, showers and funeral meals across Ashtabula County, Ohio. Tell Becker’s the date and get a quote.' },
  '/private-room/': { title: 'Private party room in Ashtabula, Ohio | Becker’s', description: 'Book the private room at Becker’s in Ashtabula, Ohio for up to 40 guests. Showers, birthdays and work lunches with a full menu, bakery and bar.' },
  '/our-story/': { title: 'Our story | Becker’s Restaurant, Ashtabula, Ohio', description: 'How Becky Rogers went from working at the Perkins on West Prospect Road to owning Becker’s, the Ashtabula restaurant named for her softball nickname.' },
  '/careers/': { title: 'Restaurant jobs in Ashtabula, Ohio | Becker’s', description: 'Becker’s Restaurant in Ashtabula, Ohio is looking for servers, line cooks, dishwashers, prep cooks and hosts. Apply online in about two minutes.' },
  '/contact/': { title: 'Hours, directions and contact | Becker’s, Ashtabula', description: 'Becker’s Restaurant is at 1601 West Prospect Road in Ashtabula, Ohio. Open 7 am to 9 pm Monday to Saturday and 7 am to 4 pm Sunday.' },
  '/privacy/': { title: 'Privacy | Becker’s Restaurant', description: 'What the Becker’s Restaurant website collects, how it is used, and how to have your information updated or deleted.' },
  '/terms/': { title: 'Terms of use | Becker’s Restaurant', description: 'The terms for using the Becker’s Restaurant website, including menu prices, forms, bookings and the chat helper.' },
  '/accessibility/': { title: 'Accessibility | Becker’s Restaurant', description: 'How the Becker’s Restaurant website and dining room are set up for everybody, and how to tell us when something does not work.' },
  '/thank-you/': { title: 'Thanks | Becker’s Restaurant', description: 'Your message is on its way to Becker’s Restaurant in Ashtabula, Ohio.', noindex: true },
  ...Object.fromEntries(towns.map((t) => [`/${t.slug}/`, { title: t.title, description: t.description }])),
}
export const metaFor = (path: string): Meta =>
  meta[path] ?? { title: 'Page not found | Becker’s Restaurant', description: 'That page is not here, but the menu, hours and directions for Becker’s Restaurant in Ashtabula, Ohio are.', noindex: true }

const plain = (s: string) => s.replace(/’/g, "'")
const names: Record<string, string> = { '/menu/': 'Menu', '/bakery/': 'Bakery', '/catering/': 'Catering', '/private-room/': 'Private room', '/our-story/': 'Our story', '/careers/': 'Jobs', '/contact/': 'Visit', ...Object.fromEntries(towns.map((t) => [`/${t.slug}/`, t.name])) }

export function jsonLd(path: string) {
  const id = `${SITE_URL}/#restaurant`
  const graph: object[] = [
    {
      '@type': ['Restaurant', 'Bakery'], '@id': id, name: plain(site.name), url: `${SITE_URL}/`,
      image: `${SITE_URL}/og.jpg`, logo: `${SITE_URL}/logo-black.svg`, telephone: '+1-440-993-1131', email: site.email,
      address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: site.city, addressRegion: site.region, postalCode: site.zip, addressCountry: 'US' },
      geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
      hasMap: 'https://www.google.com/maps?cid=13034533971716987153',
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '07:00', closes: '21:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '07:00', closes: '16:00' },
      ],
      servesCuisine: ['American', 'Breakfast', 'Homestyle'], priceRange: '$', hasMenu: `${SITE_URL}/menu/`,
      sameAs: profiles.map((p) => p.url), areaServed: ['Ashtabula', ...towns.map((t) => t.name)].map((n) => ({ '@type': 'City', name: `${n}, Ohio` })),
    },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: plain(site.name), publisher: { '@id': id } },
  ]
  if (names[path])
    graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: names[path], item: SITE_URL + path }] })
  if (path === '/menu/')
    graph.push({
      '@type': 'Menu', name: `${plain(site.name)} menu`, url: `${SITE_URL}/menu/`,
      hasMenuSection: menuSections.map((s) => ({
        '@type': 'MenuSection', name: s.title,
        hasMenuSection: s.groups.filter((g) => g.items.length).map((g) => ({
          '@type': 'MenuSection', name: g.title,
          hasMenuItem: g.items.map((i) => {
            const p = i.price?.match(/\d+\.\d\d/)?.[0]
            return { '@type': 'MenuItem', name: i.name, ...(i.desc ? { description: i.desc } : {}), ...(p ? { offers: { '@type': 'Offer', price: p, priceCurrency: 'USD' } } : {}) }
          }),
        })),
      })),
    })
  if (path === '/catering/') graph.push({ '@type': 'Service', name: 'Catering', provider: { '@id': id }, areaServed: { '@type': 'AdministrativeArea', name: 'Ashtabula County, Ohio' } })
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function llms() {
  const menu = menuSections.map((s) => `### ${s.title}\n` + s.groups.map((g) => `${g.title}: ${g.items.map((i) => i.name + (i.price ? ` (${i.price})` : '')).join('; ') || g.note}`).join('\n')).join('\n\n')
  return `# Becker's Restaurant

> Homestyle restaurant and bakery at ${site.street}, Ashtabula, Ohio ${site.zip}. Breakfast all day, lunch and dinner, seven days a week. Phone ${site.phone}.

## Hours
${week.map((d) => `- ${d.day}: ${d.open} am to ${d.close} pm`).join('\n')}

Holiday hours may differ. Call first.

## Pages
${Object.keys(meta).filter((p) => !meta[p].noindex).map((p) => `- [${meta[p].title}](${SITE_URL}${p}): ${meta[p].description}`).join('\n')}

## Good to know
- Private room for up to 40 guests, catering across Ashtabula County, and a full bar (21 and up with ID).
- Buy three mammoth muffins, get three free.
- Entrance, parking, restroom and seating are wheelchair accessible.
- A guest on Google, ${reviews.pancakes.name}: "${reviews.pancakes.text}"

## Menu
Prices are from the printed menu and can change.

${menu}
`
}
