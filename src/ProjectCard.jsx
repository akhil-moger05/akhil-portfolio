import { m, useReducedMotion } from 'framer-motion'
import { Link } from './Link'

export function ProjectCard({ project }) {
  const reduced = useReducedMotion()
  return (
    <m.article className="project-card"
      whileHover={reduced ? undefined : { y: -6 }} transition={{ duration: 0.22 }}>
      <div className="project-preview">
        <img
          src={project.screenshot}
          alt={project.title + ' home page screenshot'}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="card-body">
        {project.status && <span className="project-status">{project.status}</span>}
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags project-tags">
          {project.tech.map(tech => <span key={tech}>{tech}</span>)}
        </div>
        {(project.github || project.live) && (
          <div className="project-links">
            <Link href={project.github}>GitHub</Link>
            <Link href={project.live}>Live Demo</Link>
          </div>
        )}
      </div>
    </m.article>
  )
}
