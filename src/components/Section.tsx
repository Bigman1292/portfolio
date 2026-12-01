import type { ReactNode } from 'react'
import { Sparkle } from './icons'

// Shared wrapper so every section gets the same landmark, heading level, and spacing.
// Y2K: chrome divider, the number in a glossy bubble, chrome title, a sparkle.
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="py-12 md:py-16">
      <div aria-hidden="true" className="chrome-rule mb-10" />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        {/* Number comes from a CSS counter (index.css); hidden from screen readers as decoration. */}
        <p
          aria-hidden="true"
          className="section-number reveal y2k-button pointer-events-none size-14 min-h-0 justify-center px-0 font-display text-lg"
        />
        <h2
          id={`${id}-heading`}
          className="reveal chrome-text font-display text-2xl leading-tight font-black tracking-wide uppercase sm:text-4xl md:text-5xl"
        >
          {title}
        </h2>
        <Sparkle className="sparkle size-6 text-(--neon-pink)" />
      </div>
      <div className="mt-10">{children}</div>
    </section>
  )
}

export default Section
