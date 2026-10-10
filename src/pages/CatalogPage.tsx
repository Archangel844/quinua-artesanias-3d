export default function CatalogPage() {
  return (
    <section className="page-section container">
      <p className="eyebrow">COLECCIÓN ABIERTA</p>
      <h1>Catálogo de piezas</h1>
      <p className="page-intro">Piezas seleccionadas para mirar de cerca, conocer su historia y solicitar directamente al taller.</p>
      <div className="empty-catalog" aria-label="Catálogo en preparación">
        <span aria-hidden="true">✦</span>
        <p>Estamos preparando la colección.</p>
      </div>
    </section>
  )
}
