import { Section } from '../components/Section'
import { experience } from '../data/experience'
import './Experience.css'

export function Experience() {
  return (
    <Section id="sobre" title="Experiência" lead="Meu estágio, o sistema que mantenho no ar e a faculdade." light>
      <div className="experience">
        <img src="/img/lucas-museu.webp" alt="Lucas Barboza de terno em frente ao Museu do Ipiranga" loading="lazy" />
        <ul>
          {experience.map(({ place, period, description, technologies }) => (
            <li key={place}>
              <div className="experience-header">
                <h3>{place}</h3>
                <span>{period}</span>
              </div>
              <p>{description}</p>
              <p className="experience-technologies">{technologies}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
