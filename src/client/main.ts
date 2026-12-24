// Behaviour for the static pages. Every page is complete without this file; it
// adds the live hours, the plates, the muffin box, the forms and the motion.
import { ashtabulaNow, status } from '../lib/hours'

type H = HTMLElement
const $ = <T extends H = H>(s: string, r: ParentNode = document) => r.querySelector<T>(s)
const $$ = <T extends H = H>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)]
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n))
const make = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}) =>
  Object.assign(document.createElement(tag), props)

/* Open or closed, and which day it is, on Ashtabula's clock */
function live() {
  const s = status()
  for (const box of $$('[data-status]')) {
    box.dataset.kind = s.open ? 'open' : 'closed'
    box.replaceChildren(make('b', { textContent: s.title + '.' }), ' ', make('span', { textContent: s.text }))
  }
  const { dow } = ashtabulaNow()
  for (const n of $$('[data-board] [data-dow], [data-hours] [data-dow]')) {
    const on = Number(n.dataset.dow) === dow
    n.classList.toggle('now', on)
    if (on && s.holiday && n.tagName === 'TR') n.lastElementChild!.textContent = 'Holiday, call first'
    if (on && s.holiday && n.closest('.deals')) n.textContent = 'Holiday, call first'
    if (on && (n.tagName === 'TH' || n.tagName === 'TR')) n.setAttribute('aria-current', 'date')
    else n.removeAttribute('aria-current')
  }
}

function header() {
  const top = $('[data-top]')!
  const btn = $('[data-toggle]')!
  const box = $('[data-drawer]')!
  $$('nav a', box).forEach((a, i) => a.style.setProperty('--i', String(i)))
  const set = (open: boolean) => {
    box.hidden = !open
    btn.setAttribute('aria-expanded', String(open))
    $('.sr', btn)!.textContent = open ? 'Close the site menu' : 'Open the site menu'
    document.body.style.overflow = open ? 'hidden' : ''
    $('#main')!.inert = $('#foot')!.inert = open
    if (open) top.classList.remove('stick', 'show')
  }
  btn.addEventListener('click', (e) => { e.preventDefault(); if (box.hidden) scrollY > 90 && top.classList.add('stick', 'show'); const o = box.hidden; set(o); if (o && scrollY > 90) top.classList.add('stick', 'show') })
  btn.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); btn.click() } })
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) { set(false); btn.focus() } })
  matchMedia('(min-width: 1081px)').addEventListener('change', () => set(false))
  addEventListener('pagehide', () => set(false))
}

