import type { IncomingMessage, ServerResponse } from 'node:http'
import Busboy from 'busboy'
import { list, put } from '@vercel/blob'

export const config = {
  api: {
    bodyParser: false,
  },
}

const CATALOG_PATH = 'catalog/pieces.json'
const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024

export interface UploadedPieceRecord {
  id: string
  codigo_artesano: string
  nombre: string
  precio: number
  modeloUrl: string
  portadaUrl: string
  createdAt: string
}

interface ParsedFile {
  filename: string
  mimeType: string
  buffer: Buffer
}

interface ParsedMultipartData {
  fields: Record<string, string>
  files: {
    modelo?: ParsedFile
    portada?: ParsedFile
  }
}

class MultipartUploadError extends Error {
  statusCode: number

  constructor(message: string, statusCode = 400) {
    super(message)
    this.statusCode = statusCode
  }
}

function setCorsHeaders(res: ServerResponse): void {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
}

function sendJson(res: ServerResponse, statusCode: number, body: unknown): void {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}

function slugify(input: string): string {
  const normalized = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return normalized || 'pieza'
}

function parsePrice(raw: string): number | null {
  const cleaned = raw.replace(/^s\/?\s*/i, '').trim()
  if (!cleaned) return null
  const normalized = cleaned.includes('.') ? cleaned : cleaned.replace(',', '.')
  const parsed = Number(normalized)
  if (!Number.isFinite(parsed) || parsed < 0) return null
  return Math.round(parsed * 100) / 100
}

function resolvePosterFormat(file: ParsedFile): { ext: string; contentType: string } | null {
  const lowerName = file.filename.toLowerCase()
  const mime = file.mimeType.toLowerCase()

  if (lowerName.endsWith('.webp') || mime === 'image/webp') {
    return { ext: '.webp', contentType: 'image/webp' }
  }
  if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg') || mime === 'image/jpeg') {
    return { ext: '.jpg', contentType: 'image/jpeg' }
  }
  if (lowerName.endsWith('.png') || mime === 'image/png') {
    return { ext: '.png', contentType: 'image/png' }
  }
  if (mime.startsWith('image/')) {
    return { ext: '.jpg', contentType: mime }
  }
  return null
}

function isValidGlbFile(file: ParsedFile): boolean {
  const lowerName = file.filename.toLowerCase()
  const mime = file.mimeType.toLowerCase()
  return lowerName.endsWith('.glb') || mime === 'model/gltf-binary'
}

async function readCatalog(token: string): Promise<UploadedPieceRecord[]> {
  const { blobs } = await list({ prefix: CATALOG_PATH, limit: 10, token })
  const catalogBlob = blobs.find((blob) => blob.pathname === CATALOG_PATH)
  if (!catalogBlob) return []

  const url = new URL(catalogBlob.url)
  url.searchParams.set('t', String(Date.now()))

  const response = await fetch(url.toString(), { cache: 'no-store' })
  if (!response.ok) return []

  const data: unknown = await response.json()
  return Array.isArray(data) ? (data as UploadedPieceRecord[]) : []
}

