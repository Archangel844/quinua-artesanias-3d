import { Link, useLocation } from 'react-router-dom'

interface ConfirmationState {
  referenceCode?: string
  pieceName?: string
}

export default function RequestConfirmationPage() {
  const location = useLocation()
  const state = (location.state as ConfirmationState | null) ?? {}
  return (
    <section className="page-section container centered-page">
      <p className="eyebrow">SOLICITUD RECIBIDA</p>
      <h1>Gracias por tu interés.</h1>
      <p className="page-intro">{state.pieceName ? `Recibimos tu interés por ${state.pieceName}.` : 'Tu solicitud está lista para ser revisada por el taller.'}</p>
      {state.referenceCode && <p className="confirmation-code">{state.referenceCode}</p>}
      <p className="confirmation-note">Recuerda: esto no confirma un pago ni una reserva. El taller deberá responderte para coordinar disponibilidad.</p>
      <Link className="button button-secondary" to="/catalogo">Volver al catálogo</Link>
    </section>
  )
}
