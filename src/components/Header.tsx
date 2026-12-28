import { useEffect, useRef, useState } from 'react'
import { Logo } from './Logo'
import { useActiveSection } from './useActiveSection'
import './Header.css'

const sections = [
  { id: 'projetos', label: 'Projetos' },
  { id: 'sobre', label: 'Experiência' },
  { id: 'stack', label: 'Stack' },
  { id: 'automacao', label: 'Automação' },
]

export function Header({ sectionsPath }: { sectionsPath: string }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const active = useActiveSection()
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="header">
      <div className="container">
        <a className="brand" href="/" aria-label="lb.dev, início">
          <Logo />
        </a>
        <button
          ref={menuButton}
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'open' : undefined} aria-label="Principal">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`${sectionsPath}#${id}`}
              aria-current={active === id ? 'true' : undefined}
              onClick={close}
            >
              {label}
            </a>
          ))}
          <a href="/servicos" aria-current={sectionsPath ? 'page' : undefined} onClick={close}>
            Serviços
          </a>
          <a className="button" href="#contato" onClick={close}>
            Contato
          </a>
        </nav>
      </div>
    </header>
  )
}
