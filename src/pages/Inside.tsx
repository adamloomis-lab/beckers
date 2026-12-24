import { ContactForm, EventForm, JobForm } from '../components/forms'
import { Base, Btn, Cut, Lines, Muffin, Pic, Quote, Seats, Shirt } from '../components/ui'
import { muffins, reviews, roles, site, week } from '../data/site'
import { towns, type Town } from '../data/towns'
import { VisitBlock } from './Home'

const FB = 'https://www.facebook.com/BeckersRestaurantAshtabula'

export const Bakery = () => (
  <>
    <section className="head">
      <div className="head-words"><h1>Yes, those are for sale</h1><p className="lead">Mammoth muffins, pies, cakes and cookies. All baked here.</p><div className="acts"><Btn href="#flavors">Pick muffins</Btn><Btn href="/contact/?about=cake#write" kind="line">Ask about a cake</Btn></div></div>
      <div className="head-plate"><Base shape="home"><Cut src="strawberry-cake" alt="A strawberry frosted layer cake topped with fresh strawberries" eager sizes="(max-width: 899px) 70vw, 36vw" /></Base></div>
    </section>
    <section className="paper case-photo">
      <figure data-slide="left"><Pic src="p-bakery-case" alt="The glass bakery case at Becker’s, full of muffins with hand-lettered flavor cards" sizes="(max-width: 899px) 92vw, 44vw" /></figure>
      <div className="words" id="flavors">
        <h2>One muffin. Good luck choosing.</h2>
        <p>A mammoth muffin is $2.89. Buy three and you get three free. These nine are the ones we bake most. Not every flavor is out every day.</p>
        <ul className="flavors">{muffins.map((m) => <li key={m.id}><Muffin id={m.id} />{m.name}</li>)}</ul>
        <Btn href="/#box" kind="dye">Build a box of six</Btn>
      </div>
    </section>
    <section className="sweets">
      <div className="words"><h2>And then there’s dessert</h2><p>Fruit pies by the slice. Daily specials you didn’t plan on. Cinnamon rolls with the icing still sliding.</p><Quote r={reviews.baked} /></div>
      <figure className="s1" data-slide="right"><Pic src="strawberry-pie" alt="A strawberry pie ringed with whipped cream" sizes="(max-width: 899px) 80vw, 40vw" /></figure>
      <figure className="s2" data-slide="left"><Pic src="chocolate-cake" alt="A chocolate cake covered in marshmallows, nuts and chocolate drizzle" sizes="(max-width: 899px) 56vw, 26vw" /></figure>
      <figure className="s3 card-photo"><Pic src="p-bakery-cookies" alt="Jumbo chocolate candy cookies and iced cinnamon rolls on a tray" sizes="(max-width: 899px) 60vw, 26vw" /><figcaption>Cookies and cinnamon rolls</figcaption></figure>
    </section>
    <VisitBlock h="Come see what’s in the case" />
  </>
)

export const Catering = () => (
  <>
    <section className="head head-spread">
      <div className="head-words"><h1>You host. We’ll cook.</h1><p className="lead">Homestyle food for twelve people or two hundred, anywhere in Ashtabula County.</p><div className="acts"><Btn href="#quote">Get a quote</Btn><Btn href={site.tel} kind="line">{site.phone}</Btn></div></div>
      <div className="spread" data-slide="right"><div><Pic src="p-catering-roast" alt="A whole roast resting on a carving board" eager sizes="(max-width: 899px) 100vw, 62vw" /></div></div>
    </section>
    <section className="paper kinds">
      <h2>What’s the occasion?</h2>
      <ul>
        <li><a href="/catering/?event=Family+Gathering#quote"><b>Family gatherings</b><span>Birthdays, reunions, graduations, anniversaries.</span></a></li>
        <li><a href="/catering/?event=Work+Event#quote"><b>Work events</b><span>Office lunches, training days, holiday parties.</span></a></li>
        <li><a href="/catering/?event=Shower+or+Celebration#quote"><b>Showers and send-offs</b><span>Babies, brides, and retirements worth a cake.</span></a></li>
        <li><a href="/catering/?event=Funeral+or+Memorial+Meal#quote"><b>Funeral and memorial meals</b><span>Quiet, respectful, and one less thing to carry.</span></a></li>
      </ul>
    </section>
    <section className="plays" data-field>
      <div className="chalk-lines" data-chalk aria-hidden="true" />
      <h2>Here’s how it goes</h2>
      <ol>
        <li><i className="peg" data-way aria-hidden="true" /><h3>You tell us the basics</h3><p>Date, headcount, place, and what your people like to eat.</p></li>
        <li><i className="peg" data-way aria-hidden="true" /><h3>We build the menu</h3><p>Pick from our regulars or ask for something else.</p></li>
        <li><i className="peg" data-way aria-hidden="true" /><h3>We show up ready</h3><p>Dropped off, buffet-style, or fully set up. You choose.</p></li>
      </ol>
      <div className="plays-pics">
        <figure className="card-photo" data-slide="left"><Pic src="p-catering-dessert-bars" alt="A tray of dessert bars cut for a crowd" sizes="(max-width: 899px) 70vw, 30vw" /><figcaption>Dessert bars for a crowd</figcaption></figure>
        <figure className="card-photo" data-slide="right"><Pic src="p-dessert-cupcakes" alt="Two trays of decorated cupcakes in lace papers" sizes="(max-width: 899px) 70vw, 30vw" /><figcaption>Cupcakes, dressed up</figcaption></figure>
      </div>
    </section>
    <section className="paper ask-form" id="quote">
      <div className="words"><h2>Tell us about it</h2><p>A few details are plenty. We’ll come back with questions, ideas and a price.</p><Quote r={reviews.home} /></div>
      <EventForm />
    </section>
  </>
)