function parseMultipartForm(req: IncomingMessage): Promise<ParsedMultipartData> {
  return new Promise((resolve, reject) => {
    const fields: Record<string, string> = {}
    const files: ParsedMultipartData['files'] = {}
    const pendingFileReads: Promise<void>[] = []
    let settled = false

    const fail = (err: Error) => {
      if (settled) return
      settled = true
      reject(err)
    }

    const bb = Busboy({
      headers: req.headers,
      limits: {
        files: 2,
        fields: 20,
        fileSize: MAX_FILE_SIZE_BYTES,
      },
    })

    bb.on('field', (fieldname, value) => {
      fields[fieldname] = value
    })

    bb.on('file', (fieldname, fileStream, info) => {
      if (fieldname !== 'modelo' && fieldname !== 'portada') {
        fileStream.resume()
        return
      }

      const fileDone = new Promise<void>((resolveFile, rejectFile) => {
        const chunks: Buffer[] = []
        let limitExceeded = false

        fileStream.on('data', (chunk: Buffer) => {
          chunks.push(chunk)
        })

        fileStream.on('limit', () => {
          limitExceeded = true
          fileStream.resume()
          rejectFile(new MultipartUploadError('El archivo supera el tamaño máximo permitido (50 MB).', 413))
        })

        fileStream.on('error', (err) => {
          rejectFile(err)
        })

        fileStream.on('end', () => {
          if (limitExceeded) return
          files[fieldname] = {
            filename: info.filename || fieldname,
            mimeType: info.mimeType || 'application/octet-stream',
            buffer: Buffer.concat(chunks),
          }
          resolveFile()
        })
      })

      pendingFileReads.push(fileDone)
    })

    bb.on('filesLimit', () => {
      fail(new MultipartUploadError('Solo se permiten los archivos modelo y portada.', 400))
    })

    bb.on('error', (err: unknown) => {
      const message = err instanceof Error ? err.message : 'Error al procesar multipart/form-data.'
      fail(new MultipartUploadError(message, 400))
    })

    req.on('error', (err) => {
      fail(err)
    })

    bb.on('close', () => {
      void Promise.all(pendingFileReads)
        .then(() => {
          if (settled) return
          settled = true
          resolve({ fields, files })
        })
        .catch((err) => {
          fail(err instanceof Error ? err : new MultipartUploadError('Error al leer archivos subidos.', 400))
        })
    })

    req.pipe(bb)
  })
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  setCorsHeaders(res)

  if (req.method === 'OPTIONS') {
    res.statusCode = 204
    res.end()
    return
  }

  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (!token) {
    sendJson(res, 500, { error: 'BLOB_READ_WRITE_TOKEN no está configurado.' })
    return
  }

  try {
    if (req.method === 'GET') {
      const pieces = await readCatalog(token)
      sendJson(res, 200, pieces)
      return
    }

    if (req.method === 'POST') {
      const contentType = req.headers['content-type']?.toLowerCase() ?? ''
      if (!contentType.includes('multipart/form-data')) {
        sendJson(res, 400, { error: 'Se requiere Content-Type multipart/form-data.' })
        return
      }

      let parsed: ParsedMultipartData
      try {
        parsed = await parseMultipartForm(req)
      } catch (err) {
        if (err instanceof MultipartUploadError) {
          sendJson(res, err.statusCode, { error: err.message })
          return
        }
        sendJson(res, 400, { error: 'No se pudo procesar el formulario multipart.' })
        return
      }

      const codigoArtesano = (parsed.fields.codigo_artesano ?? '').trim()
      const nombre = (parsed.fields.nombre ?? '').trim()
      const precio = parsePrice(parsed.fields.precio ?? '')
      const modelo = parsed.files.modelo
      const portada = parsed.files.portada

      if (!codigoArtesano) {
        sendJson(res, 400, { error: 'El campo codigo_artesano es obligatorio.' })
        return
      }
      if (!nombre) {
        sendJson(res, 400, { error: 'El campo nombre es obligatorio.' })
        return
      }
      if (precio === null) {
        sendJson(res, 400, { error: 'El campo precio debe ser un número válido.' })
        return
      }
      if (!modelo || modelo.buffer.length === 0 || !isValidGlbFile(modelo)) {
        sendJson(res, 400, { error: 'Se requiere un archivo modelo válido en formato .glb.' })
        return
      }
      const posterFormat = portada && portada.buffer.length > 0 ? resolvePosterFormat(portada) : null
      if (!portada || !posterFormat) {
        sendJson(res, 400, { error: 'Se requiere una imagen portada válida (.jpg, .webp o .png).' })
        return
      }

      const id = `${slugify(nombre)}-${Date.now().toString(36)}`

      const [modelBlob, posterBlob] = await Promise.all([
        put(`models/${id}.glb`, modelo.buffer, {
          access: 'public',
          contentType: 'model/gltf-binary',
          addRandomSuffix: true,
          token,
        }),
        put(`posters/${id}${posterFormat.ext}`, portada.buffer, {
          access: 'public',
          contentType: posterFormat.contentType,
          addRandomSuffix: true,
          token,
        }),
      ])

      const newPiece: UploadedPieceRecord = {
        id,
        codigo_artesano: codigoArtesano,
        nombre,
        precio,
        modeloUrl: modelBlob.url,
        portadaUrl: posterBlob.url,
        createdAt: new Date().toISOString(),
      }

      const existingCatalog = await readCatalog(token)
      const updatedCatalog = [newPiece, ...existingCatalog]

      await put(CATALOG_PATH, JSON.stringify(updatedCatalog, null, 2), {
        access: 'public',
        allowOverwrite: true,
        addRandomSuffix: false,
        contentType: 'application/json; charset=utf-8',
        cacheControlMaxAge: 0,
        token,
      })

      sendJson(res, 201, newPiece)
      return
    }

    res.setHeader('Allow', 'GET, POST, OPTIONS')
    sendJson(res, 405, { error: 'Method not allowed' })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error interno del servidor.'
    sendJson(res, 500, { error: message })
  }
}
