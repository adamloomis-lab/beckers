// Click-through tests against a running preview (npm run build && npm run preview).
// Every form post is answered here, in the browser, so nothing is ever sent.
// Run: node scripts/test-site.mjs [http://127.0.0.1:5198]
import { chromium } from 'playwright'
import { AxeBuilder } from './axe.mjs'

const BASE = process.argv[2] ?? 'http://127.0.0.1:5198'
const browser = await chromium.launch({ channel: 'chrome' })
const results = []
const ok = (name, pass, detail = '') => results.push({ name, pass: !!pass, detail: pass ? '' : String(detail) })

// post: 'ok' answers like Netlify, 'fail' answers 500, 'drop' cuts the line.
async function open(path, { w = 1280, h = 900, post = 'ok', ...opts } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, ...opts })
  const page = await ctx.newPage()
  page.setDefaultTimeout(8000)
  page.posts = []
  page.errors = []
  page.on('pageerror', (e) => page.errors.push(e.message))
  await page.route('**/*', (r) => {
    const q = r.request()
    if (!q.url().startsWith(BASE)) return r.abort()
    if (q.method() !== 'POST') return r.continue()
    page.posts.push({ url: q.url(), body: Object.fromEntries(new URLSearchParams(q.postData() ?? '')), raw: q.postData() })
    if (q.url().includes('/api/chat')) return page.chat ? r.fulfill(page.chat) : r.fulfill({ status: 503, body: '{}' })
    if (post === 'drop') return r.abort()
    return r.fulfill({ status: post === 'ok' ? 200 : 500, body: 'x' })
  })
  await page.goto(BASE + path)
  await page.waitForTimeout(250)
  return page
}
const done = (p) => p.context().close()

const FORMS = [
  { path: '/contact/', form: 'contact', fill: { firstName: 'Test', email: 'test@example.com', message: 'Hello' } },
  { path: '/catering/', form: 'catering', fill: { name: 'Test', phone: '4405550100', email: 'test@example.com' } },
  { path: '/private-room/', form: 'catering', fill: { name: 'Test', phone: '4405550100', email: 'test@example.com' } },
  { path: '/careers/', form: 'application', fill: { name: 'Test', phone: '4405550100', email: 'test@example.com' } },
]
const fill = async (p, f) => { for (const [k, v] of Object.entries(f)) await p.fill(`[data-form] [name=${k}]`, v) }

