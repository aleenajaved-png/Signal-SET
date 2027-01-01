import grid from '../assets/BarGrid.svg'
import chevronRight from '../assets/ChevronRight.svg'
import { colors, individuals, members, states } from '../data'
import { DateFilter, MultiSelectFilter, RangeFilter } from './Filters'
import { Legend, Tooltip } from './Tooltip'

/** Gridlines in BarGrid.svg are 100.5px apart, one per 100 units. */
const PX_PER_UNIT = 1.005

const legend = [
  { label: 'Visits', color: colors.blue },
  { label: 'Proposal', color: colors.orange },
  { label: 'Contracts', color: colors.green },
  { label: 'Lost', color: colors.red },
]

export function Individuals() {
  return (
    <section className="individuals">
      <div className="section-head">
        <h2>Sales Insights - Individuals</h2>
        <div className="filters">
          <RangeFilter name="Contracts" title="Contractual Revenue" prefix="$" max={2_000_000} maxLabel="$2M" initial={[34_778, 1_445_776]} />
          <RangeFilter name="Visits" title="Visits" max={10_000} maxLabel="10,000" initial={[1_236, 6_873]} />
          <RangeFilter name="Revenue" title="Proposed Revenue" prefix="$" max={5_000_000} maxLabel="$5M" initial={[34_778, 3_445_776]} />
          <MultiSelectFilter name="States" options={states} placeholder="Search states" showAll />
          <MultiSelectFilter name="Member" options={members} placeholder="Search User" />
          <DateFilter />
        </div>
      </div>

      <span className="y-title">Sales Persons</span>
      <div className="plot">
        <img src={grid} alt="" />
        {Array.from({ length: 13 }, (_, i) => (
          <span key={i} style={{ left: i * 100 * PX_PER_UNIT }}>{i * 100}</span>
        ))}
      </div>
      <ul className="people">
        {individuals.map((p) => {
          const segments = [
            { label: 'Lost', value: p.lost, color: colors.red },
            { label: 'Contracts', value: p.contracts, color: colors.green },
            { label: 'Proposals', value: p.proposals, color: colors.orange },
            { label: 'Visits', value: p.visits, color: colors.blue },
          ]
          return (
            <li key={p.name}>
              <span className="medal" aria-hidden="true">{p.medal}</span>
              <span className="person">{p.name}<b>{p.revenue}</b></span>
              <div className="bar" tabIndex={0} aria-label={`${p.name} breakdown`}>
                {segments.map((s) => (
                  <i key={s.label} style={{ width: s.value * PX_PER_UNIT, background: s.color }} />
                ))}
                <Tooltip
                  title={<>{p.name} - <b>{p.revenue}</b></>}
                  items={[...segments].reverse().map((s) => ({ ...s, value: String(s.value) }))}
                />
              </div>
            </li>
          )
        })}
      </ul>
      <div className="individuals-legend"><Legend items={legend} /></div>
      <a className="link" href="#/users">View All Users<img src={chevronRight} alt="" /></a>
    </section>
  )
}
