import { Github, Linkedin, Mail, Phone } from 'lucide-react'
import { profile } from '../data/profile'
import SectionHeading from './SectionHeading'

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact" eyebrow="07 · Contact" title="Let’s connect" intro="I am open to internships and entry-level roles in data science, AI/ML and software development." />
        <ul className="contact-grid">
          <li><a className="card contact-card" href={profile.githubUrl} target="_blank" rel="noreferrer"><Github size={30} aria-hidden="true" /><span><strong>GitHub</strong><br />github.com/arpi167</span></a></li>
          {profile.linkedinUrl && <li><a className="card contact-card" href={profile.linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={30} aria-hidden="true" /><span><strong>LinkedIn</strong><br />Connect with me</span></a></li>}
          {profile.phone && <li><a className="card contact-card" href={profile.phoneHref}><Phone size={30} aria-hidden="true" /><span><strong>Phone</strong><br />{profile.phone}</span></a></li>}
          {profile.email && <li><a className="card contact-card" href={`mailto:${profile.email}`}><Mail size={30} aria-hidden="true" /><span><strong>Email</strong><br />{profile.email}</span></a></li>}
        </ul>
      </div>
    </section>
  )
}
