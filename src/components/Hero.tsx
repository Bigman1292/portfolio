// Brutalist buttons: thick border, hard offset shadow, instant "press" on hover and click (index.css).
const button =
  'brutal-shadow brutal-press inline-flex min-h-12 items-center border-3 border-foreground px-5 font-bold uppercase'

function Hero() {
  return (
    <section className="relative isolate pt-12 pb-14 md:pt-20 md:pb-20">
      <div aria-hidden="true" className="bg-grid absolute inset-y-0 -inset-x-6 -z-10" />
      <div className="stagger">
        {/* Tilted gold "sticker": brutalism's intentional off-grid element. */}
        <p className="brutal-shadow inline-block -rotate-2 border-3 border-foreground bg-highlight px-3 py-1 font-mono text-sm font-bold text-highlight-foreground uppercase">
          Open to Summer 2027 internships
        </p>
        <h1 className="mt-8 text-5xl leading-none font-black tracking-tighter uppercase sm:text-7xl md:text-8xl lg:text-9xl">
          Nicholas
          <br />
          Hernandez
          <span
            aria-hidden="true"
            className="ml-1 inline-block size-3 bg-signal sm:size-4 md:ml-2 md:size-5 lg:size-6"
          />
        </h1>
        <div aria-hidden="true" className="mt-8 h-3 w-32 bg-signal" />
        <p className="mt-8 max-w-prose border-l-4 border-signal pl-4 text-lg leading-relaxed font-medium">
          Information Technology student at George Mason University, concentrating in Cybersecurity. Security+,
          Network+, A+, and GFACT certified. Interested in networking, cloud, security, IT, and embedded systems.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#projects" className={`${button} bg-signal text-signal-foreground`}>
            View projects
          </a>
          <a
            href="/Nicholas_Hernandez_Resume.pdf"
            className={`${button} bg-background hover:bg-highlight hover:text-highlight-foreground`}
          >
            Résumé (PDF)
          </a>
          <a href="#contact" className={`${button} bg-background hover:bg-highlight hover:text-highlight-foreground`}>
            Contact me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
