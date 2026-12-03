import Section from './Section'
import Terminal from './Terminal'

function About() {
  return (
    <Section id="about" title="About">
      <p className="lead max-w-[24em]">
        I’m an Information Technology student at George Mason University, concentrating in Cybersecurity and graduating
        in May 2028. I’m working toward a cybersecurity career in the D.C. region and am most interested in network
        defense, embedded and IoT device security, and infrastructure monitoring.
      </p>
      <div className="mt-[clamp(2.5rem,4vw,4rem)] grid items-start gap-x-[clamp(2rem,6vw,7rem)] gap-y-10 lg:grid-cols-2">
        <p className="lg:order-last">
          I learn best by building. My main project, InfraSentry, is a security-monitoring system I’m developing from
          scratch, from wiring the sensor circuits to writing a Go message layer that signs every reading. I also run a
          home lab for attack-and-detection practice and administer a community game server. Even this site is a project:
          it runs on AWS and deploys through GitHub Actions without stored credentials.
        </p>
        <div>
          <h3 className="mb-3 font-bold">Terminal</h3>
          <Terminal className="p-4" secretHref="/secret.html" />
        </div>
      </div>
    </Section>
  )
}

export default About
