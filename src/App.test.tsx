import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('public route shell', () => {
  it('renders the home page and exploration action', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: /cerámica que cuenta historias/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /explorar piezas/i })).toHaveAttribute('href', '/catalogo')
  })

  it('renders the catalogue route', () => {
    renderAt('/catalogo')
    expect(screen.getByRole('heading', { name: /catálogo de piezas/i })).toBeInTheDocument()
  })

  it('renders a piece route from its stable id', () => {
    renderAt('/pieza/vasija-andina')
    expect(screen.getByRole('heading', { level: 1, name: /vasija andina/i })).toBeInTheDocument()
  })

  it('renders a not-found state for unknown paths', () => {
    renderAt('/ruta-inexistente')
    expect(screen.getByRole('heading', { name: /página no encontrada/i })).toBeInTheDocument()
  })
})
