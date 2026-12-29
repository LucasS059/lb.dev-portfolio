import { type KeyboardEvent, useRef, useState } from 'react'
import { site } from '../data/site'
import { trimoNumbers, trimoScreens } from '../data/projects'

export function TrimoProject() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  function moveWithArrows(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    const next = (selected + step + trimoScreens.length) % trimoScreens.length
    setSelected(next)
    tabs.current[next]?.focus()
  }

  return (
    <article className="project">
      <div className="project-info">
        <div>
          <h3>Trimo OS</h3>
          <p>
            O cliente escolhe o serviço e o horário por um link, e o carro entra no quadro do pátio. A cada etapa, ele
            recebe um aviso no WhatsApp. Quando o Pix cai, a ordem muda para paga sozinha.{' '}
            <span className="highlight">Projeto pessoal, no ar.</span>
          </p>
        </div>
        <div className="actions">
          <div className="tabs" role="tablist" aria-label="Telas do Trimo OS" onKeyDown={moveWithArrows}>
            {trimoScreens.map(({ name }, index) => (
              <button
                key={name}
                ref={(element) => {
                  tabs.current[index] = element
                }}
                type="button"
                role="tab"
                id={`tab-${index}`}
                aria-controls={`screen-${index}`}
                aria-selected={index === selected}
                tabIndex={index === selected ? 0 : -1}
                onClick={() => setSelected(index)}
              >
                {name}
              </button>
            ))}
          </div>
          <a className="button secondary" href={site.trimo}>
            Visitar
          </a>
        </div>
      </div>
      {trimoScreens.map(({ name, images, phones }, index) => {
        const screens = images.map(({ src, alt }) => <img key={src} src={src} alt={alt} loading="lazy" />)
        return (
          <div
            key={name}
            className="project-screen"
            role="tabpanel"
            id={`screen-${index}`}
            aria-labelledby={`tab-${index}`}
            hidden={index !== selected}
          >
            {phones ? <div className="project-phones">{screens}</div> : screens}
          </div>
        )
      })}
      <p className="project-caption">Telas com dados de demonstração.</p>
      <ul className="project-numbers">
        {trimoNumbers.map(({ value, label }) => (
          <li key={label}>
            <b>{value}</b>
            {label}
          </li>
        ))}
      </ul>
    </article>
  )
}
