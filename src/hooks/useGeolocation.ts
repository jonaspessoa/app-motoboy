import { useCallback, useEffect, useRef, useState } from 'react'
import type { Coordinates } from '../services/geoService'

export interface UserLocation extends Coordinates {
  accuracy: number
}

export function useGeolocation() {
  const [coords, setCoords] = useState<UserLocation | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const mountedRef = useRef(true)
  const requestIdRef = useRef(0)

  const request = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setLoading(false)
      setError('Geolocalização não suportada neste navegador.')
      return
    }

    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId
    setLoading(true)
    setError(null)

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (!mountedRef.current || requestId !== requestIdRef.current) {
          return
        }

        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        })
        setLoading(false)
      },
      (positionError) => {
        if (!mountedRef.current || requestId !== requestIdRef.current) {
          return
        }

        if (positionError.code === positionError.PERMISSION_DENIED) {
          setError(
            'Permissão de localização negada. Ative o acesso nas configurações do navegador.',
          )
        } else if (positionError.code === positionError.POSITION_UNAVAILABLE) {
          setError('Não foi possível determinar sua localização.')
        } else if (positionError.code === positionError.TIMEOUT) {
          setError('Tempo esgotado ao buscar sua localização.')
        } else {
          setError('Não foi possível obter sua localização.')
        }

        setLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    )
  }, [])

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    request()
  }, [request])

  return { coords, loading, error, request }
}
