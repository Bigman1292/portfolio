import { useEffect, useRef, useState, type FormEvent } from 'react'
import { projects } from '../projects'

type Options = {
  onJump?: (section: string) => void // extra effect after a jump
  secretHref: string // where `secret` goes
}
type Line = { id: number; kind: 'in' | 'out'; text: string; href?: string }

const sections = ['about', 'certifications', 'projects', 'skills', 'experience', 'contact']

// Runs one command. Output is plain text rendered by React (never HTML), so typed input cannot inject markup.
function run(input: string, { onJump, secretHref }: Options): Omit<Line, 'id'>[] {
  const [command, arg] = input.split(/\s+/)
  const say = (text: string, href?: string) => [{ kind: 'out' as const, text, href }]
  const jump = (section: string) => {
    location.hash = `#${section}`
    onJump?.(section)
    return say(`jumping to /${section} ...`)
  }
  switch (command) {
    case 'help':
      return say('commands: whoami, ls, projects, cd <section>, contact, resume, secret, sudo, clear')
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
    // Easter egg: opens the other version of the site (and back).
    case 'secret':
      location.assign(secretHref)
      return say('access granted ...')
    case 'sudo':
      return say('guest is not in the sudoers file. This incident will be reported.')
    default:
      return say(`command not found: ${command}. try 'help'`)
  }
}

// A small terminal visitors can type into. Output lines are announced to screen readers (role="log").
function Terminal({ className, ...options }: Options & { className: string }) {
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
    const output = [{ kind: 'in' as const, text: command }, ...run(command, options)].map((line) => ({
      ...line,
      id: nextId.current++,
    }))
    setLines((previous) => [...previous, ...output].slice(-60)) // cap the history so it cannot grow forever
  }

  return (
    <div className={`terminal ${className}`}>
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
  )
}

export default Terminal
