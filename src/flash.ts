// Briefly highlights a section's window after a jump (nav link, page button, or terminal `cd`), so the eye
// finds it: three soft outline pulses over 3 seconds. Under reduced motion or "Pause animations" it shows a
// steady outline that fades instead of blinking.
// Uses the Web Animations API on `outline`, so it never fights the panel's CSS animations or box-shadow,
// and the panel's overflow:hidden cannot clip it.
let current: { panel: HTMLElement; animation: Animation } | undefined // only the latest target blinks

export function flashSection(id: string) {
  const panel = document.getElementById(id)
  if (!panel?.classList.contains('panel')) return // only the section windows, not #main or #top

  const color = getComputedStyle(panel).getPropertyValue('--accent').trim() // theme link color
  const off = { outlineColor: 'transparent', outlineOffset: '12px' }
  const on = { outlineColor: color, outlineOffset: '6px' } // just outside the silver frame, which reaches 5px past the box
  const calm =
    matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off'

  // Stop the previous highlight (or restart this one on a repeat click). Without its animation the outline
  // would show in the default color, so it is removed right here, before a new one is set.
  if (current) {
    current.animation.cancel()
    current.panel.style.removeProperty('outline-style')
  }
  panel.style.outlineStyle = 'solid' // CSSOM writes, allowed by a strict CSP
  panel.style.outlineWidth = '3px'
  const animation = panel.animate(calm ? [on, { ...on, offset: 0.75 }, off] : [off, on, off], {
    duration: calm ? 3000 : 1000,
    iterations: calm ? 1 : 3,
    easing: 'ease-in-out',
  })
  animation.id = 'flash'
  current = { panel, animation }
  animation.onfinish = () => {
    if (current?.animation !== animation) return
    panel.style.removeProperty('outline-style')
    current = undefined
  }
}
