# Quinua 3D

MVP público para explorar cerámica tradicional de Quinua mediante catálogo, visor 3D progresivo, realidad aumentada opcional, narraciones culturales y solicitudes de piezas sin registro.

## Ejecutar localmente

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

Después abre la URL que muestra Vite. Las rutas principales son:

- `/`
- `/catalogo`
- `/artesanos`
- `/pieza/vasija-andina`
- `/solicitud/vasija-andina`

## Verificación

```bash
npm test -- --run
npm run build
npm run preview -- --host 127.0.0.1
```

## Contenido

Los registros de las piezas están en `src/data/pieces.ts` y los talleres registrados en `src/data/artisans.ts`. Las fotografías optimizadas del catálogo están en `public/media/posters/` en formato WebP y la fotografía optimizada del Obelisco está en `public/media/obelisco-quinua.webp`. El visor usa `public/media/models/nuevomodelo.glb` (aprox. 190 KB) para las tres piezas. Cada pieza incluye transcripciones en quechua, español e inglés y un enlace predeterminado al distrito de Quinua, Huamanga, Ayacucho.

El visor muestra el botón `Ver en tu mesa` en dispositivos compatibles con realidad aumentada. Para probarlo desde un teléfono, publica el proyecto en HTTPS y abre el enlace desde Android Chrome/Scene Viewer o iPhone Safari/Quick Look. El enlace `127.0.0.1` solo sirve para el equipo donde corre el servidor y no puede usarse directamente desde el celular.

La primera versión usa contenido de referencia y guarda solicitudes en el navegador mediante `localStorage`. La solicitud no confirma pago, reserva ni disponibilidad definitiva. Para pasar a operación real, reemplaza el adaptador de `src/services/requestService.ts` por un endpoint seguro o un canal de contacto validado.

## Publicación

El proyecto es compatible con hosts estáticos que soporten SPA fallback. `public/_redirects` cubre hosts que usan reglas Netlify y `vercel.json` cubre Vercel. Publica el contenido generado en `dist/` después de ejecutar `npm run build`; ambos servicios entregan HTTPS para poder probar AR. No agregues credenciales al repositorio.
