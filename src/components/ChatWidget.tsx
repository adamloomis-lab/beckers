import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'wouter'
import { X, Send, ArrowRight, Volume2, Square, Mic, MessageCircle } from 'lucide-react'
import { speech, pickVoice, warmVoices } from '../lib/readAloud'

type Chip = { href: string; label: string }
type Msg = { role: 'user' | 'assistant'; content: string; chips?: Chip[] }

// The model appends [[link:/path|Label]] directives; strip them from prose
// and keep only safe internal paths as navigation chips.
function extractChips(text: string): { content: string; chips: Chip[] } {
  const chips: Chip[] = []
  const content = text
    .replace(/\[\[link:([^\]|]+)\|([^\]]+)\]\]/g, (_, href: string, label: string) => {
      if (href.startsWith('/') && !href.startsWith('//') && chips.length < 2) {
        chips.push({ href: href.trim(), label: label.trim() })
      }
      return ''
    })
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  return { content, chips }
}

function makeOpener(): Msg {
  const h = new Date().getHours()
  const greeting =
    h < 12
      ? 'Good morning! Hope your day is off to a great start.'
      : h < 17
        ? 'Hey, great to see you! Hope you are having a wonderful afternoon.'
        : 'Good evening! Thanks for stopping by.'
  return {
    role: 'assistant',
    content: `${greeting} Ask me about the menu, hours, catering, or events. For a table or to plan an event, call us at (440) 993-1131.`,
  }
}

const STARTERS = [
  'What are your hours?',
  'Do you cater events?',
  'What is on the breakfast menu?',
]

type SpeechRecognitionLike = {
  lang: string
  interimResults: boolean
  continuous: boolean
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null
  onend: (() => void) | null
  onerror: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}
const RecognitionCtor =
  typeof window !== 'undefined'
    ? ((window as unknown as Record<string, unknown>).SpeechRecognition ??
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition)
    : undefined

