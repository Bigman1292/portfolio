import drone from '../assets/lowpoly/drone.webp'
import { Sparkle } from './icons'

// The welcome window at the top of the center column. The low-poly drone is the "mascot".
function Hero() {
  return (
    <section aria-labelledby="welcome-heading" className="panel">
      <h2 id="welcome-heading" className="panel-title">
        <Sparkle className="size-4 shrink-0" />
        Welcome to my portfolio!
      </h2>
      <div className="panel-body flow-root">
        <img
          src={drone}
          alt=""
          width={640}
          height={318}
          decoding="async"
          className="sky-float float-right mb-2 ml-4 w-40 sm:w-56"
        />
        <p className="text-lg leading-relaxed">
          I’m Nicholas, an Information Technology student at George Mason University concentrating in
          Cybersecurity. Security+, Network+, A+, and GFACT certified. Interested in networking, cloud, security,
          IT, and embedded systems.
        </p>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Have a look around: projects are below, and my contact links are in the left column.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#projects" className="y2k-button">
            <Sparkle className="size-4" />
            View projects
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
