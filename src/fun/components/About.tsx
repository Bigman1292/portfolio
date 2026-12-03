import Divider from './Divider'
import Section from './Section'

function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-prose space-y-4 leading-relaxed">
        <p>
          I’m an Information Technology student at George Mason University, concentrating in Cybersecurity and
          graduating in May 2028. I’m working toward a cybersecurity career in the D.C. region and am most interested in
          network defense, embedded and IoT device security, and infrastructure monitoring.
        </p>
        <Divider />
        <p>
          I learn best by building. My main project, InfraSentry, is a security-monitoring system I’m developing from
          scratch, from wiring the sensor circuits to writing a Go message layer that signs every reading. I also run a
          home lab for attack-and-detection practice and administer a community game server. Even this site is a
          project: it runs on AWS and deploys through GitHub Actions without stored credentials.
        </p>
      </div>
    </Section>
  )
}

export default About
