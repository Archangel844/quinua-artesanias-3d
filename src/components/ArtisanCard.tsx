import { Link } from 'react-router-dom'
import type { Artisan } from '../types/catalog'

interface ArtisanCardProps {
  artisan: Artisan
}

export default function ArtisanCard({ artisan }: ArtisanCardProps) {
  return (
    <article className="artisan-card">
      <div className="artisan-card-mark" aria-hidden="true">✦</div>
      <p className="eyebrow">ARTESANO REGISTRADO</p>
      <h2>{artisan.name}</h2>
      <p className="artisan-specialty">{artisan.specialty}</p>
      <p className="artisan-description">{artisan.description}</p>
      <p className="artisan-location">{artisan.location}</p>
      <div className="artisan-card-actions">
        <a className="text-link" href={artisan.mapUrl} target="_blank" rel="noreferrer">Ver en Maps <span aria-hidden="true">↗</span></a>
        <Link className="text-link" to={`/pieza/${artisan.pieceIds[0]}`}>Ver pieza <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  )
}
