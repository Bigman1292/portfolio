import type { Project } from '../projects'
import Architecture from './Architecture'
import Gallery from './Gallery'
import { Sparkle } from './icons'

// One project as a frosted, glossy Y2K panel.
function ProjectEntry({ project, index }: { project: Project; index: number }) {
  return (
    <li className="reveal y2k-panel p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-signal px-3 py-0.5 font-display text-sm font-bold text-signal-foreground">
          {String(index + 1).padStart(2, '0')}
        </span>
        {project.status === 'in-progress' && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-highlight px-3 py-0.5 font-display text-xs font-bold tracking-wider text-highlight-foreground uppercase">
            <Sparkle className="size-3" />
            In progress
          </span>
        )}
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold tracking-wide uppercase md:text-3xl">{project.title}</h3>
      <p className="mt-3 max-w-prose leading-relaxed">{project.description}</p>
      <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <li key={tech} className="y2k-pill">
            {tech}
          </li>
        ))}
      </ul>
      {project.images && <Gallery images={project.images} />}
      {project.architecture && <Architecture flows={project.architecture} />}
      {project.githubUrl && (
        <a href={project.githubUrl} className="link-underline mt-4 inline-block font-bold text-accent">
          Source code
        </a>
      )}
    </li>
  )
}

export default ProjectEntry
