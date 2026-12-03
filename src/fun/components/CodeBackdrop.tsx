import { useEffect, useRef } from 'react'
import galleryCode from './Gallery.tsx?raw'
import headerCode from './Header.tsx?raw'
import selfCode from './CodeBackdrop.tsx?raw'

// Faint background of this site's own source code (imported as plain text at build time).
// It types out as you scroll down and erases as you scroll back up: scroll progress = how much is typed.
const code = [
  ['src/fun/components/Header.tsx', headerCode],
  ['src/fun/components/Gallery.tsx', galleryCode],
  ['src/fun/components/CodeBackdrop.tsx', selfCode],
]
  .map(([file, source]) => `// ${file}\n${source}`)
  .join('\n')

function CodeBackdrop() {
  const boxRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const box = boxRef.current
    const text = textRef.current
    if (!box || !text) return

    // Reduced motion: show the code still, no typing.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      text.textContent = code
      return
    }

    let frame = 0
    function render() {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 1
      // Written straight to the DOM (no React state), so scrolling never re-renders the page.
      text!.textContent = code.slice(0, Math.round(progress * code.length))
      box!.scrollTop = box!.scrollHeight // keep the newest line in view, like a terminal
    }
    // At most one update per frame, however fast scroll events arrive.
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }

    render()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className="code-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden px-6 py-24 print:hidden"
    >
      <pre className="font-mono text-xs leading-relaxed">
        <span ref={textRef} />
        <span className="code-cursor" />
      </pre>
    </div>
  )
}

export default CodeBackdrop
