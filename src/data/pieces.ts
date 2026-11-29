import type { Piece, RemotePieceRecord } from '../types/catalog'
import { artisans } from './artisans'
import { QUINUA_MAP_URL } from './locations'

const audio = (language: 'Quechua' | 'Español' | 'English', label: string, src: string, transcript: string) => ({
  language,
  label,
  src,
  transcript,
})

export const pieces: Piece[] = [
  {
    id: 'vasija-andina',
    artisanId: 'familia-huaman',
    name: 'Vasija Andina',
    shortDescription: 'Una forma cotidiana convertida en memoria familiar.',
    culturalDescription: 'La vasija reúne líneas suaves y símbolos inspirados en el paisaje de Quinua. Su forma recuerda que la cerámica acompaña la vida diaria y conserva historias entre generaciones.',
    workshop: 'Taller Familia Huamán',
    material: 'Arcilla cocida y pigmentos minerales',
    dimensions: 'Alto 18 cm · ancho 15 cm',
    priceLabel: 'Precio referencial: S/ 85',
    availability: 'Disponible para solicitar',
    image: '/media/posters/vasija-andina.webp',
    poster: '/media/posters/vasija-andina.webp',
    model: '/media/models/nuevomodelo.glb',
    audios: [
      audio('Quechua', 'Escuchar en quechua', '/media/audio/vasija-qu.mp3', 'Kay mankaqa Quinua llaqtapa yuyayninta apamun.'),
      audio('Español', 'Escuchar en español', '/media/audio/vasija-es.mp3', 'Esta vasija lleva consigo la memoria de Quinua.'),
      audio('English', 'Listen in English', '/media/audio/vasija-in.mp3', 'This vessel carries the memory of Quinua.'),
    ],
    mapUrl: QUINUA_MAP_URL,
    isReferenceModel: true,
  },
  {
    id: 'torito-de-quinua',
    artisanId: 'ceramica-rojas',
    name: 'Torito de Quinua',
    shortDescription: 'Protección, abundancia y celebración en una figura.',
    culturalDescription: 'El torito representa fuerza y compañía. En muchas casas andinas se coloca en lo alto como símbolo de cuidado, prosperidad y unión familiar.',
    workshop: 'Taller Cerámica Rojas',
    material: 'Arcilla roja modelada a mano',
    dimensions: 'Alto 14 cm · largo 19 cm',
    priceLabel: 'Precio referencial: S/ 70',
    availability: 'Consultar disponibilidad',
    image: '/media/posters/torito-de-quinua.webp',
    poster: '/media/posters/torito-de-quinua.webp',
    model: '/media/models/nuevomodelo.glb',
    audios: [
      audio('Quechua', 'Escuchar en quechua', '/media/audio/torito-qu.mp3', 'Quinua llaqtapi toritoqa allin kawsayta rikuchin.'),
      audio('Español', 'Escuchar en español', '/media/audio/torito-es.mp3', 'En Quinua, el torito representa una vida buena y compartida.'),
      audio('English', 'Listen in English', '/media/audio/torito-in.mp3', 'In Quinua, the little bull represents protection, abundance and shared life.'),
    ],
    mapUrl: QUINUA_MAP_URL,
    isReferenceModel: true,
  },
  {
    id: 'iglesia-de-quinua',
    artisanId: 'arte-y-tierra',
    name: 'Iglesia de Quinua',
    shortDescription: 'Arquitectura, barro y paisaje en una pieza emblemática.',
    culturalDescription: 'Esta pieza recrea una arquitectura reconocible del pueblo de Quinua. Su acabado conserva la huella de las manos que modelan el barro y la memoria del territorio.',
    workshop: 'Taller Arte y Tierra',
    material: 'Arcilla cocida con acabado natural',
    dimensions: 'Alto 12 cm · ancho 11 cm',
    priceLabel: 'Precio referencial: S/ 95',
    availability: 'Pieza de referencia',
    image: '/media/posters/iglesia-de-quinua.webp',
    poster: '/media/posters/iglesia-de-quinua.webp',
    model: '/media/models/nuevomodelo.glb',
    audios: [
      audio('Quechua', 'Escuchar en quechua', '/media/audio/iglesia-qu.mp3', 'Kay Quinua iglesiaq llaqtapa yuyayninta apamun.'),
      audio('Español', 'Escuchar en español', '/media/audio/iglesia-es.mp3', 'Una pequeña arquitectura para llevar contigo el paisaje de Quinua.'),
      audio('English', 'Listen in English', '/media/audio/iglesia-in.mp3', 'This small architecture carries the memory of Quinua’s landscape.'),
    ],
    mapUrl: QUINUA_MAP_URL,
    isReferenceModel: true,
  },
]

let cachedRemotePieces: Piece[] | null = null
let inflightRequest: Promise<Piece[]> | null = null

function slugifyArtisanCode(value: string): string {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return normalized || 'artesano-quinua'
}

