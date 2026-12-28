import type { ReactNode } from 'react'
import './Section.css'

type SectionProps = { id: string; title: string; lead?: string; light?: boolean; children: ReactNode }

export function Section({ id, title, lead, light, children }: SectionProps) {
  return (
    <section className={`section${light ? ' light' : ''}`} id={id}>
      <div className="container">
        <header className="section-header">
          <h2>{title}</h2>
          {lead && <p>{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
