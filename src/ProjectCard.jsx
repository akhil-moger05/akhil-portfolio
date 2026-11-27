import { m, useReducedMotion } from 'framer-motion'
import { Link } from './Link'

export function ProjectCard({ project }) {
  const reduced = useReducedMotion()
  const screenshotBase = project.screenshot.slice(0, -4)
  return (
    <m.article className="project-card"
      whileHover={reduced ? undefined : { y: -6 }} transition={{ duration: 0.22 }}>
      <picture className="project-preview">
        <source
          type="image/webp"
          srcSet={screenshotBase + '-640.webp 640w, ' + screenshotBase + '-1000.webp 1000w'}
          sizes="(min-width: 1176px) 550px, (min-width: 560px) calc(50vw - 37px), calc(100vw - 34px)"
        />
        <img
          src={project.screenshot}
          alt={project.title + ' home page screenshot'}
          loading="lazy"
          decoding="async"
        />
      </picture>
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