export function formatPriceSoles(precio: number | string): string {
  if (typeof precio === 'number' && Number.isFinite(precio)) {
    const formatted = Number.isInteger(precio) ? String(precio) : precio.toFixed(2)
    return `S/ ${formatted}`
  }

  const raw = String(precio ?? '').trim()
  if (!raw) return 'Consultar precio'

  const withoutPrefix = raw.replace(/^s\/?\s*/i, '').trim()
  const numericCandidate = withoutPrefix.includes('.') ? withoutPrefix : withoutPrefix.replace(',', '.')
  const parsed = Number(numericCandidate)

  if (Number.isFinite(parsed)) {
    const formatted = Number.isInteger(parsed) ? String(parsed) : parsed.toFixed(2)
    return `S/ ${formatted}`
  }

  return /^s\//i.test(raw) ? raw : `S/ ${raw}`
}

export function mapRemotePieceToPiece(record: RemotePieceRecord): Piece {
  const rawCode = record.codigo_artesano.trim()
  const normalizedCode = rawCode.toLowerCase()
  const matchedArtisan = artisans.find(
    (artisan) => artisan.id.toLowerCase() === normalizedCode || artisan.name.toLowerCase() === normalizedCode,
  )

  const workshop = matchedArtisan ? matchedArtisan.name : rawCode
  const artisanId = matchedArtisan ? matchedArtisan.id : slugifyArtisanCode(rawCode)

  return {
    id: record.id,
    artisanId,
    name: record.nombre.trim(),
    shortDescription: `Pieza artesanal en cerámica 3D registrada por ${workshop}.`,
    culturalDescription: `Pieza artesanal compartida directamente por ${workshop} desde Quinua, Ayacucho. Explora cada detalle en 3D y visualízala en tu espacio con realidad aumentada.`,
    workshop,
    material: 'Cerámica tradicional de Quinua',
    dimensions: 'Consultar medidas con el taller',
    priceLabel: formatPriceSoles(record.precio),
    availability: 'Disponible para solicitar',
    image: record.portadaUrl,
    poster: record.portadaUrl,
    model: record.modeloUrl,
    audios: [
      {
        language: 'Quechua',
        label: 'Escuchar en quechua',
        transcript: `Kay "${record.nombre.trim()}" rurasqaqa ${workshop} makiwan Quinua llaqtapi kamasqam.`,
      },
      {
        language: 'Español',
        label: 'Escuchar en español',
        transcript: `Esta pieza "${record.nombre.trim()}" fue registrada directamente por ${workshop} en Quinua, Ayacucho.`,
      },
      {
        language: 'English',
        label: 'Listen in English',
        transcript: `This piece "${record.nombre.trim()}" was registered directly by ${workshop} in Quinua, Ayacucho.`,
      },
    ],
    mapUrl: matchedArtisan?.mapUrl ?? QUINUA_MAP_URL,
    isReferenceModel: false,
  }
}

function isRemotePieceRecord(value: unknown): value is RemotePieceRecord {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return (
    typeof record.id === 'string' &&
    record.id.trim().length > 0 &&
    typeof record.codigo_artesano === 'string' &&
    record.codigo_artesano.trim().length > 0 &&
    typeof record.nombre === 'string' &&
    record.nombre.trim().length > 0 &&
    typeof record.modeloUrl === 'string' &&
    record.modeloUrl.trim().length > 0 &&
    typeof record.portadaUrl === 'string' &&
    record.portadaUrl.trim().length > 0 &&
    (typeof record.precio === 'number' || typeof record.precio === 'string')
  )
}

export function mergePieces(remotePieces: Piece[], basePieces: Piece[] = pieces): Piece[] {
  const seen = new Set<string>()
  const combined: Piece[] = []

  for (const piece of [...remotePieces, ...basePieces]) {
    if (seen.has(piece.id)) continue
    seen.add(piece.id)
    combined.push(piece)
  }

  return combined
}

export function getCachedRemotePieces(): Piece[] | null {
  return cachedRemotePieces
}

export function resetRemotePiecesCache(): void {
  cachedRemotePieces = null
  inflightRequest = null
}

export async function fetchRemotePieces(options?: { force?: boolean }): Promise<Piece[]> {
  if (!options?.force && cachedRemotePieces !== null) {
    return cachedRemotePieces
  }
  if (!options?.force && inflightRequest) {
    return inflightRequest
  }

  const request = (async () => {
    try {
      if (typeof fetch !== 'function') {
        cachedRemotePieces = []
        return []
      }

      const response = await fetch('/api/pieces', {
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) {
        return cachedRemotePieces ?? []
      }

      const data: unknown = await response.json()
      if (!Array.isArray(data)) {
        return cachedRemotePieces ?? []
      }

      const mapped = data.filter(isRemotePieceRecord).map(mapRemotePieceToPiece)
      cachedRemotePieces = mapped
      return mapped
    } catch {
      return cachedRemotePieces ?? []
    } finally {
      inflightRequest = null
    }
  })()

  inflightRequest = request
  return request
}

export function getPieceById(id: string, catalog?: Piece[]) {
  const source = catalog ?? mergePieces(cachedRemotePieces ?? [], pieces)
  return source.find((piece) => piece.id === id)
}

export function getFeaturedPieces(catalog?: Piece[]) {
  const source = catalog ?? mergePieces(cachedRemotePieces ?? [], pieces)
  return source.slice(0, 3)
}
