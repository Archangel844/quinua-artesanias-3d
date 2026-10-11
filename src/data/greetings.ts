import type { Language } from '../types/catalog'

export interface WelcomeGreeting {
  language: Language
  text: string
}

export const welcomeGreetings: WelcomeGreeting[] = [
  { language: 'Español', text: 'Bienvenidos a Quinua 3D. Descubre la cerámica que cuenta historias.' },
  { language: 'Quechua', text: 'Allin hamusqa Quinua 3D-man. Riqsiy Quinua llaqtapa allpa ruwasqanta.' },
  { language: 'English', text: 'Welcome to Quinua 3D. Discover the ceramics that carry Quinua’s stories.' },
]
