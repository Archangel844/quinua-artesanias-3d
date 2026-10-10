import { getPieceById } from '../data/pieces'

export interface RequestInput {
  pieceId: string
  name: string
  contact: string
  quantity: number
  message?: string
}

export interface RequestRecord extends RequestInput {
  referenceCode: string
  createdAt: string
  status: 'received'
}

const STORAGE_KEY = 'quinua-3d:requests'

export function validateRequest(input: RequestInput): Record<string, string> {
  const errors: Record<string, string> = {}
  if (!getPieceById(input.pieceId)) errors.pieceId = 'La pieza seleccionada no está disponible.'
  if (!input.name.trim()) errors.name = 'Escribe tu nombre.'
  if (!input.contact.trim()) errors.contact = 'Indica un medio de contacto.'
  if (!Number.isInteger(input.quantity) || input.quantity < 1) errors.quantity = 'Indica una cantidad válida.'
  return errors
}

function createReferenceCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const suffix = Array.from({ length: 6 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('')
  return `Q3D-${suffix}`
}

export function submitRequest(input: RequestInput): RequestRecord {
  const errors = validateRequest(input)
  if (Object.keys(errors).length) throw new Error(Object.values(errors).join(' '))

  const record: RequestRecord = {
    ...input,
    name: input.name.trim(),
    contact: input.contact.trim(),
    message: input.message?.trim(),
    referenceCode: createReferenceCode(),
    createdAt: new Date().toISOString(),
    status: 'received',
  }
  let existing: RequestRecord[] = []
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (Array.isArray(stored)) existing = stored as RequestRecord[]
  } catch {
    existing = []
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, record]))
  return record
}
