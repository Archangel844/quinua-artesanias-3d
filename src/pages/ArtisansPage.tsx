import ArtisanCard from '../components/ArtisanCard'
import { artisans } from '../data/artisans'

export default function ArtisansPage() {
  return (
    <section className="page-section container">
      <p className="eyebrow">RED LOCAL</p>
      <h1>Artesanos de Quinua</h1>
      <p className="page-intro">Conoce los talleres registrados que dan forma a esta colección y acércate a su trabajo desde el territorio.</p>
      <div className="artisan-grid">
        {artisans.map((artisan) => <ArtisanCard key={artisan.id} artisan={artisan} />)}
      </div>
    </section>
  )
}
