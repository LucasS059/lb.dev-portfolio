import type { MobileProjectData } from '../data/projects'
import { StepList } from './StepList'

export function MobileProject({ project }: { project: MobileProjectData }) {
  return (
    <article className={`project mobile-project${project.imagesFirst ? ' images-first' : ''}`}>
      <div className="project-info">
        <h3>{project.name}</h3>
        <p>
          {project.description} <span className="highlight">{project.role}</span>
        </p>
        <StepList steps={project.steps} />
        {project.note && <p className="project-note">{project.note}</p>}
      </div>
      <div className="phone-pair">
        {project.images.map(({ src, alt }) => (
          <img key={src} src={src} alt={alt} loading="lazy" />
        ))}
      </div>
    </article>
  )
}
