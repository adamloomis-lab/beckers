// Opening hours on Ashtabula's clock, wherever the visitor happens to be.
const TZ = 'America/New_York'
const OPEN = 7 * 60
const CLOSE = [16, 21, 21, 21, 21, 21, 21].map((h) => h * 60) // Sunday first
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function ashtabulaNow(at = new Date()) {
  const p = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, weekday: 'short', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(at)
  const get = (t: string) => p.find((x) => x.type === t)?.value ?? ''
  return {
    dow: Math.max(0, DOW.indexOf(get('weekday'))),
    min: Number(get('hour')) * 60 + Number(get('minute')),
    y: Number(get('year')), m: Number(get('month')), d: Number(get('day')),
  }
}

const clock = (min: number) => `${((min / 60 + 11) % 12) + 1} ${min < 720 ? 'am' : 'pm'}`
const nth = (y: number, m: number, dow: number, n: number) =>
  1 + ((dow - new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 7) % 7) + (n - 1) * 7
function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((8 * b + 13) / 25) + 15) % 30
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114
  return `${Math.floor(n / 31)}-${(n % 31) + 1}`
}
const FIXED: Record<string, string> = {
  '1-1': 'New Year’s Day', '7-4': 'the Fourth of July', '12-24': 'Christmas Eve',
  '12-25': 'Christmas Day', '12-31': 'New Year’s Eve',
}
// Holiday hours aren't confirmed, so on these days the site asks people to call first.
export function holiday(at = new Date()) {
  const { y, m, d } = ashtabulaNow(at)
  if (FIXED[`${m}-${d}`]) return FIXED[`${m}-${d}`]
  if (m === 11 && d === nth(y, 11, 4, 4)) return 'Thanksgiving'
  return `${m}-${d}` === easter(y) ? 'Easter' : null
}

export function status(at = new Date()): { open: boolean; holiday?: boolean; title: string; text: string } {
  const h = holiday(at)
  const { dow, min } = ashtabulaNow(at)
  if (h) return { open: false, holiday: true, title: `It’s ${h}`, text: `We’re usually open 7 am to ${clock(CLOSE[dow])} today. Call first.` }
  if (min >= OPEN && min < CLOSE[dow])
    return { open: true, title: 'Open now', text: CLOSE[dow] - min <= 60 ? `Closing soon, at ${clock(CLOSE[dow])}.` : `Until ${clock(CLOSE[dow])} tonight.`.replace('4 pm tonight', '4 pm today') }
  return { open: false, title: 'Closed right now', text: `Back at 7 am${min < OPEN ? '' : ' tomorrow'}.` }
}
