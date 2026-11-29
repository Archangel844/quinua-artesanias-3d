import { useEffect, useState } from 'react'
import {
  fetchRemotePieces,
  getCachedRemotePieces,
  mergePieces,
  pieces as basePieces,
} from '../data/pieces'
import type { Piece } from '../types/catalog'

export function useCatalogPieces() {
  const [allPieces, setAllPieces] = useState<Piece[]>(() =>
    mergePieces(getCachedRemotePieces() ?? [], basePieces),
  )
  const [isLoading, setIsLoading] = useState(() => getCachedRemotePieces() === null)

  useEffect(() => {
    let active = true

    void fetchRemotePieces().then((remote) => {
      if (!active) return
      setAllPieces(mergePieces(remote, basePieces))
      setIsLoading(false)
    })

    return () => {
      active = false
    }
  }, [])

  return { pieces: allPieces, isLoading }
}

export function usePieceById(pieceId: string | undefined) {
  const { pieces, isLoading } = useCatalogPieces()
  const piece = pieceId ? pieces.find((item) => item.id === pieceId) : undefined
  return { piece, isLoading }
}
