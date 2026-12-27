import { experience } from '../data/experience'
import './Experience.css'

export function Experience() {
  return (
    <section className="section container" id="sobre">
      <h2>Experiência</h2>
      <p className="lead">
        No tempo livre, gosto de construir os meus próprios sistemas. Fora do código, curto carros, motos e basquete, e
        às vezes vou a Interlagos ver as corridas.
      </p>
      <div className="experience">
        <img src="/img/lucas.webp" alt="Lucas Barboza de terno em frente ao Museu do Ipiranga" loading="lazy" />
        <ul className="timeline">
          {experience.map(({ place, period, description }) => (
            <li key={place}>
              <h3>{place}</h3>
              <span>{period}</span>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
