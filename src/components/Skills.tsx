import { skillGroups } from '../content'
import Section from './Section'

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="space-y-[clamp(2rem,3.5vw,3.5rem)]">
        {skillGroups.map((group) => (
          <div key={group.name} className="grid gap-x-12 gap-y-3 lg:grid-cols-[14rem_minmax(0,1fr)]">
            <h3 className="font-bold lg:pt-1">{group.name}</h3>
            <p className="lead">{group.skills.join(', ')}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Skills
