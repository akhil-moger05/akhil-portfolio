import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, domMax, MotionConfig } from 'framer-motion'
import { projects, skillGroups } from './content'
import { Header, CursorGlow } from './Navigation'
import { Hero } from './Hero'
import { Portrait } from './Portrait'
import { Section } from './Section'
import { ProjectCard } from './ProjectCard'
import { Contact } from './Contact'
import './styles.css'

function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        <a className="skip-link" href="#main">Skip to content</a>
        <CursorGlow />
        <Header />
        <main id="main">
          <Hero />
          <Section id="about" label="About" title="A little about me">
            <div className="about-layout">
              <div>
                <p className="section-copy">I'm Akhil, a BCA student graduating in 2027. I build web apps like a resume maker, a property paperwork tracker and a realtime code sharing tool.</p>
                <p className="section-copy">I'm looking for an SDE internship where I can contribute to a team and keep growing my skills.</p>
              </div>
              <Portrait />
            </div>
          </Section>
          <Section id="skills" label="Skills" title="Tools I work with">
            <div className="skill-groups">
              {skillGroups.map(({ title, skills }) => (
                <div key={title} className="skill-group">
                  <h3>{title}</h3>
                  <ul className="tags skill-tags">
                    {skills.map(skill => <li key={skill}><span>{skill}</span></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </Section>
          <Section id="education" label="Education" title="Academic background">
            <ol className="education-timeline" role="list">
              <li>
                <p className="education-date">Graduating <time dateTime="2027">2027</time></p>
                <h3>BCA</h3>
                <p className="section-copy">Shree Guru Sudhindra BCA Degree College</p>
                <p className="education-university">Karnataka University Dharwad</p>
              </li>
            </ol>
          </Section>
          <Section id="projects" label="Projects" title="Selected work">
            <div className="project-grid">{projects.map(project => <ProjectCard key={project.title} project={project} />)}</div>
          </Section>
          <Section id="contact" label="Contact" title="Let’s get in touch">
            <Contact />
          </Section>
        </main>
        <footer className="wrap footer"><span>Akhil · Developer Portfolio</span><a href="#home">Back to top ↑</a></footer>
      </LazyMotion>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><Portfolio /></StrictMode>)
