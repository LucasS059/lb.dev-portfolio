import { MobileProject } from '../components/MobileProject'
import { Section } from '../components/Section'
import { TrimoProject } from '../components/TrimoProject'
import { mobileProjects } from '../data/projects'
import './Projects.css'

export function Projects() {
  return (
    <Section id="projetos" title="Projetos">
      <TrimoProject />
      <div className="mobile-projects">
        {mobileProjects.map((project) => (
          <MobileProject key={project.name} project={project} />
        ))}
      </div>
    </Section>
  )
}
