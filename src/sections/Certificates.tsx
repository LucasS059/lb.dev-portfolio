import { certificates } from '../data/certificates'
import './Certificates.css'

export function Certificates() {
  return (
    <section className="section container" id="certificados">
      <h2>Certificados</h2>
      <div className="certificates">
        {certificates.map(({ name, issuer, file, image }) => (
          <a key={name} href={file} target="_blank" rel="noopener">
            <div className="certificate-image">
              <img src={image} alt="" loading="lazy" />
            </div>
            <h3>{name}</h3>
            <span>{issuer}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
