import { type PointerEvent, useRef } from 'react'
import { site } from '../data/site'
import './Hero.css'

export function Hero() {
  const scene = useRef<HTMLDivElement>(null)

  function tilt(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const x = (event.clientX / window.innerWidth - 0.5) * 7
    const y = (0.5 - event.clientY / window.innerHeight) * 5
    scene.current?.style.setProperty('--x', x.toFixed(2))
    scene.current?.style.setProperty('--y', y.toFixed(2))
  }

  return (
    <section className="hero" onPointerMove={tilt}>
      <div className="container">
        <div className="hero-intro">
          <p className="hero-name">
            Lucas Barboza<span>Desenvolvedor full stack</span>
          </p>
          <h1>Tiro sistemas do papel e coloco no ar.</h1>
          <p className="hero-text">
            Faço sites, sistemas e automações. Cuido das telas, do servidor e do banco de dados, do primeiro desenho à publicação.
          </p>
          <p className="hero-links">
            <a className="button" href="#projetos">
              Ver projetos
            </a>
            <a className="text-link" href={site.resume} download>
              Currículo
            </a>
            <a className="text-link" href={site.linkedin}>
              LinkedIn
            </a>
          </p>
        </div>
        <div className="hero-stage" aria-hidden="true">
          <div className="hero-scene" ref={scene}>
            <img className="hero-screen" src="/img/trimo-patio.webp" alt="" />
            <img className="hero-phone-left" src="/img/fitmind-inicio.webp" alt="" />
            <img className="hero-phone-right" src="/img/confere-entrega.webp" alt="" />
          </div>
        </div>
      </div>
    </section>
  )
}
