import { CaseList } from '../components/CaseList'
import { Section } from '../components/Section'
import { cases } from '../data/cases'
import './Cases.css'

export function Cases() {
  return (
    <Section id="problemas" title="Problemas que eu resolvi" lead="Situações reais do Trimo OS e do meu estágio.">
      <CaseList cases={cases.filter(({ featured }) => featured)} />
      <a className="button secondary all-cases" href="/problemas">
        Ver todos os casos
      </a>
    </Section>
  )
}