/* One clock for everything tied to the scroll */
function motion() {
  // Plates wait off to the side, then slide in when their base comes into view.
  const slides = $$('[data-slide]').filter((n) => !n.closest('.head, .solo, .hero') && n.parentElement!.getBoundingClientRect().top > innerHeight)
  const board = $('[data-board]')
  const show = (n: Element) => {
    n.classList.remove('wait')
    const scuff = n.parentElement?.querySelector('.scuff')
    scuff?.classList.add('go')
  }
  if (!calm.matches) {
    slides.forEach((n) => n.classList.add('wait'))
    if (board && board.getBoundingClientRect().top > innerHeight) {
      board.classList.add('wait')
      $$('tbody tr:not(.deals) td', board).forEach((n, i) => n.style.setProperty('--n', String(i % 7)))
    }
    requestAnimationFrame(() => requestAnimationFrame(() => slides.forEach((n) => n.classList.add('safe'))))
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue
        if (e.target === board) board!.classList.remove('wait')
        slides.filter((s) => s.parentElement === e.target).forEach(show)
        io.unobserve(e.target)
      }
    }, { rootMargin: '0px 0px -22% 0px' })
    new Set(slides.map((s) => s.parentElement!)).forEach((p) => io.observe(p))
    if (board) io.observe(board)
    const all = () => { slides.forEach((n) => n.classList.remove('wait')); board?.classList.remove('wait') }
    addEventListener('beforeprint', all)
    // A dish waiting off to the side never counts as near, so lazy loading would
    // only start once it slides in. Fetch it a screen and a half ahead instead.
    const near = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) {
        $$<HTMLImageElement>('.wait img', e.target).forEach((i) => (i.loading = 'eager'))
        near.unobserve(e.target)
      }
    }, { rootMargin: '150% 0px' })
    new Set(slides.map((n) => n.parentElement!)).forEach((n) => near.observe(n))
    calm.addEventListener('change', all)
  }
  // The dye only turns while you can see it.
  const spin = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('on', e.isIntersecting)))
  $$('[data-spin], .bag').forEach((n) => spin.observe(n))
  const run = $('[data-run]')
  if (run) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { run.classList.add('go'); o.disconnect() } }, { rootMargin: '0px 0px -20% 0px' }).observe(run)

  // The chalk line runs from base to base, drawn as you go.
  type Seg = { el: H; top: number; h: number }
  const fields = $$('[data-field]').map((el) => ({ el, holder: $('[data-chalk]', el)!, segs: [] as Seg[] }))
  const lay = () => {
    for (const field of fields) {
      const f = field.el.getBoundingClientRect()
      const mid = (n: Element) => { const b = n.getBoundingClientRect(); return [b.left + b.width / 2 - f.left, b.top + b.height / 2 - f.top] }
      const pts = $$('.bag, [data-way]', field.el).filter((n) => n.getClientRects().length).map(mid)
      const hero = $('.hero .bag')
      if (hero) { pts.unshift([mid(hero)[0], -30]); pts.push([f.width / 2, f.height + 30]) }
      field.holder.replaceChildren()
      let runs = pts.slice(1).map((p, i) => [...pts[i], ...p])
      if (hero && f.width < 900) {
        // On a phone the words fill the width, so the line only runs in the gaps between stops.
        const x = f.width / 2
        runs = $$('.stop, .crew', field.el).map((n) => {
          const top = Math.min(...[...n.children].map((c) => c.getBoundingClientRect().top)) - f.top
          const edge = n.getBoundingClientRect().top - f.top
          return [x, edge - 34, x, top - (n.matches('.stop-center') ? 12 : -30)]
        })
        runs.push([x, f.height - 48, x, f.height + 30])
      }
      field.segs = runs.map(([x0, y0, x, y], i) => {
        const b = make('b')
        b.append(make('i'))
        b.style.cssText = `left:${x0}px;top:${y0}px;height:${Math.hypot(x - x0, y - y0)}px;transform:rotate(${-Math.atan2(x - x0, y - y0)}rad)`
        field.holder.append(b)
        // A nearly level run still needs some scroll to draw itself over.
        return { el: b, top: y0 + (hero ? 0 : i * 60), h: Math.max(y - y0, 90) }
      })
    }
    moved()
  }

  const top = $('[data-top]')!
  const bar = $('[data-bar]')
  const ask = $('.ask')
  const note = $('[data-consent]')!
  const drawer = $('[data-drawer]')!
  const drift = $$('[data-drift]').filter((n) => !n.closest('.hero'))
  const wide = matchMedia('(min-width: 1081px)')
  const menu = $('[data-menu]')
  let last = scrollY
  let frame = 0
  const tick = () => {
    frame = 0
    const y = scrollY
    if (drawer.hidden) {
      if (y < 60) top.classList.remove('stick', 'show')
      else if (y > innerHeight * 0.7) {
        top.classList.add('stick')
        if (Math.abs(y - last) > 6) top.classList.toggle('show', (wide.matches || y < last) && !menu)
      }
    }
    if (Math.abs(y - last) > 6) note.classList.toggle('away', y > last && !note.contains(document.activeElement))
    if (Math.abs(y - last) > 6) ask?.classList.toggle('away', y > last && y > 200 && y + innerHeight < document.documentElement.scrollHeight - 700)
    bar?.classList.toggle('off', y < innerHeight * 0.5 || !drawer.hidden)
    if (Math.abs(y - last) > 6) last = y
    if (calm.matches) return
    for (const field of fields) {
      const reach = innerHeight * 0.72 - field.el.getBoundingClientRect().top
      for (const s of field.segs) s.el.style.setProperty('--p', clamp((reach - s.top) / s.h).toFixed(4))
    }
    for (const n of drift) {
      const b = n.closest('.bag')!.getBoundingClientRect()
      if (b.bottom > -100 && b.top < innerHeight + 100) n.style.transform = `translate3d(0,${(((b.top + b.height / 2) / innerHeight - 0.5) * 46).toFixed(1)}px,0)`
    }
  }
  const moved = () => { frame ||= requestAnimationFrame(tick) }
  addEventListener('scroll', moved, { passive: true })
  const sized = new ResizeObserver(lay)
  fields.forEach((x) => sized.observe(x.el))
  addEventListener('resize', moved, { passive: true })
  moved()
}

