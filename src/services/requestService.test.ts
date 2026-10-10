import { beforeEach, describe, expect, it } from 'vitest'
import { submitRequest, validateRequest } from './requestService'

const validInput = {
  pieceId: 'vasija-andina',
  name: 'Angel Chavez',
  contact: 'angel@example.com',
  quantity: 1,
  message: 'Me gustaría conocer el tiempo de entrega.',
}

describe('requestService', () => {
  beforeEach(() => localStorage.clear())

  it('rejects incomplete or unknown requests', () => {
    expect(validateRequest({ ...validInput, name: '' })).toHaveProperty('name')
    expect(validateRequest({ ...validInput, contact: '' })).toHaveProperty('contact')
    expect(validateRequest({ ...validInput, quantity: 0 })).toHaveProperty('quantity')
    expect(validateRequest({ ...validInput, pieceId: 'unknown' })).toHaveProperty('pieceId')
  })

  it('stores a valid request with a public reference code', () => {
    const record = submitRequest(validInput)
    expect(record.referenceCode).toMatch(/^Q3D-[A-Z0-9]{6}$/)
    expect(record.status).toBe('received')
    expect(JSON.parse(localStorage.getItem('quinua-3d:requests') ?? '[]')).toHaveLength(1)
  })

  it('recovers when the local request store contains invalid JSON', () => {
    localStorage.setItem('quinua-3d:requests', '{invalid')
    expect(() => submitRequest(validInput)).not.toThrow()
    expect(JSON.parse(localStorage.getItem('quinua-3d:requests') ?? '[]')).toHaveLength(1)
  })
})
