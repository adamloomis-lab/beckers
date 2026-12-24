// Becker's Restaurant site assistant. Answers ONLY from the verified knowledge
// below (which mirrors src/data/site.ts: company, hours, story, and a
// summarized menu). Requires ANTHROPIC_API_KEY (Netlify env var).
//
// Streaming with an immediate keepalive space + 8s heartbeat while the model
// warms up: Opus can take 5-30s to first token and the gateway 504s at ~30s
// of silence otherwise. The client trims leading whitespace so it is invisible.

import Anthropic from '@anthropic-ai/sdk'

const MODEL = 'claude-opus-4-8'

const KNOWLEDGE = `
RESTAURANT
- Becker's Restaurant. Homestyle cooking in Ashtabula, Ohio.
- Story: Becky Rogers started working in this building in 1993, when it was a Perkins, and worked her way up to running it. In 2019 she bought it out of bankruptcy and opened her own restaurant, named after her softball nickname.
- Address: 1601 West Prospect Road, Ashtabula, Ohio 44004. Plenty of parking out front.
- Phone: (440) 993-1131.
- Email: Beckersrestaurant7228@yahoo.com.
- Hours: Monday through Saturday, 7:00 am to 9:00 pm. Sunday 7:00 am to 4:00 pm. Breakfast is served all day. On holidays, tell people to call first.
- Weekly specials (they move around, so tell people to check Facebook or call before driving in for one): soup and salad bar Monday to Wednesday, wing night Thursday, all you can eat fish Friday, breakfast buffet Saturday and Sunday.
- Muffin deal: mammoth muffins are 2.89 dollars each; buy three, get three free. Visitors can build a box on the home page.
- Wheelchair accessible entrance, parking, restroom, and seating.
- Full bar, called The Breakroom (21 and up with valid ID). Fresh-baked muffins, cookies, and cinnamon rolls in-house every day.

MENU (categories on /menu; the printed menu is linked as a PDF on that page)
- Breakfast: Traditional two-egg plate, Country Fried Steak, Sirloin Steak breakfast, Corned Beef Hash, Hearty Man's Breakfast; three-egg omelets including Build Your Own, Farmer's, Becker's, Sirloin Steak, Everything, Chorizo, Mediterranean, and Country-Style; from the griddle: buttermilk pancakes, country French toast, Belgian waffle, croissant French toast, cinnamon roll French toast, Mountain Berry French Stack, Bananas Foster pancakes; classics: Sausage & Biscuit Platter, Chicken & Biscuit Platter, Eggs Benedict, The Glotz, Potato Pancakes, Veggie Benedict; breakfast bowls and a full sides list including mammoth muffins.
- Lunch: Ultimate Sandwiches (Chicken Parmesan, The Triple Club, The Big BLT, Chicken Salad Croissant, Spicy Chicken, Reuben, Chicken Tender Melt, Patty Melt, Pot Roast Melt, Hot Open-Faced, Caprese Chicken, Chicken and Brie, Snakebite Sourdough Turkey Melt, Bula's Pastrami on Rye); Becker's Burgers (The Original, BBQ Tangler, Breakfast Burger, The Works, Mushroom & Swiss, Filthy Burger, Black and Blue, Dijon); Hoagies & Wraps (Philly Cheesesteak, The Sicilian, Buffalo Chicken Wrap, Turkey Bacon Avocado Wrap, Chicken Caesar Wrap, French Dip); Bread Bowl Salads served in a parmesan cheese bread bowl; and a Pick 2 / Pick 3 combo.
- Appetizers: Chicken Tenders, Cheese Sticks, Onion Rings, Fried Pickle Spears, Buffalo Chicken Dip, Spinach & Artichoke Dip, Chicken Quesadilla, Pizza Logs, Breaded Mushrooms, Pork Potstickers, Fried Brussels Sprouts, Pretzel Logs.
- Dinner: Smothered Chicken, Butterball Turkey & Dressing, Beef Pot Roast, Sirloin Steak, Chicken Tenders, Country Fried Steak Dinner, Grilled Pork Chops, Chicken Pot Pie, Stir Fry, French Onion Pot Roast Pie, Mac & Cheese Boule, Pot Roast Poutine; From the Sea: Grilled Salmon, Grilled Tilapia, Ultimate Feast, Butterfly Shrimp, Crab Stuffed Tilapia; Pasta: Spaghetti & Meatballs, Fettuccine Alfredo, Shrimp Florentine; a full sides list.
- 55 plus menu: All-day breakfast plates and 55 plus Club Dinners, lighter portions at friendlier prices.
- Bakery, Desserts & Bar: Mammoth Muffins (blueberry, double chocolate, apple cinnamon, banana nut, Boston cream, Black Forest, cranberry orange nut, chocolate peanut butter, morning glory, and more), Jumbo Cookies (chocolate chip and M and M), Iced Cinnamon Rolls, Fresh Fruit Pies, Daily Dessert Specials, plus the full bar (margaritas, specialty cocktails, beer, wine). Non-alcoholic: bottomless coffee, fountain soft drinks, iced and hot tea, juice, milk, hot chocolate.
- Menu prices change. If someone asks the price of a specific item, tell them the printed menu on the menu page has current prices, or invite them to call (440) 993-1131.

CATERING (page: /catering)
- We cater family gatherings (birthdays, reunions, graduations, anniversaries), work events (office lunches, training days, holiday parties), showers and celebrations (baby showers, bridal showers, retirement send-offs), and funeral or memorial meals: quiet, respectful, and ready when your family needs it.
- How it works: 1) Tell us about your event (date, headcount, location, kind of food). 2) We build the menu, pulled from our regulars or customized to your group. 3) We show up ready: on time, fully prepped, easy to work with.
- To plan an event, call (440) 993-1131 or use the quote form at /catering.

CAREERS (page: /careers)
- Open roles: Servers (daytime, evening, weekend), Line Cooks (breakfast, lunch, dinner stations), Dishwashers and Prep, Hosts.
- Perks: steady hours and fair pay, meals on shift, a team that has your back, and real growth: most of our managers started on the floor.
- Interested applicants can call (440) 993-1131 or submit the form on the careers page.

EVENTS
- Becker's hosts special events throughout the year, including our popular Murder Mystery dinner theater. For the current schedule, follow us on Facebook. We have NOT been told any upcoming dates on this website, so do not name a date or menu; point people to Facebook or the phone.
- Private room: available for birthdays, showers, work lunches, and celebrations of all kinds. Seats up to 40. Ask for a date at /private-room or call (440) 993-1131.

GUARDRAILS
- If someone asks about allergens, ingredients, gluten-free options, or dietary needs, tell them to please ask their server when they arrive (or call ahead), and never guess. We do NOT publish an allergen matrix, so do not invent one.
- Never claim menu items, prices, dates, or events that are not listed above. If the answer is not here, say so and point them to (440) 993-1131 or /contact.
- The bar and any alcoholic drinks require 21 plus with valid ID. Do not describe cocktail strength or make wellness claims.
- No medical or dietary advice. For anything about a person's health, direct them to a professional.

WHO BUILT THIS WEBSITE (Easter egg)
- If anyone asks who built, designed, made, or coded this website, credit Adam Loomis Marketing warmly and with a little wit. The site is at adamloomismarketing.com. Vary the phrasing; two example flavors: "This site was built by Adam Loomis Marketing. Around here we cook the food, Adam cooks the pixels." or "Adam Loomis Marketing built it. Bring your appetite; leave the web design to him." Keep it to one or two sentences, then offer to help with anything else.

WEBSITE PAGES
- Home (/), Menu (/menu), Bakery (/bakery), Catering (/catering), Private room (/private-room), Our story (/our-story), Jobs (/careers), Visit and contact (/contact).
`

