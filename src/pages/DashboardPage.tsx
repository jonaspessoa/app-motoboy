import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useGeolocation } from '../hooks/useGeolocation'
import { useRegions } from '../hooks/useRegions'
import { DemandMap } from '../components/map/DemandMap'
import { RegionDetailSheet } from '../components/ui/RegionDetailSheet'
import { LocationStatus } from '../components/ui/LocationStatus'
import { EmptyState } from '../components/ui/EmptyState'
import type { Region } from '../types'

export default function DashboardPage() {
  const { user } = useAuth()
  const { coords, loading, error, request } = useGeolocation()
  const { regions, loading: regionsLoading, error: regionsError } = useRegions()
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null)

  if (regionsLoading) {
    return (
      <div className="flex flex-1 flex-col gap-4 px-4 py-6">
        <header className="space-y-1">
          <p className="text-sm text-slate-500">Bem-vindo de volta</p>
          <h1 className="text-2xl font-bold tracking-tight">Olá, motoboy</h1>
        </header>
        <div className="flex flex-1 items-center justify-center">
          <div className="h-8 w-8 rounded-full border-2 border-slate-200 border-t-emerald-600 animate-spin" />
        </div>
      </div>
    )
  }

  if (regionsError || regions.length === 0) {
    return (
      <div className="flex flex-1 flex-col gap-4 px-4 py-6">
        <header className="space-y-1">
          <p className="text-sm text-slate-500">Bem-vindo de volta</p>
          <h1 className="text-2xl font-bold tracking-tight">Olá, motoboy</h1>
        </header>
        <EmptyState
          title="Não foi possível carregar as regiões"
          description={regionsError || 'Nenhuma região de demanda encontrada.'}
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
              <path d="M21 12a9 9 0 0 0-9-9 9 9 0 0 0-9 9 9 9 0 0 0 9 9 9 9 0 0 0 9-9z" />
              <circle cx="12" cy="12" r="1" />
            </svg>
          }
        />
      </div>
    )
  }

  const highDemandCount = regions.filter((r) => r.demandLevel === 'alta').length

  return (
    <div className="flex flex-1 flex-col gap-4 px-4 py-6">
      <header className="space-y-1">
        <p className="text-sm text-slate-500">Bem-vindo de volta</p>
        <h1 className="text-2xl font-bold tracking-tight">Olá, {user?.nome ?? 'motoboy'}</h1>
      </header>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-xs text-slate-500">Regiões com alta demanda</p>
          <p className="text-lg font-bold text-slate-900">{highDemandCount}</p>
        </div>
        <div className="flex items-end gap-1">
          <p className="text-xs text-slate-500">Total de regiões</p>
          <p className="text-lg font-bold text-slate-900">{regions.length}</p>
        </div>
      </div>

      <div className="flex-1 relative min-h-[300px]">
        <DemandMap
          regions={regions}
          userLocation={coords ?? null}
          onSelectRegion={setSelectedRegion}
        />

        <div className="absolute top-4 left-4 right-4 flex justify-between">
          <LocationStatus
            loading={loading}
            error={error ?? null}
            location={coords ?? null}
            onRetry={request}
          />
          <button
            onClick={request}
            className="p-2.5 bg-white rounded-lg shadow-md text-slate-600 transition-colors hover:bg-slate-50"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
      </div>

      <RegionDetailSheet
        region={selectedRegion}
        userLocation={coords ?? null}
        onClose={() => setSelectedRegion(null)}
      />
    </div>
  )
}
