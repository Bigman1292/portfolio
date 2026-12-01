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

// Compact contact list for the narrow left column.
function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="text-sm leading-relaxed">
        <strong>Looking for Summer 2027 internships.</strong> Email is the best way to reach me.
      </p>
      <dl className="mt-4 space-y-3 text-sm">
        {contacts.map(({ label, text, href, Icon }) => (
          <div key={label}>
            <dt className="flex items-center gap-2 font-display text-xs font-bold tracking-wider uppercase">
              <Icon />
              {label}
            </dt>
            <dd>
              {/* break-all: long emails must wrap inside the narrow column. */}
              <a href={href} className="link-underline font-bold break-all text-accent">
                {text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export default Contact
