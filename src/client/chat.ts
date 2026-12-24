// "Ask us": a small window onto /api/chat. Loaded the first time it's opened.
const h = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const n = Object.assign(document.createElement(tag), props)
  n.append(...kids)
  return n
}
const PAGES = new Set(['/menu', '/bakery', '/catering', '/private-room', '/our-story', '/careers', '/contact'])
type Msg = { role: 'user' | 'assistant'; content: string }
let box: HTMLElement | null = null
let back: HTMLElement | null = null

export function openChat(from: HTMLElement) {
  back = from
  if (box) { box.hidden = false; box.querySelector('input')!.focus(); return }
  const log = h('div', { className: 'log' })
  log.setAttribute('role', 'log')
  log.append(h('p', { textContent: 'Hi! Ask me about the menu, hours, catering or the private room. I’m an AI helper, so for allergies please ask your server.' }))
  const input = h('input', { type: 'text', name: 'q', placeholder: 'What comes in a bread bowl?', autocomplete: 'off', maxLength: 500 })
  input.setAttribute('aria-label', 'Your question')
  const send = h('button', { className: 'btn btn-dye', type: 'submit' }, h('span', { textContent: 'Ask' }))
  const form = h('form', {}, input, send)
  const x = h('button', { className: 'x', type: 'button', textContent: '×' })
  x.setAttribute('aria-label', 'Close the chat')
  box = h('section', { className: 'chat' }, h('header', {}, h('h2', { textContent: 'Ask us' }), x), log, form)
  box.setAttribute('role', 'dialog')
  box.setAttribute('aria-label', 'Ask Becker’s')
  const close = () => { box!.hidden = true; back?.focus() }
  x.addEventListener('click', close)
  box.addEventListener('keydown', (e) => e.key === 'Escape' && close())
  const history: Msg[] = []
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const q = input.value.trim()
    if (!q || send.disabled) return
    input.value = ''
    log.append(h('p', { className: 'me', textContent: q }))
    const a = h('p', { textContent: 'One second...' })
    log.append(a)
    log.scrollTop = log.scrollHeight
    send.disabled = true
    history.push({ role: 'user', content: q })
    let full = ''
    const paint = () => { a.textContent = full.replace(/\[\[link:[^\]]*\]\]/g, '').replace(/\[\[?l?i?n?k?:?[^\]]*$/, '').trim() || 'One second...'; log.scrollTop = log.scrollHeight }
    try {
      const res = await fetch('/api/chat', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: history, clock: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) }),
      })
      if (!res.ok || res.headers.get('x-cdm-stream') !== '1' || !res.body) throw new Error(String(res.status))
      const r = res.body.getReader()
      const dec = new TextDecoder()
      for (;;) { const { done, value } = await r.read(); if (done) break; full += dec.decode(value, { stream: true }); paint() }
      if (!full.trim()) throw new Error('empty')
      history.push({ role: 'assistant', content: full.trim() })
      const links = [...full.matchAll(/\[\[link:([^\]|]+)\|([^\]]+)\]\]/g)].filter((l) => PAGES.has(l[1].replace(/\/$/, '')))
      if (links.length) log.append(h('div', { className: 'go' }, ...links.map((l) => h('a', { href: `${l[1].replace(/\/$/, '')}/`, textContent: l[2] }))))
    } catch {
      history.pop()
      a.replaceChildren('I can’t answer right now. Call ', h('a', { href: 'tel:+14409931131', textContent: '(440) 993-1131' }), ' or ', h('a', { href: '/contact/#write', textContent: 'send a note' }), '.')
    }
    send.disabled = false
    log.scrollTop = log.scrollHeight
  })
  document.body.append(box)
  input.focus()
}
