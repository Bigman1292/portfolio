import type { Project } from '../../projects'
import Architecture from './Architecture'
import Gallery from './Gallery'

// One project as a bracketed card: metal number and status plate, hazard stripes if still in progress.
function ProjectEntry({ project, index }: { project: Project; index: number }) {
  return (
    <li className="reveal subpanel flow-root overflow-hidden p-6 md:p-8">
      {project.status === 'in-progress' && (
        <div aria-hidden="true" className="hazard -mx-6 -mt-6 mb-5 md:-mx-8 md:-mt-8 md:mb-6" />
      )}
      <div className="flex flex-wrap items-center gap-3">
        <span className="metal-number">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="metal-plate">
          <span aria-hidden="true" className={project.status === 'in-progress' ? 'led led-amber' : 'led'} />
          {project.status === 'in-progress' ? 'In progress' : 'Complete'}
        </span>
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
      {project.liveUrl && (
        <a href={project.liveUrl} className="link-underline mt-4 mr-6 inline-block font-bold text-accent">
          Live site
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} className="link-underline mt-4 inline-block font-bold text-accent">
          Source code
        </a>
      )}
    </li>
  )
}

export default ProjectEntry
