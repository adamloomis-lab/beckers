import { Base, Btn, Cut } from '../components/ui'
import { menuSections, rawFoodNotice } from '../data/menu'
import { site } from '../data/site'

const art: Record<string, [string, string]> = {
  breakfast: ['pancakes', 'A stack of pancakes with whipped cream, two eggs and bacon'],
  lunch: ['p-bread-bowl', 'A chef salad in a parmesan bread bowl'],
  appetizers: ['quesadilla', 'A chicken quesadilla with shredded cheese'],
  dinner: ['pasta', 'A plate of pasta with red sauce, meatballs and a breadstick'],
  'fifty-five-plus': ['p-french-toast', 'French toast with eggs and bacon'],
  'bakery-bar': ['strawberry-pie', 'A strawberry pie ringed with whipped cream'],
}
const short: Record<string, string> = { 'fifty-five-plus': '55+', 'bakery-bar': 'Bakery and bar' }

export const Menu = () => (
  <>
    <section className="head">
      <div className="head-words"><h1>The whole lineup</h1><p className="lead">Everything we cook, with the prices off the printed menu.</p></div>
      <div className="head-plate head-base"><Base><Cut src="p-rib-plate" alt="Barbecue ribs with baked beans and grilled corn on the cob" eager sizes="(max-width: 899px) 110vw, 58vw" /></Base></div>
    </section>
    <div className="menu" data-menu>
      <div className="menu-bar">
        <nav aria-label="Menu sections" data-spy>
          {menuSections.map((s) => <a key={s.id} href={`#${s.id}`}><span>{short[s.id] ?? s.title}</span></a>)}
        </nav>
        <form role="search" data-find hidden><label className="sr" htmlFor="find">Find a dish</label><input id="find" type="search" placeholder="Find a dish" autoComplete="off" /></form>
      </div>
      <p className="none" data-none hidden role="status">No luck. Try another word, or call and ask: <a href={site.tel}>{site.phone}</a>.</p>
      {menuSections.map((s, n) => (
        <section className={`sheet${n % 2 ? ' flip' : ''}`} id={s.id} key={s.id} aria-labelledby={`${s.id}-h`}>
          <div className="sheet-head">
            <h2 id={`${s.id}-h`}><span>{s.title}</span></h2>
            <p>{s.tagline}</p>
            <div className="sheet-dish"><Base><Cut src={art[s.id][0]} alt={art[s.id][1]} sizes="(max-width: 899px) 50vw, 24vw" /></Base></div>
          </div>
          <div className="groups">
            {s.groups.map((g) => (
              <div className={g.items.length > 8 ? 'group long' : 'group'} key={g.title} data-group>
                <div className="group-top">
                  <h3>{g.title}</h3>
                  {g.note && <p className="note">{g.note}</p>}
                </div>
                <ul>
                  {g.items.map((i) => (
                    <li key={i.name} data-dish={`${i.name} ${i.desc ?? ''} ${g.title}`.toLowerCase()} className={i.desc ? undefined : 'slim'}>
                      <p className="dish-name"><b>{i.name}</b>{i.price && <span className="price">{i.price}</span>}</p>
                      {i.desc && <p className="desc">{i.desc}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
      <div className="menu-end">
        <p>{rawFoodNotice} Got an allergy? Tell your server before you order.</p>
        <p>Prices can change. The menu in the restaurant has the last word.</p>
        <Btn href={site.menuPdf} kind="dye" target="_blank" rel="noopener">Printed menu, PDF 10 MB<span className="sr"> (opens in a new tab)</span></Btn>
      </div>
    </div>
  </>
)
