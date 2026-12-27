import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Header } from './Header'

type LayoutProps = { sectionsPath: string; children: ReactNode }

export function Layout({ sectionsPath, children }: LayoutProps) {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header sectionsPath={sectionsPath} />
      <main id="conteudo">{children}</main>
      <Footer />
    </>
  )
}
