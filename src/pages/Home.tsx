import { Base, Btn, Cut, Lines, Muffin, Pic, Quote, Submit } from '../components/ui'
import { calm } from '../components/forms'
import { eventTypes, muffins, reviews, site, week } from '../data/site'

const plates = [
  { id: 'breakfast', label: 'Breakfast', img: 'pancakes', alt: 'A stack of pancakes with whipped cream, two sunny eggs and bacon', name: 'Buttermilk pancakes, from $5.99', note: 'Shown with eggs and bacon.', href: '/menu/#breakfast' },
  { id: 'lunch', label: 'Lunch', img: 'p-bread-bowl', alt: 'A chef salad piled into a parmesan bread bowl', name: 'Classic Chef in a bread bowl, $11.99', note: 'Yes, you eat the bowl.', href: '/menu/#lunch' },
  { id: 'dinner', label: 'Dinner', img: 'pork-chop', alt: 'A grilled pork chop with broccoli, a loaded baked potato and a cup of au jus', name: 'Grilled pork chops, $11.99', note: 'Two chops, two sides, grilled garlic bread.', href: '/menu/#dinner' },
  { id: 'dessert', label: 'Dessert', img: 'strawberry-pie', alt: 'A strawberry pie ringed with whipped cream', name: 'Pie, if you saved room', note: 'Ask what came out of the oven today.', href: '/bakery/' },
]

