// Extract the readable text of a page directly from the rendered DOM. Used by
// both NarrationPlayer (in the browser) and scripts/narrate.mjs (via
// puppeteer). MUST be self-contained: puppeteer serializes it with
// toString(), so no imports or module-scope references survive.
//
// Rules (from Moose 2070 rewrite):
//   - Walk top-level <section>s of <main>, in document order.
//   - Extract via clone.innerHTML.replace(/<[^>]*>/g,' ') + textarea entity
//     decode. (innerText fails on detached clones; textContent glues words.)
//   - Drop sections whose expanded readable text is under 25 chars.
//   - Drop nodes matching [data-narrate-skip] (decoration, live tickers).
//   - Include [data-narrate-live] in live playback (its text is current) but
//     the generator excludes it so the pre-gen never bakes a stale value.
//   - Stamp each kept <section> with data-narrate-index so the player and the
//     generator agree on which element goes with which chunk.

export function collectSections({ forGeneration = false } = {}) {
  const main = document.querySelector('main')
  if (!main) return []
  const decoder = document.createElement('textarea')
  const sections = Array.from(main.querySelectorAll(':scope > section'))
  const kept = []
  let idx = 0
  for (const section of sections) {
    if (section.hasAttribute('data-narrate-skip')) continue
    if (forGeneration && section.hasAttribute('data-narrate-live')) continue

    const clone = section.cloneNode(true)
    // Strip [data-narrate-skip] descendants (ticking countdowns, decorative bits).
    clone.querySelectorAll('[data-narrate-skip]').forEach((el) => el.remove())
    if (forGeneration) {
      clone.querySelectorAll('[data-narrate-live]').forEach((el) => el.remove())
    }
    // Drop small link/button labels ("Get Directions", chips) so a listener
    // does not hear button labels interrupting a paragraph.
    clone.querySelectorAll('a[class*="btn"], button[class*="btn"], a[class*="chip"], button[class*="chip"]').forEach((el) => el.remove())

    const raw = clone.innerHTML.replace(/<[^>]*>/g, ' ')
    decoder.innerHTML = raw
    const text = decoder.value.replace(/\s+/g, ' ').trim()
    if (text.length < 25) continue

    // The player relies on this index to know which section to highlight.
    section.setAttribute('data-narrate-index', String(idx))
    const title =
      section.querySelector('h1, h2, h3')?.textContent?.trim().replace(/\s+/g, ' ') || `Part ${idx + 1}`
    kept.push({ index: idx, title, text, element: section })
    idx += 1
  }
  return kept
}
