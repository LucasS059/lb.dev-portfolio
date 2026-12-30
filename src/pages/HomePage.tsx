import { Contact } from '../components/Contact'
import { Layout } from '../components/Layout'
import { Cases } from '../sections/Cases'
import { Certificates } from '../sections/Certificates'
import { Experience } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { Projects } from '../sections/Projects'
import { Services } from '../sections/Services'
import { Stack } from '../sections/Stack'

export function HomePage() {
  return (
    <Layout sectionsPath="">
      <Hero />
      <Projects />
      <Services />
      <Experience />
      <Cases />
      <Stack />
      <Certificates />
      <Contact
        title="Vamos conversar?"
        text={
          <>
            Escreva por aqui ou veja os <a href="/servicos">serviços e preços</a>.
          </>
        }
      />
    </Layout>
  )
}
