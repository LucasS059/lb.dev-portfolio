import { useState } from 'react'
import { site } from '../data/site'

export function CopyEmailButton() {
  const [label, setLabel] = useState('Copiar e-mail')

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email)
      setLabel('E-mail copiado')
    } catch {
      setLabel(site.email)
    }
  }

  return (
    <button className="button secondary" type="button" onClick={copy}>
      <span aria-live="polite">{label}</span>
    </button>
  )
}
