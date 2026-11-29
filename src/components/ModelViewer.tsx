import { createElement, useEffect, useRef, useState } from 'react'
import type { Piece } from '../types/catalog'
if (typeof navigator === 'undefined' || !/jsdom/i.test(navigator.userAgent)) {
  void import('@google/model-viewer')
}

type ARViewerElement = HTMLElement & {
  activateAR?: () => Promise<void>
  loaded?: boolean
}

interface ModelViewerProps {
  piece: Piece
}

export default function ModelViewer({ piece }: ModelViewerProps) {
  const [modelReady, setModelReady] = useState(false)
  const [modelFailed, setModelFailed] = useState(false)
  const viewerRef = useRef<ARViewerElement | null>(null)
  const [arMessage, setArMessage] = useState('')

  useEffect(() => {
    setModelReady(false)
    setModelFailed(false)
  }, [piece.id, piece.model])

  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer) return
    const markReady = () => setModelReady(true)
    const markFailed = () => setModelFailed(true)
    // With a cached GLB, model-viewer can finish before React attaches
    // listeners. Read its current state as well as listening for future events.
    if (viewer.loaded) markReady()
    viewer.addEventListener('load', markReady)
    viewer.addEventListener('error', markFailed)
    return () => {
      viewer.removeEventListener('load', markReady)
      viewer.removeEventListener('error', markFailed)
    }
  }, [piece.id, piece.model])

  const activateAR = () => {
    setArMessage('')
    const viewer = viewerRef.current
    if (!viewer?.activateAR) {
      setArMessage('Abre esta página desde un teléfono compatible con realidad aumentada.')
      return
    }
    void viewer.activateAR().catch(() => setArMessage('No se pudo iniciar la realidad aumentada en este dispositivo.'))
  }

  const viewerElement = createElement('model-viewer', {
    className: `model-viewer-element ${modelReady ? 'is-ready' : ''}`,
    ref: viewerRef,
    key: piece.model,
    src: piece.model,
    poster: piece.poster,
    alt: `Modelo tridimensional de ${piece.name}`,
    loading: 'eager',
    'camera-controls': '',
    'touch-action': 'pan-y',
    ar: '',
    'ar-modes': 'webxr scene-viewer quick-look',
    'ar-scale': 'fixed',
    'shadow-intensity': '1',
  })

  return (
    <section className="viewer-panel" aria-label={`Visor 3D de ${piece.name}`}>
      <div className="viewer-stage">
        <img className={`viewer-poster ${modelReady ? 'is-ready' : ''}`} src={piece.poster} alt={`Vista previa de ${piece.name}`} />
        {viewerElement}
        {!modelReady && !modelFailed && <p className="viewer-status">Cargando modelo 3D…</p>}
        {modelFailed && <p className="viewer-status viewer-status-error">El visor 3D no está disponible en este momento. Puedes consultar las dimensiones y la imagen de referencia.</p>}
      </div>
      <div className="viewer-footer">
        <div>
          <p className="viewer-label">Explora la pieza</p>
          <p className="viewer-note">Gira y acerca el modelo. Si tu dispositivo no admite realidad aumentada, la imagen y las dimensiones siguen disponibles.</p>
        </div>
        <div className="viewer-footer-actions">
          <button className="ar-button" type="button" onClick={activateAR}>Ver en tu mesa <span aria-hidden="true">↗</span></button>
          {arMessage && <p className="ar-message" role="status">{arMessage}</p>}
        </div>
        <p className="viewer-dimensions">{piece.dimensions}</p>
      </div>
    </section>
  )
}
