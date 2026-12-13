import { useEffect, useState } from 'react'
import { hours } from '../data/site'

export interface OpenStatus {
  readonly open: boolean
  /** e.g. "Open now until 9 pm" or "Closed now. Opens 7 am tomorrow" */
  readonly line: string
  /** What the kitchen is on right now, when open. */
  readonly meal: string | null
  readonly dow: number
}

const DOW: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

// "7:00 am - 9:00 pm" -> [7, 21]
function range(time: string): [number, number] | null {
  const m = time.match(/(\d+):(\d+)\s*(am|pm)\s*-\s*(\d+):(\d+)\s*(am|pm)/i)
  if (!m) return null
  const to24 = (h: string, min: string, ap: string) =>
    (Number(h) % 12) + (ap.toLowerCase() === 'pm' ? 12 : 0) + Number(min) / 60
  return [to24(m[1], m[2], m[3]), to24(m[4], m[5], m[6])]
}

const clock = (h: number) => {
  const hr = Math.floor(h)
  const min = Math.round((h - hr) * 60)
  const ap = hr >= 12 ? 'pm' : 'am'
  const h12 = hr % 12 === 0 ? 12 : hr % 12
  return min ? `${h12}:${String(min).padStart(2, '0')} ${ap}` : `${h12} ${ap}`
}

export function computeStatus(now: Date): OpenStatus {
  // Always the restaurant's clock (Ashtabula, Eastern), not the visitor's.
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const dow = DOW[get('weekday')] ?? 0
  const t = Number(get('hour')) + Number(get('minute')) / 60

  const today = range(hours.find((h) => h.dow === dow)?.time ?? '')
  if (today && t >= today[0] && t < today[1]) {
    const meal = t < 11 ? 'Breakfast is on' : t < 16 ? 'Lunch is on' : 'Dinner is on'
    return { open: true, line: `Open now until ${clock(today[1])}`, meal, dow }
  }
  if (today && t < today[0]) {
    return { open: false, line: `Closed now. Opens ${clock(today[0])} today`, meal: null, dow }
  }
  const next = range(hours.find((h) => h.dow === (dow + 1) % 7)?.time ?? '')
  return {
    open: false,
    line: next ? `Closed now. Opens ${clock(next[0])} tomorrow` : 'Closed now',
    meal: null,
    dow,
  }
}

// Resolved after mount so the prerendered HTML carries no time-specific text
// (no hydration mismatch). Refreshes once a minute.
export function useOpenStatus(): OpenStatus | null {
  const [status, setStatus] = useState<OpenStatus | null>(null)
  useEffect(() => {
    const tick = () => setStatus(computeStatus(new Date()))
    tick()
    const id = setInterval(tick, 60_000)
    return () => clearInterval(id)
  }, [])
  return status
}