/* Pick a meal and it slides onto the plate */
function plates() {
  const box = $('[data-plates]')
  if (!box) return
  const load = () => $$<HTMLImageElement>('img[data-soon]', box).forEach((i) => (i.loading = 'eager'))
  addEventListener('load', () => setTimeout(load, 1200))
  const scuff = $('.scuff', box)!
  const swap = (id: string) => {
    const next = $(`[data-serve="${id}"]`, box)!
    const old = $('.serve.on', box)!
    if (next === old) return
    load()
    $$('.serve', box).forEach((s) => s.classList.remove('in', 'out'))
    old.classList.remove('on')
    old.classList.add('out')
    old.setAttribute('aria-hidden', 'true')
    next.classList.add('on', 'in')
    next.removeAttribute('aria-hidden')
    scuff.classList.remove('go')
    void scuff.offsetWidth
    scuff.classList.add('go')
    $$('[data-served]', box).forEach((n) => (n.hidden = n.dataset.served !== id))
  }
  box.addEventListener('animationend', (e) => (e.target as Element).classList.remove('out'))
  box.addEventListener('change', (e) => swap((e.target as HTMLInputElement).value))
  const on = $<HTMLInputElement>('input:checked', box) // browsers can remember the last pick
  if (on) swap(on.value)
}

/* Buy three muffins, get three free */
function muffinBox() {
  const box = $('[data-box]')
  if (!box) return
  const slots = $$('[data-slots] li', box)
  const count = $('[data-count]', box)!
  const send = $<HTMLAnchorElement>('[data-box-send]', box)!
  let picks: string[] = []
  const draw = (added = -1) => {
    slots.forEach((s, i) => {
      const id = picks[i]
      if (!id) return s.replaceChildren(make('span', { className: 'gap' }))
      const from = $(`[data-muffin="${id}"]`, box)!
      const b = make('button', { type: 'button', ariaLabel: `Take out ${from.dataset.name}` })
      const svg = from.querySelector('svg')!.cloneNode(true) as SVGElement
      if (i !== added) svg.style.animation = 'none'
      b.append(svg)
      s.replaceChildren(b)
    })
    const n = picks.length
    count.textContent = n === 0 ? 'Pick your first muffin.'
      : n < 3 ? `${3 - n} more to buy, then three are free.`
      : n === 3 ? 'That’s $8.67. Now pick your three free ones.'
      : n < 6 ? `${6 - n} free ${n === 5 ? 'one' : 'ones'} left.`
      : 'Six muffins for $8.67, before tax.'
    send.setAttribute('aria-disabled', String(n < 6))
    send.href = `/contact/?about=muffins&box=${picks.join(',')}#write`
  }
  box.addEventListener('click', (e) => {
    const t = e.target as Element
    const add = t.closest<H>('[data-muffin]')
    if (add) {
      if (picks.length === 6) { count.textContent = 'That box is full. Tap one to take it out.'; return }
      picks.push(add.dataset.muffin!)
      return draw(picks.length - 1)
    }
    const i = slots.indexOf(t.closest<H>('[data-slots] li')!)
    if (i >= 0 && picks[i]) {
      picks = picks.filter((_, k) => k !== i)
      draw()
      ;($('button', slots[Math.min(i, picks.length - 1)] ?? box) ?? $('[data-muffin]', box))?.focus()
      return
    }
    if (t.closest('[data-box-send]') && picks.length < 6) {
      e.preventDefault()
      count.textContent = `Pick ${6 - picks.length} more first.`
    }
  })
}

/* Map and cookie choice */
const store = {
  get: (k: string) => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* private mode: ask again next time */ } },
}
// The cookie question comes up on one page per visit, not on every page.
const asked = () => { try { return !!sessionStorage.getItem('beckers-asked') } catch { return false } }

