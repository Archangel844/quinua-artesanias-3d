import { Link, useParams } from 'react-router-dom'

export default function PiecePage() {
  const { pieceId } = useParams()
  return (
    <section className="page-section container">
      <Link className="back-link" to="/catalogo">← Volver al catálogo</Link>
      <p className="eyebrow">PIEZA · {pieceId}</p>
      <h1>{pieceId === 'vasija-andina' ? 'Vasija Andina' : 'Pieza en preparación'}</h1>
      <p className="page-intro">Descubre la pieza, sus dimensiones y la historia del taller que la creó.</p>
    </section>
  )
}
