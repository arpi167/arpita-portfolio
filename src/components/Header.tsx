import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/profile'

const links = [
  ['Home', '/#home'],
  ['About', '/#about'],
  ['Skills', '/#skills'],
  ['Projects', '/#projects'],
  ['Experience', '/#experience'],
  ['Certifications', '/#certifications'],
  ['Extracurricular', '/#extracurricular'],
  ['Contact', '/#contact'],
] as const

export default function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/#home" className="brand" onClick={() => setOpen(false)} aria-label={`${profile.name}, home`}>
          <span className="brand-mark" aria-hidden="true">AB</span>
          <span className="brand-name">{profile.name}</span>
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
        <nav id="primary-nav" className={`nav ${open ? 'open' : ''}`} aria-label="Primary">
          {links.map(([label, to]) => (
            <Link key={label} to={to} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
