import { Page } from '../components/Page'
import { services, terms } from '../data/services'
import './ServicesPage.css'

export function ServicesPage() {
  return (
    <Page
      title="Serviços e preços"
      text="Você recebe por escrito o que será feito, o prazo e o valor."
      contact={{ title: 'Me conta a sua ideia', text: 'Escreva em poucas linhas o que você precisa.' }}
    >
      <ul className="services">
        {services.map((service) => (
          <li key={service.name}>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <div className="service-price">
              a partir de<b>{service.price}</b>
              {service.deadline}
            </div>
          </li>
        ))}
      </ul>
      <div className="terms">
        <h2>Como funciona</h2>
        <dl>
          {terms.map((term) => (
            <div key={term.name}>
              <dt>{term.name}</dt>
              <dd>{term.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Page>
  )
}
