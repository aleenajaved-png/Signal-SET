import type { ReactNode } from 'react'
import arrow from '../assets/TooltipArrow.svg'
import type { LegendItem } from '../data'

/** Positioned above its nearest positioned ancestor; shown by CSS on hover/focus. */
export function Tooltip({ title, items, footer }: { title?: ReactNode; items: LegendItem[]; footer?: ReactNode }) {
  return (
    <div className="tooltip" role="tooltip">
      {title && <div>{title}</div>}
      <ul>
        {items.map((item) => (
          <li key={item.label}>
            <i className="swatch" style={{ background: item.color }} />
            <span>{item.label}: <b>{item.value}</b></span>
          </li>
        ))}
      </ul>
      {footer && <div className="tooltip-footer">{footer}</div>}
      <img src={arrow} alt="" />
    </div>
  )
}

export function Legend({ items }: { items: LegendItem[] }) {
  return (
    <ul className="legend">
      {items.map(({ label, color }) => (
        <li key={label}><i className="swatch" style={{ background: color }} />{label}</li>
      ))}
    </ul>
  )
}
