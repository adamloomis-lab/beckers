import { useEffect, useState } from 'react'
import { Link } from 'wouter'

const STORAGE_KEY = 'cookie-consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return
    const timer = setTimeout(() => setVisible(true), 700)
    return () => clearTimeout(timer)
  }, [])

  function accept() {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setVisible(false)
  }

  function decline() {
    localStorage.setItem(STORAGE_KEY, 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-32 left-3 right-3 z-50 mx-auto max-w-3xl rounded-[6px] lg:flex lg:items-center lg:gap-5 border border-line-dark bg-card px-4 py-3 shadow-[0_20px_40px_-20px_rgba(23,20,26,0.5)] lg:bottom-4"
    >
      <p className="text-[15px] leading-snug text-ink-soft">
        This site uses cookies to keep things running smoothly. We never sell your data.{' '}
        <Link href="/privacy" className="inline-block py-0.5 underline underline-offset-2 hover:text-brick">
          Privacy Policy
        </Link>
      </p>
      <div className="mt-3 flex shrink-0 flex-wrap items-center gap-3 lg:mt-0">
        <button
          onClick={accept}
          className="btn btn--ink !min-h-10 !px-4 !py-1.5 !text-[15px]"
        >
          Sounds Good
        </button>
        <button
          onClick={decline}
          className="btn btn--outline !min-h-10 !px-4 !py-1.5 !text-[15px]"
        >
          No Thanks
        </button>
      </div>
    </div>
  )
}
