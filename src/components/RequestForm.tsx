import { FormEvent, useState } from 'react'
import type { Piece } from '../types/catalog'
import { submitRequest, type RequestInput, type RequestRecord, validateRequest } from '../services/requestService'

interface RequestFormProps {
  piece: Piece
  onSubmitted: (record: RequestRecord) => void
}

const initialForm = (pieceId: string): RequestInput => ({ pieceId, name: '', contact: '', quantity: 1, message: '' })

export default function RequestForm({ piece, onSubmitted }: RequestFormProps) {
  const [form, setForm] = useState(() => initialForm(piece.id))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const update = (field: keyof RequestInput, value: string | number) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitted) return
    const nextErrors = validateRequest(form)
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }
    const record = submitRequest(form)
    setSubmitted(true)
    onSubmitted(record)
  }

  return (
    <form className="request-form" onSubmit={handleSubmit} noValidate>
      <div className="form-intro">
        <p className="eyebrow">SOLICITUD SIN REGISTRO</p>
        <h2>Cuéntanos qué pieza te interesa.</h2>
        <p>No necesitas crear una cuenta. El taller podrá usar estos datos para responderte.</p>
      </div>
      <div className="form-field">
        <label htmlFor="request-name">Tu nombre</label>
        <input id="request-name" value={form.name} onChange={(event) => update('name', event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'request-name-error' : undefined} />
        {errors.name && <span className="field-error" id="request-name-error">{errors.name}</span>}
      </div>
      <div className="form-field">
        <label htmlFor="request-contact">Teléfono o correo</label>
        <input id="request-contact" value={form.contact} onChange={(event) => update('contact', event.target.value)} aria-invalid={Boolean(errors.contact)} aria-describedby={errors.contact ? 'request-contact-error' : undefined} />
        {errors.contact && <span className="field-error" id="request-contact-error">{errors.contact}</span>}
      </div>
      <div className="form-field">
        <label htmlFor="request-quantity">Cantidad</label>
        <input id="request-quantity" type="number" min="1" value={form.quantity} onChange={(event) => update('quantity', Number(event.target.value))} aria-invalid={Boolean(errors.quantity)} aria-describedby={errors.quantity ? 'request-quantity-error' : undefined} />
        {errors.quantity && <span className="field-error" id="request-quantity-error">{errors.quantity}</span>}
      </div>
      <div className="form-field">
        <label htmlFor="request-message">Mensaje opcional</label>
        <textarea id="request-message" rows={4} value={form.message} onChange={(event) => update('message', event.target.value)} />
      </div>
      <p className="form-disclaimer">Esta solicitud no confirma un pago, una reserva ni la disponibilidad definitiva de la pieza.</p>
      <button className="button button-primary" type="submit" disabled={submitted}>Enviar solicitud <span aria-hidden="true">↗</span></button>
    </form>
  )
}
