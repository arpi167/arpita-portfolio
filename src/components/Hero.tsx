import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import SocialLinks from './LinkButtons'

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">HELLO, I'M</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/#projects">Explore Projects <ArrowRight size={20} /></Link>
            <Link className="btn btn-ghost" to="/#contact"><Mail size={20} /> Get in Touch</Link>
          </div>
          <SocialLinks className="hero-social" />
          {profile.resumeUrl && <p className="resume-link"><a href={profile.resumeUrl} download>Download Resume</a></p>}
        </div>
        <div className="hero-portrait">
          <img
            src="/assets/profile/arpita-gajanan-bhat.jpeg"
            alt="Portrait of Arpita Gajanan Bhat"
            width={968}
            height={1119}
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