function seats() {
  const box = $('[data-seats]')
  if (!box) return
  const range = $<HTMLInputElement>('[data-seat-range]', box)!
  const dots = $$('i', box)
  const guests = $<HTMLInputElement>('[data-form] [name=guests]')
  const draw = () => {
    const n = Number(range.value)
    dots.forEach((d, i) => d.classList.toggle('on', i < n))
    range.style.setProperty('--at', `${((n - 2) / (Number(range.max) - 2)) * 100}%`)
    $('[data-seat-n]', box)!.textContent = String(n)
    $('[data-seat-words]', box)!.textContent = n === dots.length ? 'seats. Full house!' : `of ${dots.length} seats`
  }
  const pick = () => { draw(); if (guests) guests.value = range.value }
  range.addEventListener('input', pick)
  box.addEventListener('click', (e) => { const i = dots.indexOf(e.target as H); if (i > 0) { range.value = String(i + 1); pick() } })
  draw()
}

function consent() {
  const KEY = 'beckers-map'
  const box = $('[data-consent]')!
  const map = $('[data-map]')
  const showMap = () => {
    if (!map || $('iframe', map)) return
    map.replaceChildren(make('iframe', { src: map.dataset.src!, title: 'Google map showing Becker’s Restaurant at 1601 West Prospect Road, Ashtabula', loading: 'lazy' }))
  }
  // While the note is up, keep whatever has focus above it.
  const open = () => { box.classList.remove('away'); box.hidden = false; try { sessionStorage.setItem('beckers-asked', '1') } catch { /* private mode */ } document.documentElement.style.scrollPaddingBottom = `${innerHeight - box.getBoundingClientRect().top + 24}px` }
  const close = (v: 'yes' | 'no') => { store.set(KEY, v); box.hidden = true; document.documentElement.style.scrollPaddingBottom = ''; if (v === 'yes') showMap() }
  $('[data-consent-yes]', box)!.addEventListener('click', () => close('yes'))
  $('[data-consent-no]', box)!.addEventListener('click', () => close('no'))
  $('[data-consent-open]')?.addEventListener('click', () => { open(); $('button', box)!.focus() })
  $('[data-map-load]')?.addEventListener('click', () => close('yes'))
  const had = store.get(KEY)
  if (had === 'yes') showMap()
  else if (!had && !map && !asked()) {
    // Ask once they've had a look around, not on top of the first thing they see.
    const ask = () => {
      if (scrollY < innerHeight * 1.2 || !$('[data-drawer]')!.hidden) return
      removeEventListener('scroll', ask)
      if (!store.get(KEY)) open()
    }
    addEventListener('scroll', ask, { passive: true })
  }
}

/* Menu: find a dish, and know which section you're in */
function menuPage() {
  const root = $('[data-menu]')
  if (!root) return
  const strip = $('[data-spy]', root)!
  const links = $$<HTMLAnchorElement>('a', strip)
  const secs = $$('section[id]', root)
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) for (const a of links) {
      if (a.hash === `#${e.target.id}`) {
        a.setAttribute('aria-current', 'true')
        strip.scrollTo({ left: a.offsetLeft - 24, behavior: calm.matches ? 'auto' : 'smooth' })
      } else a.removeAttribute('aria-current')
    }
  }, { rootMargin: '-30% 0px -64% 0px' })
  secs.forEach((s) => io.observe(s))
  const form = $('[data-find]', root)!
  const input = $<HTMLInputElement>('input', form)!
  form.hidden = false
  form.addEventListener('submit', (e) => e.preventDefault())
  input.addEventListener('input', () => {
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
    let any = false
    for (const s of secs) {
      let inSec = false
      for (const g of $$('[data-group]', s)) {
        const dishes = $$('[data-dish]', g)
        const hits = dishes.filter((d) => (d.hidden = !words.every((w) => d.dataset.dish!.includes(w)), !d.hidden)).length
        g.hidden = words.length > 0 && !hits && !(dishes.length === 0 && words.every((w) => g.textContent!.toLowerCase().includes(w)))
        inSec ||= !g.hidden
      }
      s.hidden = !inSec
      any ||= inSec
    }
    $('[data-none]', root)!.hidden = any
    if (words.length && root.getBoundingClientRect().top < -10) root.scrollIntoView({ behavior: 'auto' })
  })
}

