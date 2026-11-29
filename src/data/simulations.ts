export interface Simulation {
  certificateId: string
  title: string
  company: string
  dateLabel: string
  sortDate: string
  description: string
  tasks: string[]
  skills: string[]
  forageUrl?: string
}

export const forageIntro =
  'Completed self-paced virtual job simulations offered through Forage, working through practical tasks inspired by roles in data science, analytics, data visualization and technology. These experiences strengthened my ability to approach business problems, analyze data, develop insights and communicate findings.'

// Descriptions, task lists and skills come from each simulation's Forage page where it could be read,
// and from the task list printed on the Forage certificate otherwise.
export const simulations: Simulation[] = [
  {
    certificateId: 'quantium-software-engineering-job-simulation',
    title: 'Software Engineering',
    company: 'Quantium',
    dateLabel: 'July 12, 2026',
    sortDate: '2026-07-12',
    description: 'A software engineering simulation in which the tasks on the Forage certificate cover setting up a development environment, processing data and building, improving and testing a Dash application.',
    tasks: ['Set up a local development environment', 'Data processing', 'Create a Dash application', 'Improve the Dash application', 'Test the Dash application', 'Automate the test suite (bonus task)'],
    skills: ['Python', 'Dash', 'Data processing', 'Software testing'],
  },
  {
    certificateId: 'deloitte-cyber-job-simulation',
    title: 'Cyber',
    company: 'Deloitte Australia',
    dateLabel: 'July 5, 2026',
    sortDate: '2026-07-05',
    description: 'Introduces the Cyber team at Deloitte Australia. Forage describes the task as identifying the security issue that led to a leak of private company information.',
    tasks: ['Help a client determine the source of a data breach', 'Answer questions to identify suspicious user activity by reading web activity logs'],
    skills: ['Application security', 'Computer networking', 'Digital forensics'],
    forageUrl: 'https://www.theforage.com/simulations/deloitte-au/cyber-c1e3',
  },
  {
    certificateId: 'jpmorgan-quantitative-research-job-simulation',
    title: 'Quantitative Research',
    company: 'JPMorgan Chase & Co.',
    dateLabel: 'March 30, 2026',
    sortDate: '2026-03-30',
    description: 'A quantitative research simulation. The Forage certificate lists four practical tasks completed between November 2025 and March 2026.',
    tasks: ['Investigate and analyse price data', 'Price a commodity storage contract', 'Credit risk analysis', 'Bucket FICO scores'],
    skills: ['Quantitative analysis', 'Data analysis', 'Financial modelling', 'Credit risk'],
  },
  {
    certificateId: 'aws-solutions-architecture-job-simulation',
    title: 'Solutions Architecture',
    company: 'AWS APAC',
    dateLabel: 'January 16, 2026',
    sortDate: '2026-01-16',
    description: 'A solutions architecture job simulation offered through Forage with AWS APAC.',
    tasks: [],
    skills: ['Solutions architecture', 'Cloud'],
  },
  {
    certificateId: 'tata-esg-job-simulation',
    title: 'ESG',
    company: 'Tata Consultancy Services',
    dateLabel: 'January 15, 2026',
    sortDate: '2026-01-15',
    description: 'You act as a member of the TCS ESG team: understand and analyse a client and its needs, identify sustainability solutions, and present a final value proposition and matrix.',
    tasks: ['Understand and analyse client needs: research the client’s context and sustainability issues in the higher education sector'],
    skills: ['Business analysis', 'Client communication', 'Critical thinking', 'Requirements analysis', 'Research', 'Sustainability and CSR', 'Written communication'],
    forageUrl: 'https://www.theforage.com/simulations/tata/esg-j4vw',
  },
  {
    certificateId: 'tata-cybersecurity-analyst-job-simulation',
    title: 'Cybersecurity Analyst',
    company: 'Tata Consultancy Services',
    dateLabel: 'December 22, 2025',
    sortDate: '2025-12-22',
    description: 'You work as an identity and access management (IAM) developer on the TCS cybersecurity consulting team for a fictional client, TechCorp Enterprises.',
    tasks: ['Assess the client’s readiness for IAM', 'Design IAM solutions that fit its business processes and security objectives', 'Plan an IAM platform implementation'],
    skills: ['Identity and access management', 'Critical thinking', 'Problem solving', 'Process analysis and mapping', 'Project planning', 'Software architecture'],
    forageUrl: 'https://www.theforage.com/simulations/tata/cybersecurity-sbda',
  },
  {
    certificateId: 'deloitte-technology-job-simulation',
    title: 'Technology',
    company: 'Deloitte Australia',
    dateLabel: 'August 7, 2025',
    sortDate: '2025-08-07',
    description: 'Introduces software engineering and coding in a consulting context. Forage describes the coding task as creating an algorithm that unifies two different data models in Python.',
    tasks: ['Write a Python algorithm that combines two different data models into one unified format'],
    skills: ['Python programming', 'Algorithms and data structures', 'Software engineering', 'Programming fundamentals', 'Work planning'],
    forageUrl: 'https://www.theforage.com/simulations/deloitte-au/technology-fz0w',
  },
  {
    certificateId: 'bcg-data-science-job-simulation',
    title: 'Data Science',
    company: 'BCG X',
    dateLabel: 'June 28, 2025',
    sortDate: '2025-06-28',
    description: 'You work as a data scientist advising a client, PowerCo, on how to retain its customers. Each task follows one stage of BCG’s five-stage data science process.',
    tasks: ['Understand the business and frame the problem', 'Exploratory data analysis and data cleaning', 'Feature engineering', 'Modelling and evaluation', 'Insights and recommendations'],
    skills: ['Data analysis', 'Data visualisation', 'Hypothesis development and testing', 'Mathematical modelling', 'Model evaluation and validation', 'Client communication'],
    forageUrl: 'https://www.theforage.com/simulations/bcg/data-science-ccdz',
  },
  {
    certificateId: 'deloitte-data-analytics-job-simulation',
    title: 'Data Analytics',
    company: 'Deloitte Australia',
    dateLabel: 'June 27, 2025',
    sortDate: '2025-06-27',
    description: 'Forage describes the first task as building a dashboard in Tableau to explore a client’s telemetry data. The certificate lists data analysis and forensic technology.',
    tasks: ['Data analysis: build a Tableau dashboard to explore a client’s telemetry data', 'Forensic technology'],
    skills: ['Data analysis', 'Data visualisation', 'Tableau', 'Microsoft Excel', 'Database design'],
    forageUrl: 'https://www.theforage.com/simulations/deloitte-au/data-analytics-s5zy',
  },
  {
    certificateId: 'tata-data-visualisation-empowering-business-with-effective-i',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    company: 'Tata iQ (Tata Insights and Quants)',
    dateLabel: 'June 26, 2025',
    sortDate: '2025-06-26',
    description: 'Shows how data visualisation supports business decisions, using problems like those Tata iQ’s teams work on. Forage notes that tools such as Tableau and Power BI are used.',
    tasks: ['Framing the business scenario', 'Choosing the right visuals', 'Creating effective visuals', 'Communicating insights and analysis'],
    skills: ['Data visualisation', 'Dashboard development', 'Data analysis', 'Data storytelling', 'Communication'],
    forageUrl: 'https://www.theforage.com/simulations/tata/data-visualisation-p5xo',
  },
  {
    certificateId: 'accenture-software-engineering-job-simulation',
    title: 'Software Engineering',
    company: 'Accenture Nordics',
    dateLabel: 'June 14, 2025',
    sortDate: '2025-06-14',
    description: 'A software engineering simulation. The Forage certificate lists practical tasks across five areas of the software delivery cycle.',
    tasks: ['Architecture', 'Security', 'Programming', 'Testing', 'Agile'],
    skills: ['Software architecture', 'Security', 'Programming', 'Testing', 'Agile'],
  },
]
