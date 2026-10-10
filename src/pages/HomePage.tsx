import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">QUINUA · AYACUCHO</p>
            <h1>Cerámica que cuenta historias.</h1>
            <p className="hero-lede">Conoce el origen, el significado y cada detalle de piezas creadas por manos de Quinua.</p>
            <Link className="button button-primary" to="/catalogo">Explorar piezas <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="hero-art" aria-label="Ilustración de una pieza de cerámica tradicional">
            <div className="hero-sun" />
            <div className="hero-vessel" />
            <span className="hero-caption">HECHO A MANO<br />EN QUINUA</span>
          </div>
        </div>
      </section>
      <section className="story-strip" id="historia">
        <div className="container story-grid">
          <p className="eyebrow">UNA MIRADA MÁS CERCANA</p>
          <p className="story-text">Cada forma guarda una memoria. Explora en 3D, escucha su historia y conoce al taller detrás de cada pieza.</p>
        </div>
      </section>
    </div>
  )
}
