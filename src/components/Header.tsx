import ThemeToggle from './ThemeToggle'

const links = [
  { href: '#about', label: 'About' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
  { href: '/blog.html', label: 'Blog' },
  { href: '/Nicholas_Hernandez_Resume.pdf', label: 'Résumé' },
]

// Plain text menu. It stays at the top on wide screens; on phones it scrolls away.
function Header() {
  return (
    <header id="top" className="navbar">
      <nav aria-label="Main" className="wrap flex flex-wrap items-center gap-x-6 py-3 md:gap-x-8">
        <ul className="contents">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="md:ml-auto">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}

export default Header
