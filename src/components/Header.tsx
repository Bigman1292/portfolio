import { useState } from 'react'
import rack from '../assets/lowpoly/rack.webp'
import ThemeToggle from './ThemeToggle'

const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
  { href: '/Nicholas_Hernandez_Resume.pdf', label: 'Résumé' },
]

const tickerText =
  'Welcome to my corner of the web /// Open to Summer 2027 internships /// Security+ · Network+ · A+ · GFACT /// Now building: InfraSentry, signed sensor telemetry in Go /// '

// Scrolling ticker. Moving content needs a way to stop it (WCAG 2.2.2): it pauses on hover and focus,
// and the button pauses it for good. Under reduced motion it never moves, so the button is hidden.
function Ticker() {
  const [paused, setPaused] = useState(false)
  return (
    <div className="ticker" data-paused={paused}>
      <div className="min-w-0 flex-1 overflow-hidden">
        <p className="ticker-track font-display text-xs font-bold tracking-wider uppercase">
          <span>{tickerText}</span>
          <span aria-hidden="true">{tickerText}</span>
        </p>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} className="ticker-button motion-reduce:hidden">
        {paused ? 'Play ticker' : 'Pause ticker'}
      </button>
    </div>
  )
}

function Header() {
  return (
    <header>
      <div className="banner">
        {/* Server rack standing at the bottom-right of the banner (decorative). Lazy: phones hide it, so skip the download. */}
        <img
          src={rack}
          alt=""
          width={560}
          height={893}
          loading="lazy"
          decoding="async"
          className="absolute right-6 bottom-0 hidden h-56 w-auto sm:block md:right-12 md:h-64"
        />
        <div className="relative px-5 py-8 md:px-10 md:py-12">
          <p className="sticker">IT + Cybersecurity @ George Mason</p>
          <h1 className="logo-text mt-5 text-4xl sm:text-6xl md:text-7xl">
            Nicholas
            <br />
            Hernandez
          </h1>
        </div>
      </div>
      <Ticker />
      <nav aria-label="Main" className="navbar">
        <ul className="flex flex-wrap justify-center gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-pill">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  )
}

export default Header
