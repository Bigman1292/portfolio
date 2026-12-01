import type { ReactNode } from 'react'

// Shared wrapper so every section gets the same landmark, heading level, and spacing.
// Brutalist: 4px black rule running into the page frame, number in a solid black block, huge uppercase title.
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="-mx-6 border-t-4 border-foreground px-6 py-12 md:py-16"
    >
      <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
        {/* Number comes from a CSS counter (index.css); hidden from screen readers as decoration. */}
        <p
          aria-hidden="true"
          className="section-number reveal bg-foreground px-3 py-1 font-mono text-3xl leading-none font-bold text-background md:text-5xl"
        />
        <h2
          id={`${id}-heading`}
          className="reveal text-3xl leading-none font-black tracking-tight uppercase sm:text-5xl md:text-6xl"
        >
          {title}
        </h2>
      </div>
      <div className="mt-10">{children}</div>
    </section>
  )
}

export default Section
