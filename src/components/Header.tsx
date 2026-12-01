import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'

const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]
const ids = links.map((link) => link.href.slice(1))

// Sticky only from md up: on phones the links wrap to extra rows and a sticky bar would eat the screen.
function Header() {
  const [active, setActive] = useState('')

  // Current section = the last one whose top has passed 40% of the viewport, or the last section at the page bottom.
  useEffect(() => {
    function update() {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      let current = ''
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= window.innerHeight * 0.4) current = id
      }
      setActive(atBottom ? ids[ids.length - 1] : current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className="border-b-4 border-foreground bg-background md:sticky md:top-0 md:z-10">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono font-bold uppercase hover:bg-foreground hover:text-background"
        >
          <span aria-hidden="true" className="size-4 bg-signal" />
          Nicholas Hernandez
        </a>
        <div className="flex items-center gap-3">
          <nav aria-label="Main">
            {/* Brutalist nav: instant black inversion on hover, solid green block for the current section. */}
            <ul className="flex flex-wrap gap-1 font-mono text-sm font-bold uppercase">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={active === link.href.slice(1) ? 'location' : undefined}
                    className="block px-2 py-1 hover:bg-foreground hover:text-background aria-[current=location]:bg-signal aria-[current=location]:text-signal-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export default Header
