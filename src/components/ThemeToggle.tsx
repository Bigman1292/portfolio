import { useState } from 'react'

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light')
  const next = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next) // public/theme.js applies it before the next first paint
    } catch {
      // Storage blocked: the choice lasts until the page reloads.
    }
    setTheme(next)
  }

  return (
    <button type="button" onClick={toggle} aria-label={`Switch to ${next} theme`} className="nav-link capitalize">
      {next}
    </button>
  )
}

export default ThemeToggle
