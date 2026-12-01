import { useState } from 'react'
import { MoonIcon, PauseIcon, PlayIcon, SunIcon } from './icons'

// Saves a choice for the next visit (public/theme.js applies it before the first paint).
function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage blocked: the choice lasts until the page reloads.
  }
}

const iconButton = 'y2k-button y2k-button-chrome size-10 min-h-0 justify-center px-0'

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light')
  const next = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    document.documentElement.dataset.theme = next
    remember('theme', next)
    setTheme(next)
  }

  return (
    <button type="button" onClick={toggle} aria-label={`Switch to ${next} theme`} className={iconButton}>
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}

// Pauses every looping animation site-wide (WCAG 2.2.2). The CSS lives under html[data-motion="off"].
export function MotionToggle() {
  const [paused, setPaused] = useState(() => document.documentElement.dataset.motion === 'off')

  function toggle() {
    const next = !paused
    if (next) document.documentElement.dataset.motion = 'off'
    else delete document.documentElement.dataset.motion
    remember('motion', next ? 'off' : 'on')
    setPaused(next)
  }

  return (
    <button type="button" onClick={toggle} aria-pressed={paused} aria-label="Pause animations" className={iconButton}>
      {paused ? <PlayIcon /> : <PauseIcon />}
    </button>
  )
}

export default ThemeToggle
