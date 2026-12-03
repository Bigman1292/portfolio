import { jobs } from '../content'
import Section from './Section'

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-[clamp(3.5rem,5.5vw,5.5rem)]">
        {jobs.map((job) => (
          <li key={job.org} className="split">
            <div>
              <h3 className="title">{job.role}</h3>
              <p className="lead mt-5">{job.org}</p>
            </div>
            <div>
              <p className="font-bold">{job.dates}</p>
              <p className="text-muted-foreground">{job.location}</p>
              <ul className="mt-5 space-y-3">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export default Experience
