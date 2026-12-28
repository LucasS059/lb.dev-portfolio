import { useState } from 'react'
import { Section } from '../components/Section'
import { StepList } from '../components/StepList'
import { automations } from '../data/automations'
import { site } from '../data/site'
import './Automation.css'

export function Automation() {
  const [selected, setSelected] = useState(automations[0])

  return (
    <Section
      id="automacao"
      title="O que posso automatizar para você"
      lead="Se alguém repete a mesma tarefa todo dia, um sistema pode fazer no lugar."
      light
    >
      <div className="automation">
        <div className="automation-options">
          {automations.map((automation) => (
            <button
              key={automation.name}
              type="button"
              aria-pressed={automation === selected}
              onClick={() => setSelected(automation)}
            >
              <b>{automation.name}</b>
            </button>
          ))}
        </div>
        <div className="automation-result" aria-live="polite">
          <p className="automation-label">Hoje</p>
          <p className="automation-today">{selected.today}</p>
          <p className="automation-label">Automático</p>
          <StepList key={selected.name} steps={selected.steps} />
        </div>
      </div>
      <div className="automation-footer">
        <p>
          Agenda, Pix, avisos e planilhas já funcionam assim no Trimo OS. <a href="/servicos">Ver serviços e preços</a>
        </p>
        <a className="button" href={`mailto:${site.email}?subject=${encodeURIComponent('Orçamento de automação')}`}>
          Pedir um orçamento
        </a>
      </div>
    </Section>
  )
}
