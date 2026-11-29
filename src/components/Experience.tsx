import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Briefcase, ExternalLink, FlaskConical } from 'lucide-react'
import { internships } from '../data/experience'
import { forageIntro, simulations } from '../data/simulations'
import { certById } from '../data/certifications'
import SectionHeading from './SectionHeading'
import CertViewer, { type ViewerItem } from './CertViewer'
import Reveal from './Reveal'

const simulationPriority = new Map([
  ['bcg-data-science-job-simulation', 0],
  ['deloitte-data-analytics-job-simulation', 1],
  ['tata-data-visualisation-empowering-business-with-effective-i', 2],
])
const orderedSims = [...simulations].sort((a, b) => {
  const aPriority = simulationPriority.get(a.certificateId)
  const bPriority = simulationPriority.get(b.certificateId)
  if (aPriority !== undefined || bPriority !== undefined) {
    if (aPriority === undefined) return 1
    if (bPriority === undefined) return -1
    return aPriority - bPriority
  }
  return b.sortDate.localeCompare(a.sortDate)
})

export default function Experience() {
  const [open, setOpen] = useState<ViewerItem | null>(null)
  return (
    <section id="experience" className="section alt" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          id="experience"
          eyebrow="04 · Experience"
          title="Internships & Virtual Job Simulations"
          intro="Bridging academic knowledge with real-world technical and business challenges."
          description="A collection of professional internship experiences and industry-designed virtual job simulations, showcasing my exposure to technical workflows, problem-solving, data analysis and practical business challenges."
        />
        <h3 className="subhead"><Briefcase size={22} aria-hidden="true" /> Internships</h3>
        <div className="timeline">
          {internships.map((i) => (
            <Reveal key={i.slug} className="card tl-item">
              <p className="muted small">{i.period} · {i.mode}</p>
              <h4><Link to={`/experience/${i.slug}`}>{i.role}</Link></h4>
              <p className="org">{i.organisation}</p>
              <p>{i.summary}</p>
              <ul className="tags">{i.tools.map((t) => <li key={t} className="tag tag-plain">{t}</li>)}</ul>
              <div className="card-actions">
                <Link className="btn btn-small btn-primary" to={`/experience/${i.slug}`}>View details <ArrowUpRight size={18} /></Link>
              </div>
            </Reveal>
          ))}
        </div>

        <h3 className="subhead"><FlaskConical size={22} aria-hidden="true" /> Virtual job simulations (Forage)</h3>
        <p className="lead note">Applying industry-inspired workflows to practical business and technical challenges.</p>
        <p className="muted note">{forageIntro}</p>
        <p className="muted small note">Virtual job simulations – not employment or internships.</p>
        <ul className="sim-list">
          {orderedSims.map((s) => {
            const cert = certById(s.certificateId)
            const hasFile = !!cert?.previewImage
            const openViewer = () => cert && setOpen({
              title: `${s.title} Job Simulation`, subtitle: `${s.company} via Forage`, dateLabel: s.dateLabel,
              previewImage: cert.previewImage, originalFile: cert.originalFile, originalType: cert.originalType,
              summary: s.description, skills: s.skills,
            })
            return (
              <li key={s.certificateId} className="card sim">
                {hasFile && cert?.thumbImage && (
                  <button type="button" className="sim-thumb" onClick={openViewer} aria-label={`Open Forage certificate: ${s.company} ${s.title}`}>
                    <img src={cert.thumbImage} alt="" loading="lazy" width={640} height={450} />
                  </button>
                )}
                <div className="sim-body">
                  <p className="muted small">{s.dateLabel}</p>
                  <h4>{s.title}</h4>
                  <p className="org">{s.company} · Forage</p>
                  <p>{s.description}</p>
                  {s.tasks.length > 0 && <ul className="bullets small">{s.tasks.map((t) => <li key={t}>{t}</li>)}</ul>}
                  <ul className="tags">{s.skills.map((k) => <li key={k} className="tag tag-plain">{k}</li>)}</ul>
                  <div className="card-actions">
                    {hasFile && <button type="button" className="btn btn-small btn-ghost" onClick={openViewer}>View certificate</button>}
                    {s.forageUrl && <a className="btn btn-small btn-ghost" href={s.forageUrl} target="_blank" rel="noreferrer"><ExternalLink size={18} /> Forage page</a>}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

      </div>
      <CertViewer item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
