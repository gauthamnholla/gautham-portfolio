import type { ReactNode } from 'react'

export default function SectionHead({
  num,
  label,
  title,
  id,
  aside,
}: {
  num: string
  label: string
  title: ReactNode
  id: string
  aside?: ReactNode
}) {
  return (
    <div className="shead">
      <p className="shead__label mono" data-reveal>
        <span className="shead__num">§ {num}</span>
        <span className="shead__rule" aria-hidden="true" />
        {label}
      </p>
      <div className="shead__row">
        <h2 id={id} className="shead__title" data-reveal>
          {title}
        </h2>
        {aside && (
          <div className="shead__aside" data-reveal>
            {aside}
          </div>
        )}
      </div>
    </div>
  )
}
