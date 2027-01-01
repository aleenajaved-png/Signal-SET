import { useState } from 'react'
import avatar from '../assets/Avatar.png'
import bell from '../assets/Bell.svg'
import chevron14 from '../assets/ChevronDown14.svg'
import chevron20 from '../assets/ChevronDown20.svg'
import dashboard from '../assets/Dashboard.svg'
import flag from '../assets/FlagUs.svg'
import globe from '../assets/Globe.svg'
import logout from '../assets/Logout.svg'
import profileAvatar from '../assets/ProfileAvatar.png'
import chevronRight from '../assets/ProfileChevron.svg'
import user from '../assets/ProfileUser.svg'
import repeat from '../assets/Repeat.svg'
import searchMuted from '../assets/SearchMuted.svg'
import { countries } from '../data'
import { SearchField } from './Filters'
import { Popover } from './Popover'

const profileItems = [
  { label: 'Profile', icon: user },
  { label: 'Switch to Franchise View', icon: repeat },
  { label: 'Switch to Sales Enablement Tool', icon: repeat },
  { label: 'Language', icon: globe, language: true },
]

export function Header({ activePage }: { activePage: 'dashboard' | 'map' }) {
  return (
    <header className="header">
      <div className="breadcrumb">
        <span><img src={activePage === 'map' ? globe : dashboard} alt="" /></span>
        {activePage === 'map' ? 'Signal Map' : 'Dashboard'}
      </div>
      <CountrySwitcher />
      <div className="header-user">
        <button type="button" className="bell" aria-label="Notifications">
          <img src={bell} alt="" />
        </button>
        <Popover
          label="Profile menu"
          triggerClassName="profile-button"
          panelClassName="profile-menu"
          trigger={
            <>
              <img src={avatar} width="32" height="32" alt="" />
              <span className="profile-name">
                Jeff Zolos
                <small>BD Executive</small>
              </span>
              <img className="profile-chevron" src={chevron14} alt="" />
            </>
          }
        >
          {(close) => (
            <>
              <div className="profile-card">
                <img src={profileAvatar} width="48" height="48" alt="" />
                <div>
                  <strong>Jeff Zolos</strong>
                  <small>BD Executive</small>
                </div>
              </div>
              <div className="profile-items">
                {profileItems.map(({ label, icon, language }) => (
                  <button type="button" key={label} onClick={close}>
                    <img src={icon} alt="" />
                    <span>{label}</span>
                    {language && <small><img src={flag} alt="" />English(US)</small>}
                    <img src={chevronRight} alt="" />
                  </button>
                ))}
                <button type="button" className="logout" onClick={close}>
                  <img src={logout} alt="" />
                  <span>Logout</span>
                </button>
              </div>
            </>
          )}
        </Popover>
      </div>
    </header>
  )
}

function CountrySwitcher() {
  const [country, setCountry] = useState(countries[0])
  const [query, setQuery] = useState('')
  const visible = countries.filter((c) => c.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <Popover
      label="Switch country"
      triggerClassName="switcher"
      panelClassName="country-menu"
      trigger={<>{country}<img src={chevron20} alt="" /></>}
    >
      {(close) => (
        <>
          <div className="country-search">
            <SearchField icon={searchMuted} placeholder="Search for a Country" value={query} onChange={setQuery} />
          </div>
          {visible.map((c) => (
            <button type="button" key={c} aria-pressed={c === country}
              onClick={() => { setCountry(c); setQuery(''); close() }}>
              {c}
            </button>
          ))}
          {visible.length === 0 && <p className="no-results">No results</p>}
        </>
      )}
    </Popover>
  )
}
