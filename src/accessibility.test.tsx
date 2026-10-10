import { fireEvent, render, screen } from '@testing-library/react'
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

describe('public accessibility baseline', () => {
  it('gives the home page one primary heading and named images', () => {
    renderAt('/')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    screen.getAllByRole('img').forEach((image) => expect(image).toHaveAttribute('alt'))
  })

  it('keeps the no-login request controls labelled', () => {
    renderAt('/solicitud/vasija-andina')
    const nameInput = screen.getByLabelText(/tu nombre/i)
    const contactInput = screen.getByLabelText(/teléfono o correo/i)
    expect(nameInput).toBeInTheDocument()
    expect(contactInput).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /enviar solicitud/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /enviar solicitud/i }))
    expect(nameInput).toHaveAttribute('aria-describedby', 'request-name-error')
    expect(contactInput).toHaveAttribute('aria-describedby', 'request-contact-error')
  })
})
