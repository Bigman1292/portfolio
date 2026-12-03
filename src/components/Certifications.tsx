import { awards, certifications } from '../content'
import Section from './Section'

function Certifications() {
  return (
    <Section id="certifications" title="Certs and awards">
      <ul className="grid gap-x-[clamp(3rem,8vw,9rem)] gap-y-[clamp(2rem,4vw,4rem)] lg:grid-cols-2">
        {certifications.map((row) => (
          <li key={row.name} className="flex min-h-28 items-center justify-between gap-6">
            <div>
              <h3 className="title">{row.name}</h3>
              <p className="mt-3 text-muted-foreground">{row.detail}</p>
            </div>
            {row.logo && (
              <img src={row.logo} alt="" width={112} height={112} loading="lazy" decoding="async" className="cert-logo" />
            )}
          </li>
        ))}
      </ul>
      <h3 className="mt-[clamp(3rem,5vw,5rem)] mb-5 font-bold">Awards</h3>
      <ul className="grid gap-6 md:grid-cols-3">
        {awards.map((row) => (
          <li key={row.name}>
            <span className="lead">{row.name}</span>
            {row.detail && <span className="block text-muted-foreground">{row.detail}</span>}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Certifications
