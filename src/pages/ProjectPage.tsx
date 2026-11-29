import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Github, Globe, TriangleAlert } from 'lucide-react'
import { projects } from '../data/projects'
import { StatusBadge } from '../components/ProjectCard'
import NotFound from './NotFound'

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="cs-block">
      <h2>{title}</h2>
      <ul className="bullets">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </section>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug)
  useEffect(() => { if (p) document.title = `${p.title} | Arpita Gajanan Bhat` }, [p])
  if (!p || !p.caseStudy) return <NotFound />
  const c = p.caseStudy
  return (
    <article className="section case-study">
      <div className="container narrow">
        <Link className="back" to="/#projects"><ArrowLeft size={20} /> All projects</Link>
        <div className="project-meta"><span className="chip">{p.category}</span><StatusBadge status={p.status} /></div>
        <h1>{p.title}</h1>
        <p className="muted">{p.period} · {p.statusDetail}</p>
        <div className="card-actions">
          {p.repoUrl && <a className="btn btn-primary" href={p.repoUrl} target="_blank" rel="noreferrer"><Github size={20} /> View repository</a>}
          {p.demoUrl && <a className="btn btn-ghost" href={p.demoUrl} target="_blank" rel="noreferrer"><Globe size={20} /> Live demo</a>}
        </div>
        {c.note && <p className="callout"><TriangleAlert size={22} aria-hidden="true" /> {c.note}</p>}
        <section className="cs-block"><h2>Overview</h2><p>{c.overview}</p></section>
        <section className="cs-block"><h2>Problem</h2><p>{c.problem}</p></section>
        <Block title="Approach" items={c.approach} />
        <Block title="Architecture" items={c.architecture} />
        <Block title="Implementation" items={c.implementation} />
        <section className="cs-block"><h2>Technologies</h2><ul className="tags">{p.stack.map((s) => <li key={s} className="tag tag-plain">{s}</li>)}</ul></section>
        <section className="cs-block"><h2>My contribution</h2><p>{c.contribution}</p></section>
        <Block title="Verified results and learning" items={c.results} />
        <Block title="Future scope" items={c.futureScope} />
      </div>
    </article>
  )
}
