import { CircleMarker, Tooltip } from 'react-leaflet'
import type { DemandLevel, Region } from '../../types'

export const DEMAND_LEVEL_COLOR: Record<DemandLevel, string> = {
  alta: '#dc2626',
  media: '#f59e0b',
  baixa: '#10b981',
}

const DEMAND_LEVEL_RADIUS: Record<DemandLevel, number> = {
  alta: 14,
  media: 11,
  baixa: 8,
}

interface RegionLayerProps {
  regions: Region[]
  onSelect: (region: Region) => void
}

export function RegionLayer({ regions, onSelect }: RegionLayerProps) {
  return (
    <>
      {regions.map((region) => (
        <CircleMarker
          key={region.id}
          center={[region.latitude, region.longitude]}
          radius={DEMAND_LEVEL_RADIUS[region.demandLevel]}
          pathOptions={{
            color: '#ffffff',
            weight: 2,
            fillColor: DEMAND_LEVEL_COLOR[region.demandLevel],
            fillOpacity: 0.85,
          }}
          eventHandlers={{
            click: () => onSelect(region),
          }}
        >
          <Tooltip direction="top" offset={[0, -6]}>
            {region.nome}
          </Tooltip>
        </CircleMarker>
      ))}
    </>
  )
}
