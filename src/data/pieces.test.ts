import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  fetchRemotePieces,
  formatPriceSoles,
  getFeaturedPieces,
  getPieceById,
  mapRemotePieceToPiece,
  mergePieces,
  pieces,
  resetRemotePiecesCache,
} from './pieces'

describe('Quinua 3D catalogue data', () => {
  afterEach(() => {
    resetRemotePiecesCache()
    vi.restoreAllMocks()
  })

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

  it('formats prices in Peruvian soles cleanly', () => {
    expect(formatPriceSoles(120)).toBe('S/ 120')
    expect(formatPriceSoles(85.5)).toBe('S/ 85.50')
    expect(formatPriceSoles('S/ 95')).toBe('S/ 95')
    expect(formatPriceSoles('45,5')).toBe('S/ 45.50')
  })

  it('maps uploaded artisan pieces with poster, model, price in soles, and trilingual transcripts', () => {
    const mapped = mapRemotePieceToPiece({
      id: 'cantaro-ceremonial-1',
      codigo_artesano: 'familia-huaman',
      nombre: 'Cántaro Ceremonial',
      precio: 120,
      modeloUrl: 'https://example.public.blob.vercel-storage.com/models/cantaro.glb',
      portadaUrl: 'https://example.public.blob.vercel-storage.com/posters/cantaro.webp',
    })

    expect(mapped.id).toBe('cantaro-ceremonial-1')
    expect(mapped.workshop).toBe('Taller Familia Huamán')
    expect(mapped.priceLabel).toBe('S/ 120')
    expect(mapped.image).toBe('https://example.public.blob.vercel-storage.com/posters/cantaro.webp')
    expect(mapped.poster).toBe(mapped.image)
    expect(mapped.model).toBe('https://example.public.blob.vercel-storage.com/models/cantaro.glb')
    expect(mapped.isReferenceModel).toBe(false)
    expect(mapped.audios.map((a) => a.language)).toEqual(['Quechua', 'Español', 'English'])
  })

  it('merges remote artisan pieces with local base pieces without duplicates', () => {
    const remote = mapRemotePieceToPiece({
      id: 'nueva-pieza-1',
      codigo_artesano: 'ART-007',
      nombre: 'Retablo de Barro',
      precio: 140,
      modeloUrl: 'https://example.public.blob.vercel-storage.com/models/retablo.glb',
      portadaUrl: 'https://example.public.blob.vercel-storage.com/posters/retablo.jpg',
    })

    const combined = mergePieces([remote, pieces[0]], pieces)
    expect(combined).toHaveLength(pieces.length + 1)
    expect(combined[0].id).toBe('nueva-pieza-1')
    expect(combined[0].workshop).toBe('ART-007')
  })

  it('fetches remote pieces from /api/pieces and handles network failures gracefully', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify([
          {
            id: 'vasija-flor-1',
            codigo_artesano: 'Taller Quispe',
            nombre: 'Vasija Flor',
            precio: 65,
            modeloUrl: 'https://example.public.blob.vercel-storage.com/models/vasija-flor.glb',
            portadaUrl: 'https://example.public.blob.vercel-storage.com/posters/vasija-flor.webp',
          },
        ]),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    )

    const loaded = await fetchRemotePieces()
    expect(loaded).toHaveLength(1)
    expect(loaded[0].name).toBe('Vasija Flor')
    expect(getPieceById('vasija-flor-1')?.priceLabel).toBe('S/ 65')

    resetRemotePiecesCache()
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network unavailable'))
    const fallback = await fetchRemotePieces()
    expect(fallback).toEqual([])
  })
})
