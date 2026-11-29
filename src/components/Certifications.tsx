import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Award, EyeOff, FileClock, Search } from 'lucide-react'
import { certificateCategories, certificates } from '../data/certifications'
import type { Certificate } from '../types'
import SectionHeading from './SectionHeading'
import CertViewer, { type ViewerItem } from './CertViewer'

function toViewer(c: Certificate): ViewerItem {
  return {
    title: c.title, subtitle: c.issuer, dateLabel: c.dateLabel, previewImage: c.previewImage, originalFile: c.originalFile,
    originalType: c.originalType, verifyUrl: c.verifyUrl, credentialId: c.credentialId, skills: c.skills, summary: c.summary,
    note: c.privacyHold ? 'The original file is not published because it contains personal details.' : c.fileMissing ? 'The certificate file has not been added to this site yet.' : undefined,
  }
}

export default function Certifications() {
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<ViewerItem | null>(null)
  const { search } = useLocation()
  const counts = useMemo(() => Object.fromEntries(certificateCategories.map((c) => [c, certificates.filter((x) => x.category === c).length])), [])
  useEffect(() => {
    const id = new URLSearchParams(search).get('cert')
    const c = id ? certificates.find((x) => x.id === id) : undefined
    if (c) setOpen(toViewer(c))
  }, [search])
  const shown = certificates.filter((c) =>
    (cat === 'All' || c.category === cat) &&
    `${c.title} ${c.issuer} ${c.skills.join(' ')} ${c.category}`.toLowerCase().includes(q.trim().toLowerCase()),
  )
  return (
    <section id="certifications" className="section" aria-labelledby="certifications-title">
      <div className="container">
        <SectionHeading id="certifications" eyebrow="05 · Certifications" title="Certificates and credentials" intro={`${certificates.length} distinct credentials. Open any card to see the original certificate, download it or follow its verification link where the issuer provides one.`} />
        <div className="filters">
          <label className="search">
            <Search size={20} aria-hidden="true" />
            <span className="sr-only">Search certificates</span>
            <input type="search" placeholder="Search by title, issuer or skill" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <div className="chips" role="group" aria-label="Filter certificates by category">
            {['All', ...certificateCategories].map((c) => (
              <button key={c} type="button" className={`chip-btn ${cat === c ? 'active' : ''}`} aria-pressed={cat === c} onClick={() => setCat(c)}>
                {c} <span className="count">{c === 'All' ? certificates.length : counts[c]}</span>
              </button>
            ))}
          </div>
        </div>
        <ul className="cert-grid">
          {shown.map((c) => (
            <li key={c.id} id={`cert-${c.id}`}>
              <button className="card cert-card" onClick={() => setOpen(toViewer(c))} aria-label={`Open ${c.title}, ${c.issuer}`}>
                <div className="cert-thumb">
                  {c.thumbImage ? <img src={c.thumbImage} alt="" loading="lazy" width={640} height={450} /> : (
                    <div className="cert-empty">{c.privacyHold ? <EyeOff size={30} /> : c.fileMissing ? <FileClock size={30} /> : <Award size={30} />}<span>{c.privacyHold ? 'Original withheld for privacy' : 'Certificate file to be added'}</span></div>
                  )}
                </div>
                <div className="cert-meta">
                  <span className="chip">{c.category}</span>
                  <h3>{c.title}</h3>
                  <p className="org">{c.issuer}</p>
                  <p className="muted small">{c.dateLabel}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p className="muted">No certificates match this search.</p>}
      </div>
      <CertViewer item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
