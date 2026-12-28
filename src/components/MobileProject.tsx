import type { MobileProjectData } from '../data/projects'
import { StepList } from './StepList'

export function MobileProject({ project }: { project: MobileProjectData }) {
  return (
    <article className="project">
      <div className="phone-pair">
        {project.images.map(({ src, alt }) => (
          <img key={src} src={src} alt={alt} loading="lazy" />
        ))}
      </div>
      <h3>{project.name}</h3>
      <p>
        {project.description} <span className="highlight">{project.role}</span>
      </p>
      <StepList steps={project.steps} />
      {project.note && <p className="project-note">{project.note}</p>}
    </article>
  )
}
