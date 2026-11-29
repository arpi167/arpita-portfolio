import { skillGroups } from '../data/skills'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="section alt" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills" eyebrow="02 · Skills" title="Technical skills" intro="Grouped by area. Each tag shows where the skill comes from: used in a project, learned through a course, simulation or workshop, or a tool I use." />
        <p className="legend" aria-hidden="true"><span className="tag tag-project">Used in a project</span><span className="tag tag-course">Learned through coursework</span><span className="tag tag-tool">Tool I use</span></p>
        <div className="skill-grid">
          {skillGroups.map((g) => (
            <Reveal key={g.title} className="card skill-card">
              <h3>{g.title}</h3>
              <ul className="tags">
                {g.skills.map((s) => (
                  <li key={s.name} className={`tag tag-${s.evidence}`} title={s.evidence === 'project' ? 'Used in a project' : s.evidence === 'tool' ? 'Tool I use' : 'Learned through coursework'}>{s.name}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
