import type { ReactNode } from 'react'

// Shared wrapper so every section gets the same landmark, giant heading, and empty space.
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="wrap huge-space">
      <h2 id={`${id}-heading`} className="display mb-[0.6em]">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default Section
