// Sets the theme (and the "Pause animations" choice) before the page paints, so it never flashes.
// It is an external file (not an inline <script>) so the Content Security Policy can forbid inline scripts.
let theme, motion
try {
  theme = localStorage.getItem('theme')
  motion = localStorage.getItem('motion')
} catch {
  // Storage blocked (strict privacy settings): fall back to the OS setting.
}
document.documentElement.dataset.theme =
  theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
if (motion === 'off') document.documentElement.dataset.motion = 'off'
