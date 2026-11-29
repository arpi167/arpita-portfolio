import { GraduationCap } from 'lucide-react'
import { about, education } from '../data/profile'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about" eyebrow="01 · About" title="Learning by building" />
        <Reveal className="about-grid">
          <div className="prose">{about.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
          <aside className="card edu" aria-label="Education">
            <GraduationCap size={30} aria-hidden="true" />
            <h3>Education</h3>
            <p className="edu-degree">{education.degree}</p>
            <p>{education.institution}</p>
            <p className="muted">{education.period}</p>
            <p className="muted small">{education.note}</p>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
