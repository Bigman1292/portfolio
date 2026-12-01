import { GitHubIcon, LinkedInIcon, MailIcon, Sparkle } from './icons'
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

// The big sky-to-aqua block. Text on it is always dark (7.1:1 or more), in both themes.
function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="reveal y2k-iridescent relative overflow-hidden p-8 md:p-12">
        <div aria-hidden="true" className="y2k-orb absolute -top-8 -right-8 size-32 opacity-80" />
        <Sparkle className="sparkle absolute right-10 bottom-8 size-6 text-white" />
        <p className="relative max-w-3xl font-display text-2xl leading-tight font-black tracking-wide uppercase md:text-4xl">
          I’m looking for Summer 2027 internships.
        </p>
        <p className="relative mt-4 text-lg font-bold">Email is the best way to reach me.</p>
        <dl className="relative mt-10 grid gap-6 sm:grid-cols-2">
          {contacts.map(({ label, text, href, Icon }) => (
            <div key={label}>
              <dt className="flex items-center gap-2 font-display text-xs font-bold tracking-wider uppercase">
                <Icon />
                {label}
              </dt>
              <dd>
                {/* Dark underline and focus ring: blue ones would not show on the blue-cyan background. */}
                <a
                  href={href}
                  className="text-lg font-bold break-words underline decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-(--button-ink)"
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
