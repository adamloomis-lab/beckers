// Single source of truth for how Becker's copy is spoken aloud.
// Imported by BOTH netlify/functions/tts.mjs AND scripts/narrate.mjs so the
// live "Listen" button and the pre-generated narration audio always agree.
// (The narrate script hashes the EXPANDED text, so any drift silently re-bills
// every section and ships audio that no longer matches the live endpoint.)
//
// ORDER MATTERS. Apply in this order so earlier rules never eat later matches:
//   1. Money (spelled to words FIRST, so numbers below stay untouched)
//   2. Grouped bare numerals (twenty four thousand three hundred ten)
//   3. Phone numbers (digit by digit, comma pauses)
//   4. ZIP codes (anchored to state)
//   5. Years (nineteen eighty five, twenty twenty six)
//   6. Street numbers (grouped read, not totalled)
//   7. Clock times ("H in the morning", noon, midnight)
//   8. Abbreviations (Road, Boulevard, Ohio, and, etc.)
//   9. Trailing abbreviation-period cleanup (mid-sentence "pm." trap)

// ---------------------------------------------------------------------------
// numberToWords: 0..999,999,999 -> English words. Used for money and grouped
// bare numerals. Returns lower case; caller decides context.
// ---------------------------------------------------------------------------
const ONES = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight',
  'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
  'sixteen', 'seventeen', 'eighteen', 'nineteen',
]
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

function under1000(n) {
  if (n < 20) return ONES[n]
  if (n < 100) {
    const t = Math.floor(n / 10)
    const o = n % 10
    return o ? `${TENS[t]} ${ONES[o]}` : TENS[t]
  }
  const h = Math.floor(n / 100)
  const rest = n % 100
  return rest ? `${ONES[h]} hundred ${under1000(rest)}` : `${ONES[h]} hundred`
}

export function numberToWords(n) {
  n = Math.floor(Number(n))
  if (!Number.isFinite(n) || n < 0) return String(n)
  if (n === 0) return 'zero'
  const parts = []
  const millions = Math.floor(n / 1_000_000)
  const thousands = Math.floor((n % 1_000_000) / 1000)
  const rest = n % 1000
  if (millions) parts.push(`${under1000(millions)} million`)
  if (thousands) parts.push(`${under1000(thousands)} thousand`)
  if (rest) parts.push(under1000(rest))
  return parts.join(' ')
}

// Years read like humans say them: 1985 -> "nineteen eighty five", 2026 ->
// "twenty twenty six", 1900 -> "nineteen hundred", 1905 -> "nineteen oh five".
function yearToWords(y) {
  const n = Number(y)
  if (!Number.isFinite(n) || n < 1000 || n > 2999) return String(y)
  const hi = Math.floor(n / 100)
  const lo = n % 100
  if (lo === 0) return `${under1000(hi)} hundred`
  if (lo < 10) return `${under1000(hi)} oh ${ONES[lo]}`
  return `${under1000(hi)} ${under1000(lo)}`
}

// Street numbers read grouped, not totalled: 1601 -> "sixteen oh one".
// (Adam's rule; a "one six zero one" read is also acceptable but grouped
// sounds more natural for hundreds/thousands-block addresses.)
function streetNumberToWords(n) {
  const s = String(n)
  if (s.length === 3) {
    return `${ONES[Number(s[0])]} ${under1000(Number(s.slice(1)))}`
  }
  if (s.length === 4) {
    const hi = Number(s.slice(0, 2))
    const lo = Number(s.slice(2))
    if (lo === 0) return `${under1000(hi)} hundred`
    if (lo < 10) return `${under1000(hi)} oh ${ONES[lo]}`
    return `${under1000(hi)} ${under1000(lo)}`
  }
  return numberToWords(n)
}

