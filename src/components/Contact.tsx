import type { ReactNode } from 'react'
import { site } from '../data/site'
import { ContactForm } from './ContactForm'
import { CopyEmailButton } from './CopyEmailButton'
import './Contact.css'

type ContactProps = { title: string; text: ReactNode }

export function Contact({ title, text }: ContactProps) {
  return (
    <section className="contact" id="contato">
      <div className="container">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="contact-email">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <CopyEmailButton />
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
