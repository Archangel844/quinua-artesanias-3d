import type { Artisan } from '../types/catalog'

export const artisans: Artisan[] = [
  {
    id: 'familia-huaman',
    name: 'Taller Familia Huamán',
    specialty: 'Vasijas y piezas para la vida cotidiana',
    description: 'Un taller familiar que conserva formas y acabados inspirados en el paisaje de Quinua.',
    location: 'Quinua, Huamanga, Ayacucho',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Taller+Familia+Huam%C3%A1n%2C+Quinua%2C+Huamanga%2C+Ayacucho',
    pieceIds: ['vasija-andina'],
  },
  {
    id: 'ceramica-rojas',
    name: 'Taller Cerámica Rojas',
    specialty: 'Figuras simbólicas y piezas de celebración',
    description: 'Modelado a mano con arcilla roja para figuras que acompañan la memoria familiar.',
    location: 'Quinua, Huamanga, Ayacucho',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Taller+Cer%C3%A1mica+Rojas%2C+Quinua%2C+Huamanga%2C+Ayacucho',
    pieceIds: ['torito-de-quinua'],
  },
  {
    id: 'arte-y-tierra',
    name: 'Taller Arte y Tierra',
    specialty: 'Arquitectura en barro y piezas de referencia',
    description: 'Un espacio dedicado a recrear la arquitectura y las escenas que hacen reconocible a Quinua.',
    location: 'Quinua, Huamanga, Ayacucho',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Taller+Arte+y+Tierra%2C+Quinua%2C+Huamanga%2C+Ayacucho',
    pieceIds: ['iglesia-de-quinua'],
  },
]

export function getArtisanById(id: string) {
  return artisans.find((artisan) => artisan.id === id)
}
