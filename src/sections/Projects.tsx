import { MobileProject } from '../components/MobileProject'
import { TrimoProject } from '../components/TrimoProject'
import { mobileProjects } from '../data/projects'
import './Projects.css'

export function Projects() {
  return (
    <section className="section container" id="projetos">
      <h2>Projetos</h2>
      <TrimoProject />
      {mobileProjects.map((project) => (
        <MobileProject key={project.name} project={project} />
      ))}
    </section>
  )
}