export const PrivateRoom = () => (
  <>
    <section className="head">
      <div className="head-words"><h1>Your own room. Our kitchen.</h1><p className="lead">Seat up to 40 for a shower, a birthday, a work lunch, or the family finally in one place.</p><div className="acts"><Btn href="#book">Ask for a date</Btn><Btn href={site.tel} kind="line">{site.phone}</Btn></div></div>
      <Seats />
    </section>
    <section className="paper room">
      <Quote r={reviews.room} className="big" />
      <div className="words">
        <h2>No folding chairs. No dishes.</h2>
        <p>Order off the menu, or ask us about a spread for the table. Add something sweet from the bakery and drinks from the bar, then go home to a clean kitchen.</p>
      </div>
    </section>
    <section className="bar-block">
      <Base><Cut src="p-raspberry-cocktail" alt="A raspberry cocktail with a sugared rim, lemon and fresh raspberries" sizes="(max-width: 899px) 90vw, 40vw" /></Base>
      <div className="words"><h2>The bar’s called The Breakroom</h2><p>Margaritas, cocktails, beer and wine, for anyone 21 and up with ID. You’ve earned one.</p><h3>Whodunit? Dinner did.</h3><p>We also put on murder mystery dinner theater. Dates go up on <a href={FB} target="_blank" rel="noopener">our Facebook page<span className="sr"> (opens in a new tab)</span></a> first.</p></div>
    </section>
    <section className="paper ask-form" id="book">
      <div className="words"><h2>Save your date</h2><p>Tell us when and how many. We’ll get back to you to lock it in.</p></div>
      <EventForm type="Private Room Booking" button="Ask for this date" hint="Cake, a head table, who we’re surprising" />
    </section>
  </>
)

export const Story = () => (
  <>
    <section className="head">
      <div className="head-words"><h1>From softball to Sunday breakfast</h1><p className="lead">How a nickname from the ball field ended up on the sign.</p></div>
      <figure className="head-photo card-photo" data-slide="right"><Pic src="p-crew" alt="Ten of the Becker’s crew in the kitchen, most in purple tie-dye Becker’s shirts" eager sizes="(max-width: 899px) 80vw, 34vw" /><figcaption>The home team</figcaption></figure>
    </section>
    <section className="tale" data-field>
      <div className="chalk-lines" data-chalk aria-hidden="true" />
      <ol>
        <li><i className="peg" data-way aria-hidden="true" /><h2>1993</h2><p>Becky Rogers starts work at 1601 West Prospect Road. It’s a Perkins then, and she works her way up to running it.</p></li>
        <li><i className="peg" data-way aria-hidden="true" /><h2>2019</h2><p>The place is in bankruptcy. Becky buys it, opens her own restaurant in the same building, and gives it her softball nickname. Becker’s.</p></li>
        <li><i className="peg" data-way aria-hidden="true" /><h2>2024</h2><p>America’s Best Restaurants comes to town with cameras. By now there’s a patio, a full bar, and music on the weekend.</p></li>
        <li><i className="peg" data-way aria-hidden="true" /><h2>Today</h2><p>Same corner, seven days a week. And yes, we still make the potato pancakes people came in for years ago.</p></li>
      </ol>
      <aside><Quote r={reviews.favorite} className="big" /></aside>
    </section>
    <section className="says-block">
      <p>“Get to know your employees and get to know your customers.”</p>
      <p>Becky Rogers, talking to the Star Beacon about running a restaurant.</p>
      <Btn href="/careers/">Come work with us</Btn>
    </section>
    <VisitBlock h="Come meet the crew" />
  </>
)

export const Careers = () => (
  <>
    <section className="head">
      <div className="head-words"><h1>We’ve got a spot on the roster</h1><p className="lead">Good people, a busy floor, and the shirt’s already cooler than your last uniform.</p><div className="acts"><Btn href="#apply">Apply now</Btn></div></div>
      <div className="head-dish" data-slide="right"><Shirt /></div>
    </section>
    <section className="paper roster">
      <h2>Who we’re looking for</h2>
      <ul>{roles.map((r) => <li key={r.value}><a href={`/careers/?position=${encodeURIComponent(r.value)}#apply`}><b>{r.name}</b><span>{r.text}</span></a></li>)}</ul>
      <div className="words"><h3>What you get</h3><p>Steady hours, fair pay, a meal on your shift, and a team that has your back. Most of our managers started on the floor.</p></div>
    </section>
    <section className="ask-form purple" id="apply">
      <div className="words"><h2>Two minutes, no resume</h2><p>Tell us who you are and when you can work.</p></div>
      <JobForm />
    </section>
  </>
)

