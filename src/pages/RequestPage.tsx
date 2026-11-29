import { Link, useNavigate, useParams } from 'react-router-dom'
import RequestForm from '../components/RequestForm'
import { usePieceById } from '../hooks/useCatalogPieces'
import type { RequestRecord } from '../services/requestService'
import NotFoundPage from './NotFoundPage'

export default function RequestPage() {
  const { pieceId } = useParams()
  const navigate = useNavigate()
  const { piece, isLoading } = usePieceById(pieceId)
  if (!piece && isLoading) {
    return (
      <section className="page-section container">
        <p className="page-intro">Cargando pieza…</p>
      </section>
    )
  }
  if (!piece) return <NotFoundPage />

  const handleSubmitted = (record: RequestRecord) => {
    navigate('/solicitud/confirmada', { state: { referenceCode: record.referenceCode, pieceName: piece.name } })
  }

  return (
    <section className="page-section container">
      <Link className="back-link" to={`/pieza/${pieceId}`}>← Volver a la pieza</Link>
      <p className="eyebrow">SOLICITUD SIN REGISTRO</p>
      <h1>Solicita esta pieza</h1>
      <p className="page-intro">{piece.name} · {piece.priceLabel}</p>
      <RequestForm piece={piece} onSubmitted={handleSubmitted} />
    </section>
  )
}
