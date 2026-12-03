import { Fragment } from 'react'
import { contacts } from '../../content'
import { GitHubIcon, LinkedInIcon, MailIcon } from './icons'
import Section from './Section'

const icons: Record<string, typeof MailIcon> = { LinkedIn: LinkedInIcon, GitHub: GitHubIcon }

// Compact contact list for the narrow left column.
function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="text-sm leading-relaxed">
        <strong>Looking for Summer 2027 internships.</strong> Email is the best way to reach me.
      </p>
      <dl className="mt-4 space-y-3 text-sm">
        {contacts.map(({ label, text, href }) => {
          const Icon = icons[label] ?? MailIcon
          return (
          <div key={label}>
            <dt className="flex items-center gap-2 font-display text-xs font-bold tracking-wider uppercase">
              <Icon />
              {label}
            </dt>
            <dd>
              {/* Wrap at the <wbr> first; wrap-anywhere is the fallback for very narrow screens. */}
              <a href={href} className="link-underline font-bold wrap-anywhere text-accent">
                {text.map((part, i) => (
                  <Fragment key={part}>
                    {i > 0 && <wbr />}
                    {part}
                  </Fragment>
                ))}
              </a>
            </dd>
          </div>
          )
        })}
      </dl>
    </Section>
  )
}

export default Contact
