import rack from '../../assets/lowpoly/rack.webp'
import ThemeToggle, { MotionToggle } from './ThemeToggle'

const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
  { href: '/secret/blog.html', label: 'Blog' },
  { href: '/Nicholas_Hernandez_Resume.pdf', label: 'Résumé' },
]

const tickerText =
  'Welcome to my corner of the web /// Open to Summer 2027 internships /// Security+ · Network+ · A+ · GFACT /// Now building: InfraSentry, signed sensor telemetry in Go /// '

// Banner decoration: a fighter-jet style HUD. Radar beam and blips over the rings, corner brackets,
// and a coordinate readout (George Mason's Fairfax campus). All decorative.
function Hud() {
  return (
    <div aria-hidden="true">
      <div className="radar-sweep" />
      <span className="radar-blip top-[30%] left-[70%]" />
      <span className="radar-blip top-[72%] left-[88%] [animation-delay:-2.2s]" />
      <span className="radar-blip top-[22%] left-[92%] [animation-delay:-3.6s]" />
      <span className="hud-corner top-3 left-3 border-t-2 border-l-2" />
      <span className="hud-corner top-3 right-3 border-t-2 border-r-2" />
      <span className="hud-corner bottom-3 left-3 border-b-2 border-l-2" />
      <span className="hud-corner right-3 bottom-3 border-r-2 border-b-2" />
      <p className="hud-readout absolute bottom-4 left-5 hidden sm:block md:left-10">
        LAT 38.83°N · LON 77.31°W · FAIRFAX, VA
      </p>
    </div>
  )
}

// Scrolling ticker. It pauses on hover; the header's "Pause animations" button stops it (WCAG 2.2.2).
function Ticker() {
  return (
    <div className="ticker">
      <div className="min-w-0 flex-1 overflow-hidden">
        <p className="ticker-track font-display text-xs font-bold tracking-wider uppercase">
          <span>{tickerText}</span>
          <span aria-hidden="true">{tickerText}</span>
        </p>
      </div>
    </div>
  )
}

// home: on the blog pages, "/secret.html", so the section links lead back to the homepage and the name links home.
// There the post title is the page's h1, so the name becomes a plain paragraph.
function Header({ home }: { home?: string }) {
  const Name = home ? 'p' : 'h1'
  const name = (
    <>
      Nicholas
      <br />
      Hernandez
    </>
  )
  return (
    <header>
      <div className="banner">
        <Hud />
        {/* Server rack standing at the bottom-right of the banner (decorative). Lazy: phones hide it, so skip the download. */}
        <img
          src={rack}
          alt=""
          width={560}
          height={893}
          loading="lazy"
          decoding="async"
          className="absolute right-6 bottom-0 hidden h-44 w-auto sm:block md:right-12 md:h-56"
        />
        <div className="relative px-5 pt-8 pb-12 md:px-10 md:pt-12 md:pb-14">
          <Name className="logo-text text-4xl sm:text-6xl md:text-7xl">{home ? <a href={home}>{name}</a> : name}</Name>
        </div>
      </div>
      <Ticker />
      <nav aria-label="Main" className="navbar">
        <ul className="flex flex-wrap justify-center gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href.startsWith('#') && home ? home + link.href : link.href} className="nav-pill">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <ThemeToggle />
          <MotionToggle />
        </div>
      </nav>
    </header>
  )
}

export default Header
