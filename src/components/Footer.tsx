import { site } from '../data/site'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span>© 2026 Lucas Barboza</span>
        <ul>
          <li>
            <a href={site.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={site.github}>GitHub</a>
          </li>
          <li>
            <a href="/servicos">Serviços e preços</a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
