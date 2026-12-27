import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'

export function App({ path }: { path: string }) {
  return path.startsWith('/servicos') ? <ServicesPage /> : <HomePage />
}
