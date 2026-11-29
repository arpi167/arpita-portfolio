import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { internships } from '../data/experience'
import { certById } from '../data/certifications'
import CertViewer, { type ViewerItem } from '../components/CertViewer'
import NotFound from './NotFound'

export default function InternshipPage() {
  const { slug } = useParams()
  const i = internships.find((x) => x.slug === slug)
  const [open, setOpen] = useState<ViewerItem | null>(null)
  useEffect(() => { if (i) document.title = `${i.role}, ${i.organisation} | Arpita Gajanan Bhat` }, [i])
  if (!i) return <NotFound />
  const certs = i.certificateIds.map((id) => certById(id)).filter((c) => !!c)
  return (
    <article className="section case-study">
      <div className="container narrow">
        <Link className="back" to="/#experience"><ArrowLeft size={20} /> All experience</Link>
        <div className="project-meta"><span className="chip">Internship</span><span className="chip">{i.mode}</span></div>
        <h1>{i.role}</h1>
        <p className="org lead">{i.organisation}</p>
        <p className="muted">{i.period}</p>

        <section className="cs-block">
          <h2>Overview</h2>
          {i.overview.map((t) => <p key={t}>{t}</p>)}
        </section>

        <section className="cs-block">
          <h2>Internship details</h2>
          <dl className="facts">
            {i.facts.map((f) => (<div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>))}
          </dl>
        </section>

        {i.work.length > 0 && (
          <section className="cs-block">
            <h2>Work during the internship</h2>
            <ul className="bullets">
              {i.work.map((w) => (
                <li key={w.title}>
                  <strong>{w.projectSlug ? <Link to={`/projects/${w.projectSlug}`}>{w.title}</Link> : w.title}.</strong> {w.text}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="cs-block">
          <h2>What the certificate{i.recognition.length > 1 ? 's' : ''} recognise{i.recognition.length > 1 ? '' : 's'}</h2>
          <ul className="bullets">{i.recognition.map((r) => <li key={r}>{r}</li>)}</ul>
        </section>

        <section className="cs-block">
          <h2>Tools and skills</h2>
          <ul className="tags">{i.tools.map((t) => <li key={t} className="tag tag-plain">{t}</li>)}</ul>
        </section>

        <section className="cs-block">
          <h2>Certificate{certs.length > 1 ? 's' : ''}</h2>
          <ul className="cert-grid small-grid">
            {certs.map((c) => c && (
              <li key={c.id}>
                <button className="card cert-card" aria-label={`Open ${c.title}`} onClick={() => setOpen({
                  title: c.title, subtitle: c.issuer, dateLabel: c.dateLabel, previewImage: c.previewImage, originalFile: c.originalFile,
                  originalType: c.originalType, credentialId: c.credentialId, summary: c.summary,
                })}>
                  <div className="cert-thumb">{c.thumbImage && <img src={c.thumbImage} alt="" loading="lazy" width={640} height={450} />}</div>
                  <div className="cert-meta"><h3>{c.title}</h3><p className="org">{c.issuer}</p><p className="muted small">{c.dateLabel}</p></div>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <Link className="btn btn-ghost" to="/#experience">Back to experience <ArrowUpRight size={18} /></Link>
      </div>
      <CertViewer item={open} onClose={() => setOpen(null)} />
    </article>
  )
}
