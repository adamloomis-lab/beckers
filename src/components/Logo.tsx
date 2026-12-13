import { Link } from 'wouter'

// Becker's hand-drawn wordmark. `onDark` serves the chalk knockout for black
// surfaces; light surfaces get the outline version, pushed to tent-card black.
export default function Logo({
  onDark = false,
  className = 'h-12 sm:h-14',
}: {
  readonly onDark?: boolean
  readonly className?: string
}) {
  return (
    <Link href="/" aria-label="Becker's Restaurant, home" className={`inline-flex ${className}`}>
      <img
        src={onDark ? '/images/logo-cream.png' : '/images/logo-plum.png'}
        alt="Becker's Restaurant"
        width={472}
        height={301}
        className="h-full w-auto"
        style={onDark ? undefined : { filter: 'grayscale(1) contrast(5)', mixBlendMode: 'multiply' }}
      />
    </Link>
  )
}
