import type { Project } from '../projects'
import Architecture from './Architecture'
import Gallery from './Gallery'

// One project as a row: number block and status sticker in a narrow left column, content on the right.
// Rows are separated by thick black rules from the parent list.
function ProjectEntry({ project, index }: { project: Project; index: number }) {
  return (
    <li className="reveal grid gap-x-10 gap-y-4 py-10 md:grid-cols-4">
      <div className="flex flex-wrap items-start gap-3 md:flex-col">
        <span className="bg-signal px-2 py-0.5 font-mono text-2xl font-bold text-signal-foreground">
          {String(index + 1).padStart(2, '0')}
        </span>
        {project.status === 'in-progress' && (
          <span className="border-2 border-foreground bg-highlight px-2 py-0.5 font-mono text-sm font-bold text-highlight-foreground uppercase">
            In progress
          </span>
        )}
      </div>
      <div className="md:col-span-3">
        <h3 className="text-2xl font-black tracking-tight uppercase md:text-3xl">{project.title}</h3>
        <p className="mt-3 max-w-prose leading-relaxed">{project.description}</p>
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm font-bold">
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {project.images && <Gallery images={project.images} />}
        {project.architecture && <Architecture flows={project.architecture} />}
        {project.githubUrl && (
          <a href={project.githubUrl} className="link-underline mt-4 inline-block font-bold text-accent">
            Source code
          </a>
        )}
      </div>
    </li>
  )
}

export default ProjectEntry
