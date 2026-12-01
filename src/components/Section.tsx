import type { ReactNode } from 'react'
import { Sparkle } from './icons'

// Shared wrapper so every section gets the same landmark and heading level.
// Drawn as a 2000s homepage "window": glossy title bar, dashed inner border. Works in any column.
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="panel reveal">
      <h2 id={`${id}-heading`} className="panel-title">
        <Sparkle className="size-4 shrink-0" />
        {title}
      </h2>
      <div className="panel-body">{children}</div>
    </section>
  )
}

export default Section
