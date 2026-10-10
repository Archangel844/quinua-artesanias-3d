import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import PieceCard from './PieceCard'
import { pieces } from '../data/pieces'

describe('PieceCard', () => {
  it('shows the piece identity, availability, and detail link', () => {
    render(
      <MemoryRouter>
        <PieceCard piece={pieces[0]} />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: pieces[0].name })).toBeInTheDocument()
    expect(screen.getByText(pieces[0].availability)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /ver pieza/i })).toHaveAttribute('href', `/pieza/${pieces[0].id}`)
  })
})
