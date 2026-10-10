import { createElement, useEffect, useRef, useState } from 'react'
import type { Piece } from '../types/catalog'
if (typeof navigator === 'undefined' || !/jsdom/i.test(navigator.userAgent)) {
  void import('@google/model-viewer')
}

interface ModelViewerProps {
  piece: Piece
}

export default function ModelViewer({ piece }: ModelViewerProps) {
  const [modelReady, setModelReady] = useState(false)
  const [modelFailed, setModelFailed] = useState(false)
  const viewerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    setModelReady(false)
    setModelFailed(false)
  }, [piece.id])

  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer) return
    const markReady = () => setModelReady(true)
    const markFailed = () => setModelFailed(true)
    viewer.addEventListener('load', markReady)
    viewer.addEventListener('error', markFailed)
    return () => {
      viewer.removeEventListener('load', markReady)
      viewer.removeEventListener('error', markFailed)
    }
  }, [piece.id])

  const viewerElement = createElement('model-viewer', {
    className: `model-viewer-element ${modelReady ? 'is-ready' : ''}`,
    ref: viewerRef,
    src: piece.model,
    poster: piece.poster,
    alt: `Modelo tridimensional de ${piece.name}`,
    loading: 'lazy',
    'camera-controls': '',
    'touch-action': 'pan-y',
    ar: '',
    'ar-modes': 'webxr scene-viewer quick-look',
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
        <p className="viewer-dimensions">{piece.dimensions}</p>
      </div>
    </section>
  )
}
