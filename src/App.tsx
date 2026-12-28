import { CasesPage } from './pages/CasesPage'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'

export function App({ path }: { path: string }) {
  if (path.startsWith('/servicos')) return <ServicesPage />
  if (path.startsWith('/problemas')) return <CasesPage />
  return <HomePage />
}
