import { Link, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import PiecePage from './pages/PiecePage'
import RequestPage from './pages/RequestPage'
import RequestConfirmationPage from './pages/RequestConfirmationPage'
import NotFoundPage from './pages/NotFoundPage'
import ArtisansPage from './pages/ArtisansPage'

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Quinua 3D, inicio">
          <span className="brand-mark" aria-hidden="true">Q</span>
          <span>QUINUA <em>3D</em></span>
        </Link>
        <nav aria-label="Navegación principal">
          <Link to="/catalogo">Catálogo</Link>
            <Link to="/artesanos">Artesanos</Link>
          <a href="#historia">Nuestra historia</a>
        </nav>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>Quinua 3D · Cerámica tradicional de Ayacucho</p>
        <p>Exploración cultural y comercio directo</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogo" element={<CatalogPage />} />
          <Route path="/artesanos" element={<ArtisansPage />} />
          <Route path="/pieza/:pieceId" element={<PiecePage />} />
          <Route path="/solicitud/:pieceId" element={<RequestPage />} />
          <Route path="/solicitud/confirmada" element={<RequestConfirmationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}
