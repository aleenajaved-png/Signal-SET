import { useEffect, useState } from 'react'
import contractsDonut from './assets/ContractsDonut.svg'
import dot from './assets/Dot.svg'
import visitsDonut from './assets/VisitsDonut.svg'
import { DateFilter, MultiSelectFilter } from './components/Filters'
import { FunnelChart } from './components/FunnelChart'
import { Header } from './components/Header'
import { Individuals } from './components/Individuals'
import { LeadsMap } from './components/LeadsMap'
import { ProposalTable } from './components/ProposalTable'
import { Sidebar } from './components/Sidebar'
import { Legend, Tooltip } from './components/Tooltip'
import { dealBreakdown, funnelSeries, keyMetrics, members, proposalsLost, proposalsWon, states, visitBreakdown } from './data'

function getPageFromHash(): 'dashboard' | 'map' {
  return window.location.hash === '#/map' ? 'map' : 'dashboard'
}

export function Dashboard() {
  const [activePage, setActivePage] = useState<'dashboard' | 'map'>(getPageFromHash)

  useEffect(() => {
    const onHashChange = () => setActivePage(getPageFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <>
      <Sidebar activePage={activePage} />
      <div className={`page ${activePage === 'map' ? 'page--map' : ''}`}>
        <Header activePage={activePage} />
        {activePage === 'map' ? (
          <LeadsMap />
        ) : (
        <main>
          <div className="title-bar">
            <h1>Sales Insights</h1>
            <div className="filters">
              <MultiSelectFilter name="States" options={states} placeholder="Search states" showAll smallBullet />
              <MultiSelectFilter name="Member" options={members} placeholder="Search User" />
              <DateFilter />
            </div>
          </div>

          <div className="overview">
            <section className="stat visits">
              <h2>Visits</h2>
              <p className="stat-total">50,000</p>
              <h3>Breakdown by Location type</h3>
              <ul className="visit-list">
                {visitBreakdown.map((v) => (
                  <li key={v.label}>
                    <i className="swatch" style={{ background: v.color }} />
                    {v.label}<span className="separator">•</span>{v.value}
                  </li>
                ))}
              </ul>
              <div className="donut" tabIndex={0} aria-label="Visits by location type">
                <img src={visitsDonut} alt="" />
                <Tooltip items={visitBreakdown} />
              </div>
            </section>

            <section className="stat contracts">
              <h2>Contract Signed</h2>
              <p className="stat-total">$1,634,011</p>
              <h3>Breakdown by Deal stage</h3>
              <ul className="deal-list">
                {dealBreakdown.map((d) => (
                  <li key={d.label}>
                    <i className="swatch" style={{ background: d.color }} />
                    <span>{d.label}<b>{d.value}</b></span>
                  </li>
                ))}
              </ul>
              <div className="donut" tabIndex={0} aria-label="Contracts by deal stage">
                <img src={contractsDonut} alt="" />
                <Tooltip items={dealBreakdown} />
              </div>
            </section>

            <section className="funnel">
              <div className="funnel-head">
                <h2>Sales Funnel</h2>
                <Legend items={funnelSeries} />
              </div>
              <FunnelChart />
            </section>

            <section className="metrics">
              <h2>Key Metrics</h2>
              <dl>
                {keyMetrics.map((m) => (
                  <div key={m.label}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}{m.share && <><img src={dot} alt="" />{m.share}</>}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <Individuals />

          <div className="proposal-tables">
            <ProposalTable title="Proposals Won" href="#/proposals/won" rows={proposalsWon} />
            <ProposalTable title="Proposals Lost" href="#/proposals/lost" rows={proposalsLost} />
          </div>
        </main>
        )}
      </div>
    </>
  )
}
