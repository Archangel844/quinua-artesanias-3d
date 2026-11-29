import { describe, expect, it } from 'vitest'
import { getFeaturedPieces, getPieceById, pieces } from './pieces'

describe('Quinua 3D catalogue data', () => {
  it('keeps each public piece complete enough to explore', () => {
    expect(pieces.length).toBeGreaterThan(0)
    expect(pieces.length).toBeLessThanOrEqual(10)
    pieces.forEach((piece) => {
      expect(piece.id).toMatch(/^[a-z0-9-]+$/)
      expect(piece.name).toBeTruthy()
      expect(piece.dimensions).toBeTruthy()
      expect(piece.poster).toMatch(/^\/media\//)
      expect(typeof piece.isReferenceModel).toBe('boolean')
    })
  })

  it('finds a piece by its stable id and exposes featured pieces', () => {
    expect(getPieceById('vasija-andina')?.name).toBe('Vasija Andina')
    expect(getPieceById('missing-piece')).toBeUndefined()
    expect(getFeaturedPieces().length).toBeGreaterThan(0)
  })

  it('uses the same demonstration model for every catalogue example', () => {
    expect(new Set(pieces.map((piece) => piece.model))).toEqual(new Set(['/media/models/nuevomodelo.glb']))
  })

  it('uses optimized photographic thumbnails for the catalogue and viewer posters', () => {
    expect(pieces.every((piece) => piece.image.endsWith('.webp'))).toBe(true)
    expect(pieces.map((piece) => piece.poster)).toEqual(pieces.map((piece) => piece.image))
  })

  it('keeps a map link and three-language transcript for every piece', () => {
    const mapUrls = new Set(pieces.map((piece) => piece.mapUrl))
    expect(mapUrls).toEqual(new Set(['https://www.google.com/maps/search/?api=1&query=Quinua%2C+Huamanga%2C+Ayacucho%2C+Per%C3%BA']))
    pieces.forEach((piece) => {
      expect(piece.mapUrl).toContain('Quinua')
      expect(piece.audios.map((audio) => audio.language)).toEqual(['Quechua', 'Español', 'English'])
    })
  })
})
