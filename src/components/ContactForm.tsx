import { type FormEvent, useState } from 'react'
import { site } from '../data/site'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    setStatus('sending')
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(60000),
      })
      const result = await response.json()
      if (!response.ok || String(result.success) !== 'true') throw new Error()
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form className="contact-form" onSubmit={send}>
      <input type="hidden" name="_subject" value="Contato pelo portfólio" />
      <input type="hidden" name="_template" value="table" />
      <input className="honeypot" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>
        Nome
        <input name="nome" autoComplete="name" required maxLength={80} />
      </label>
      <label>
        E-mail
        <input name="email" type="email" autoComplete="email" required maxLength={120} />
      </label>
      <label className="wide">
        Mensagem
        <textarea name="mensagem" rows={4} required maxLength={3000} />
      </label>
      <button className="button wide" type="submit" aria-disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando...' : 'Enviar mensagem'}
      </button>
      <p className="contact-note wide">
        Uso seus dados só para responder. O envio passa pelo FormSubmit, que entrega a mensagem no meu e-mail.
      </p>
      <p className="contact-status wide" role="status">
        {status === 'sent' && 'Mensagem enviada. Respondo em até 2 dias úteis, no e-mail que você informou.'}
        {status === 'failed' && `Não consegui enviar. Escreva para ${site.email}.`}
      </p>
    </form>
  )
}
