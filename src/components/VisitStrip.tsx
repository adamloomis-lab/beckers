import { ArrowUpRight } from 'lucide-react'
import { company, hours } from '../data/site'
import { useOpenStatus } from '../hooks/useOpenStatus'

const labelCls = 'block font-sans text-[14px] font-semibold text-cream-faint'
const valueCls =
  'mt-1.5 block font-display text-[1.5rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-cream md:text-[1.75rem]'

// The black rail under the hero case: where, the phone, and today's hours.
// Today is resolved client-side after mount so the prerendered HTML carries no
// day-specific text and always reflects the restaurant's real day.
export default function VisitStrip() {
  const status = useOpenStatus()
  const today = status ? hours.find((h) => h.dow === status.dow) : null

  return (
    <section className="steel-panel relative z-20" data-narrate-live aria-label="Visit, call and hours">
      <div className="container-x grid divide-y divide-cream/15 md:grid-cols-3 md:divide-x md:divide-y-0">
        <a
          href={company.mapsDir}
          target="_blank"
          rel="noopener noreferrer"
          className="group block py-7 md:py-9 md:pr-8"
        >
          <span className={labelCls}>Directions</span>
          <span className={valueCls}>
            <span className="link-draw">{company.address.street}</span>
            <ArrowUpRight
              size={22}
              aria-hidden="true"
              className="ml-1.5 inline-block align-baseline text-brick-light transition-[translate] duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
          <span className="mt-1.5 block text-[16px] text-cream-dim">
            {company.address.city}, {company.address.state} {company.address.zip}
          </span>
        </a>

        <a href={company.phoneHref} className="group block py-7 md:px-8 md:py-9">
          <span className={labelCls}>Call ahead</span>
          <span className={`${valueCls} tabular-nums`}>
            <span className="link-draw">{company.phone}</span>
          </span>
          <span className="mt-1.5 block text-[16px] text-cream-dim">Reservations and carry-out</span>
        </a>

        <div className="py-7 md:py-9 md:pl-8">
          <span className={labelCls}>{today ? `Today, ${today.day}` : 'Open seven days a week'}</span>
          <span className={`${valueCls} tabular-nums`}>{today ? today.time : '7:00 am - 9:00 pm'}</span>
          <span className="mt-1.5 block text-[16px] text-cream-dim">Mon to Sat 7 to 9, Sun 7 to 4</span>
        </div>
      </div>
    </section>
  )
}