export const Visit = () => (
  <>
    <section className="head head-visit">
      <div className="head-words"><h1>We’re on West Prospect</h1><p className="status" data-status><b>Open every day from 7 am.</b> <span>Until 9 pm, and 4 pm on Sunday.</span></p>
        <address><a href={site.directions} target="_blank" rel="noopener">{site.street}, Ashtabula,&nbsp;Ohio&nbsp;{site.zip}<span className="sr"> (opens in a new tab)</span></a></address>
        <div className="acts"><Btn href={site.directions} target="_blank" rel="noopener">Get directions<span className="sr"> (opens in a new tab)</span></Btn><Btn href={site.tel} kind="line">{site.phone}</Btn></div>
      </div>
      <table className="hours" data-hours><caption className="sr">Opening hours</caption><tbody>
        {week.map((d) => <tr key={d.dow} data-dow={d.dow}><th scope="row">{d.day}</th><td>{d.open} am to {d.close} pm</td></tr>)}
      </tbody></table>
    </section>
    <section className="paper where">
      <div className="map" data-map data-src={site.mapEmbed}>
        <div><p>The map comes from Google, which uses cookies.</p><button className="btn btn-dye" type="button" data-map-load data-js><span>Show the map</span></button></div>
      </div>
      <div className="words"><h2>Easy to find, easy to park</h2><p>We’re on Route 20, a few minutes off Route 11. There’s plenty of parking out front, and the entrance, restroom and seating are wheelchair accessible.</p>
        <h3>Driving in from</h3>
        <ul className="drives">{towns.map((t) => <li key={t.slug}><a href={`/${t.slug}/`}><b>{t.name}</b><span>{t.min} min</span></a></li>)}</ul></div>
    </section>
    <section className="ask-form purple" id="write">
      <div className="words"><h2>Drop us a line</h2><p>Can’t get us on the phone? Write to us here any time.</p><p><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
      <ContactForm />
    </section>
  </>
)

export const TownPage = ({ t }: { t: Town }) => (
  <>
    <section className="head">
      <div className="head-words"><h1>{t.h1}</h1><p className="lead">{t.lead}</p><div className="acts"><Btn href={site.directions} target="_blank" rel="noopener">Get directions<span className="sr"> (opens in a new tab)</span></Btn><Btn href="/menu/" kind="line">See the menu</Btn></div></div>
      <div className="head-plate"><Base shape="home"><Cut src={t.plate} alt={t.alt} eager sizes="(max-width: 899px) 100vw, 54vw" /></Base></div>
    </section>
    <section className="paper route">
      <div className="route-line"><b>{t.name}</b><span className="run" data-run aria-hidden="true"><i /></span><b>Becker’s</b></div>
      <p className="route-stat"><b>{t.min} minutes</b> <span>about {t.miles} miles</span></p>
      <p className="route-how">{t.route}</p>
      <div className="order"><h2>What to order first</h2><p>{t.order}</p><Lines items={[['Beef pot roast, two sides', '$11.99'], ['Farmer’s omelet, all day', '$10.69'], ['Mammoth muffin', '$2.89']]} /></div>
    </section>
    <section className="reasons">
      {t.why.map((w) => <div key={w.h}><h2>{w.h}</h2><p>{w.p}</p></div>)}
    </section>
    <VisitBlock h={`See you soon, ${t.name}`} />
    <nav className="near" aria-label="Other towns"><p>Coming from somewhere else? {towns.filter((o) => o.slug !== t.slug).map((o) => <a key={o.slug} href={`/${o.slug}/`}>{o.name}</a>)}</p></nav>
  </>
)

export const Thanks = () => (
  <section className="solo">
    <div className="dye" aria-hidden="true" data-spin />
    <div><h1>Safe! We got it.</h1><p className="lead">Somebody from Becker’s will get back to you. If it’s for today, call <a href={site.tel}>{site.phone}</a>.</p><div className="acts"><Btn href="/menu/">Look at the menu</Btn><Btn href="/" kind="line">Back home</Btn></div></div>
  </section>
)
export const NotFound = () => (
  <section className="solo">
    <div className="dye" aria-hidden="true" data-spin />
    <div><h1>Foul ball</h1><p className="lead">That page isn’t in the park. The food still is.</p><div className="acts"><Btn href="/menu/">See the menu</Btn><Btn href="/" kind="line">Back home</Btn></div></div>
    <div className="head-plate"><Base shape="home"><Cut src="p-loaded-waffle-fries" alt="Loaded waffle fries with jalapeños, bacon and barbecue sauce" eager sizes="(max-width: 899px) 110vw, 58vw" /></Base></div>
  </section>
)
