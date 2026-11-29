import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { usePieceById } from '../hooks/useCatalogPieces'
import AudioNarration from '../components/AudioNarration'
import OnboardingGuide from '../components/OnboardingGuide'
import NotFoundPage from './NotFoundPage'

const ModelViewer = lazy(() => import('../components/ModelViewer'))

export default function PiecePage() {
  const { pieceId } = useParams()
  const { piece, isLoading } = usePieceById(pieceId)
  if (!piece && isLoading) {
    return (
      <section className="page-section container">
        <p className="page-intro">Cargando pieza…</p>
      </section>
    )
  }
  if (!piece) return <NotFoundPage />
  return (
    <section className="page-section container">
      <Link className="back-link" to="/catalogo">← Volver al catálogo</Link>
      <p className="eyebrow">PIEZA · {piece.workshop}</p>
      <div className="piece-detail-heading">
        <div>
          <h1>{piece.name}</h1>
          <p className="page-intro">{piece.shortDescription}</p>
        </div>
        <span className="reference-badge">{piece.isReferenceModel ? 'Modelo de referencia' : 'Pieza de artesano'}</span>
      </div>
      <div className="piece-detail-grid">
        <div>
          <Suspense fallback={<div className="viewer-loading-shell">Cargando visor 3D…</div>}>
            <ModelViewer piece={piece} />
          </Suspense>
          <OnboardingGuide storageKey="quinua-3d-viewer-guide" />
        </div>
        <div className="piece-detail-copy">
          <p>{piece.culturalDescription}</p>
          <dl className="piece-facts">
            <div><dt>Precio</dt><dd>{piece.priceLabel}</dd></div>
            <div><dt>Dimensiones</dt><dd>{piece.dimensions}</dd></div>
            <div><dt>Material</dt><dd>{piece.material}</dd></div>
            <div><dt>Taller</dt><dd>{piece.workshop}</dd></div>
            <div><dt>Disponibilidad</dt><dd>{piece.availability}</dd></div>
          </dl>
          <div className="piece-actions">
            <Link className="button button-primary" to={`/solicitud/${piece.id}`}>Solicitar esta pieza <span aria-hidden="true">↗</span></Link>
            <a className="button button-secondary" href={piece.mapUrl} target="_blank" rel="noreferrer">Ver taller en Maps <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
      <AudioNarration audios={piece.audios} />
    </section>
  )
}
