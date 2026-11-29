import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React and Vite.</p>
        <p>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
          {profile.linkedinUrl && <> · <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a></>}
          {profile.email && <> · <a href={`mailto:${profile.email}`}>Email</a></>}
          {profile.resumeUrl && <> · <a href={profile.resumeUrl} download>Download Resume</a></>}
        </p>
      </div>
    </footer>
  )
}
