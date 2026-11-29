import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { PROJECT_LIMIT, projects } from '../data/projects'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'

const prioritySlugs = ['digital-screening-aid', 'echovision', 'ai-startup-foundry', 'placementpro']
const priorityOrder = new Map(prioritySlugs.map((slug, index) => [slug, index]))
const ordered = [...projects].sort((a, b) => {
  const aPriority = priorityOrder.get(a.slug)
  const bPriority = priorityOrder.get(b.slug)
  if (aPriority !== undefined || bPriority !== undefined) {
    if (aPriority === undefined) return 1
    if (bPriority === undefined) return -1
    return aPriority - bPriority
  }
  return b.sortDate.localeCompare(a.sortDate)
}).slice(0, PROJECT_LIMIT)

export default function Projects() {
  const categories = useMemo(() => ['All', ...Array.from(new Set(ordered.map((p) => p.category)))], [])
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const shown = ordered.filter((p) =>
    (cat === 'All' || p.category === cat) &&
    `${p.title} ${p.projectType ?? ''} ${p.summary} ${p.stack.join(' ')} ${p.skills.join(' ')}`.toLowerCase().includes(q.trim().toLowerCase()),
  )
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects"
          eyebrow="03 · Projects"
          title="Projects"
          intro="Turning ideas into intelligent, practical solutions."
          description="A collection of academic, AI/ML and full-stack projects focused on solving real-world problems through machine learning, Generative AI, data-driven systems and software engineering."
        />
        <div className="filters">
          <label className="search">
            <Search size={20} aria-hidden="true" />
            <span className="sr-only">Search projects</span>
            <input type="search" placeholder="Search projects, tools or skills" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <div className="chips" role="group" aria-label="Filter projects by category">
            {categories.map((c) => (
              <button key={c} type="button" className={`chip-btn ${cat === c ? 'active' : ''}`} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
        </div>
        <div className="project-grid">
          {shown.map((p) => <Reveal key={p.slug}><ProjectCard p={p} /></Reveal>)}
        </div>
        {shown.length === 0 && <p className="muted">No projects match this search.</p>}
      </div>
    </section>
  )
}
