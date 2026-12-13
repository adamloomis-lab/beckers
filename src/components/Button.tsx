import { Link } from 'wouter'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'ghost' | 'cream' | 'ink'

// One button treatment for the whole site: the fill slides up from below like
// a tray being pushed in (see .btn in index.css).
//   primary  red on light surfaces
//   outline  ink outline on light surfaces
//   ink      solid black on light surfaces
//   cream    chalk on dark surfaces
//   ghost    chalk outline on dark surfaces
interface Props {
  readonly href: string
  readonly variant?: Variant
  readonly children: ReactNode
  readonly className?: string
  readonly external?: boolean
}

export default function Button({ href, variant = 'primary', children, className = '', external }: Props) {
  const cls = `btn btn--${variant} ${className}`
  if (href.startsWith('/') && !external) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}
