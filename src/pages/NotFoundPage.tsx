import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="page-section container centered-page">
      <p className="eyebrow">404</p>
      <h1>Página no encontrada</h1>
      <p className="page-intro">La ruta que buscas no existe o cambió de lugar.</p>
      <Link className="button button-secondary" to="/">Volver al inicio</Link>
    </section>
  )
}