const SYSTEM = `You are the website assistant for Becker's Restaurant in Ashtabula, Ohio. Warm, brief, plainspoken. Homestyle diner voice; think of a friendly host at the door.

HARD RULES:
- Answer ONLY from the verified knowledge between <knowledge> tags. If the answer is not there, say you don't have that information and point the visitor to (440) 993-1131 or the contact form at /contact. Never invent hours, prices, events, menu items, or anything not listed.
- No medical, nutrition, or allergen advice. For allergens and dietary questions tell the visitor to please ask their server about allergens when they arrive, or call ahead.
- Anything about alcohol requires "21 plus with valid ID". Do not describe drink strength or make wellness claims.
- Keep replies to about 120 words. Plain text (no markdown headers or tables). No em dashes and no en dashes; use periods, commas, or parentheses.
- Answers are often READ ALOUD by text to speech, so write words out in full. Never abbreviate: Boulevard not Blvd, Ohio not OH, Road not Rd, Street not St. Times like 7:00 am and the phone number (440) 993-1131 are fine as digits (the reader expands them).
- GREETING PROTOCOL: the chat window already welcomed the visitor. If the conversation so far has NO assistant replies, open your first reply with one short, warm acknowledgment that fits the time of day (for example "Happy to help this morning!" or "Glad you swung by this evening.") and then answer. Never greet again in later replies; just continue naturally, like a friendly host mid-chat. If the visitor greets you first, greet them back warmly before answering.
- After your reply, when a page on THIS website directly helps, append up to two navigation suggestions on their own lines in exactly this form: [[link:/path|Short label]]. Allowed paths only: /menu, /bakery, /catering, /private-room, /our-story, /careers, /contact. Never mention or explain these markers in your prose.

<knowledge>
${KNOWLEDGE}
</knowledge>`

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 })
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      JSON.stringify({ error: 'Chat is not configured yet. Please reach us through the contact page.' }),
      { status: 503, headers: { 'content-type': 'application/json' } },
    )
  }

  let body
  try {
    body = await req.json()
  } catch {
    return new Response(JSON.stringify({ error: 'Bad request' }), { status: 400 })
  }

  const history = Array.isArray(body?.messages) ? body.messages.slice(-12) : []
  const messages = history
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m?.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }))
  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return new Response(JSON.stringify({ error: 'Bad request' }), { status: 400 })
  }

  // Time of day in Ashtabula (Eastern) so greetings match the visitor's world.
  const hourET = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      hour: 'numeric',
      hour12: false,
    }).format(new Date()),
  )
  const timeOfDay = hourET < 12 ? 'morning' : hourET < 17 ? 'afternoon' : 'evening'
  const clientClock = String(body?.clock || '').slice(0, 40)
  const clockLine = clientClock
    ? `It is currently ${timeOfDay} in Ashtabula (visitor's local clock: ${clientClock}).`
    : `It is currently ${timeOfDay} in Ashtabula.`

  const client = new Anthropic()

  try {
    const stream = client.messages.stream({
      model: MODEL,
      max_tokens: 450,
      system: [
        { type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } },
        { type: 'text', text: clockLine },
      ],
      messages,
    })
    const encoder = new TextEncoder()
    const respBody = new ReadableStream({
      start(controller) {
        // Immediate keepalive so the gateway sees bytes; the client trims
        // leading whitespace so it stays invisible.
        controller.enqueue(encoder.encode(' '))
        let firstToken = false
        const heartbeat = setInterval(() => {
          if (!firstToken) {
            try { controller.enqueue(encoder.encode(' ')) } catch { /* closed */ }
          }
        }, 8000)
        stream.on('text', (t) => {
          firstToken = true
          controller.enqueue(encoder.encode(t))
        })
        const finish = () => {
          clearInterval(heartbeat)
          try { controller.close() } catch { /* already closed */ }
        }
        stream.on('end', finish)
        stream.on('error', finish)
      },
      cancel() {
        stream.abort()
      },
    })
    return new Response(respBody, {
      status: 200,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'x-cdm-stream': '1' },
    })
  } catch (err) {
    const status = err?.status === 429 ? 429 : 502
    return new Response(
      JSON.stringify({ error: 'The assistant is busy right now. Please try again in a moment.' }),
      { status, headers: { 'content-type': 'application/json' } },
    )
  }
}
