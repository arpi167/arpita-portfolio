import { useEffect } from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import Certifications from '../components/Certifications'
import Extracurricular from '../components/Extracurricular'
import Contact from '../components/Contact'

export default function Home() {
  useEffect(() => { document.title = 'Arpita Gajanan Bhat | Data Science, AI & Machine Learning Portfolio' }, [])
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Extracurricular />
      <Contact />
    </>
  )
}
