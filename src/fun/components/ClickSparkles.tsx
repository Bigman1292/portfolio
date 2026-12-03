import { useEffect } from 'react'

// Small burst of stars wherever the mouse clicks. Plain DOM nodes (no React state), removed when their
// animation ends. Off under reduced motion, when animations are paused, and for keyboard "clicks".
function ClickSparkles() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    function burst(event: MouseEvent) {
      if (event.detail === 0 || reduce.matches || document.documentElement.dataset.motion === 'off') return
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * 2 * Math.PI + Math.random() * 0.6
        const distance = 22 + Math.random() * 18
        const spark = document.createElement('span')
        spark.className = `click-spark click-spark-${i % 3}` // three colors, set in index.css
        spark.setAttribute('aria-hidden', 'true')
        // CSSOM property writes, not style="" attributes, so a strict CSP (no unsafe-inline) allows them.
        spark.style.left = `${event.clientX}px`
        spark.style.top = `${event.clientY}px`
        spark.style.setProperty('--dx', `${Math.cos(angle) * distance}px`)
        spark.style.setProperty('--dy', `${Math.sin(angle) * distance}px`)
        spark.addEventListener('animationend', () => spark.remove())
        document.body.append(spark)
      }
    }
    addEventListener('click', burst)
    return () => removeEventListener('click', burst)
  }, [])
  return null
}

export default ClickSparkles