// Floating restaurant assistant. Talks to /api/chat (Netlify function backed
// by Anthropic, grounded strictly on the site's real content). Designed to read
// easily: a labeled launcher, 16px body text, 44px+ tap targets, soft motion,
// and a Listen button that reads any answer aloud in Adam's voice.
export default function ChatWidget() {
  const [, navigate] = useLocation()
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>(() => [makeOpener()])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [showGreeting, setShowGreeting] = useState(false)
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null)
  const [loadingIdx, setLoadingIdx] = useState<number | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => warmVoices(), [])

  // Mic (voice input): render only after mount so SSR and client agree.
  const [micReady, setMicReady] = useState(false)
  const [listening, setListening] = useState(false)
  const recRef = useRef<SpeechRecognitionLike | null>(null)
  useEffect(() => {
    setMicReady(Boolean(RecognitionCtor))
  }, [])

  function toggleMic() {
    if (listening) {
      recRef.current?.stop()
      return
    }
    if (!RecognitionCtor) return
    const rec = new (RecognitionCtor as new () => SpeechRecognitionLike)()
    rec.lang = 'en-US'
    rec.interimResults = true
    rec.continuous = false
    rec.onresult = (e) => {
      const t = Array.from({ length: e.results.length }, (_, i) => e.results[i][0].transcript).join('')
      setDraft(t)
    }
    rec.onend = () => {
      setListening(false)
      recRef.current = null
    }
    rec.onerror = () => {
      setListening(false)
      recRef.current = null
    }
    recRef.current = rec
    setListening(true)
    rec.start()
  }

  // ONE persistent audio element, reused for every playback. First tap unlocks
  // it on iOS; later src changes inherit that permission, so the voice never
  // silently downgrades to the system voice on mobile.
  const stopSpeaking = () => {
    const a = audioRef.current
    if (a) {
      a.onended = null
      a.onerror = null
      a.onplaying = null
      a.pause()
    }
    speech?.cancel()
    setSpeakingIdx(null)
  }

  // Set/unset body flag so CSS can hide the narration dock while the chat is open.
  useEffect(() => {
    if (typeof document === 'undefined') return
    if (open) document.body.dataset.chatOpen = '1'
    else delete document.body.dataset.chatOpen
    return () => {
      delete document.body.dataset.chatOpen
    }
  }, [open])

  // Never keep talking (or listening) after the chat closes or unmounts.
  useEffect(() => {
    if (!open) {
      stopSpeaking()
      setLoadingIdx(null)
      recRef.current?.abort()
    }
    return () => {
      stopSpeaking()
      recRef.current?.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function speakWithBrowser(text: string, idx: number) {
    if (!speech) return
    const u = new SpeechSynthesisUtterance(text)
    const voice = pickVoice()
    if (voice) u.voice = voice
    u.rate = 0.95
    u.onend = () => setSpeakingIdx((s) => (s === idx ? null : s))
    u.onerror = () => setSpeakingIdx((s) => (s === idx ? null : s))
    setSpeakingIdx(idx)
    speech.speak(u)
  }

  function toggleSpeak(text: string, idx: number) {
    if (speakingIdx === idx || loadingIdx === idx) {
      stopSpeaking()
      setLoadingIdx(null)
      return
    }
    stopSpeaking()
    setLoadingIdx(idx)
    let a = audioRef.current
    if (!a) {
      a = new Audio()
      audioRef.current = a
    }
    let fellBack = false
    const fallback = () => {
      if (fellBack) return
      fellBack = true
      setLoadingIdx((v) => (v === idx ? null : v))
      speakWithBrowser(text, idx)
    }
    a.onended = () => {
      if (audioRef.current === a) stopSpeaking()
    }
    a.onerror = fallback
    a.onplaying = () => {
      setLoadingIdx((v) => (v === idx ? null : v))
      setSpeakingIdx(idx)
    }
    // Direct GET src: playback starts inside the tap gesture, which iOS
    // requires; the request streams while the element buffers.
    a.src = `/api/tts?text=${encodeURIComponent(text)}`
    a.play().catch(fallback)
  }

  // First-visit nudge, once per session, after the visitor has settled in.
  useEffect(() => {
    // Retired in the bakery-case redesign: no popups over the first screen.
    // The launcher button is always there for anyone who wants it.
    const nudge = false
    if (open || !nudge) return
    let seen = false
    try {
      seen = sessionStorage.getItem('beckers-chat-greeted') === '1'
    } catch {
      /* private mode: just show it */
    }
    if (seen) return

    let done = false
    const cleanup = () => {
      clearTimeout(dwell)
      window.removeEventListener('scroll', onScroll)
    }
    const reveal = () => {
      if (done) return
      done = true
      setShowGreeting(true)
      cleanup()
    }
    const onScroll = () => {
      if (window.scrollY > 700) reveal()
    }
    const dwell = setTimeout(reveal, 12000)
    window.addEventListener('scroll', onScroll, { passive: true })
    return cleanup
  }, [open])

  const dismissGreeting = () => {
    setShowGreeting(false)
    try {
      sessionStorage.setItem('beckers-chat-greeted', '1')
    } catch {
      /* ignore */
    }
  }

  const toggleOpen = () => {
    setOpen((v) => !v)
    dismissGreeting()
  }

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, open])

  async function send(text?: string) {
    const content = (text ?? draft).trim()
    if (!content || busy) return
    const next: Msg[] = [...msgs, { role: 'user', content }]
    setMsgs(next)
    setDraft('')
    setBusy(true)
    try {
      // Send the visitor's local clock so the model can reciprocate a real greeting.
      const clock = new Date().toLocaleString('en-US', {
        weekday: 'short',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(1), clock }), // opener is client-side only
      })

      if (res.headers.get('x-cdm-stream') === '1' && res.body) {
        setMsgs((m) => [...m, { role: 'assistant', content: '' }])
        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let full = ''
        for (;;) {
          const { done, value } = await reader.read()
          if (done) break
          full += decoder.decode(value, { stream: true })
          // The stream opens with a keepalive space; keep the visible bubble tidy.
          const visible = extractChips(full.replace(/^\s+/, '')).content
          setMsgs((m) => {
            const copy = m.slice()
            copy[copy.length - 1] = { role: 'assistant', content: visible }
            return copy
          })
        }
        const { content: finalText, chips } = extractChips(full.replace(/^\s+/, ''))
        setMsgs((m) => {
          const copy = m.slice()
          copy[copy.length - 1] = {
            role: 'assistant',
            content: finalText || 'Sorry, I came up empty. Please call us and we will help.',
            chips,
          }
          return copy
        })
      } else {
        const data = (await res.json()) as { reply?: string; error?: string }
        setMsgs((m) => [
          ...m,
          {
            role: 'assistant',
            content:
              data.reply ??
              data.error ??
              'Something went wrong. Please reach us through the contact page.',
          },
        ])
      }
    } catch {
      setMsgs((m) => [
        ...m,
        { role: 'assistant', content: 'I could not connect just now. Please try again in a moment.' },
      ])
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      {/* Launcher: bottom-right on all sizes. Sits above the mobile action
          bar / desktop sticky pill. */}
      <div className="group fixed bottom-24 right-4 z-40 lg:bottom-28 lg:right-8">
        {showGreeting && !open && (
          <div className="absolute bottom-full right-0 mb-3 w-64 rounded-2xl border border-line bg-card p-4 shadow-[0_28px_60px_-24px_rgba(52,26,46,0.5)]">
            <button
              type="button"
              onClick={dismissGreeting}
              aria-label="Dismiss"
              className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full text-ink-faint transition-colors hover:bg-paper-2 hover:text-ink"
            >
              <X size={13} />
            </button>
            <button type="button" onClick={toggleOpen} className="flex items-start gap-2.5 pr-4 text-left">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brick">
                <MessageCircle size={16} className="text-gold-light" />
              </span>
              <span>
                <span className="block font-display text-[15px] font-semibold text-ink">Questions? Just ask.</span>
                <span className="mt-0.5 block text-[13px] leading-relaxed text-ink-soft">
                  Menu, hours, catering. We can even read the answers out loud.
                </span>
              </span>
            </button>
            <span aria-hidden className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-b border-r border-line bg-card" />
          </div>
        )}

        <button
          type="button"
          onClick={toggleOpen}
          aria-label={open ? 'Close chat' : 'Chat with us'}
          aria-expanded={open}
          className={`relative inline-flex items-center justify-center gap-2.5 rounded-full border border-ink bg-ink text-cream shadow-[0_14px_34px_rgba(0,0,0,0.35)] transition-all hover:bg-brick hover:border-brick hover:-translate-y-0.5 active:scale-95 ${
            open ? 'h-14 w-14' : 'py-3.5 pl-4 pr-5 min-h-[44px]'
          }`}
        >
          {!open && (
            <span aria-hidden className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-brick ring-2 ring-paper" />
          )}
          {open ? (
            <X size={24} />
          ) : (
            <>
              <MessageCircle size={22} className="text-gold-light" />
              <span className="text-[15px] font-semibold">Chat with us</span>
            </>
          )}
        </button>
      </div>

      {open && (
        <section
          aria-label="Becker's Restaurant chat assistant"
          className="chat-pop fixed inset-x-3 bottom-44 z-40 flex max-h-[68dvh] flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-[0_30px_70px_-20px_rgba(32,20,30,0.5)] sm:inset-x-auto sm:right-4 sm:w-[min(92vw,420px)] lg:bottom-48 lg:right-8"
        >
          <header className="flex items-center gap-3.5 border-b border-line bg-brick px-5 py-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream/10">
              <MessageCircle size={22} className="text-gold-light" />
            </span>
            <div>
              <p className="font-display text-[19px] font-semibold leading-tight text-cream">Ask us anything</p>
              <p className="mt-0.5 font-sans text-[12px] text-cream-faint">
                Becker's Restaurant · automated assistant
              </p>
            </div>
          </header>

          <div ref={scroller} className="flex-1 space-y-3.5 overflow-y-auto px-4 py-5">
            {msgs.map((m, i) => (
              <div key={`${i}-${m.role}`} className="chat-msg">
                <div
                  className={`max-w-[88%] px-4 py-3 text-[16px] leading-relaxed ${
                    m.role === 'user'
                      ? 'ml-auto rounded-2xl rounded-br-md bg-brick text-on-brick'
                      : 'rounded-2xl rounded-bl-md border border-line bg-paper text-ink'
                  }`}
                >
                  {m.content}
                  {m.chips && m.chips.length > 0 && (
                    <span className="mt-3 flex flex-wrap gap-2">
                      {m.chips.map((c) => (
                        <button
                          key={c.href}
                          type="button"
                          onClick={() => navigate(c.href)}
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-brick/40 bg-card px-3.5 py-2 font-sans text-[14px] font-semibold text-brick transition-colors hover:bg-brick hover:text-on-brick"
                        >
                          {c.label} <ArrowRight size={13} />
                        </button>
                      ))}
                    </span>
                  )}
                </div>
                {m.role === 'assistant' && m.content && (
                  <button
                    type="button"
                    onClick={() => toggleSpeak(m.content, i)}
                    aria-pressed={speakingIdx === i}
                    className={`mt-1.5 inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 py-1.5 font-sans text-[13px] font-semibold transition-colors ${
                      speakingIdx === i || loadingIdx === i
                        ? 'bg-brick text-on-brick'
                        : 'text-ink-faint hover:bg-paper-2 hover:text-brick'
                    }`}
                  >
                    {loadingIdx === i ? (
                      <>
                        <span className="inline-flex items-center gap-1" aria-hidden>
                          <span className="typing-dot !bg-current" />
                          <span className="typing-dot !bg-current" style={{ animationDelay: '0.18s' }} />
                          <span className="typing-dot !bg-current" style={{ animationDelay: '0.36s' }} />
                        </span>
                        <span className="sr-only">Loading audio</span>
                      </>
                    ) : speakingIdx === i ? (
                      <>
                        <Square size={13} /> Stop
                      </>
                    ) : (
                      <>
                        <Volume2 size={15} /> Listen
                      </>
                    )}
                  </button>
                )}
              </div>
            ))}
            {msgs.length === 1 && !busy && (
              <div className="flex flex-wrap gap-2 pt-1">
                {STARTERS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="min-h-[44px] rounded-xl border border-line bg-card px-4 py-2.5 text-left font-sans text-[14.5px] text-ink-soft transition-colors hover:border-brick hover:text-brick"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            {busy && (
              <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-line bg-paper px-4 py-3.5">
                <span className="typing-dot" />
                <span className="typing-dot" style={{ animationDelay: '0.18s' }} />
                <span className="typing-dot" style={{ animationDelay: '0.36s' }} />
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              send()
            }}
            className="flex items-center gap-2 border-t border-line bg-card p-3"
          >
            {micReady && (
              <button
                type="button"
                onClick={toggleMic}
                aria-label={listening ? 'Stop listening' : 'Ask your question by voice'}
                aria-pressed={listening}
                className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  listening
                    ? 'animate-pulse border-[#c0392b] bg-[#c0392b] text-white'
                    : 'border-line bg-paper text-ink-soft hover:border-brick hover:text-brick'
                }`}
              >
                <Mic size={19} />
              </button>
            )}
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={listening ? 'Listening…' : 'Type or tap the mic'}
              aria-label="Your question"
              className="w-full rounded-xl border border-line bg-paper px-4 py-3 text-[16px] text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-brick"
            />
            <button
              type="submit"
              disabled={busy || !draft.trim()}
              aria-label="Send"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brick text-on-brick transition-colors hover:bg-brick-dark disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </form>
          <p className="border-t border-line bg-paper-2 px-4 py-2.5 text-[12px] leading-snug text-ink-faint">
            This assistant is automated. No allergen or dietary advice, and no reservations here.
            Please call the restaurant for those.
          </p>
        </section>
      )}
    </>
  )
}
