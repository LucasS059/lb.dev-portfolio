import { Section } from '../components/Section'
import { services } from '../data/services'
import './Services.css'

export function Services() {
  return (
    <Section id="servicos" title="Serviços" lead="Também faço sites, sistemas e automações para empresas.">
      <ul className="services-list">
        {services.map(({ name, summary, price }) => (
          <li key={name}>
            <h3>{name}</h3>
            <p>{summary}</p>
            <span>
              a partir de <b>{price}</b>
            </span>
          </li>
        ))}
      </ul>
      <a className="button services-link" href="/servicos">
        Ver serviços e preços
      </a>
    </Section>
  )
}
