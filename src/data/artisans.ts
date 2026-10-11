import type { Artisan } from '../types/catalog'
import { QUINUA_LOCATION_LABEL, QUINUA_MAP_URL } from './locations'

export const artisans: Artisan[] = [
  {
    id: 'familia-huaman',
    name: 'Taller Familia Huamán',
    specialty: 'Vasijas y piezas para la vida cotidiana',
    description: 'Un taller familiar que conserva formas y acabados inspirados en el paisaje de Quinua.',
    location: QUINUA_LOCATION_LABEL,
    mapUrl: QUINUA_MAP_URL,
    pieceIds: ['vasija-andina'],
  },
  {
    id: 'ceramica-rojas',
    name: 'Taller Cerámica Rojas',
    specialty: 'Figuras simbólicas y piezas de celebración',
    description: 'Modelado a mano con arcilla roja para figuras que acompañan la memoria familiar.',
    location: QUINUA_LOCATION_LABEL,
    mapUrl: QUINUA_MAP_URL,
    pieceIds: ['torito-de-quinua'],
  },
  {
    id: 'arte-y-tierra',
    name: 'Taller Arte y Tierra',
    specialty: 'Arquitectura en barro y piezas de referencia',
    description: 'Un espacio dedicado a recrear la arquitectura y las escenas que hacen reconocible a Quinua.',
    location: QUINUA_LOCATION_LABEL,
    mapUrl: QUINUA_MAP_URL,
    pieceIds: ['iglesia-de-quinua'],
  },
]

export function getArtisanById(id: string) {
  return artisans.find((artisan) => artisan.id === id)
}
