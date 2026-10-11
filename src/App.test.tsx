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
    const greetings = screen.getByLabelText(/saludos y presentación inicial/i)
    expect(greetings).toHaveTextContent(/bienvenidos a quinua 3d/i)
    expect(greetings).toHaveTextContent(/allin hamusqa/i)
    expect(greetings).toHaveTextContent(/welcome to quinua 3d/i)
  })

  it('renders the catalogue route', () => {
    renderAt('/catalogo')
    expect(screen.getByRole('heading', { name: /catálogo de piezas/i })).toBeInTheDocument()
  })

  it('renders a piece route from its stable id', () => {
    renderAt('/pieza/vasija-andina')
    expect(screen.getByRole('heading', { level: 1, name: /vasija andina/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /ver taller en maps/i })).toHaveAttribute('href', expect.stringContaining('Quinua'))
  })

  it('renders the registered artisans route', () => {
    renderAt('/artesanos')
    expect(screen.getByRole('heading', { level: 1, name: /artesanos de quinua/i })).toBeInTheDocument()
    expect(screen.getByText(/taller familia huamán/i)).toBeInTheDocument()
  })

  it('renders a not-found state for unknown paths', () => {
    renderAt('/ruta-inexistente')
    expect(screen.getByRole('heading', { name: /página no encontrada/i })).toBeInTheDocument()
  })
})