const tests = {
  async forms() {
    for (const f of FORMS) {
      let p = await open(f.path)
      await p.click('[data-form] button[type=submit]')
      ok(`${f.path} empty form is stopped`, p.posts.length === 0 && (await p.locator('[data-form-msg]').innerText()).startsWith('Please add'))
      ok(`${f.path} focus goes to the first gap`, await p.evaluate(() => document.activeElement.getAttribute('aria-invalid') === 'true'))
      await fill(p, { ...f.fill, email: 'nope' })
      await p.click('[data-form] button[type=submit]')
      ok(`${f.path} bad email is stopped`, p.posts.length === 0 && (await p.locator('[data-form-msg]').innerText()).includes('email'))
      await fill(p, f.fill)
      await p.click('[data-form] button[type=submit]')
      await p.waitForURL('**/thank-you/')
      ok(`${f.path} posts once as "${f.form}"`, p.posts.length === 1 && p.posts[0].body['form-name'] === f.form && p.posts[0].body.email === 'test@example.com' && p.posts[0].body['bot-field'] === '', JSON.stringify(p.posts))
      ok(`${f.path} lands on thank you`, (await p.locator('h1').count()) === 1)
      await done(p)
      for (const post of ['fail', 'drop']) {
        p = await open(f.path, { post })
        await fill(p, f.fill)
        await p.click('[data-form] button[type=submit]')
        await p.waitForFunction(() => document.querySelector('[data-form-msg]').textContent.includes('go through'))
        ok(`${f.path} ${post}: says so, gives the phone, keeps the words`,
          p.url().includes(f.path) && (await p.locator('[data-form-msg] a').getAttribute('href')) === 'tel:+14409931131' &&
          (await p.inputValue('[data-form] [name=email]')) === 'test@example.com' && !(await p.locator('[data-form] button[type=submit]').isDisabled()))
        await done(p)
      }
    }
  },

  async netlifyMarkup() {
    // Netlify reads the static HTML at deploy time: each form must be there, once per name set of fields.
    const p = await open('/')
    for (const f of FORMS) {
      const html = await p.evaluate((u) => fetch(u).then((r) => r.text()), f.path)
      ok(`${f.path} form is readable by Netlify`, /<form[^>]*data-netlify="true"/i.test(html) && html.includes(`name="${f.form}"`) && html.includes('netlify-honeypot="bot-field"'), html.match(/<form[^>]*>/g))
    }
    const r = await p.evaluate(() => fetch('/no-such-page/').then((x) => x.status))
    ok('a wrong address is a real 404', r === 404, r)
    await done(p)
  },

  async quickPlan() {
    let p = await open('/')
    await p.selectOption('[data-quick] [name=event]', { index: 1 })
    const pick = await p.inputValue('[data-quick] [name=event]')
    await p.fill('[data-quick] [name=guests]', '35')
    await p.fill('[data-quick] [name=date]', '2027-06-12')
    await p.click('[data-quick] button[type=submit]')
    await p.waitForURL('**/catering/**')
    await p.waitForTimeout(300)
    ok('home planner carries over to the quote form', (await p.inputValue('[name=guests]')) === '35' && (await p.inputValue('[name=eventDate]')) === '2027-06-12' && (await p.inputValue('[name=eventType]')) === pick)
    await done(p)
    p = await open('/')
    await p.selectOption('[data-quick] [name=event]', 'Private Room Booking')
    await p.click('[data-quick] button[type=submit]')
    await p.waitForURL('**/private-room/**')
    ok('private room choice goes to the private room', true)
    await done(p)
  },

  async plates() {
    const p = await open('/')
    for (const id of await p.locator('[data-plates] input').evaluateAll((n) => n.map((x) => x.value))) {
      await p.locator(`[data-plates] input[value="${id}"]`).check({ force: true })
      await p.waitForTimeout(1300)
      const s = await p.evaluate((v) => {
        const on = [...document.querySelectorAll('[data-serve].on')]
        const img = on[0].querySelector('img')
        const cap = [...document.querySelectorAll('[data-served]')].filter((n) => !n.hidden)
        return on.length === 1 && on[0].dataset.serve === v && img.complete && img.naturalWidth > 0 && cap.length === 1 && cap[0].dataset.served === v
      }, id)
      ok(`plate picker serves ${id}`, s)
    }
    await p.locator('[data-plates] input').first().focus()
    await p.keyboard.press('ArrowRight')
    ok('plate picker works from the keyboard', (await p.locator('[data-plates] input:checked').count()) === 1)
    ok('no script errors', !p.errors.length, p.errors)
    await done(p)
  },

  async muffins() {
    const p = await open('/')
    const m = p.locator('[data-box] [data-muffin]')
    await p.click('[data-box-send]', { force: true })
    ok('box cannot be sent half full', p.url() === `${BASE}/` && (await p.locator('[data-count]').innerText()).includes('6 more'))
    for (const i of [0, 1, 1]) await m.nth(i).click()
    ok('three muffins cost $8.67', (await p.locator('[data-count]').innerText()).includes('$8.67'))
    await p.locator('[data-slots] button').nth(0).click()
    ok('tapping a muffin takes it out', (await p.locator('[data-slots] button').count()) === 2)
    for (const i of [2, 3, 4, 5]) await m.nth(i).click()
    await m.nth(6).click()
    ok('a seventh muffin does not fit', (await p.locator('[data-slots] svg').count()) === 6 && (await p.locator('[data-count]').innerText()).includes('full'))
    await p.click('[data-box-send]')
    await p.waitForURL('**/contact/**')
    await p.waitForTimeout(300)
    const msg = await p.inputValue('[name=message]')
    ok('the box arrives in the note', (await p.inputValue('[name=subject]')) === 'Muffin box' && msg.includes('2 double chocolate') && msg.includes('pick up'), msg)
    await done(p)
  },

  async drawer() {
    const p = await open('/', { w: 390, h: 844 })
    await p.click('[data-toggle]')
    const st = () => p.evaluate(() => ({ open: !document.querySelector('[data-drawer]').hidden, exp: document.querySelector('[data-toggle]').getAttribute('aria-expanded'), inert: document.querySelector('#main').inert }))
    let s = await st()
    ok('phone menu opens', s.open && s.exp === 'true' && s.inert, JSON.stringify(s))
    await p.keyboard.press('Escape')
    s = await st()
    ok('Escape closes it and focus returns', !s.open && !s.inert && (await p.evaluate(() => document.activeElement.matches('[data-toggle]'))))
    await p.click('[data-toggle]')
    await p.waitForTimeout(500)
    await p.click('[data-drawer] a[href="/catering/"]')
    await p.waitForURL('**/catering/')
    ok('phone menu goes places', true)
    await done(p)
  },

  async menu() {
    const p = await open('/menu/')
    const seen = () => p.locator('[data-dish]:visible').count()
    const all = await seen()
    await p.fill('#find', 'crab')
    ok('menu search finds crab', (await seen()) === 1 && (await p.locator('[data-dish]:visible').innerText()).includes('Crab'))
    await p.fill('#find', 'zzz')
    ok('menu search admits defeat', (await seen()) === 0 && (await p.locator('[data-none]').isVisible()))
    await p.fill('#find', '')
    ok('clearing brings it all back', (await seen()) === all && all > 100, all)
    await p.click('[data-spy] a[href="#dinner"]')
    await p.waitForTimeout(2500)
    ok('section links land and light up', (await p.locator('[data-spy] a[aria-current]').innerText()) === 'Dinner' && (await p.evaluate(() => Math.abs(document.querySelector('#dinner').getBoundingClientRect().top) < 160)))
    const pdf = await p.evaluate(() => fetch(document.querySelector('.menu-end a').href, { method: 'HEAD' }).then((r) => r.status))
    ok('printed menu is there', pdf === 200)
    await done(p)
  },

  async links() {
    const p = await open('/')
    const seen = new Set()
    const queue = ['/']
    const ids = {}
    const bad = []
    while (queue.length) {
      const u = queue.shift()
      if (seen.has(u)) continue
      seen.add(u)
      const r = await p.evaluate(async (u) => {
        const x = await fetch(u)
        const d = new DOMParser().parseFromString(await x.text(), 'text/html')
        return { status: x.status, ids: [...d.querySelectorAll('[id]')].map((n) => n.id), links: [...d.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')) }
      }, u)
      if (r.status !== 200) bad.push(`${u} ${r.status}`)
      ids[u] = r.ids
      for (const l of r.links) {
        if (!l.startsWith('/') && !l.startsWith('#')) continue
        const t = new URL(l, BASE + u)
        if (/\.\w+$/.test(t.pathname)) continue
        queue.push(t.pathname)
        if (t.hash) (ids.want ??= []).push([u, t.pathname, t.hash.slice(1)])
      }
    }
    for (const [from, path, id] of ids.want ?? []) if (!ids[path]?.includes(id)) bad.push(`${from} -> ${path}#${id}`)
    ok(`all ${seen.size} linked pages and anchors exist`, !bad.length, bad.join(', '))
    await done(p)
  },

  async extras() {
    const p = await open('/contact/')
    ok('no map until asked', (await p.locator('[data-map] iframe').count()) === 0)
    await p.click('[data-map-load]')
    ok('map loads on request', (await p.locator('[data-map] iframe').count()) === 1)
    await p.mouse.wheel(0, -200)
    await p.waitForTimeout(700)
    await p.click('.ask')
    await p.fill('.chat input', 'When do you open?')
    await p.keyboard.press('Enter')
    await p.waitForFunction(() => document.querySelector('.chat .log').textContent.includes('can’t answer'))
    ok('chat fails politely with the phone number', (await p.locator('.chat .log a[href^="tel:"]').count()) === 1)
    p.chat = { status: 200, headers: { 'x-cdm-stream': '1', 'content-type': 'text/plain' }, body: ' We open at 7:00 am.\n[[link:/menu|See the menu]]\n[[link:https://evil.example|Nope]]' }
    await p.fill('.chat input', 'When do you open?')
    await p.keyboard.press('Enter')
    await p.waitForSelector('.chat .go a')
    ok('chat answers and only links our own pages', (await p.locator('.chat .go a').count()) === 1 && !(await p.locator('.chat .log').innerText()).includes('[['))
    await p.keyboard.press('Escape')
    ok('Escape closes chat and focus returns', await p.evaluate(() => document.activeElement.matches('[data-ask]')))
    await done(p)
    const q = await open('/our-story/')
    await q.click('[data-comfort]')
    await q.waitForTimeout(600)
    ok('text and contrast panel opens', await q.evaluate(() => [...document.querySelectorAll('[class*=alm-a11y]')].some((n) => n.className.includes('panel') && getComputedStyle(n).display !== 'none')))
    await q.reload()
    await q.click('[data-listen]')
    await q.waitForSelector('.player')
    await q.waitForTimeout(400)
    ok('listen opens a player', (await q.locator('.player p').innerText()).includes('1 of'))
    await q.click('.player .x')
    ok('listen closes', (await q.locator('.player').count()) === 0)
    await done(q)
    const c = await open('/')
    for (let i = 0; i < 6; i++) { await c.mouse.wheel(0, 500); await c.waitForTimeout(120) }
    await c.waitForTimeout(400)
    ok('cookie choice shows after a look around', await c.locator('[data-consent]').isVisible())
    ok('cookie choice is asked once a visit', await c.evaluate(() => sessionStorage.getItem('beckers-asked') === '1'))
    const at = async () => (await c.locator('[data-consent]').boundingBox()).y
    await c.mouse.wheel(0, 300); await c.waitForTimeout(1200)
    ok('cookie bar steps aside on the way down', (await at()) >= 900, await at())
    await c.mouse.wheel(0, -200); await c.waitForTimeout(1200)
    ok('and comes back on the way up', (await at()) < 900, await at())
    await c.click('[data-consent-no]')
    await c.reload()
    for (let i = 0; i < 6; i++) { await c.mouse.wheel(0, 500); await c.waitForTimeout(80) }
    ok('and is remembered', !(await c.locator('[data-consent]').isVisible()))
    await done(c)
  },

  async withoutScript() {
    const p = await open('/', { javaScriptEnabled: false })
    const hidden = await p.locator('main h2, main h1').evaluateAll((n) => n.filter((x) => !x.getClientRects().length).length).catch(() => 0)
    ok('home reads with scripts off', !hidden && (await p.locator('.dish img').first().isVisible()))
    await done(p)
  },

  async axeAndOverflow() {
    const paths = ['/', '/menu/', '/bakery/', '/catering/', '/private-room/', '/our-story/', '/careers/', '/contact/', '/geneva/', '/privacy/', '/terms/', '/accessibility/', '/thank-you/', '/nope/']
    await Promise.all([320, 390, 1280].map(async (w) => {
      for (const path of paths) {
        const p = await open(path, { w, h: w < 500 ? 800 : 900, reducedMotion: 'reduce' })
        const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
        ok(`${path} at ${w}: no sideways scroll`, over <= 0, over)
        if (w !== 320) {
          const v = await AxeBuilder(p)
          ok(`${path} at ${w}: no accessibility violations`, !v.length, v.map((x) => `${x.impact} ${x.id}: ${x.nodes.slice(0, 3).map((n) => n.target).join(' | ')}`).join('; '))
        }
        await done(p)
      }
    }))
  },

  async seats() {
    for (const w of [390, 1280]) {
      const p = await open('/private-room/', { w })
      const guests = () => p.inputValue('[data-form] [name=guests]')
      ok(`seats at ${w}: guests start empty`, (await guests()) === '')
      await p.focus('[data-seat-range]')
      await p.keyboard.press('ArrowRight')
      ok(`seats at ${w}: the arrow key adds one`, (await p.innerText('[data-seat-n]')) === '25' && (await guests()) === '25', await guests())
      await p.locator('.seat-grid i').nth(11).click()
      ok(`seats at ${w}: a click on a seat sets the count`, (await p.locator('.seat-grid i.on').count()) === 12 && (await guests()) === '12', await guests())
      await p.keyboard.press('Tab')
      await p.focus('[data-seat-range]')
      await p.keyboard.press('End')
      ok(`seats at ${w}: a full room says so`, (await p.innerText('.seat-count')).includes('Full house'))
      await done(p)
    }
    const q = await open('/private-room/', { javaScriptEnabled: false })
    ok('seats without script: all 40 shown, no dead slider', (await q.locator('.seat-grid i.on').count()) === 40 && !(await q.locator('[data-seat-range]').isVisible()))
    await done(q)
  },

  // Dishes wait off to the side, so the browser must be told to fetch them early.
  async slidingPhotos() {
    for (const path of ['/', '/catering/', '/bakery/']) for (const [w, h] of [[390, 844], [1440, 900]]) {
      const p = await open(path, { w, h })
      const n = await p.locator('.wait img').count()
      const blank = []
      for (let i = 0; i < n; i++) {
        // Stop one screen short, give it a moment, and the photo must be there already.
        const late = await p.evaluate(async (i) => {
          window.waiting ??= [...document.querySelectorAll('.wait img')]
          const img = window.waiting[i]
          const top = img.closest('[data-slide]').parentElement.getBoundingClientRect().top + scrollY
          scrollTo({ top: top - innerHeight * 2, behavior: 'instant' })
          await new Promise((r) => setTimeout(r, 700))
          return img.naturalWidth ? '' : img.alt
        }, i)
        if (late) blank.push(late)
      }
      ok(`${path} at ${w}: ${n} photos load before they slide in`, n > 0 && !blank.length, blank.join('; ') || 'none found')
      await done(p)
    }
  },

  async bigScreens() {
    for (const [w, h] of [[768, 1024], [1024, 768], [1920, 1080], [2560, 1440]]) for (const path of ['/', '/menu/', '/contact/']) {
      const p = await open(path, { w, h })
      ok(`${path} at ${w}: no sideways scroll`, (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0)
      await done(p)
    }
  },
}

const only = process.argv[3]?.split(',')
await Promise.all(Object.entries(tests).filter(([k]) => !only || only.includes(k)).map(async ([k, t]) => {
  try { await t() } catch (e) { ok(`${k} finished`, false, e.message.split('\n').slice(0, 3).join(' ')) }
}))
await browser.close()
const bad = results.filter((r) => !r.pass)
for (const r of bad) console.log(`FAIL  ${r.name}  ${r.detail}`)
console.log(`${results.length - bad.length} of ${results.length} passed`)
process.exitCode = bad.length ? 1 : 0
