// The statement: the name as large as the screen allows, and one short paragraph.
// The name comes first in the page order (and on phones); wide screens place it at the bottom.
function Hero() {
  return (
    <section
      aria-labelledby="name"
      className="wrap flex flex-col justify-between gap-16 pt-8 pb-[clamp(2rem,5vw,5rem)] md:min-h-[calc(100svh-4.5rem)]"
    >
      <h1 id="name" className="giant md:order-last">
        Nicholas
        <br />
        Hernandez<span className="text-accent">.</span>
      </h1>
      <div className="lg:ml-auto lg:max-w-xl">
        <p className="lead">
          Information Technology student at George Mason University concentrating in Cybersecurity.{' '}
          <span className="text-accent">Open to Summer 2027 internships.</span>
        </p>
        <p className="mt-5 text-muted-foreground">
          Security+, Network+, A+, and GFACT certified. Interested in networking, cloud, security, IT, and embedded
          systems.
        </p>
        <a href="/Nicholas_Hernandez_Resume.pdf" className="button mt-7">
          Résumé (PDF)
        </a>
      </div>
    </section>
  )
}

export default Hero