// ---------------------------------------------------------------------------
// expandForSpeech: the whole pipeline. See ORDER note at top.
// ---------------------------------------------------------------------------
export function expandForSpeech(input) {
  let t = String(input)

  // 1. Money. Grouped ($24,310) and decimal ($14.50) and bare ($15 / $1).
  t = t.replace(
    /\$(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{1,2}))?\b/g,
    (_, whole, cents) => {
      const num = Number(String(whole).replace(/,/g, ''))
      const dollars = numberToWords(num)
      const dollarWord = num === 1 && !cents ? 'dollar' : 'dollars'
      if (!cents) return `${dollars} ${dollarWord}`
      const c = Number(cents.padEnd(2, '0'))
      if (c === 0) return `${dollars} ${dollarWord}`
      const centWord = c === 1 ? 'cent' : 'cents'
      return `${dollars} ${dollarWord} and ${numberToWords(c)} ${centWord}`
    },
  )

  // Menu add-ons written like "+$3" or "+3" in note strings.
  t = t.replace(/\+\s?\$?(\d+)(?:\.(\d{1,2}))?\b/g, (_, whole, cents) => {
    const num = Number(whole)
    const dollars = numberToWords(num)
    const dollarWord = num === 1 && !cents ? 'dollar' : 'dollars'
    if (!cents) return `, add ${dollars} ${dollarWord}`
    const c = Number(cents.padEnd(2, '0'))
    return c
      ? `, add ${dollars} ${dollarWord} and ${numberToWords(c)} ${c === 1 ? 'cent' : 'cents'}`
      : `, add ${dollars} ${dollarWord}`
  })

  // 2. Grouped bare numerals with commas (2,500 seats, 12,345 people).
  t = t.replace(/\b\d{1,3}(?:,\d{3})+\b/g, (m) => numberToWords(Number(m.replace(/,/g, ''))))

  // 3. Phone numbers, digit by digit with comma pauses.
  t = t.replace(
    /\(?(\d{3})\)?[ .-]?(\d{3})[-.](\d{4})\b/g,
    (_, a, b, c) => [a, b, c].map((g) => g.split('').join(' ')).join(', '),
  )

  // 4. ZIP codes — ONLY when anchored to a state, so five-figure numbers
  //    elsewhere are not mangled.
  t = t.replace(/\b(Ohio|OH)\s+(\d{5})\b/g, (_, st, z) => `Ohio ${z.split('').join(' ')}`)

  // 5. Years (1900..2099).
  t = t.replace(/\b(1[89]\d{2}|20\d{2})\b/g, (_, y) => yearToWords(y))

  // 6. Street numbers: 3-4 digit number immediately followed by a street word.
  t = t.replace(
    /\b(\d{3,4})\s+(?=(?:North|South|East|West|N\.?|S\.?|E\.?|W\.?)?\s?[A-Z][a-z]+\s+(?:Road|Street|Avenue|Boulevard|Drive|Lane|Court|Way|Rd\.?|St\.?|Ave\.?|Blvd\.?|Dr\.?))/g,
    (_, n) => `${streetNumberToWords(n)} `,
  )

  // 7. Clock times.
  //    Trap A: `([ap])\.?\s?m\.?` swallows the sentence period. Use `\bm\b`
  //    and never consume a trailing dot.
  //    Trap B: an unattached "12:00 pm" that means noon/midnight.
  // NOTE: do NOT put \.? at the end — it swallows the sentence period after
  // "pm." and turns "closes 9 pm. Sunday" into a run-on. We match ONLY the
  // abbreviation, not any trailing punctuation.
  t = t.replace(
    /\b(\d{1,2}):(\d{2})\s?([ap])\.?\s?m\b/gi,
    (_, h, mm, ap) => {
      const hour = Number(h)
      const minute = Number(mm)
      const isPm = ap.toLowerCase() === 'p'
      if (minute === 0 && hour === 12) return isPm ? 'noon' : 'midnight'
      const partOfDay = isPm ? (hour < 5 ? 'afternoon' : 'evening') : 'morning'
      if (minute === 0) return `${hour} in the ${partOfDay}`
      return `${hour} ${mm} in the ${partOfDay}`
    },
  )
  // Bare clock like 8:00 (rare) -> "8"
  t = t.replace(/\b(\d{1,2}):00\b/g, '$1')
  t = t.replace(/\b(\d{1,2}):(\d{2})\b/g, '$1 $2')

  // 8. Abbreviations.
  t = t
    .replace(/\bBlvd\.?/g, 'Boulevard')
    .replace(/\bAve\.?/g, 'Avenue')
    .replace(/\bRd\.?/g, 'Road')
    .replace(/\bSt\.(?=\s)/g, 'Street')
    .replace(/\bOH\b/g, 'Ohio')
    .replace(/\bBBQ\b/gi, 'barbecue')
    .replace(/\bBLT\b/g, 'B L T')
    .replace(/\bM&M\b/gi, 'M and M')
    .replace(/\bA\/C\b/g, 'air conditioning')
    .replace(/\b55\+/g, '55 plus')
    .replace(/\b21\+/g, '21 plus')
    .replace(/&/g, ' and ')

  // 9. Cleanup: a period followed by whitespace + a lowercase letter is not
  //    a real sentence end (leftover from "p.m." style abbreviations mid-line).
  t = t.replace(/\.\s+([a-z])/g, ' $1')

  return t
}

// ---------------------------------------------------------------------------
// chunkForSpeech: split long copy so no chunk exceeds the /api/tts cap.
// MEASURES expandForSpeech(candidate).length while packing — the cap is
// applied AFTER expansion, and expansion nearly doubles price-heavy copy.
// ---------------------------------------------------------------------------
export function chunkForSpeech(text, budget = 760) {
  const sentences = String(text)
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
  const chunks = []
  let buf = ''
  for (const s of sentences) {
    const candidate = buf ? `${buf} ${s}` : s
    if (expandForSpeech(candidate).length <= budget) {
      buf = candidate
      continue
    }
    if (buf) chunks.push(buf)
    // Sentence itself over budget: hard split on commas, then word by word.
    if (expandForSpeech(s).length <= budget) {
      buf = s
    } else {
      const words = s.split(/\s+/)
      let piece = ''
      for (const w of words) {
        const trial = piece ? `${piece} ${w}` : w
        if (expandForSpeech(trial).length <= budget) piece = trial
        else {
          if (piece) chunks.push(piece)
          piece = w
        }
      }
      buf = piece
    }
  }
  if (buf) chunks.push(buf)
  return chunks
}
