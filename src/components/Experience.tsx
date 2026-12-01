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
      {/* Timeline: a neon gradient line (12px in, 4px wide) with a glossy orb on it for each job. */}
      <ol className="relative space-y-8 pl-10">
        <span aria-hidden="true" className="y2k-line absolute top-2 bottom-2 left-3 w-1 rounded-full" />
        {jobs.map((job) => (
          <li key={job.org} className="reveal relative">
            {/* 20px orb centered on the line: line center is 14px from the list edge, the item starts at 40px. */}
            <span aria-hidden="true" className="y2k-orb absolute top-6 -left-9 size-5 animate-none" />
            <div className="y2k-panel p-5 md:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h3 className="font-display text-base font-bold tracking-wide uppercase md:text-lg">
                  {job.role}, {job.org}
                </h3>
                <p className="rounded-full bg-highlight px-3 py-0.5 text-sm font-bold text-highlight-foreground">
                  {job.dates}
                </p>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{job.location}</p>
              <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 leading-relaxed marker:text-accent">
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
