import type { Piece } from '../types/catalog'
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

export function getPieceById(id: string) {
  return pieces.find((piece) => piece.id === id)
}

export function getFeaturedPieces() {
  return pieces.slice(0, 3)
}
