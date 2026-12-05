import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import type { Region } from '../../types'
import { DemandBadge } from './DemandBadge'
import { formatDistanceKm, haversineKm } from '../../services/geoService'
import type { UserLocation } from '../../hooks/useGeolocation'

interface RegionDetailSheetProps {
  region: Region | null
  userLocation: UserLocation | null
  onClose: () => void
}

export function RegionDetailSheet({ region, userLocation, onClose }: RegionDetailSheetProps) {
  if (!region) return null

  const distanceKm = useCallback(() => {
    if (!userLocation) return null
    return haversineKm(userLocation, { latitude: region.latitude, longitude: region.longitude })
  }, [region, userLocation])

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] w-full max-w-md mx-auto">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-slate-300" />
      
      <Link to="/mapa" onClick={onClose} className="absolute top-4 left-4 z-10 p-2 bg-white rounded-full shadow-md text-slate-600">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </Link>

      <div className="rounded-t-3xl border border-slate-200 bg-white shadow-2xl p-6 mb-4">
        <div className="flex items-center justify-between gap-3 mb-2">
          <h2 className="text-xl font-bold text-slate-900">{region.nome}</h2>
          <DemandBadge level={region.demandLevel} />
        </div>

        <p className="text-sm text-slate-500 mb-4">{region.descricao}</p>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Pedidos por hora</span>
            <span className="font-semibold text-slate-900">{region.pedidosPorHora}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Horário de pico</span>
            <span className="font-semibold text-slate-900">{region.picoHorario}</span>
          </div>
          {distanceKm() !== null && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Distância de você</span>
              <span className="font-semibold text-slate-900">{formatDistanceKm(distanceKm()!)}</span>
            </div>
          )}
        </div>

        <button
          onClick={onClose}
          className="mt-6 flex w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
        >
          Ir para esta região
        </button>
      </div>
    </div>
  )
}
