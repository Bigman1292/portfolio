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

// Label in the left column, ruled list on the right: same grid as Projects and Skills.
function RowList({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <div className="grid gap-x-10 gap-y-3 md:grid-cols-4">
      <h3 className="font-black uppercase md:pt-4">{title}</h3>
      <ul className="divide-y-2 divide-border border-y-2 border-border md:col-span-3">
        {rows.map((row) => (
          <li key={row.name} className="reveal flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
            <span className="font-bold">{row.name}</span>
            {row.detail && <span className="font-mono text-sm font-bold uppercase">{row.detail}</span>}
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
        <RowList title="Certifications" rows={certifications} />
        <RowList title="Awards" rows={awards} />
      </div>
    </Section>
  )
}

export default Certifications
