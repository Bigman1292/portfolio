import Section from './Section'

const jobs = [
  {
    role: 'IT Support Intern',
    org: 'Tech For Troops',
    location: 'Richmond, VA',
    dates: 'Summer 2023',
    points: [
      'Triaged and diagnosed 500+ donated laptops for hardware and software faults as a member of the OS deployment team.',
      'Deployed Windows 10 across the triaged machines using PXE network imaging.',
      'Prepared refurbished systems for redistribution to veterans in need.',
    ],
  },
  {
    role: 'Donation Assistant',
    org: 'Goodwill of Central & Coastal Virginia',
    location: 'Chester, VA',
    dates: 'Apr 2022 – May 2024',
    points: [
      'Reconciled register cash drawers at close, verifying about $5,000 in daily receipts against sales reports.',
      'Secured end-of-day cash deposits in the store safe, following established cash-handling procedures.',
      'Processed donations and supported daily store operations, working 22+ hours per week as a full-time student.',
    ],
  },
]

function Experience() {
  return (
    <Section id="experience" title="Experience">
      {/* Timeline: the list's left border is the line, each entry's square marker sits on it. */}
      <ol className="space-y-12 border-l-4 border-foreground">
        {jobs.map((job) => (
          <li key={job.org} className="reveal relative pl-8">
            {/* 16px square centered on the 4px line. */}
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-2.5 size-4 border-2 border-foreground bg-signal"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <h3 className="text-xl font-black uppercase">
                {job.role}, {job.org}
              </h3>
              <p className="bg-highlight px-2 py-0.5 font-mono text-sm font-bold text-highlight-foreground">
                {job.dates}
              </p>
            </div>
            <p className="mt-1 font-mono text-sm text-muted-foreground">{job.location}</p>
            <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 leading-relaxed">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export default Experience
