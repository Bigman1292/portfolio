import { useState } from 'react'
import { MoonIcon, SunIcon } from './icons'

function ThemeToggle() {
  // public/theme.js has already set data-theme before React starts.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light')
  const next = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage blocked: the choice lasts until the page reloads.
    }
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      className="inline-flex size-9 items-center justify-center border-2 border-foreground hover:bg-highlight hover:text-highlight-foreground"
    >
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}

export default ThemeToggle
