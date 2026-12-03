import { useEffect, useState, type ReactNode } from 'react'
import Terminal from '../../components/Terminal'
import { flashSection } from '../flash'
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

// Current time in the D.C. region, so visitors know my time zone.
const easternTime = () =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }).format(
    new Date(),
  )

export function StatusWidget() {
  const [time, setTime] = useState(easternTime)
  useEffect(() => {
    const timer = setInterval(() => setTime(easternTime()), 15_000)
    return () => clearInterval(timer)
  }, [])

  const rows = [
    ['Status', 'Open to Summer 2027 internships'],
    ['Studying', 'BS IT, Cybersecurity, George Mason'],
    ['Graduating', 'May 2028'],
    ['Based in', 'D.C. region'],
    ['Local time', `${time} Eastern`],
  ]
  return (
    <Widget id="status-heading" title="System status">
      <p className="metal-plate">
        <span aria-hidden="true" className="led led-green" />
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

// The same terminal as the main version, in a window.
export function TerminalWidget() {
  return (
    <Widget id="terminal-heading" title="Terminal">
      <Terminal className="p-3" onJump={flashSection} secretHref="/" />
    </Widget>
  )
}

// Site changelog. Dates are real.
export function Changelog() {
  const entries = [
    ['12/01/26', 'Built the site in React + TypeScript'],
    ['12/01/26', 'Added InfraSentry bench photos'],
    ['12/01/26', 'Added 3D models: jet, drone, satellite, server rack'],
    ['12/01/26', 'Added a terminal and radar HUD'],
    ['12/02/26', 'Launched on AWS at nicholashernandez.dev'],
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
