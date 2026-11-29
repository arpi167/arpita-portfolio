import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export default function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`social ${className}`}>
      <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={22} /> <span>GitHub</span></a>
      {profile.linkedinUrl && (
        <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={22} /> <span>LinkedIn</span></a>
      )}
      {profile.email && (
        <a href={`mailto:${profile.email}`} aria-label="Send an email"><Mail size={22} /> <span>Email</span></a>
      )}
    </div>
  )
}
