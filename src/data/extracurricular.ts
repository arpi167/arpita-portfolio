import type { UnstopCertificate } from '../types'
import unstopFiles from './unstopFiles.json'

export const unstopFilesList = unstopFiles as UnstopCertificate[]

export const unstopStats = {
  profileUrl: 'https://unstop.com/u/arpitbha2070',
  globalRank: '217,241',
  rankNote: 'Top 6% among 32M+ users',
  points: '4,368',
  certificates: '41',
  maxStreak: '12 days',
  badges: ['Nifty Fifty (50 registrations)', 'Twenty Bounty (20 registrations)', 'Member (7th consecutive streak)'],
}

export const selectedUnstopActivities = [
  { id: 'national-data-science-olympiad', status: 'Participation' },
  { id: 'data-sprint-2026-ml-round', status: 'Participation' },
  { id: 'nexa-code-cup', status: 'Screening' },
  { id: 'dsa-showdown-2026', status: 'Assessment' },
] as const

export interface UnstopEntry { title: string; date: string; sortDate: string; organiser?: string }

// Participation certificates shown on the Unstop profile (without a file supplied). All are "Participation".
export const unstopListed: UnstopEntry[] = [
  { title: 'Digital Detective', date: 'Oct 3, 2026', sortDate: '2026-10-03' },
  { title: 'Brain War 2026: National Level Tech Quiz', date: 'Sep 7, 2026', sortDate: '2026-09-07' },
  { title: 'Nexus QuizBlitz 2026', date: 'Sep 6, 2026', sortDate: '2026-09-06' },
  { title: 'Tech Trivia (2 certificates)', date: 'Sep 4, 2026', sortDate: '2026-09-04' },
  { title: 'Logo Time Machine (Unstop Quizverse 2026)', date: 'Aug 24, 2026', sortDate: '2026-08-24', organiser: 'Unstop' },
  { title: 'Aptitude & Reasoning Challenge', date: 'Jul 31, 2026', sortDate: '2026-07-31' },
  { title: 'Nexus AI Quiz Ignite 2026 (3 certificates)', date: 'Jul 28, 2026', sortDate: '2026-07-28' },
  { title: 'Advanced Machine Learning Assessment', date: 'Jul 25, 2026', sortDate: '2026-07-25' },
  { title: 'BrainBytes Challenge', date: 'Jul 6, 2026', sortDate: '2026-07-06' },
  { title: 'Google Gemini QuizOff 2026: Main Quiz (15 Questions)', date: 'Jun 26, 2026', sortDate: '2026-06-26' },
  { title: 'CoLab Nation: AI & Tech Quiz Challenge', date: 'Jun 14, 2026', sortDate: '2026-06-14', organiser: 'CoLab Nation' },
  { title: 'TRiQ and The TRiQ Run (2 certificates)', date: 'Jun 11, 2026', sortDate: '2026-06-11' },
  { title: 'Open Source Hackathon: Pre-Assessment Round', date: 'Jun 11, 2026', sortDate: '2026-06-11' },
  { title: 'AI/ML Quiz Mania (2 certificates)', date: 'May 2 and May 9, 2026', sortDate: '2026-05-09', organiser: 'HackuVerse' },
  { title: 'Unstop Prediction League: Week 2, RCB vs LSG (Match 23)', date: 'Apr 18, 2026', sortDate: '2026-04-18', organiser: 'Unstop' },
  { title: 'Treasure Hunt: January Series (Monthly Challenge)', date: 'Feb 9, 2026', sortDate: '2026-02-09' },
  { title: 'Statistella: Data Analytics Competition (B.A.S.H 8.0)', date: 'Jan 16, 2026', sortDate: '2026-01-16', organiser: 'IIT (BHU) Varanasi' },
  { title: 'ICICI Lombard: Igniting Minds', date: 'Dec 28, 2025', sortDate: '2025-12-28', organiser: 'ICICI Lombard' },
]

export const core = {
  name: 'CoRE',
  role: 'Member',
  kind: 'College Technical Community',
  description:
    'Member of CoRE, a college technical community that encourages engineering students to learn, collaborate and explore technology beyond the classroom.',
  offerings: ['Technical Workshops', 'Guest Lectures', 'Coding Competitions', 'Hackathons', 'Networking Opportunities'],
  note: 'CoRE describes its purpose as collaboration, learning and exploring engineering. Listed role: Member.',
}
