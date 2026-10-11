import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ModelViewer from './ModelViewer'
import { pieces } from '../data/pieces'

describe('ModelViewer', () => {
  it('keeps dimensions and fallback information visible without AR', () => {
    render(<ModelViewer piece={pieces[0]} />)

    expect(screen.getByText(pieces[0].dimensions)).toBeInTheDocument()
    expect(screen.getByText(/si tu dispositivo no admite realidad aumentada/i)).toBeInTheDocument()
    expect(screen.getByText(/cargando modelo 3d/i)).toBeInTheDocument()
  })

  it('uses the piece poster before the model is ready', () => {
    render(<ModelViewer piece={pieces[0]} />)
    expect(screen.getAllByRole('img', { name: new RegExp(pieces[0].name, 'i') })[0]).toHaveAttribute('src', pieces[0].poster)
  })

  it('offers a visible action to place the piece on a table', () => {
    render(<ModelViewer piece={pieces[0]} />)
    expect(screen.getByRole('button', { name: /ver en tu mesa/i })).toBeInTheDocument()
  })
})
