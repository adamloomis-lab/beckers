// "Listen to this page". Plays recorded audio when it matches today's wording,
// and the device's own voice when it doesn't, so old audio can never play.
// @ts-expect-error plain JavaScript shared with scripts/narrate.mjs
import { chunkForSpeech, expandForSpeech } from '../../shared/speech.mjs'
// @ts-expect-error plain JavaScript shared with scripts/narrate.mjs
import { collectSections } from '../../shared/narrationDom.mjs'

type Part = { text: string; title: string; el: Element }
let box: HTMLElement | null = null
const sha1 = async (t: string) =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(t)))].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 12)

export async function openPlayer() {
  if (box) return
  const slug = location.pathname === '/' ? 'home' : location.pathname.replace(/^\/|\/$/g, '').replace(/\//g, '-')
  const parts: Part[] = (collectSections() as { title: string; text: string; element: Element }[]).flatMap((s) =>
    (chunkForSpeech(s.text, 760) as string[]).map((text) => ({ text, title: s.title, el: s.element })))
  if (!parts.length) return
  const have: Record<string, string> = await fetch('/audio/narration/manifest.json').then((r) => r.json()).catch(() => ({}))
  const audio = new Audio()
  const voice = window.speechSynthesis
  let at = 0
  let run = 0
  let playing = false

  box = document.createElement('section')
  box.className = 'player'
  box.setAttribute('aria-label', 'Listen to this page')
  box.innerHTML = '<header><h2>Listen</h2><button class="x" type="button" aria-label="Stop and close">×</button></header><div><p aria-live="polite"></p><nav aria-label="Playback"><button type="button">Back</button><button type="button">Pause</button><button type="button">Next</button></nav></div>'
  document.body.append(box)
  const [x, prev, toggle, next] = box.querySelectorAll('button')
  const line = box.querySelector('p')!
  const hush = () => { run++; audio.pause(); voice?.cancel(); document.querySelectorAll('.narrating').forEach((n) => n.classList.remove('narrating')) }
  const play = async (i: number) => {
    hush()
    if (i < 0 || i >= parts.length) { at = 0; playing = false; toggle.textContent = 'Play'; return }
    const mine = run
    at = i
    playing = true
    toggle.textContent = 'Pause'
    const p = parts[i]
    line.textContent = `${p.title} (${i + 1} of ${parts.length})`
    p.el.classList.add('narrating')
    p.el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
    const done = () => mine === run && void play(i + 1)
    const speak = () => {
      if (mine !== run || !voice) return
      const u = new SpeechSynthesisUtterance(expandForSpeech(p.text) as string)
      u.rate = 0.96
      u.onend = done
      voice.speak(u)
    }
    const id = await sha1(expandForSpeech(p.text) as string)
    if (mine !== run) return
    if (!have[`${slug}/${id}`]) return speak()
    audio.src = `/audio/narration/${slug}/${id}.mp3`
    audio.onended = done
    audio.play().catch(speak)
  }
  prev.onclick = () => play(Math.max(0, at - 1))
  next.onclick = () => play(at + 1)
  toggle.onclick = () => { if (playing) { hush(); playing = false; toggle.textContent = 'Play' } else void play(at) }
  x.onclick = () => { hush(); box?.remove(); box = null; document.querySelector<HTMLElement>('[data-listen]')?.focus() }
  addEventListener('pagehide', hush)
  toggle.focus()
  void play(0)
}
