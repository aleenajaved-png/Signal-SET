import L from 'leaflet'
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import checked from '../assets/CheckBox.svg'
import unchecked from '../assets/CheckBoxBlank.svg'
import chevronDown from '../assets/ChevronDown.svg'
import search from '../assets/Search.svg'
import { leads, lotOfZip, lots, zipAt, type Lead, type LeadType } from '../leads'
import { Popover } from './Popover'

type Category = 'franchise' | LeadType

const CATEGORIES: { key: Category; label: string }[] = [
  { key: 'franchise', label: 'Franchise' },
  { key: 'new', label: 'New' },
  { key: 'old', label: 'Old' },
  { key: 'existing', label: 'Existing' },
  { key: 'lost', label: 'Lost' },
]
const LEAD_TYPES = CATEGORIES.slice(1) as { key: LeadType; label: string }[]

const LOT_COLORS: Record<string, string> = { NV001: '#7c3aed', NV005: '#0e9384' }
const SP_STATUSES = ['All', 'Unassigned', 'SP - Active', 'SP - Target', 'Not SP']
const FRANCHISE = { name: '216 - Omaha, NE', lat: 41.259, lng: -96.135 }

const leadsInLot = (id: string, all: Lead[]) => all.filter((l) => lotOfZip(l.zip) === id)

/** Built from DOM nodes so lead text is never parsed as HTML. */
function leadCard(lead: Lead) {
  const card = document.createElement('div')
  const add = (parent: HTMLElement, tag: string, text: string, className?: string) => {
    const el = document.createElement(tag)
    el.textContent = text
    if (className) el.className = className
    parent.append(el)
  }
  add(card, 'strong', lead.address)
  const list = document.createElement('dl')
  const rows = [
    ['Lot', lotOfZip(lead.zip) ?? 'Outside your lots'],
    ['Zip code', lead.zip || 'Unknown'],
    ['Stage', lead.stage],
    ['Deals', String(lead.deals)],
  ]
  for (const [term, value] of rows) {
    add(list, 'dt', term)
    add(list, 'dd', value)
  }
  card.append(list)
  if (lead.companies.length > 0) {
    const section = document.createElement('div')
    section.className = 'lead-companies'
    add(section, 'span', 'Companies', 'lead-companies-label')
    const badges = document.createElement('div')
    badges.className = 'lead-badges'
    for (const company of lead.companies) {
      add(badges, 'span', company, 'lead-badge')
    }
    section.append(badges)
    card.append(section)
  }
  return card
}

function CheckRow({ label, detail, isChecked, disabled, onChange }: {
  label: string
  detail?: string
  isChecked: boolean
  disabled?: boolean
  onChange: () => void
}) {
  return (
    <label className="option">
      <span>{label}{detail && <small>{detail}</small>}</span>
      <input type="checkbox" className="sr-only" checked={isChecked} disabled={disabled} onChange={onChange} />
      <img src={isChecked ? checked : unchecked} alt="" />
    </label>
  )
}

