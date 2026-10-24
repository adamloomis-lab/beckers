import { useEffect, useRef, useState } from 'react'
import { Headphones, Play, Pause, SkipBack, SkipForward, X, ChevronDown, ChevronUp } from 'lucide-react'
import { useLocation } from 'wouter'
import { speech, pickVoice, warmVoices, sha1Hex } from '../lib/readAloud'
import { collectSections } from '../lib/narration'

// "Listen to this page": an audio tour of the current page in Adam's voice.
// Sections are read directly off the rendered DOM so any copy change is
// picked up automatically. Audio files live at
// /audio/narration/<slug>/<sha1>.mp3 where sha1 is over the SPOKEN
// (expanded) text; a missing file falls back to the browser voice reading
// the CURRENT text, so stale audio can never play.

type Section = { index: number; title: string; text: string; element: Element }
type Chunk = { text: string; hash: string; parent: Section }

const slugFor = (path: string) => (path === '/' ? 'home' : path.replace(/^\//, '').replace(/\//g, '-'))

function clearHighlight() {
  document.querySelectorAll('.narrate-active').forEach((el) => el.classList.remove('narrate-active'))
}

function highlight(el?: Element | null) {
  clearHighlight()
  if (!el) return
  el.classList.add('narrate-active')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

export default function NarrationPlayer() {
  const [path] = useLocation()
  const [openPanel, setOpenPanel] = useState(false)
  const [pillMinimized, setPillMinimized] = useState(true)
  const [chunks, setChunks] = useState<Chunk[]>([])
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const runRef = useRef(0)
  const openRef = useRef(false)

  useEffect(() => warmVoices(), [])

  // The pill starts minimized. Restore the visitor's choice (per session, per
  // visit): '0' means they opened it, missing or '1' keeps the icon.
  useEffect(() => {
    try {
      if (sessionStorage.getItem('beckers-narrate-min') === '0') setPillMinimized(false)
    } catch { /* private mode */ }
  }, [])

  // Read (and re-read) the sections off the current page. A debounced
  // MutationObserver picks up late content (client-only strips, async lists).
  const rebuild = async () => {
    // @ts-expect-error - runtime .mjs, no declarations; resolves via Vite.
    const { chunkForSpeech, expandForSpeech } = await import('../../shared/speech.mjs')
    const sections = collectSections({ forGeneration: false }) as Section[]
    const slug = slugFor(path)
    const out: Chunk[] = []
    for (const s of sections) {
      const parts = chunkForSpeech(s.text, 760) as string[]
      for (const text of parts) {
        // eslint-disable-next-line no-await-in-loop
        const hash = await sha1Hex(expandForSpeech(text))
        out.push({ text, hash, parent: s })
      }
    }
    // Rewrite the slug into a data attr so the audio path is deterministic.
    document.body.dataset.narrateSlug = slug
    setChunks(out)
  }

  useEffect(() => {
    // Reset + rebuild on navigation.
    setOpenPanel(false)
    setIdx(0)
    openRef.current = false
    let cancelled = false
    const doRebuild = () => {
      if (cancelled) return
      rebuild()
    }
    // Small delay to let the page paint.
    const t = setTimeout(doRebuild, 250)
    // Re-scan when the DOM settles further (async content).
    const main = typeof document !== 'undefined' ? document.querySelector('main') : null
    let obsTimer: ReturnType<typeof setTimeout> | null = null
    const observer = main
      ? new MutationObserver(() => {
          if (openRef.current) return // never rescan mid-playback
          if (obsTimer) clearTimeout(obsTimer)
          obsTimer = setTimeout(doRebuild, 400)
        })
      : null
    observer?.observe(main!, { subtree: true, childList: true, characterData: true })
    return () => {
      cancelled = true
      clearTimeout(t)
      if (obsTimer) clearTimeout(obsTimer)
      observer?.disconnect()
      stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path])

  const stop = () => {
    runRef.current += 1
    const a = audioRef.current
    if (a) {
      a.onended = null
      a.onerror = null
      a.pause()
    }
    speech?.cancel()
    clearHighlight()
    setPlaying(false)
    openRef.current = false
  }

  if (chunks.length === 0) return null
  const current = chunks[idx]

  function speakFallback(text: string, run: number, onDone: () => void) {
    if (!speech) {
      onDone()
      return
    }
    const u = new SpeechSynthesisUtterance(text)
    const voice = pickVoice()
    if (voice) u.voice = voice
    u.rate = 0.95
    u.onend = () => {
      if (runRef.current === run) onDone()
    }
    u.onerror = () => {
      if (runRef.current === run) onDone()
    }
    speech.speak(u)
  }

  function playSection(i: number) {
    stop()
    const chunk = chunks[i]
    if (!chunk) {
      setIdx(0)
      return
    }
    const run = runRef.current
    setIdx(i)
    setPlaying(true)
    openRef.current = true
    highlight(chunk.parent.element)
    const advance = () => {
      if (runRef.current !== run) return
      if (i + 1 < chunks.length) playSection(i + 1)
      else {
        stop()
        setIdx(0)
      }
    }

    let audio = audioRef.current
    if (!audio) {
      audio = new Audio()
      audioRef.current = audio
    }
    // Latch: a missing mp3 fires BOTH onerror AND play() rejection; without the
    // latch the fallback ran twice and advanced two chunks, skipping one.
    let settled = false
    const fallback = () => {
      if (settled || runRef.current !== run) return
      settled = true
      speakFallback(chunk.text, run, advance)
    }
    audio.onended = () => {
      if (settled || runRef.current !== run) return
      settled = true
      advance()
    }
    audio.onerror = fallback
    const slug = document.body.dataset.narrateSlug || slugFor(path)
    audio.src = `/audio/narration/${slug}/${chunk.hash}.mp3`
    audio.play().catch(fallback)
  }

  const toggle = () => {
    if (playing) stop()
    else playSection(idx)
  }

  const minimize = () => {
    setPillMinimized(true)
    try { sessionStorage.setItem('beckers-narrate-min', '1') } catch { /* ignore */ }
  }
  const restore = () => {
    setPillMinimized(false)
    try { sessionStorage.setItem('beckers-narrate-min', '0') } catch { /* ignore */ }
  }

  // Dock top offset in REM (not px): the header is rem-sized, so with enlarged
  // text a px offset lets the navbar strip swallow taps on the pill.
  return (
    <div className="narration-dock fixed right-4 top-24 z-30 flex flex-col items-end lg:right-8 lg:top-28">
      {!openPanel ? (
        pillMinimized ? (
          <button
            type="button"
            onClick={restore}
            aria-label="Show 'Listen to this page' button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card/95 text-brick shadow-[0_14px_34px_-14px_rgba(52,26,46,0.45)] backdrop-blur transition-all hover:border-brick"
          >
            <Headphones size={17} />
          </button>
        ) : (
          <div className="inline-flex items-center gap-1 rounded-full border border-line bg-card/95 pl-3.5 pr-1.5 py-2 shadow-[0_14px_34px_-14px_rgba(52,26,46,0.45)] backdrop-blur">
            <button
              type="button"
              onClick={() => {
                setOpenPanel(true)
                playSection(0)
              }}
              className="inline-flex min-h-[36px] items-center gap-2 font-sans text-[13px] font-semibold text-ink transition-colors hover:text-brick"
            >
              <Headphones size={16} className="text-brick" />
              Listen to this page
            </button>
            <button
              type="button"
              onClick={minimize}
              aria-label="Minimize"
              className="grid h-8 w-8 place-items-center rounded-full text-ink-faint transition-colors hover:bg-paper-2 hover:text-ink"
            >
              <ChevronUp size={14} />
            </button>
          </div>
        )
      ) : (
        <section
          aria-label="Page narration player"
          className="chat-pop w-[min(92vw,320px)] rounded-2xl border border-line bg-card p-4 shadow-[0_28px_60px_-24px_rgba(52,26,46,0.5)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-sans text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                Listen to this page
              </p>
              <p className="mt-0.5 truncate font-display text-[16px] font-semibold text-ink">
                {current?.parent.title}
              </p>
              <p className="font-sans text-[11.5px] text-ink-faint" aria-live="polite">
                Part {idx + 1} of {chunks.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                stop()
                setOpenPanel(false)
                setIdx(0)
              }}
              aria-label="Close the narration player"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink-faint transition-colors hover:bg-paper-2 hover:text-ink"
            >
              <X size={15} />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => playSection(Math.max(0, idx - 1))}
              disabled={idx === 0}
              aria-label="Previous section"
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-brick hover:text-brick disabled:opacity-35"
            >
              <SkipBack size={17} />
            </button>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? 'Pause narration' : 'Play narration'}
              className="grid h-14 w-14 place-items-center rounded-full bg-brick text-on-brick shadow-[0_12px_26px_-10px_rgba(74,36,64,0.8)] transition-transform hover:scale-105 active:scale-95"
            >
              {playing ? <Pause size={22} /> : <Play size={22} className="ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={() => playSection(Math.min(chunks.length - 1, idx + 1))}
              disabled={idx >= chunks.length - 1}
              aria-label="Next section"
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-brick hover:text-brick disabled:opacity-35"
            >
              <SkipForward size={17} />
            </button>
          </div>

          <div className="mt-3 flex gap-1.5" aria-hidden>
            {chunks.map((c, i) => (
              <span
                key={`${c.hash}-${i}`}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  i < idx ? 'bg-gold' : i === idx ? 'bg-brick' : 'bg-line'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              stop()
              setOpenPanel(false)
              minimize()
            }}
            className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-faint transition-colors hover:text-ink"
          >
            <ChevronDown size={12} /> Minimize
          </button>
        </section>
      )}
    </div>
  )
}
