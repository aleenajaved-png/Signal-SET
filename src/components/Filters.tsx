import { useRef, useState, type ReactNode } from 'react'
import calendar from '../assets/Calendar.svg'
import checked from '../assets/CheckBox.svg'
import unchecked from '../assets/CheckBoxBlank.svg'
import chevronDown from '../assets/ChevronDown.svg'
import search from '../assets/Search.svg'
import type { Option } from '../data'
import { Popover } from './Popover'

const trigger = (label: ReactNode) => (
  <>
    <span>{label}</span>
    <img src={chevronDown} alt="" />
  </>
)

type MultiSelectProps = {
  name: string
  options: Option[]
  placeholder: string
  /** Show "States • All" rather than just the name when nothing is selected. */
  showAll?: boolean
  smallBullet?: boolean
}

export function MultiSelectFilter({ name, options, placeholder, showAll, smallBullet }: MultiSelectProps) {
  const [selected, setSelected] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const summary = selected.length ? String(selected.length) : showAll ? 'All' : null
  const visible = options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()))
  const toggle = (label: string) =>
    setSelected((s) => (s.includes(label) ? s.filter((x) => x !== label) : [...s, label]))

  const row = (label: string, isChecked: boolean, onChange: () => void, avatar?: string) => (
    <label className="option" key={label}>
      {avatar && <img className="option-avatar" src={avatar} alt="" />}
      <span>{label}</span>
      <input type="checkbox" className="sr-only" checked={isChecked} onChange={onChange} />
      <img src={isChecked ? checked : unchecked} alt="" />
    </label>
  )

  return (
    <Popover
      label={`${name} filter`}
      triggerClassName="filter-button"
      panelClassName="multi-select"
      trigger={trigger(
        summary ? <>{name} <span className={smallBullet ? 'bullet-small' : ''}>•</span> {summary}</> : name,
      )}
    >
      <div className="search-row">
        <SearchField icon={search} placeholder={placeholder} value={query} onChange={setQuery} />
      </div>
      {!query && row('All', selected.length === 0, () => setSelected([]))}
      {visible.map((o) => row(o.label, selected.includes(o.label), () => toggle(o.label), o.avatar))}
      {visible.length === 0 && <p className="no-results">No results</p>}
    </Popover>
  )
}

type SearchProps = { icon: string; placeholder: string; value: string; onChange: (v: string) => void }

export function SearchField({ icon, placeholder, value, onChange }: SearchProps) {
  return (
    <label className="search-field">
      <img src={icon} alt="" />
      <input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}

type RangeProps = {
  name: string
  title: string
  max: number
  maxLabel: string
  initial: [number, number]
  prefix?: string
}

export function RangeFilter({ name, title, max, maxLabel, initial, prefix = '' }: RangeProps) {
  const [[low, high], setRange] = useState(initial)
  const setLow = (n: number) => setRange(([, h]) => [Math.min(n, h), h])
  const setHigh = (n: number) => setRange(([l]) => [l, Math.max(n, l)])

  return (
    <Popover label={`${name} filter`} triggerClassName="filter-button" panelClassName="range" trigger={trigger(name)}>
      <h3>{title}</h3>
      <div className="range-limits">
        <span>{prefix}0</span>
        <span>{maxLabel}</span>
      </div>
      <div className="slider">
        <div className="slider-fill" style={{ left: `${(low / max) * 100}%`, right: `${100 - (high / max) * 100}%` }} />
        <input type="range" aria-label={`Minimum ${title}`} min={0} max={max} value={low}
          style={{ zIndex: low > max / 2 ? 2 : 1 }} onChange={(e) => setLow(+e.target.value)} />
        <input type="range" aria-label={`Maximum ${title}`} min={0} max={max} value={high}
          style={{ zIndex: 1 }} onChange={(e) => setHigh(+e.target.value)} />
      </div>
      <div className="range-inputs">
        <NumberField label={`Minimum ${title}`} value={low} min={0} max={high} prefix={prefix} onCommit={setLow} />
        <span>-</span>
        <NumberField label={`Maximum ${title}`} value={high} min={low} max={max} prefix={prefix} onCommit={setHigh} />
      </div>
    </Popover>
  )
}

type NumberProps = {
  label: string
  value: number
  min: number
  max: number
  prefix: string
  onCommit: (n: number) => void
}

function NumberField({ label, value, min, max, prefix, onCommit }: NumberProps) {
  const [draft, setDraft] = useState<string | null>(null)
  const commit = () => {
    const digits = draft?.replace(/[^\d]/g, '')
    if (digits) onCommit(Math.min(max, Math.max(min, Number(digits))))
    setDraft(null)
  }
  return (
    <input
      type="text"
      inputMode="numeric"
      aria-label={label}
      value={draft ?? prefix + value.toLocaleString('en-US')}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => e.key === 'Enter' && commit()}
    />
  )
}

export function DateFilter() {
  const [date, setDate] = useState('2024-09-15')
  const input = useRef<HTMLInputElement>(null)
  const [year, month, day] = date.split('-').map(Number)
  const monthName = new Date(year, month - 1, day).toLocaleString('en-US', { month: 'short' })

  return (
    <div className="date-filter">
      <button type="button" onClick={() => input.current?.showPicker()}>
        <span>{day} {monthName}, {year}</span>
        <img src={calendar} alt="Choose date" />
      </button>
      <input ref={input} type="date" tabIndex={-1} aria-hidden="true" value={date}
        onChange={(e) => e.target.value && setDate(e.target.value)} />
    </div>
  )
}
