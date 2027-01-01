import { useState } from 'react'
import checklist from '../assets/ChecklistRounded.svg'
import company from '../assets/Company.svg'
import contact from '../assets/Contact.svg'
import dashboard from '../assets/DashboardWhite.svg'
import deal from '../assets/Deal.svg'
import logoMark from '../assets/LogoMark.svg'
import mapPin from '../assets/MapPin.svg'
import collapse from '../assets/NavCollapse.svg'
import expand from '../assets/NavExpand.svg'
import scouting from '../assets/Scouting.svg'
import settings from '../assets/Settings.svg'
import logo from '../assets/SignalLogo.svg'
import signalMap from '../assets/SignalMap.svg'
import arrow from '../assets/TooltipArrow.svg'
import trello from '../assets/Trello.svg'
import users from '../assets/Users.svg'

const items = [
  { label: 'Dashboard', icon: dashboard, href: '#/' },
  { label: 'Companies', icon: company, href: '#/companies' },
  { label: 'Properties', icon: mapPin, href: '#/properties' },
  { label: 'Deals', icon: deal, href: '#/deals' },
  { label: 'Contacts', icon: contact, href: '#/contacts' },
  { label: 'Signal x Lead Map', icon: signalMap, href: '#/map' },
  { label: 'Users', icon: users, href: '#/users' },
  { label: 'Tasks', icon: checklist, href: '#/tasks' },
  { label: 'Industry Verticals', icon: trello, href: '#/industry-verticals' },
  { label: 'Routes', icon: scouting, href: '#/routes' },
  { label: 'Settings', icon: settings, href: '#/settings' },
]

export function Sidebar({ activePage }: { activePage: 'dashboard' | 'map' }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <aside className={`sidebar ${expanded ? 'expanded' : ''}`}>
      <img className="logo" src={expanded ? logo : logoMark} alt="Signal" />
      <nav aria-label="Main">
        {items.map(({ label, icon, href }) => {
          const isCurrent =
            (activePage === 'dashboard' && href === '#/') ||
            (activePage === 'map' && href === '#/map')
          return (
          <a key={label} href={href} aria-label={label} aria-current={isCurrent ? 'page' : undefined}>
            <span className="nav-icon"><img src={icon} alt="" /></span>
            {expanded ? (
              <span>{label}</span>
            ) : (
              <span className="nav-tooltip" aria-hidden="true">
                <img src={arrow} alt="" />
                {label}
              </span>
            )}
          </a>
          )
        })}
      </nav>
      <button
        type="button"
        className="sidebar-toggle"
        aria-label={expanded ? 'Collapse navigation' : 'Expand navigation'}
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        <img src={expanded ? collapse : expand} alt="" />
      </button>
    </aside>
  )
}
