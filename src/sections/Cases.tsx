import { Section } from '../components/Section'
import { StepList } from '../components/StepList'
import { cases, modernization } from '../data/cases'
import './Cases.css'

export function Cases() {
  return (
    <Section id="problemas" title="Alguns problemas que resolvi" lead="Situações reais do Trimo OS e do meu estágio.">
      <article className="modernization">
        <div>
          <h3>{modernization.title}</h3>
          <p>{modernization.text}</p>
          <p className="highlight">{modernization.technologies}</p>
        </div>
        <table className="before-after">
          <thead>
            <tr>
              <td />
              <th scope="col">Antes</th>
              <th scope="col">Depois</th>
            </tr>
          </thead>
          <tbody>
            {modernization.changes.map(({ topic, before, after }) => (
              <tr key={topic}>
                <th scope="row">{topic}</th>
                <td>{before}</td>
                <td>{after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>
      {cases.map(({ title, text, steps }) => (
        <article className="case" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
          <StepList steps={steps} />
        </article>
      ))}
      <article className="case">
        <h3>O CNPJ ganhou letras</h3>
        <p>Na Wassamara, ajudei a adaptar sistemas em C#, .NET e Node.js que só esperavam números.</p>
        <div className="cnpj">
          <span>12.345.678/0001-95</span>
          <b>12.ABC.345/01DE-35</b>
        </div>
      </article>
    </Section>
  )
}
