import { Link } from 'react-router-dom'
import { ArrowUpRight, Github, Globe } from 'lucide-react'
import type { Project } from '../types'

export function StatusBadge({ status }: { status: Project['status'] }) {
  return <span className={`status status-${status.toLowerCase().replace(' ', '-')}`}>{status}</span>
}

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card project-card">
      <div className="project-meta">
        <span className="chip">{p.category}</span>
        {p.projectType && <span className="tag tag-plain">{p.projectType}</span>}
        <StatusBadge status={p.status} />
      </div>
      <h3>{p.caseStudy ? <Link to={`/projects/${p.slug}`}>{p.title}</Link> : p.title}</h3>
      <p className="project-date">{p.period}</p>
      <p className="muted small">{p.statusDetail}</p>
      <p>{p.summary}</p>
      <ul className="bullets">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      <ul className="tags">{p.stack.map((s) => <li key={s} className="tag tag-plain">{s}</li>)}</ul>
      <div className="card-actions">
        {p.caseStudy && <Link className="btn btn-small btn-primary" to={`/projects/${p.slug}`}>Case study <ArrowUpRight size={18} /></Link>}
        {p.repoUrl && <a className="btn btn-small btn-ghost" href={p.repoUrl} target="_blank" rel="noreferrer"><Github size={18} /> Code</a>}
        {p.demoUrl && <a className="btn btn-small btn-ghost" href={p.demoUrl} target="_blank" rel="noreferrer"><Globe size={18} /> Live demo</a>}
      </div>
    </article>
  )
}
