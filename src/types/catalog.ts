export type Language = 'Quechua' | 'Español' | 'English'

export interface AudioNarration {
  language: Language
  label: string
  src?: string
  transcript: string
}

export interface Piece {
  id: string
  artisanId: string
  name: string
  shortDescription: string
  culturalDescription: string
  workshop: string
  material: string
  dimensions: string
  priceLabel: string
  availability: string
  image: string
  poster: string
  model: string
  audios: AudioNarration[]
  mapUrl: string
  isReferenceModel: boolean
}

export interface Artisan {
  id: string
  name: string
  specialty: string
  description: string
  location: string
  mapUrl: string
  pieceIds: string[]
}

export interface RemotePieceRecord {
  id: string
  codigo_artesano: string
  nombre: string
  precio: number | string
  modeloUrl: string
  portadaUrl: string
  createdAt?: string
}
