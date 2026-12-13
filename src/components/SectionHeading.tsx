import type { ReactNode } from 'react'

// Section heading. `tone="dark"` is for black sections (chalk type); default
// light tone is for the tray-white base (ink type). The optional eyebrow is a
// short sentence-case label, not a tracked caption.
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
  tone = 'light',
  className = '',
}: {
  readonly eyebrow?: string
  readonly title: ReactNode
  readonly intro?: ReactNode
  readonly align?: 'center' | 'left'
  readonly tone?: 'light' | 'dark'
  readonly className?: string
}) {
  const centered = align === 'center'
  const titleColor = tone === 'dark' ? 'text-cream' : 'text-ink'
  const introColor = tone === 'dark' ? 'text-cream-dim' : 'text-ink-soft'
  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && <p className={`eyebrow${tone === 'dark' ? ' on-dark' : ''}`}>{eyebrow}</p>}
      <h2 className={`mt-3 font-display text-headline-lg ${titleColor}`}>{title}</h2>
      {intro && <p className={`mt-5 text-body-lg ${introColor}`}>{intro}</p>}
    </div>
  )
}
