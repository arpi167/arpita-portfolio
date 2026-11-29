export type Status = 'Completed' | 'In Progress' | 'Prototype'

export interface CaseStudy {
  overview: string
  problem: string
  approach: string[]
  architecture: string[]
  implementation: string[]
  contribution: string
  results: string[]
  futureScope: string[]
  note?: string
}

export interface Project {
  slug: string
  sortDate: string
  title: string
  projectType?: 'Academic Mini Project' | 'Academic Major Project' | 'AI Project' | 'Hackathon Project'
  category: string
  period: string
  status: Status
  statusDetail: string
  summary: string
  highlights: string[]
  stack: string[]
  skills: string[]
  repoUrl?: string
  demoUrl?: string
  featured?: boolean
  caseStudy?: CaseStudy
}

export type SkillEvidence = 'project' | 'course' | 'tool'
export interface Skill { name: string; evidence: SkillEvidence }
export interface SkillGroup { title: string; skills: Skill[] }

export interface Certificate {
  id: string
  title: string
  issuer: string
  dateLabel: string
  sortDate: string
  category: string
  summary: string
  skills: string[]
  credentialId?: string
  verifyUrl?: string
  originalFile?: string
  originalType?: 'pdf' | 'image'
  previewImage?: string
  thumbImage?: string
  privacyHold?: boolean
  fileMissing?: boolean
}

export interface UnstopCertificate {
  id: string
  title: string
  organiser: string
  dateLabel: string
  sortDate: string
  originalFile: string
  previewImage: string
  thumbImage: string
}
