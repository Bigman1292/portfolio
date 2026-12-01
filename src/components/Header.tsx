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
    <header className="border-b border-(--panel-border) bg-(--panel) shadow-[0_8px_30px_-18px_var(--neon-purple)] backdrop-blur-md md:sticky md:top-0 md:z-10">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3">
        <a href="#top" className="flex items-center gap-2 font-display text-sm font-bold tracking-wider uppercase">
          <span aria-hidden="true" className="y2k-orb size-5 animate-none" />
          Nicholas Hernandez
        </a>
        <div className="flex items-center gap-3">
          <nav aria-label="Main">
            {/* Y2K nav: soft pill on hover, glossy cyan/pink pill for the current section. */}
            <ul className="flex flex-wrap gap-1 text-sm font-bold">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={active === link.href.slice(1) ? 'location' : undefined}
                    className="block rounded-full px-3 py-1 hover:bg-muted aria-[current=location]:bg-highlight aria-[current=location]:text-highlight-foreground aria-[current=location]:shadow-[0_0_14px_var(--highlight)]"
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
