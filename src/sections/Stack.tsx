import { useState } from 'react'
import { Section } from '../components/Section'
import { projectFilters, technologyGroups } from '../data/technologies'
import './Stack.css'

export function Stack() {
  const [filter, setFilter] = useState(projectFilters[0])

  return (
    <Section id="stack" title="Stack">
      <div className="tabs stack-filter" role="group" aria-label="Ver tecnologias por projeto">
        {projectFilters.map((item) => (
          <button key={item.name} type="button" aria-pressed={item === filter} onClick={() => setFilter(item)}>
            {item.name}
          </button>
        ))}
      </div>
      {technologyGroups.map((group) => (
        <div key={group.name} className="technology-group">
          <h3>{group.name}</h3>
          <ul className="technologies">
            {group.technologies.map(({ name, icon, inverted }) => (
              <li key={name} className={filter.uses && !filter.uses.includes(name) ? 'dimmed' : undefined}>
                <img src={icon} alt="" className={inverted ? 'inverted' : undefined} loading="lazy" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  )
}
