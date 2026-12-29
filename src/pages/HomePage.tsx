import { Contact } from '../components/Contact'
import { Layout } from '../components/Layout'
import { Cases } from '../sections/Cases'
import { Certificates } from '../sections/Certificates'
import { Experience } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { Projects } from '../sections/Projects'
import { Stack } from '../sections/Stack'

export function HomePage() {
  return (
    <Layout sectionsPath="">
      <Hero />
      <Projects />
      <Experience />
      <Cases />
      <Stack />
      <Certificates />
      <Contact
        title="Vamos conversar?"
        text={
          <>
            Também faço sites, sistemas e automações para empresas. <a href="/servicos">Ver serviços e preços</a>
          </>
        }
      />
    </Layout>
  )
}
