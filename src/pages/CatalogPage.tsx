import PieceCard from '../components/PieceCard'
import { useCatalogPieces } from '../hooks/useCatalogPieces'

export default function CatalogPage() {
  const { pieces } = useCatalogPieces()

  return (
    <section className="page-section container">
      <p className="eyebrow">COLECCIÓN ABIERTA</p>
      <h1>Catálogo de piezas</h1>
      <p className="page-intro">Piezas seleccionadas para mirar de cerca, conocer su historia y solicitar directamente al taller.</p>
      <div className="piece-grid catalog-grid">
        {pieces.map((piece) => <PieceCard key={piece.id} piece={piece} />)}
      </div>
    </section>
  )
}
