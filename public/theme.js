// Sets the theme before the page paints, so it never flashes the wrong colors.
// It is an external file (not an inline <script>) so the Content Security Policy can forbid inline scripts.
let theme
try {
  theme = localStorage.getItem('theme')
} catch {
  // Storage blocked (strict privacy settings): fall back to the OS setting.
}
document.documentElement.dataset.theme =
  theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
