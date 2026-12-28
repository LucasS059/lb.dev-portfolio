import type { ReactNode } from 'react'
import { Contact } from './Contact'
import { Layout } from './Layout'
import './Page.css'

type PageProps = { title: string; text: string; contact: { title: string; text: string }; children: ReactNode }

export function Page({ title, text, contact, children }: PageProps) {
  return (
    <Layout sectionsPath="/">
      <section className="page-title container">
        <h1>{title}</h1>
        <p>{text}</p>
      </section>
      <section className="page-body light">
        <div className="container">{children}</div>
      </section>
      <Contact title={contact.title} text={contact.text} />
    </Layout>
  )
}
