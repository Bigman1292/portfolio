import Section from './Section'

type Row = { name: string; detail?: string }

const certifications: Row[] = [
  { name: 'Security+', detail: 'CompTIA · SY0-701' },
  { name: 'Network+', detail: 'CompTIA' },
  { name: 'A+', detail: 'CompTIA' },
  { name: 'Foundational Cybersecurity Technologies (GFACT)', detail: 'GIAC' },
]

const awards: Row[] = [
  { name: 'CyberPatriot', detail: 'Gold Tier' },
  { name: 'SANS National Cyber Scholar' },
  { name: 'CyberStart America', detail: 'Bronze Award' },
]

// Each item is a small badge: an iridescent orb, the name, and the issuer or detail. One column (left rail).
function BadgeList({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <div>
      <h3 className="font-display text-xs font-bold tracking-wider uppercase">{title}</h3>
      <ul className="mt-3 space-y-2">
        {rows.map((row) => (
          <li key={row.name} className="subpanel flex items-center gap-3 px-3 py-2 text-sm">
            <span aria-hidden="true" className="y2k-orb size-6 shrink-0 animate-none" />
            <span>
              <span className="block font-bold">{row.name}</span>
              {row.detail && <span className="block text-muted-foreground">{row.detail}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Certifications() {
  return (
    <Section id="certifications" title="Certs and awards">
      <div className="space-y-5">
        <BadgeList title="Certifications" rows={certifications} />
        <BadgeList title="Awards" rows={awards} />
      </div>
    </Section>
  )
}

export default Certifications
