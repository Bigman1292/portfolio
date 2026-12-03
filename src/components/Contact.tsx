import { Fragment } from 'react'
import { contacts } from '../content'

// The one block of solid color on the page.
function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="contact-block wrap huge-space">
      <h2 id="contact-heading" className="display mb-[0.6em]">
        Contact
      </h2>
      <p className="lead max-w-[24em]">Looking for Summer 2027 internships. Email is the best way to reach me.</p>
      <dl className="mt-[clamp(2.5rem,4vw,4rem)] grid gap-8 lg:grid-cols-2">
        {contacts.map(({ label, text, href }) => (
          <div key={label}>
            <dt className="font-bold">{label}</dt>
            <dd className="lead mt-1">
              {/* Wrap at the <wbr> first; wrap-anywhere is the fallback for very narrow screens. */}
              <a href={href} className="link wrap-anywhere">
                {text.map((part, i) => (
                  <Fragment key={part}>
                    {i > 0 && <wbr />}
                    {part}
                  </Fragment>
                ))}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Contact
