import { Contact } from '../components/Contact'
import { Layout } from '../components/Layout'
import { services, terms } from '../data/services'
import { Automation } from '../sections/Automation'
import './ServicesPage.css'

export function ServicesPage() {
  return (
    <Layout sectionsPath="/">
      <section className="page-title container">
        <h1>Serviços e preços</h1>
        <p>Você recebe por escrito o que será feito, o prazo e o valor.</p>
      </section>
      <section className="services-body light">
        <div className="container">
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
        </div>
      </section>
      <Automation />
      <Contact title="Me conta a sua ideia" text="Escreva em poucas linhas o que você precisa." />
    </Layout>
  )
}
