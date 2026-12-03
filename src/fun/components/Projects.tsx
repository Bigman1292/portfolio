import { projects } from '../../projects'
import ProjectEntry from './ProjectEntry'
import Section from './Section'

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ol className="space-y-8">
        {projects.map((project, index) => (
          <ProjectEntry key={project.id} project={project} index={index} />
        ))}
      </ol>
    </Section>
  )
}

export default Projects
