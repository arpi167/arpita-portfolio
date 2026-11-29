import { useState } from 'react'
import { ExternalLink, Trophy, Users } from 'lucide-react'
import { core, selectedUnstopActivities, unstopFilesList, unstopListed, unstopStats } from '../data/extracurricular'
import type { UnstopCertificate } from '../types'
import SectionHeading from './SectionHeading'
import CertViewer, { type ViewerItem } from './CertViewer'
import Reveal from './Reveal'

export default function Extracurricular() {
  const [open, setOpen] = useState<ViewerItem | null>(null)
  const files = [...unstopFilesList].sort((a, b) => b.sortDate.localeCompare(a.sortDate))
  const rest = [...unstopListed].sort((a, b) => b.sortDate.localeCompare(a.sortDate))
  const selected = selectedUnstopActivities.map(({ id, status }) => {
    const activity = files.find((file) => file.id === id)
    if (!activity) throw new Error(`Missing Unstop certificate data for ${id}`)
    return { ...activity, status }
  })
  const selectedIds = new Set(selected.map((activity) => activity.id))
  const additionalFiles = files.filter((file) => !selectedIds.has(file.id))
  const openCertificate = (file: UnstopCertificate, status: string) => setOpen({
    title: file.title,
    subtitle: file.organiser,
    dateLabel: `${status} · ${file.dateLabel}`,
    previewImage: file.previewImage,
    originalFile: file.originalFile,
    originalType: 'pdf',
  })

  return (
    <section id="extracurricular" className="section alt" aria-labelledby="extracurricular-title">
      <div className="container">
        <SectionHeading id="extracurricular" eyebrow="06 · Beyond academics" title="Extracurricular activities" intro="Competitions, hackathons and a college technical community." />

        <Reveal className="card feature extracurricular-feature">
          <div className="feature-head extracurricular-head">
            <Trophy size={26} aria-hidden="true" />
            <div>
              <h3>Unstop</h3>
              <p className="muted">Technical competitions, challenges and hackathons</p>
            </div>
            <a className="btn btn-small btn-ghost" href={unstopStats.profileUrl} target="_blank" rel="noreferrer" aria-label="Visit Unstop profile (opens in a new tab)"><ExternalLink size={18} /> Unstop profile</a>
          </div>
          <p className="extracurricular-description">
            Actively participating in technical competitions, data science challenges, coding quizzes and hackathons to strengthen analytical thinking, technical problem-solving and continuous learning.
          </p>
          <ul className="stat-row extracurricular-stats" aria-label="Unstop participation statistics">
            <li><strong>{unstopStats.certificates}</strong><span>certificates</span></li>
            <li><strong>{unstopStats.points}</strong><span>points</span></li>
            <li><strong>{unstopStats.maxStreak}</strong><span>longest activity streak</span></li>
          </ul>

          <h4 className="extracurricular-subhead">Selected participation</h4>
          <ul className="unstop-selected">
            {selected.map((activity) => (
              <li className="unstop-activity" key={activity.id}>
                <button className="unstop-activity-image" type="button" onClick={() => openCertificate(activity, activity.status)} aria-label={`View certificate for ${activity.title}`}>
                  <img src={activity.thumbImage} alt="" loading="lazy" width={640} height={452} />
                </button>
                <div className="unstop-activity-info">
                  <div className="unstop-activity-meta">
                    <span className="unstop-status">{activity.status}</span>
                    <time dateTime={activity.sortDate}>{activity.dateLabel}</time>
                  </div>
                  <h5>{activity.title.replace(/ \((Screening|Assessment)\)$/, '')}</h5>
                  <p>{activity.organiser}</p>
                </div>
              </li>
            ))}
          </ul>

          <details className="unstop-more">
            <summary>View more activities and certificates</summary>
            <div className="unstop-more-content">
              <h4 className="subhead-sm">More certificate files ({additionalFiles.length})</h4>
              <ul className="cert-grid small-grid">
                {additionalFiles.map((file) => (
                  <li key={file.id}>
                    <button className="card cert-card" type="button" onClick={() => openCertificate(file, 'Participation')} aria-label={`Open ${file.title}`}>
                      <div className="cert-thumb"><img src={file.thumbImage} alt="" loading="lazy" width={640} height={452} /></div>
                      <div className="cert-meta"><h3>{file.title}</h3><p className="org">{file.organiser}</p><p className="muted small">{file.dateLabel}</p></div>
                    </button>
                  </li>
                ))}
              </ul>

              <h4 className="subhead-sm">Other participations</h4>
              <ul className="plain-list">
                {rest.map((activity) => (
                  <li key={activity.title}><span>{activity.title}{activity.organiser ? ` · ${activity.organiser}` : ''}</span><span className="muted small">{activity.date}</span></li>
                ))}
              </ul>
              <p className="muted small">Dates are the certificate-generation dates shown on the profile.</p>
            </div>
          </details>
        </Reveal>

        <Reveal className="card feature extracurricular-feature core-feature">
          <div className="feature-head extracurricular-head">
            <Users size={30} aria-hidden="true" />
            <div>
              <h3>{core.name} – {core.kind}</h3>
              <p className="muted">Role: {core.role}</p>
            </div>
          </div>
          <p>{core.description}</p>
          <ul className="tags">{core.offerings.map((o) => <li key={o} className="tag tag-plain">{o}</li>)}</ul>
        </Reveal>
      </div>
      <CertViewer item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
