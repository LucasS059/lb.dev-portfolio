import { StepList } from '../components/StepList'
import { cases, modernization } from '../data/cases'
import './Cases.css'

export function Cases() {
  return (
    <section className="section container" id="problemas">
      <h2>Problemas que eu resolvi</h2>
      <p className="lead">Situações reais do Trimo OS e do meu estágio.</p>
      <div className="cases">
        <article className="panel case-wide">
          <div className="case-visual">
            <ul className="before-after">
              <li className="before-after-head">
                <span />
                <span>Antes</span>
                <b>Depois</b>
              </li>
              {modernization.changes.map(({ topic, before, after }) => (
                <li key={topic}>
                  <span>{topic}</span>
                  <span>{before}</span>
                  <b>{after}</b>
                </li>
              ))}
            </ul>
          </div>
          <div className="case-text">
            <h3>{modernization.title}</h3>
            <p>{modernization.text}</p>
            <p className="highlight">{modernization.technologies}</p>
          </div>
        </article>
        {cases.map(({ title, text, steps }) => (
          <article className="panel" key={title}>
            <div className="case-visual">
              <StepList steps={steps} />
            </div>
            <div className="case-text">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
        <article className="panel">
          <div className="case-visual">
            <div className="cnpj">12.345.678/0001-95</div>
            <div className="cnpj">12.ABC.345/01DE-35</div>
          </div>
          <div className="case-text">
            <h3>O CNPJ ganhou letras</h3>
            <p>Na Wassamara, ajudei a adaptar sistemas em C#, .NET e Node.js que só esperavam números.</p>
          </div>
        </article>
      </div>
    </section>
  )
}
