import { useCallback, useEffect, useRef, useState } from 'react'
import { demandService } from '../services/demandService'
import type { Region } from '../types'

export function useRegions() {
  const [regions, setRegions] = useState<Region[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const mountedRef = useRef(true)
  const requestIdRef = useRef(0)

  const refresh = useCallback(async () => {
    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId
    setLoading(true)
    setError(null)

    try {
      const data = await demandService.getRegions()

      if (!mountedRef.current || requestId !== requestIdRef.current) {
        return
      }

      setRegions(data)
    } catch {
      if (!mountedRef.current || requestId !== requestIdRef.current) {
        return
      }

      setError('Não foi possível carregar as regiões de demanda.')
    } finally {
      if (mountedRef.current && requestId === requestIdRef.current) {
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  return { regions, loading, error, refresh }
}
