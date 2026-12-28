import { Contact } from '../components/Contact'
import { Layout } from '../components/Layout'
import { site } from '../data/site'
import { Automation } from '../sections/Automation'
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
      <Automation />
      <Certificates />
      <Contact title="Vamos conversar?" text="Precisa de um site, sistema ou automação? Me conte a ideia.">
        <a className="button secondary" href={site.resume} download>
          Baixar currículo
        </a>
      </Contact>
    </Layout>
  )
}
