import { useState } from 'react'
import { projectFilters, technologies } from '../data/technologies'
import './Stack.css'

export function Stack() {
  const [filter, setFilter] = useState(projectFilters[0])

  return (
    <section className="section container" id="stack">
      <h2>Stack</h2>
      <div className="tabs stack-filter" role="group" aria-label="Ver tecnologias por projeto">
        {projectFilters.map((item) => (
          <button key={item.name} type="button" aria-pressed={item === filter} onClick={() => setFilter(item)}>
            {item.name}
          </button>
        ))}
      </div>
      <ul className="technologies">
        {technologies.map(({ name, icon, inverted }) => (
          <li key={name} className={filter.uses && !filter.uses.includes(name) ? 'dimmed' : undefined}>
            <img src={icon} alt="" className={inverted ? 'inverted' : undefined} loading="lazy" />
            {name}
          </li>
        ))}
      </ul>
    </section>
  )
}