export const Home = () => (
  <>
    <section className="hero">
      <div className="dye" aria-hidden="true" data-spin />
      <div className="hero-words">
        <h1><span>Ashtabula’s</span> <span>home plate</span></h1>
        <p className="lead">Breakfast all day, a real lunch, and dinner with two sides. Seven days a week.</p>
        <div className="acts">
          <Btn href="/menu/">See the menu</Btn>
          <Btn href={site.directions} kind="line" target="_blank" rel="noopener">Get directions<span className="sr"> (opens in a new tab)</span></Btn>
        </div>
        <p className="status" data-status><b>Open every day from 7 am.</b> <span>Until 9 pm, and 4 pm on Sunday.</span></p>
      </div>
      <div className="hero-plate" data-plates>
        <Base shape="home">
          {plates.map((p, i) => (
            <div className={i ? "serve" : "serve on in"} data-serve={p.id} key={p.id} aria-hidden={i ? true : undefined}>
              <Cut src={p.img} alt={p.alt} eager={!i} lazySoon={!!i} sizes="(max-width: 899px) 92vw, 50vw" />
            </div>
          ))}
        </Base>
        <fieldset className="pick" data-js>
          <legend className="sr">Pick a meal to put on the plate</legend>
          {plates.map((p, i) => (
            <label key={p.id}><input type="radio" name="plate" value={p.id} defaultChecked={!i} /><span>{p.label}</span></label>
          ))}
        </fieldset>
        <p className="served" aria-live="polite">
          {plates.map((p, i) => <a key={p.id} href={p.href} data-served={p.id} hidden={!!i}><b>{p.name}</b> <span>{p.note}</span></a>)}
        </p>
      </div>
    </section>

    <div className="field" data-field>
      <div className="chalk-lines" data-chalk aria-hidden="true" />

      <section className="stop stop-right">
        <div className="words">
          <h2>Breakfast, all day long</h2>
          <p>Eggs at 7 am. Eggs at 7 pm. Nobody at the grill will blink.</p>
          <Lines items={[['Potato pancakes with bacon', 'from $7.29'], ['Farmer’s omelet', '$10.69'], ['The Glotz', '$10.99'], ['Mountain berry French stack', '$10.99']]} />
          <Btn href="/menu/#breakfast">Breakfast menu</Btn>
          <Quote r={reviews.pancakes} />
        </div>
        <Base><Cut src="p-french-toast" alt="Crusted French toast with whipped cream, two eggs and bacon" sizes="(max-width: 899px) 70vw, 34vw" /></Base>
      </section>

      <section className="box" id="box" data-box>
        <div className="box-head">
          <h2>Buy three mammoth muffins, get three free</h2>
          <p>Load up a box and we’ll check it against today’s bake.</p>
        </div>
        <div className="crate" data-js>
          <ol className="slots" data-slots aria-label="Your box">
            {[0, 1, 2, 3, 4, 5].map((i) => <li key={i}><span className="gap" /></li>)}
          </ol>
          <div className="till">
            <p data-count aria-live="polite">Pick your first muffin.</p>
            <a className="btn btn-dye" href="/contact/?about=muffins#write" data-box-send aria-disabled="true"><span>Ask for this box</span></a>
          </div>
        </div>
        <ul className="case">
          {muffins.map((m) => (
            <li key={m.id}><button type="button" data-muffin={m.id} data-name={m.name}><Muffin id={m.id} /><span>{m.name}</span></button></li>
          ))}
        </ul>
      </section>

      <section className="stop stop-center">
        <div className="words">
          <h2>Lunch comes in a bread bowl</h2>
          <p>Parmesan baked right in. Or go for a burger so loaded we named it Filthy.</p>
        </div>
        <Base from="left"><Cut src="p-bread-bowl" alt="A chef salad piled into a parmesan bread bowl" sizes="(max-width: 899px) 88vw, 46vw" /></Base>
        <div className="words words-2">
          <Lines items={[['Classic Chef bread bowl', '$11.99'], ['Filthy Burger', '$11.99'], ['Reuben on grilled rye', '$11.49'], ['Soup and half a sandwich', '$7.99']]} />
          <Btn href="/menu/#lunch">Lunch menu</Btn>
        </div>
      </section>

      <section className="board">
        <h2>Seven innings, seven days</h2>
        <table data-board data-way>
          <thead><tr><td />{week.map((d) => <th scope="col" key={d.dow} data-dow={d.dow}><abbr title={d.day}>{d.short}</abbr></th>)}</tr></thead>
          <tbody>
            <tr><th scope="row">Open</th>{week.map((d) => <td key={d.dow} data-dow={d.dow}><b>{d.open}</b><span>am</span></td>)}</tr>
            <tr><th scope="row">Close</th>{week.map((d) => <td key={d.dow} data-dow={d.dow}><b>{d.close}</b><span>pm</span></td>)}</tr>
            <tr className="deals"><th scope="row">Come for</th>{week.map((d) => <td key={d.dow} data-dow={d.dow}>{d.special}</td>)}</tr>
          </tbody>
        </table>
        <p>Specials move around. Check <a href="https://www.facebook.com/BeckersRestaurantAshtabula" target="_blank" rel="noopener">our Facebook page<span className="sr"> (opens in a new tab)</span></a> or call before you drive in for one.</p>
      </section>

      <section className="stop stop-left">
        <Base from="left"><Cut src="pork-chop" alt="A grilled pork chop with broccoli and a loaded baked potato" sizes="(max-width: 899px) 88vw, 44vw" /></Base>
        <div className="words">
          <h2>Dinner with two sides</h2>
          <p>Pot roast that falls apart. Turkey carved by hand. Mashed potatoes made here.</p>
          <Lines items={[['Butterball turkey and dressing', '$10.99'], ['Beef pot roast', '$11.99'], ['Country fried steak', '$11.99'], ['Grilled salmon', '$13.99']]} />
          <p>55 or better? <a href="/menu/#fifty-five-plus">Club dinners start at $9.99.</a></p>
          <Btn href="/menu/#dinner">Dinner menu</Btn>
        </div>
      </section>

      <section className="crew">
        <figure className="card-photo" data-slide="left" data-way><Pic src="p-crew" alt="Ten of the Becker’s crew in the kitchen, most in purple tie-dye Becker’s shirts" sizes="(max-width: 899px) 84vw, 38vw" /><figcaption>The home team</figcaption></figure>
        <div className="words">
          <h2>Named for a softball nickname</h2>
          <p>Becky Rogers started out working in this building back when it was a Perkins. She bought the place in 2019, and her nickname from the ball field went up on the sign.</p>
          <p className="says">“I have an amazing staff that makes my job very easy.”</p>
          <Btn href="/our-story/">Read our story</Btn>
        </div>
      </section>

      <section className="team">
        <div className="words team-words">
          <h2>Bring the whole team</h2>
          <p>Take the private room, or have us cater your place. Start here and we’ll fill in the rest.</p>
          <Quote r={reviews.room} />
        </div>
        <form className="quick" action="/catering/" data-quick data-way>
          <label>What’s the occasion?
            <select name="event" defaultValue={eventTypes[0]}>{eventTypes.map((e) => <option key={e} value={e}>{calm(e)}</option>)}</select>
          </label>
          <label>How many people?<input name="guests" type="number" min="1" max="1000" inputMode="numeric" placeholder="25" /></label>
          <label>What day?<input name="date" type="date" /></label>
          <Submit>Start planning</Submit>
        </form>
      </section>

      <section className="fans">
        <h2 className="sr">What people say</h2>
        <Quote r={reviews.lake} className="big" />
        <Quote r={reviews.home} />
        <Quote r={reviews.wings} />
        <Btn href="https://www.google.com/maps?cid=13034533971716987153" kind="line" target="_blank" rel="noopener">Read more on Google<span className="sr"> (opens in a new tab)</span></Btn>
        <i className="turn" data-way aria-hidden="true" />
      </section>
    </div>

    <VisitBlock />
  </>
)

export const VisitBlock = ({ h = 'Now come on home' }: { h?: string }) => (
  <section className="visit">
    <div className="dye" aria-hidden="true" data-spin />
    <div className="visit-plate" data-home-plate>
      <div className="visit-in">
        <h2>{h}</h2>
        <p className="status" data-status><b>Open every day from 7 am.</b> <span>Until 9 pm, and 4 pm on Sunday.</span></p>
        <address>{site.street}<br />Ashtabula, Ohio {site.zip}</address>
        <div className="acts">
          <Btn href={site.directions} kind="dye" target="_blank" rel="noopener">Get directions<span className="sr"> (opens in a new tab)</span></Btn>
          <Btn href={site.tel} kind="plain">{site.phone}</Btn>
        </div>
        <p>Line busy? <a href="/contact/#write">Send a note instead.</a></p>
      </div>
    </div>
  </section>
)