export function LeadsMap() {
  const container = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const layerRef = useRef<L.LayerGroup | null>(null)

  const [query, setQuery] = useState('')
  const [noMatch, setNoMatch] = useState(false)
  const [spStatuses, setSpStatuses] = useState(['All'])
  const [selectedLots, setSelectedLots] = useState(lots.map((l) => l.id))
  const [visible, setVisible] = useState<Record<Category, boolean>>({
    franchise: true, new: true, old: true, existing: true, lost: true,
  })
  const [createMode, setCreateMode] = useState(false)
  const [created, setCreated] = useState<Lead[]>([])

  const allLeads = [...leads, ...created]
  const shownLeads = allLeads.filter((lead) => {
    const lot = lotOfZip(lead.zip)
    return visible[lead.type] && (!lot || selectedLots.includes(lot))
  })

  useEffect(() => {
    const map = L.map(container.current!, { zoomControl: false, zoomSnap: 0.25 })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)
    layerRef.current = L.layerGroup().addTo(map)
    mapRef.current = map
    const resize = new ResizeObserver(() => map.invalidateSize())
    resize.observe(container.current!)
    return () => {
      resize.disconnect()
      map.remove()
      mapRef.current = null
    }
  }, [])

  const fitLots = useCallback(() => {
    const outlines = lots.filter((l) => selectedLots.includes(l.id)).flatMap((l) => l.outline.flat())
    mapRef.current?.invalidateSize()
    mapRef.current?.fitBounds(L.latLngBounds(outlines), {
      paddingTopLeft: [30, 145], paddingBottomRight: [70, 80], animate: false,
    })
  }, [selectedLots])

  useEffect(fitLots, [fitLots])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !createMode) return
    const onClick = ({ latlng: { lat, lng } }: L.LeafletMouseEvent) => {
      const zip = zipAt(lat, lng) ?? ''
      setCreated((prev) => [...prev, {
        name: `New property ${prev.length + 1}`,
        address: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
        zip, stage: 'Not set', type: 'new', deals: 0, companies: [], lat, lng,
      }])
      const lot = lotOfZip(zip)
      if (lot) setSelectedLots((s) => (s.includes(lot) ? s : [...s, lot]))
      setCreateMode(false)
    }
    map.on('click', onClick)
    return () => { map.off('click', onClick) }
  }, [createMode])

  useEffect(() => {
    const layer = layerRef.current!
    layer.clearLayers()
    for (const lot of lots.filter((l) => selectedLots.includes(l.id))) {
      const color = LOT_COLORS[lot.id]
      for (const z of lot.zips) {
        L.polygon(z.rings, { color, weight: 1, opacity: 0.6, dashArray: '4 4', fillColor: color, fillOpacity: 0.12, interactive: false }).addTo(layer)
        L.marker(z.label, { interactive: false, keyboard: false, icon: L.divIcon({ className: 'zip-label', html: z.zip, iconSize: [44, 16] }) }).addTo(layer)
      }
      L.polygon(lot.outline, { color, weight: 3, fill: false, interactive: false }).addTo(layer)
      const bounds = L.latLngBounds(lot.outline.flat())
      L.marker([bounds.getNorth(), bounds.getCenter().lng], {
        interactive: false,
        keyboard: false,
        icon: L.divIcon({ className: 'lot-label', html: `<span style="background:${color}">Lot ${lot.id}</span>`, iconSize: [100, 24], iconAnchor: [50, 30] }),
      }).addTo(layer)
    }
    for (const lead of shownLeads) {
      L.marker([lead.lat, lead.lng], {
        alt: lead.name,
        riseOnHover: true,
        icon: L.divIcon({ className: `lead-dot map-color--${lead.type}`, iconSize: [14, 14] }),
      })
        .bindTooltip(leadCard(lead), { className: 'lead-card', direction: 'auto', offset: [10, 0], opacity: 1 })
        .addTo(layer)
    }
    if (visible.franchise) {
      L.marker([FRANCHISE.lat, FRANCHISE.lng], {
        alt: FRANCHISE.name,
        icon: L.divIcon({ className: 'map-pin-wrapper', iconSize: [28, 34], iconAnchor: [14, 34], html: '<div class="map-pin-franchise"><span>★</span></div>' }),
      })
        .bindTooltip(`Franchise ${FRANCHISE.name}`, { direction: 'top', offset: [0, -34] })
        .addTo(layer)
    }
    // shownLeads is derived from exactly these values.
  }, [selectedLots, visible, created])

  const onSearch = (e: FormEvent) => {
    e.preventDefault()
    const q = query.trim().toLowerCase()
    if (!q) return
    const match = shownLeads.find((l) => `${l.name} ${l.address}`.toLowerCase().includes(q))
    setNoMatch(!match)
    if (match) mapRef.current?.flyTo([match.lat, match.lng], 15, { duration: 0.6 })
  }

  const toggleSpStatus = (status: string) =>
    setSpStatuses((prev) => {
      if (status === 'All') return ['All']
      const rest = prev.filter((s) => s !== 'All')
      return rest.includes(status) ? rest.filter((s) => s !== status) : [...rest, status]
    })

  const toggleLot = (id: string) =>
    setSelectedLots((prev) => (prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]))

  return (
    <div className={`leads-map ${createMode ? 'leads-map--creating' : ''}`}>
      <div className="leads-map-canvas" ref={container} />

      <div className="map-top-left">
        <form className="map-search" onSubmit={onSearch}>
          <img src={search} alt="" />
          <input
            type="search"
            placeholder="Search by Address"
            aria-label="Search by Address"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setNoMatch(false) }}
          />
          {noMatch && <p role="status">No matching lead shown</p>}
        </form>

        <div className="map-sp-status">
          <Popover
            label="SP Status filter"
            triggerClassName="map-status-btn"
            panelClassName="map-menu"
            trigger={<span>SP Status{spStatuses.length ? ` (${spStatuses.length})` : ''}</span>}
          >
            {SP_STATUSES.map((s) => (
              <CheckRow key={s} label={s} isChecked={spStatuses.includes(s)} onChange={() => toggleSpStatus(s)} />
            ))}
          </Popover>
          {spStatuses.length > 0 && (
            <button type="button" className="map-status-clear" aria-label="Clear SP Status" onClick={() => setSpStatuses([])}>×</button>
          )}
        </div>

        <div className="map-sp-status">
          <Popover
            label="Lot filter"
            triggerClassName="map-status-btn"
            panelClassName="map-menu"
            trigger={
              <>
                <span>Lot: {lots.filter((l) => selectedLots.includes(l.id)).map((l) => l.id).join(', ')}</span>
                <img src={chevronDown} alt="" />
              </>
            }
          >
            {lots.map((lot) => {
              const isChecked = selectedLots.includes(lot.id)
              return (
                <CheckRow
                  key={lot.id}
                  label={`Lot ${lot.id}`}
                  detail={`${lot.zips.length} zip codes, ${leadsInLot(lot.id, allLeads).length} leads`}
                  isChecked={isChecked}
                  disabled={isChecked && selectedLots.length === 1}
                  onChange={() => toggleLot(lot.id)}
                />
              )
            })}
          </Popover>
        </div>
      </div>

      <div className="map-top-right">
        <div className="map-filter-bar" role="group" aria-label="Property status filters">
          {CATEGORIES.map(({ key, label }) => (
            <label key={key} className="map-filter-check">
              <input type="checkbox" checked={visible[key]} onChange={() => setVisible((v) => ({ ...v, [key]: !v[key] }))} />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <button type="button" className={`map-create-btn ${createMode ? 'is-active' : ''}`} onClick={() => setCreateMode((v) => !v)}>
          <span>+</span>
          {createMode ? 'Click Map to Place Pin' : 'Create Property via Map'}
        </button>
      </div>

      <div className="lot-summary">
        {lots.filter((l) => selectedLots.includes(l.id)).map((lot) => {
          const inLot = leadsInLot(lot.id, allLeads)
          return (
            <section key={lot.id} style={{ borderColor: LOT_COLORS[lot.id] }}>
              <h2>Lot {lot.id}</h2>
              <p>{lot.zips.length} zip codes, {inLot.length} leads</p>
              <ul>
                {LEAD_TYPES.map(({ key, label }) => (
                  <li key={key}>
                    <i className={`map-dot map-color--${key}`} />{label}<b>{inLot.filter((l) => l.type === key).length}</b>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <div className="map-legend" aria-label="Map legend">
        {CATEGORIES.map(({ key, label }) => (
          <div key={key} className="map-legend-item">
            {key === 'franchise'
              ? <span className="map-legend-franchise">★</span>
              : <i className={`map-dot map-color--${key}`} />}
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="map-controls">
        <button type="button" className="map-control-btn map-control-recenter" aria-label="Recenter map" onClick={fitLots}>⌖</button>
        <div className="map-zoom-stack">
          <button type="button" className="map-control-btn" aria-label="Zoom in" onClick={() => mapRef.current?.zoomIn()}>+</button>
          <button type="button" className="map-control-btn" aria-label="Zoom out" onClick={() => mapRef.current?.zoomOut()}>−</button>
        </div>
      </div>
    </div>
  )
}
