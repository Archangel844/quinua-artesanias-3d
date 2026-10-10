import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import AudioNarration from './AudioNarration'
import { pieces } from '../data/pieces'

describe('AudioNarration', () => {
  it('renders a transcript for every available language', () => {
    render(<AudioNarration audios={pieces[0].audios} />)
    pieces[0].audios.forEach((audio) => {
      fireEvent.click(screen.getByRole('tab', { name: audio.language }))
      expect(screen.getByText(audio.transcript)).toBeInTheDocument()
    })
    expect(screen.getByText(/grabación de audio pendiente/i)).toBeInTheDocument()
  })
})
