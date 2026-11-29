import { Link } from 'react-router-dom'
import PieceCard from '../components/PieceCard'
import ArtisanCard from '../components/ArtisanCard'
import WelcomeGreetings from '../components/WelcomeGreetings'
import { artisans } from '../data/artisans'
import { useCatalogPieces } from '../hooks/useCatalogPieces'

export default function HomePage() {
  const { pieces: catalogPieces } = useCatalogPieces()

  return (
    <div>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">QUINUA · AYACUCHO</p>
            <h1>Cerámica que cuenta historias.</h1>
            <p className="hero-lede">Conoce el origen, el significado y cada detalle de piezas creadas por manos de Quinua.</p>
            <WelcomeGreetings />
            <Link className="button button-primary" to="/catalogo">Explorar piezas <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="hero-art" aria-label="Paisaje de la pampa de Quinua">
            <img className="hero-obelisk-photo" src="/media/heroes-pampa-quinua.webp" alt="Paisaje de la pampa de Quinua con el Obelisco" />
            <span className="hero-caption">SÍMBOLO DE<br />QUINUA</span>
          </div>
        </div>
      </section>
      <section className="story-strip" id="historia">
        <div className="container story-grid">
          <p className="eyebrow">UNA MIRADA MÁS CERCANA</p>
          <p className="story-text">Cada forma guarda una memoria. Explora en 3D, escucha su historia y conoce al taller detrás de cada pieza.</p>
        </div>
      </section>
      <section className="featured-section container" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PRIMERA COLECCIÓN</p>
            <h2 id="featured-title">Piezas para conocer.</h2>
          </div>
          <Link className="text-link" to="/catalogo">Ver todo el catálogo <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="piece-grid">
          {catalogPieces.map((piece) => <PieceCard key={piece.id} piece={piece} />)}
        </div>
      </section>
      <section className="artisan-section container" aria-labelledby="artisan-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">QUIÉNES LA CREAN</p>
            <h2 id="artisan-title">Artesanos registrados.</h2>
          </div>
          <Link className="text-link" to="/artesanos">Conocer la red <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="artisan-grid artisan-grid-home">
          {artisans.map((artisan) => <ArtisanCard key={artisan.id} artisan={artisan} />)}
        </div>
      </section>
    </div>
  )
}
