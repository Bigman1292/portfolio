import { awards, certifications, type Row } from '../../content'
import Divider from './Divider'
import Section from './Section'

// Each item is a small card: the official logo (or a rivet), the name, and the issuer or detail. One column (left rail).
function BadgeList({ title, rows, rivet }: { title: string; rows: Row[]; rivet: string }) {
  return (
    <div>
      <h3 className="font-display text-xs font-bold tracking-wider uppercase">{title}</h3>
      <ul className="mt-3 space-y-2">
        {rows.map((row) => (
          <li key={row.name} className="subpanel flex items-center gap-2.5 px-2.5 py-2 text-sm">
            {row.logo ? (
              <img src={row.logo} alt="" width={80} height={80} loading="lazy" decoding="async" className="cert-logo" />
            ) : (
              <span aria-hidden="true" className={`size-6 shrink-0 ${rivet}`} />
            )}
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
        <BadgeList title="Certifications" rows={certifications} rivet="rivet" />
        <Divider />
        <BadgeList title="Awards" rows={awards} rivet="rivet rivet-lime" />
      </div>
    </Section>
  )
}

export default Certifications
