import { projects } from '../projects'
import Architecture from './Architecture'
import Gallery from './Gallery'
import Section from './Section'

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ol className="space-y-[clamp(4rem,6.5vw,7rem)]">
        {projects.map((project, index) => (
          <li key={project.id}>
            <p className="mb-5 font-bold">
              {String(index + 1).padStart(2, '0')}{' '}
              <span className={project.status === 'in-progress' ? 'text-accent' : 'text-muted-foreground'}>
                {project.status === 'in-progress' ? 'In progress' : 'Complete'}
              </span>
            </p>
            <div className="split">
              <h3 className="title">{project.title}</h3>
              <div>
                <p>{project.description}</p>
                <p className="small mt-5 text-muted-foreground">
                  <span className="sr-only">Technologies: </span>
                  {project.technologies.join(', ')}
                </p>
                {(project.liveUrl || project.githubUrl) && (
                  <p className="mt-5 flex gap-6 font-bold">
                    {project.liveUrl && (
                      <a href={project.liveUrl} className="link">
                        Live site
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} className="link">
                        Source code
                      </a>
                    )}
                  </p>
                )}
                {project.architecture && <Architecture flows={project.architecture} />}
              </div>
            </div>
            {project.images && <Gallery images={project.images} />}
          </li>
        ))}
      </ol>
    </Section>
  )
}

export default Projects
