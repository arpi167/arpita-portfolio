export interface Internship {
  slug: string
  organisation: string
  role: string
  period: string
  mode: string
  summary: string
  overview: string[]
  facts: { label: string; value: string }[]
  recognition: string[]
  work: { title: string; text: string; projectSlug?: string }[]
  tools: string[]
  certificateIds: string[]
}

export const internships: Internship[] = [
  {
    slug: 'edxcellence-ai-with-python',
    organisation: 'EDXcellence',
    role: 'Artificial Intelligence with Python Intern',
    period: 'January 20 – April 20, 2026',
    mode: '3-month internship',
    summary: 'Three-month internship and project programme in Artificial Intelligence with Python, completed with certificates for internship, project, participation and outstanding performance.',
    overview: [
      'A three-month internship in Artificial Intelligence with Python run by EDXcellence (shown on the certificates as AICTE / ISO affiliated). The programme combined learning with project work, and I built two machine-learning applications with Python and Flask.',
    ],
    facts: [
      { label: 'Organisation', value: 'EDXcellence' },
      { label: 'Role', value: 'Artificial Intelligence with Python Intern' },
      { label: 'Duration', value: 'January 20 – April 20, 2026 (3 months)' },
      { label: 'Programme', value: 'AI with Python internship and project programme' },
      { label: 'Certificates', value: 'Internship completion (INT-1579-1BE25CEF), project completion (PRO-1579-13AA0294), outstanding performance, participation' },
    ],
    recognition: [
      'Internship completion certificate: recognised for strong skills, dedication and a positive attitude.',
      'Project completion certificate: recognised for problem-solving, critical thinking and technical implementation.',
      'Certificate of outstanding performance: recognised for outstanding performance, dedication and professionalism.',
    ],
    work: [
      { title: 'Product Demand Classification System', text: 'A Flask application serving Logistic Regression and Decision Tree classifiers for product demand. The reported accuracy of 87.9% is self-reported; no repository is linked.', projectSlug: 'product-demand-classification' },
      { title: 'Cognitive Decision Modeling System', text: 'Models decision-making patterns from behavioural survey responses (112+ responses, self-reported) using Decision Tree predictions inside a Flask application.', projectSlug: 'cognitive-decision-modeling' },
    ],
    tools: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'NumPy'],
    certificateIds: [
      'edxcellence-internship-completion-artificial-intelligence-wi',
      'edxcellence-project-completion-artificial-intelligence-with-',
      'edxcellence-certificate-of-outstanding-performance',
      'edxcellence-certificate-of-participation-ai-with-python-prog',
    ],
  },
  {
    slug: 'codsoft-data-science',
    organisation: 'CodSoft',
    role: 'Data Science Intern (virtual)',
    period: 'January 1 – 31, 2026',
    mode: '4-week virtual internship',
    summary: 'Four-week virtual Data Science internship at CodSoft, completed with a certificate of completion.',
    overview: [
      'A four-week virtual internship in Data Science at CodSoft. The certificate of completion states that I completed the programme with wonderful remarks and recognises the skills I showcased and my contributions to the tasks and projects of the internship.',
    ],
    facts: [
      { label: 'Organisation', value: 'CodSoft (certificate shows ISO 9001:2015 and MSME registration)' },
      { label: 'Role', value: 'Data Science Intern (virtual)' },
      { label: 'Duration', value: 'January 1 – 31, 2026 (4 weeks)' },
      { label: 'Mode', value: 'Virtual' },
      { label: 'Certificate', value: 'Certificate of completion, ID d16f5e4, issued February 3, 2026' },
    ],
    recognition: ['Certificate of completion: completed with wonderful remarks; recognised for showcased skills and contributions to tasks and projects.'],
    work: [],
    tools: ['Python', 'Data Science', 'Data Analysis'],
    certificateIds: ['codsoft-data-science-virtual-internship-4-weeks'],
  },
]

export interface Training {
  title: string
  provider: string
  period: string
  description: string
}

export const training: Training[] = [
  {
    title: 'C, Data Structures and Java',
    provider: 'Qspiders CampusConnect',
    period: 'January 21 – February 6, 2026',
    description:
      'Intensive programme covering C with pointers and dynamic memory, linear data structures, trees and graphs, algorithm complexity, Java fundamentals, OOP and the Collections framework.',
  },
  {
    title: 'Data Engineering Workshop 1',
    provider: 'One-day workshop',
    period: 'Attended',
    description: 'Docker and docker-compose, web scraping with requests and BeautifulSoup, regular expressions, PostgreSQL basics (including joins) and the Git/GitHub workflow with pull requests.',
  },
  {
    title: 'Data Engineering Workshop 2',
    provider: 'One-day workshop',
    period: 'Attended',
    description: 'Django fundamentals, dockerising a Django project with PostgreSQL, scraping into a database, Cursor Skills and AI-assisted debugging drills; REST API and unit-testing material covered as follow-up.',
  },
  {
    title: 'TCS MasterCraft DataPlus: Overview Course',
    provider: 'TCS MasterCraft Academy',
    period: 'January 16, 2026',
    description: 'Course on enterprise data tooling, completed with a Certificate of Appreciation.',
  },
]
