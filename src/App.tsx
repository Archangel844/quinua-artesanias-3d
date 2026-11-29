import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import PiecePage from './pages/PiecePage'
import RequestPage from './pages/RequestPage'
import RequestConfirmationPage from './pages/RequestConfirmationPage'
import NotFoundPage from './pages/NotFoundPage'
import ArtisansPage from './pages/ArtisansPage'

function SiteHeader() {
  const location = useLocation()
  const isActive = (path: string) => location.pathname === path
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Quinua 3D, inicio">
          <span className="brand-mark" aria-hidden="true">Q</span>
          <span>QUINUA <em>3D</em></span>
        </Link>
        <nav aria-label="Navegación principal">
          <Link className={isActive('/catalogo') ? 'is-active' : undefined} to="/catalogo" aria-current={isActive('/catalogo') ? 'page' : undefined}>Catálogo</Link>
          <Link className={isActive('/artesanos') ? 'is-active' : undefined} to="/artesanos" aria-current={isActive('/artesanos') ? 'page' : undefined}>Artesanos</Link>
          <a href="/#historia">Nuestra historia</a>
        </nav>
      </div>
    </header>
  )
}

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [location.pathname, location.search])

  return null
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
      <ScrollToTop />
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
