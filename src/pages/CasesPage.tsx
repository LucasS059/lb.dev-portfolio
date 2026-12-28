import { CaseList } from '../components/CaseList'
import { Page } from '../components/Page'
import { cases } from '../data/cases'

export function CasesPage() {
  return (
    <Page
      title="Problemas que eu resolvi"
      text="Situações reais do Trimo OS e do meu estágio."
      contact={{ title: 'Vamos conversar?', text: 'Para uma vaga ou um projeto.' }}
    >
      <CaseList cases={cases} />
    </Page>
  )
}
