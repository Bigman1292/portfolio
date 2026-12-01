import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { flashSection } from '../flash'
import { projects } from '../projects'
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

type Line = { id: number; kind: 'in' | 'out'; text: string; href?: string }

const sections = ['about', 'projects', 'skills', 'certifications', 'experience', 'contact']

// Runs one command. Output is plain text rendered by React (never HTML), so typed input cannot inject markup.
function run(input: string): Omit<Line, 'id'>[] {
  const [command, arg] = input.split(/\s+/)
  const say = (text: string, href?: string) => [{ kind: 'out' as const, text, href }]
  const jump = (section: string) => {
    location.hash = `#${section}`
    flashSection(section)
    return say(`jumping to /${section} ...`)
  }
  switch (command) {
    case 'help':
      return say('commands: whoami, ls, projects, cd <section>, contact, resume, sudo, clear')
    case 'whoami':
      return say('nicholas: IT + cybersecurity student @ George Mason (May 2028). Security+, Network+, A+, GFACT.')
    case 'ls':
      return say(sections.map((s) => `${s}/`).join('  '))
    case 'projects':
      return projects.map((p, i) => ({
        kind: 'out' as const,
        text: `${String(i + 1).padStart(2, '0')}  ${p.title}${p.status === 'in-progress' ? '  [in progress]' : ''}`,
      }))
    case 'cd':
      return arg && sections.includes(arg.replace(/\/$/, '')) ? jump(arg.replace(/\/$/, '')) : say(`cd: no such section: ${arg ?? ''}. try 'ls'`)
    case 'contact':
      return jump('contact')
    case 'resume':
      return say('open résumé (PDF)', '/Nicholas_Hernandez_Resume.pdf')
    case 'sudo':
      return say('guest is not in the sudoers file. This incident will be reported.')
    default:
      return say(`command not found: ${command}. try 'help'`)
  }
}

// A small terminal visitors can type into. Output lines are announced to screen readers (role="log").
export function Terminal() {
  const [lines, setLines] = useState<Line[]>([{ id: 0, kind: 'out', text: "type 'help' and press Enter" }])
  const [input, setInput] = useState('')
  const nextId = useRef(1)
  const logRef = useRef<HTMLDivElement>(null)

  // Keep the newest line in view.
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [lines])

  function submit(event: FormEvent) {
    event.preventDefault()
    const command = input.trim().toLowerCase()
    setInput('')
    if (!command) return
    if (command === 'clear') return setLines([])
    const output = [{ kind: 'in' as const, text: command }, ...run(command)].map((line) => ({
      ...line,
      id: nextId.current++,
    }))
    setLines((previous) => [...previous, ...output].slice(-60)) // cap the history so it cannot grow forever
  }

  return (
    <Widget id="terminal-heading" title="Terminal">
      <div className="terminal p-3">
        <div ref={logRef} role="log" aria-label="Terminal output" className="h-40 overflow-y-auto break-words">
          {lines.map((line) => (
            <p key={line.id}>
              {line.kind === 'in' && <span className="terminal-prompt">guest@nh:~$ </span>}
              {line.href ? <a href={line.href}>{line.text}</a> : line.text}
            </p>
          ))}
        </div>
        <form onSubmit={submit} className="mt-2 flex items-center gap-1">
          <span aria-hidden="true" className="terminal-prompt shrink-0">
            guest@nh:~$
          </span>
          <input
            aria-label="Terminal command"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            maxLength={64}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="min-w-0 flex-1"
          />
        </form>
      </div>
    </Widget>
  )
}

// Site changelog. Dates are real; "Next" items are planned work.
export function Changelog() {
  const entries = [
    ['12/01/26', 'Built the site in React + TypeScript'],
    ['12/01/26', 'Added InfraSentry bench photos'],
    ['12/01/26', 'Added 3D models: jet, drone, satellite, server rack'],
    ['12/01/26', 'Added a terminal and radar HUD'],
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
