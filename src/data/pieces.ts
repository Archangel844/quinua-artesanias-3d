import type { Piece } from '../types/catalog'

const audio = (language: 'Quechua' | 'Español' | 'English', label: string, transcript: string) => ({
  language,
  label,
  src: undefined,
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
    image: '/media/posters/vasija-andina.svg',
    poster: '/media/posters/vasija-andina.svg',
    model: '/media/models/optimized/vasija-andina.glb',
    audios: [
      audio('Quechua', 'Escuchar en quechua', 'Kay mankaqa Quinua llaqtapa yuyayninta apamun.'),
      audio('Español', 'Escuchar en español', 'Esta vasija lleva consigo la memoria de Quinua.'),
      audio('English', 'Listen in English', 'This vessel carries the memory of Quinua.'),
    ],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Taller+Familia+Huam%C3%A1n%2C+Quinua%2C+Huamanga%2C+Ayacucho',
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
    image: '/media/posters/torito-de-quinua.svg',
    poster: '/media/posters/torito-de-quinua.svg',
    model: '/media/models/optimized/vasija-andina.glb',
    audios: [
      audio('Quechua', 'Escuchar en quechua', 'Quinua llaqtapi toritoqa allin kawsayta rikuchin.'),
      audio('Español', 'Escuchar en español', 'En Quinua, el torito representa una vida buena y compartida.'),
      audio('English', 'Listen in English', 'In Quinua, the little bull represents protection, abundance and shared life.'),
    ],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Taller+Cer%C3%A1mica+Rojas%2C+Quinua%2C+Huamanga%2C+Ayacucho',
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
    image: '/media/posters/iglesia-de-quinua.svg',
    poster: '/media/posters/iglesia-de-quinua.svg',
    model: '/media/models/optimized/vasija-andina.glb',
    audios: [
      audio('Quechua', 'Escuchar en quechua', 'Kay Quinua iglesiaq llaqtapa yuyayninta apamun.'),
      audio('Español', 'Escuchar en español', 'Una pequeña arquitectura para llevar contigo el paisaje de Quinua.'),
      audio('English', 'Listen in English', 'This small architecture carries the memory of Quinua’s landscape.'),
    ],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Taller+Arte+y+Tierra%2C+Quinua%2C+Huamanga%2C+Ayacucho',
    isReferenceModel: true,
  },
]

export function getPieceById(id: string) {
  return pieces.find((piece) => piece.id === id)
}

export function getFeaturedPieces() {
  return pieces.slice(0, 3)
}
