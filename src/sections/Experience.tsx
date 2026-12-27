import { experience } from '../data/experience'
import './Experience.css'

export function Experience() {
  return (
    <section className="section container" id="sobre">
      <h2>Experiência</h2>
      <p className="lead">Meu estágio, o sistema que mantenho no ar e a faculdade.</p>
      <div className="panel experience">
        <img src="/img/lucas.webp" alt="Lucas Barboza de terno em frente ao Museu do Ipiranga" loading="lazy" />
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
    </section>
  )
}
