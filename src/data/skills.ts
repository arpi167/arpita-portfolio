import type { SkillGroup } from '../types'

// Evidence tags:
//   project = used in one of my GitHub projects
//   course  = learned through a course, certificate, simulation or workshop
//   tool    = tool I use that is not tied to one repository
const p = (name: string) => ({ name, evidence: 'project' as const })
const c = (name: string) => ({ name, evidence: 'course' as const })
const t = (name: string) => ({ name, evidence: 'tool' as const })

export const skillGroups: SkillGroup[] = [
  { title: 'Programming Languages', skills: [p('Python'), p('SQL'), p('JavaScript'), p('HTML'), p('CSS'), c('Java'), c('C')] },
  {
    title: 'Data Science & Analytics',
    skills: [p('Pandas'), p('NumPy'), p('Matplotlib'), p('Seaborn'), p('Plotly'), p('Exploratory Data Analysis'), p('Data Visualisation'), p('Jupyter Notebook'), t('Power BI'), t('Tableau'), c('Google Analytics')],
  },
  {
    title: 'Machine Learning & Deep Learning',
    skills: [p('Scikit-learn'), p('TensorFlow / Keras'), p('PyTorch'), p('Transfer Learning (VGG16)'), p('Computer Vision'), p('OpenCV'), p('YOLOv8'), p('MediaPipe'), p('OCR (Tesseract)'), c('Natural Language Processing'), c('Neural Networks')],
  },
  {
    title: 'Artificial Intelligence & Generative AI',
    skills: [p('LLM API Integration'), p('Google Gemini API'), p('Claude API'), p('Multi-Agent Systems'), p('Prompt Engineering'), c('Generative AI'), c('AI Agents')],
  },
  { title: 'Databases', skills: [p('PostgreSQL'), p('MongoDB'), p('SQLite'), p('Database Design'), p('SQL Analytics'), c('NoSQL Data Modelling'), c('SQL Joins')] },
  {
    title: 'Backend & Web Development',
    skills: [p('Flask'), p('FastAPI'), p('Streamlit'), p('REST APIs'), t('Node.js'), c('Django (basics)'), c('Django REST Framework (intro)'), c('Web Scraping (Requests, BeautifulSoup)'), c('Regular Expressions')],
  },
  {
    title: 'DevOps, Cloud & Version Control',
    skills: [p('Docker'), c('Docker Compose'), p('Git'), p('GitHub'), c('Git Flow & Pull Requests'), c('AWS'), c('Microsoft Azure'), p('Razorpay API (Test Mode)')],
  },
  {
    title: 'Software Engineering & Project Management',
    skills: [c('Software Engineering and Project Management (course)'), c('Agile / Scrum'), p('Software Testing (pytest)'), c('Unit Testing (intro)'), c('Software Architecture (simulation)'), c('Time Management')],
  },
  { title: 'AI-assisted Development Tools', skills: [p('Claude'), t('GitHub Copilot'), c('Cursor'), c('ChatGPT'), p('VS Code')] },
]
