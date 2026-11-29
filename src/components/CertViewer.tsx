import { useEffect, useRef } from 'react'
import { Download, ExternalLink, ShieldCheck, X } from 'lucide-react'

export interface ViewerItem {
  title: string
  subtitle: string
  dateLabel: string
  previewImage?: string
  originalFile?: string
  originalType?: 'pdf' | 'image'
  verifyUrl?: string
  credentialId?: string
  skills?: string[]
  summary?: string
  note?: string
}

export default function CertViewer({ item, onClose }: { item: ViewerItem | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (item && !d.open) d.showModal()
    if (!item && d.open) d.close()
  }, [item])
  return (
    <dialog ref={ref} className="viewer" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose() }} aria-label={item ? `${item.title} certificate` : 'Certificate'}>
      {item && (
        <div className="viewer-body">
          <button className="viewer-close" onClick={onClose} aria-label="Close preview"><X size={24} /></button>
          <div className="viewer-media">
            {item.previewImage ? <img src={item.previewImage} alt={`${item.title}, issued by ${item.subtitle}`} /> : <p className="muted">No file is published for this certificate.</p>}
          </div>
          <div className="viewer-info">
            <p className="muted small">{item.dateLabel}</p>
            <h3>{item.title}</h3>
            <p className="org">{item.subtitle}</p>
            {item.credentialId && <p className="small">Credential ID: <code>{item.credentialId}</code></p>}
            {item.summary && <p>{item.summary}</p>}
            {item.skills && item.skills.length > 0 && <ul className="tags">{item.skills.map((s) => <li className="tag tag-plain" key={s}>{s}</li>)}</ul>}
            {item.note && <p className="muted small">{item.note}</p>}
            <div className="card-actions">
              {item.originalFile && (
                <>
                  <a className="btn btn-small btn-primary" href={item.originalFile} target="_blank" rel="noreferrer"><ExternalLink size={18} /> Open original {item.originalType === 'pdf' ? 'PDF' : 'image'}</a>
                  <a className="btn btn-small btn-ghost" href={item.originalFile} download><Download size={18} /> Download</a>
                </>
              )}
              {item.verifyUrl && <a className="btn btn-small btn-ghost" href={item.verifyUrl} target="_blank" rel="noreferrer"><ShieldCheck size={18} /> Verify</a>}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
