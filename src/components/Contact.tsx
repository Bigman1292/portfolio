import { GitHubIcon, LinkedInIcon, MailIcon } from './icons'
import Section from './Section'

const contacts = [
  { label: 'School email', text: 'nherna8@gmu.edu', href: 'mailto:nherna8@gmu.edu', Icon: MailIcon },
  {
    label: 'Personal email',
    text: 'nickpatrickhernandez2918@gmail.com',
    href: 'mailto:nickpatrickhernandez2918@gmail.com',
    Icon: MailIcon,
  },
  {
    label: 'LinkedIn',
    text: 'linkedin.com/in/nicholasphernandez',
    href: 'https://www.linkedin.com/in/nicholasphernandez/',
    Icon: LinkedInIcon,
  },
  { label: 'GitHub', text: 'github.com/Bigman1292', href: 'https://github.com/Bigman1292', Icon: GitHubIcon },
]

// The one big solid block: GMU green, thick black frame, hard shadow. Text on it is 9.3:1 light, 6.8:1 dark.
function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="reveal brutal-shadow border-4 border-foreground bg-signal p-8 text-signal-foreground md:p-12">
        <p className="max-w-3xl text-3xl leading-none font-black tracking-tight uppercase md:text-6xl">
          I’m looking for Summer 2027 internships.
        </p>
        <p className="mt-6 font-mono text-lg font-bold">Email is the best way to reach me.</p>
        <dl className="mt-10 grid gap-6 sm:grid-cols-2">
          {contacts.map(({ label, text, href, Icon }) => (
            <div key={label}>
              <dt className="flex items-center gap-2 font-mono text-sm font-bold uppercase">
                <Icon />
                {label}
              </dt>
              <dd>
                {/* Focus ring in the panel's text color: the default green ring would vanish on the green panel. */}
                <a
                  href={href}
                  className="link-underline text-lg font-bold break-words focus-visible:outline-signal-foreground"
                >
                  {text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

export default Contact
