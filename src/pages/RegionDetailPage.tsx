import { useParams } from 'react-router-dom'
import { useRegions } from '../hooks/useRegions'
import { DemandBadge } from '../components/ui/DemandBadge'
import { formatDistanceKm, haversineKm } from '../services/geoService'
import type { Region } from '../types'

interface RegionDetailPageProps {
  region: Region | null
  userLocation: { latitude: number; longitude: number } | null
}

function RegionDetailContent({ region, userLocation }: RegionDetailPageProps) {
  if (!region) {
    return (
      <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <p className="text-sm text-slate-500">Região não encontrada.</p>
      </div>
    )
  }

  const distanceKm = userLocation
    ? haversineKm(userLocation, { latitude: region.latitude, longitude: region.longitude })
    : null

  return (
    <div className="flex flex-1 flex-col gap-4 px-4 py-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">{region.nome}</h1>
        <p className="text-sm text-slate-500">Detalhes da região selecionada</p>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3 mb-4">
          <DemandBadge level={region.demandLevel} />
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
            {region.pedidosPorHora} pedidos/h
          </span>
        </div>

        <p className="text-sm text-slate-600 mb-4">{region.descricao}</p>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Horário de pico</p>
            <p className="text-lg font-semibold text-slate-900">{region.picoHorario}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Distância de você</p>
            <p className="text-lg font-semibold text-slate-900">
              {distanceKm !== null ? formatDistanceKm(distanceKm) : '—'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1" />
    </div>
  )
}

export default function RegionDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { regions } = useRegions()

  const region = regions.find((r) => r.id === id) ?? null

  return (
    <div className="flex flex-1 flex-col">
      <RegionDetailContent
        region={region}
        userLocation={null}
      />
    </div>
  )
}
