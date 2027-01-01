import chevronRight from '../assets/ChevronRight.svg'
import type { Proposal } from '../data'

export function ProposalTable({ title, href, rows }: { title: string; href: string; rows: Proposal[] }) {
  return (
    <section className="proposals">
      <div className="proposals-head">
        <h2>{title}</h2>
        <a className="link" href={href} aria-label={`View all: ${title}`}>View All<img src={chevronRight} alt="" /></a>
      </div>
      <table>
        <thead>
          <tr><th>Location</th><th>Proposal Date</th><th>Amount</th><th>Terms</th></tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}><td>{r.location}</td><td>{r.date}</td><td>{r.amount}</td><td>{r.terms}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
