import { Link, useParams } from 'react-router-dom'

export default function RequestPage() {
  const { pieceId } = useParams()
  return (
    <section className="page-section container">
      <Link className="back-link" to={`/pieza/${pieceId}`}>← Volver a la pieza</Link>
      <p className="eyebrow">SOLICITUD SIN REGISTRO</p>
      <h1>Solicita esta pieza</h1>
      <p className="page-intro">En la siguiente etapa podrás dejar tus datos de contacto al taller.</p>
    </section>
  )
}
