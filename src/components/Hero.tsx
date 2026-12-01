import { Sparkle } from './icons'

function Hero() {
  return (
    <section className="relative isolate pt-14 pb-16 md:pt-20 md:pb-24">
      {/* Decoration: cyber grid, floating iridescent orbs, and sparkles. */}
      <div aria-hidden="true" className="bg-grid absolute inset-y-0 -inset-x-6 -z-10" />
      <div aria-hidden="true" className="y2k-orb absolute top-6 right-2 -z-10 size-24 md:top-10 md:right-8 md:size-44" />
      <div
        aria-hidden="true"
        className="y2k-orb absolute right-44 bottom-16 -z-10 hidden size-14 [animation-delay:-3.5s] md:block"
      />
      <Sparkle className="sparkle absolute top-4 right-36 size-6 text-(--neon-cyan) md:right-64" />
      <Sparkle className="sparkle absolute top-48 right-6 size-4 text-(--neon-pink) md:right-24 md:size-6" />
      <Sparkle className="sparkle absolute bottom-6 left-1/2 size-5 text-(--neon-purple)" />

      <div className="stagger">
        <p className="inline-flex -rotate-2 items-center gap-2 rounded-full border border-white/90 bg-highlight px-4 py-1.5 font-display text-xs font-bold tracking-wider text-highlight-foreground uppercase shadow-[0_0_22px_var(--neon-cyan)]">
          <Sparkle className="size-3.5" />
          Open to Summer 2027 internships
        </p>
        <h1 className="chrome-text mt-8 font-display text-4xl leading-none font-black tracking-wide uppercase sm:text-6xl md:text-7xl lg:text-8xl">
          Nicholas
          <br />
          Hernandez
        </h1>
        <p className="y2k-panel mt-8 max-w-prose px-6 py-4 text-lg leading-relaxed">
          Information Technology student at George Mason University, concentrating in Cybersecurity. Security+,
          Network+, A+, and GFACT certified. Interested in networking, cloud, security, IT, and embedded systems.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="y2k-button">
            <Sparkle className="size-4" />
            View projects
          </a>
          <a href="/Nicholas_Hernandez_Resume.pdf" className="y2k-button y2k-button-chrome">
            Résumé (PDF)
          </a>
          <a href="#contact" className="y2k-button y2k-button-chrome">
            Contact me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
