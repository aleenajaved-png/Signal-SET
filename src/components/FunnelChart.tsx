import { useState } from 'react'
import lines from '../assets/FunnelLines.svg'
import marker from '../assets/FunnelMarker.svg'
import { funnelSeries, months } from '../data'
import { Tooltip } from './Tooltip'

const LINES_LEFT = 61.5
const FIRST_MONTH = 72
const LAST_MONTH = 843
const step = (LAST_MONTH - FIRST_MONTH) / (months.length - 1)

/** Interpolates a series at pixel x and converts it to the 0-800 axis. */
function valueAt(points: [number, number][], x: number) {
  const clamped = Math.min(points[points.length - 1][0], Math.max(points[0][0], x))
  const i = Math.max(1, points.findIndex(([px]) => px >= clamped))
  const [x0, y0] = points[i - 1]
  const [x1, y1] = points[i]
  const y = y0 + ((clamped - x0) / (x1 - x0)) * (y1 - y0)
  return Math.round(((127 - y) / 126) * 80) * 10
}

export function FunnelChart() {
  const [active, setActive] = useState<number | null>(null)
  const x = active === null ? 0 : FIRST_MONTH + active * step

  return (
    <div
      className="funnel-chart"
      role="img"
      aria-label="Monthly visits, proposals, contracts and lost deals for 2023"
      onPointerLeave={() => setActive(null)}
      onPointerMove={(e) => {
        const px = e.clientX - e.currentTarget.getBoundingClientRect().left
        setActive(px < 50 ? null : Math.min(11, Math.max(0, Math.round((px - FIRST_MONTH) / step))))
      }}
    >
      <div className="funnel-grid"><i /><i /><i /><i /></div>
      <div className="funnel-y">{[800, 600, 400, 200, 0].map((n) => <span key={n}>{n}</span>)}</div>
      <div className="funnel-x">{months.map((m) => <span key={m}>{m.slice(0, 3)}’ 23</span>)}</div>
      <img className="funnel-lines" src={lines} alt="" />
      {active !== null && (
        <div className="funnel-marker" style={{ left: x }}>
          <img src={marker} alt="" />
          <Tooltip
            title={`${months[active]} 2023`}
            items={funnelSeries.map(({ label, color, points }) => ({
              label, color, value: String(valueAt(points, x - LINES_LEFT)),
            }))}
          />
        </div>
      )}
    </div>
  )
}
