import { skillGroups } from '../../content'
import Section from './Section'

function Skills() {
  return (
    <Section id="skills" title="Skills">
      {/* One group after another (right rail), skills as glossy pills. */}
      <div className="space-y-5">
        {skillGroups.map((group) => (
          <div key={group.name}>
            <h3 className="font-display text-xs font-bold tracking-wider uppercase">{group.name}</h3>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <li key={skill} className="y2k-pill">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Skills
