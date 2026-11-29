import { Link } from 'react-router-dom'
import type { Piece } from '../types/catalog'

interface PieceCardProps {
  piece: Piece
}

export default function PieceCard({ piece }: PieceCardProps) {
  return (
    <article className="piece-card">
      <Link className="piece-card-image" to={`/pieza/${piece.id}`} aria-label={`Ver ${piece.name}`}>
        <img src={piece.image} alt={`Fotografía de ${piece.name}`} loading="lazy" decoding="async" />
      </Link>
      <div className="piece-card-body">
        <div className="piece-card-meta">
          <p className="piece-card-workshop">{piece.workshop}</p>
          <span className="status-dot" aria-hidden="true" />
          <span className="piece-card-status">{piece.availability}</span>
        </div>
        <h2>{piece.name}</h2>
        <p>{piece.shortDescription}</p>
        <div className="piece-card-footer">
          <span className="piece-card-price">{piece.priceLabel}</span>
          <Link className="text-link" to={`/pieza/${piece.id}`}>Ver pieza <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </article>
  )
}