/* Forms: carry over what they already told us, then a send that owns up to failure */
function forms() {
  const { y, m, d } = ashtabulaNow()
  const today = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
  $$<HTMLInputElement>('input[type=date]').forEach((i) => (i.min = today))
  $<HTMLFormElement>('[data-quick]')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const q = new URLSearchParams(new FormData(e.target as HTMLFormElement) as unknown as Record<string, string>)
    const room = q.get('event') === 'Private Room Booking'
    location.href = room ? `/private-room/?${q}#book` : `/catering/?${q}#quote`
  })
  const form = $<HTMLFormElement>('[data-form]')
  if (!form) return
  const f = (n: string) => form.elements.namedItem(n) as HTMLInputElement | null
  const q = new URLSearchParams(location.search)
  const put = (n: string, v: string | null) => {
    const el = f(n) as unknown as HTMLInputElement | HTMLSelectElement | null
    if (!el || !v) return
    if (el instanceof HTMLSelectElement && ![...el.options].some((o) => o.value === v)) return
    el.value = v
  }
  put('eventType', q.get('event'))
  put('guests', Number(q.get('guests')) > 0 ? q.get('guests') : null)
  put('eventDate', /^\d{4}-\d\d-\d\d$/.test(q.get('date') ?? '') ? q.get('date') : null)
  put('position', q.get('position'))
  if (q.get('about') === 'muffins') {
    put('subject', 'Muffin box')
    const tally = new Map<string, number>()
    for (const id of (q.get('box') ?? '').split(',').filter((s) => /^[a-z-]{3,30}$/.test(s)).slice(0, 6))
      tally.set(id, (tally.get(id) ?? 0) + 1)
    const list = [...tally].map(([id, n]) => `${n} ${id.replace(/-/g, ' ')}`).join(', ')
    put('message', `I’d like a box of mammoth muffins (buy three, get three free).\n${list ? `Flavors: ${list}\n` : ''}Day and time I’d pick up: `)
  } else if (q.get('about') === 'cake') {
    put('subject', 'Other')
    put('message', 'I’d like to ask about a cake.\nWhat it’s for: \nDay I need it: ')
  }

  const msg = $('[data-form-msg]', form)!
  const btn = $<HTMLButtonElement>('button[type=submit]', form)!
  const label = $('[data-label]', btn)!
  const idle = label.textContent!
  form.noValidate = true
  const need: Record<string, string> = { firstName: 'your first name', name: 'your name', phone: 'a phone number', email: 'an email address', message: 'a message' }
  form.addEventListener('input', (e) => (e.target as Element).removeAttribute('aria-invalid'))
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const bad: [HTMLInputElement, string][] = []
    for (const i of [...form.elements] as HTMLInputElement[]) {
      if (!i.name || i.type === 'hidden') continue
      i.removeAttribute('aria-invalid')
      if (i.required && !i.value.trim()) bad.push([i, `Please add ${need[i.name] ?? 'this'}.`])
      else if (!i.validity.valid) bad.push([i, i.type === 'email' ? 'That email address doesn’t look right.' : i.type === 'date' ? 'That date has already gone by.' : 'Please check that number.'])
    }
    if (bad.length) {
      bad.forEach(([i]) => i.setAttribute('aria-invalid', 'true'))
      msg.textContent = bad[0][1]
      bad[0][0].focus()
      return
    }
    msg.textContent = ''
    btn.disabled = true
    label.textContent = 'Sending'
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      location.href = '/thank-you/'
    } catch {
      btn.disabled = false
      label.textContent = idle
      msg.replaceChildren('That didn’t go through, and nothing you typed is lost. Try again, or call ', make('a', { href: 'tel:+14409931131', textContent: '(440) 993-1131' }), '.')
    }
  })
  addEventListener('pageshow', () => { btn.disabled = false; label.textContent = idle })
}

/* Helpers that only load when somebody asks for them */
function extras() {
  $('[data-tools]')!.hidden = false
  $$('[data-ask]').forEach((b) => b.addEventListener('click', async () => (await import('./chat')).openChat(b)))
  $('[data-listen]')!.addEventListener('click', async () => (await import('./listen')).openPlayer())
  const comfort = (open: boolean) => {
    const have = $('.alm-a11y-btn')
    if (have) return have.click()
    const s = make('script', { src: '/accessibility-widget.js' })
    s.dataset.accent = '#45269c'
    if (open) s.onload = () => setTimeout(() => $('.alm-a11y-btn')?.click(), 50)
    document.head.append(s)
  }
  $('[data-comfort]')!.addEventListener('click', () => comfort(true))
  if (store.get('alm_a11y_v1')) comfort(false)
}

live()
setInterval(live, 60_000)
header()
motion()
plates()
muffinBox()
consent()
seats()
menuPage()
forms()
extras()
