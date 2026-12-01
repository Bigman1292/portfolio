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

// Each item is a glossy badge: a small iridescent orb, the name, and the issuer or detail.
function BadgeList({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <div>
      <h3 className="font-display text-sm font-bold tracking-wider uppercase">{title}</h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {rows.map((row) => (
          <li key={row.name} className="reveal y2k-panel flex items-center gap-4 px-5 py-4">
            <span aria-hidden="true" className="y2k-orb size-9 shrink-0 animate-none" />
            <span>
              <span className="block font-bold">{row.name}</span>
              {row.detail && <span className="block text-sm text-muted-foreground">{row.detail}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Certifications() {
  return (
    <Section id="certifications" title="Certifications and awards">
      <div className="space-y-12">
        <BadgeList title="Certifications" rows={certifications} />
        <BadgeList title="Awards" rows={awards} />
      </div>
    </Section>
  )
}

export default Certifications
