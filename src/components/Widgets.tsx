import type { ReactNode } from 'react'
import { Sparkle } from './icons'

// Small sidebar windows in the 2000s-homepage style. Plain panels (not Section) because they are not nav targets.
function Widget({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="panel reveal">
      <h2 id={id} className="panel-title">
        <Sparkle className="size-4 shrink-0" />
        {title}
      </h2>
      <div className="panel-body text-sm">{children}</div>
    </section>
  )
}

export function StatusWidget() {
  const rows = [
    ['Status', 'Open to Summer 2027 internships'],
    ['Studying', 'BS IT, Cybersecurity, George Mason'],
    ['Graduating', 'May 2028'],
    ['Based in', 'D.C. region'],
  ]
  return (
    <Widget id="status-heading" title="System status">
      <p className="flex items-center gap-2 font-display text-xs font-bold tracking-wider uppercase">
        <span aria-hidden="true" className="status-dot" />
        Online
      </p>
      <dl className="mt-3 space-y-2">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="font-bold">{label}</dt>
            <dd className="text-muted-foreground">{value}</dd>
          </div>
        ))}
      </dl>
    </Widget>
  )
}

// Site changelog. Dates are real; "Next" items are planned work.
export function Changelog() {
  const entries = [
    ['12/01/26', 'Built the site in React + TypeScript'],
    ['12/01/26', 'Added InfraSentry bench photos'],
    ['12/01/26', 'Added low-poly jet, satellite, drone, and chip renders'],
    ['Next', 'AWS hosting: S3, CloudFront, strict security headers'],
  ]
  return (
    <Widget id="changelog-heading" title="Changelog">
      <ul className="space-y-2">
        {entries.map(([date, text]) => (
          <li key={text}>
            <span className="font-mono text-xs font-bold">{date}</span> {text}
          </li>
        ))}
      </ul>
    </Widget>
  )
}

// 88x31 web buttons that describe how the site is built. True once Phase 3 hosting is live (HTTPS, CSP).
export function Badges() {
  const badges = ['NO COOKIES', 'NO TRACKERS', 'STRICT CSP', 'HTTPS ONLY', 'SELF-HOSTED', 'WCAG AA']
  return (
    <Widget id="badges-heading" title="Site buttons">
      <ul className="flex flex-wrap gap-2">
        {badges.map((badge) => (
          <li key={badge} className="badge-88">
            {badge}
          </li>
        ))}
      </ul>
    </Widget>
  )
}
