import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import RequestForm from './RequestForm'
import { pieces } from '../data/pieces'

describe('RequestForm', () => {
  beforeEach(() => localStorage.clear())

  it('renders validation errors before submitting incomplete data', () => {
    render(<RequestForm piece={pieces[0]} onSubmitted={() => undefined} />)
    fireEvent.click(screen.getByRole('button', { name: /enviar solicitud/i }))
    expect(screen.getByText(/escribe tu nombre/i)).toBeInTheDocument()
    expect(screen.getByText(/indica un medio de contacto/i)).toBeInTheDocument()
  })

  it('submits once and exposes the no-payment disclaimer', () => {
    const onSubmitted = vi.fn()
    render(
      <MemoryRouter>
        <RequestForm piece={pieces[0]} onSubmitted={onSubmitted} />
      </MemoryRouter>,
    )
    fireEvent.change(screen.getByLabelText(/tu nombre/i), { target: { value: 'Angel Chavez' } })
    fireEvent.change(screen.getByLabelText(/teléfono o correo/i), { target: { value: 'angel@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: /enviar solicitud/i }))
    fireEvent.click(screen.getByRole('button', { name: /enviar solicitud/i }))
    expect(onSubmitted).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/no confirma un pago/i)).toBeInTheDocument()
  })
})
