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
- `/pieza/vasija-andina`
- `/solicitud/vasija-andina`

## Verificación

```bash
npm test -- --run
npm run build
npm run preview -- --host 127.0.0.1
```

## Contenido

Los registros de las piezas están en `src/data/pieces.ts`. Las imágenes de referencia están en `public/media/posters/`. Los modelos GLB y las grabaciones pueden reemplazarse conservando los campos `model`, `poster` y `audios` de cada pieza.

La primera versión usa contenido de referencia y guarda solicitudes en el navegador mediante `localStorage`. La solicitud no confirma pago, reserva ni disponibilidad definitiva. Para pasar a operación real, reemplaza el adaptador de `src/services/requestService.ts` por un endpoint seguro o un canal de contacto validado.

## Publicación

El proyecto es compatible con hosts estáticos que soporten SPA fallback. `public/_redirects` cubre hosts que usan reglas Netlify y `vercel.json` cubre Vercel. Publica el contenido generado en `dist/` después de ejecutar `npm run build`. No agregues credenciales al repositorio.
