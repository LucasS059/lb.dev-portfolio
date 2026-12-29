import type { ReactNode } from 'react'
import { site } from '../data/site'
import { CopyEmailButton } from './CopyEmailButton'
import './Contact.css'

type ContactProps = { title: string; text: ReactNode; children?: ReactNode }

export function Contact({ title, text, children }: ContactProps) {
  return (
    <section className="contact" id="contato">
      <div className="container">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="actions">
          <a className="button" href={`mailto:${site.email}`}>
            Escrever um e-mail
          </a>
          <CopyEmailButton />
          {children}
        </div>
      </div>
    </section>
  )
}
