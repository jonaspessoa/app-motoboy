import { useEffect, useMemo } from 'react'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import type { UserLocation } from '../../hooks/useGeolocation'
import type { Region } from '../../types'
import { RegionLayer } from './RegionLayer'
import { UserMarker } from './UserMarker'

const DEFAULT_CENTER: [number, number] = [-23.5505, -46.6333]
const DEFAULT_ZOOM = 13

interface RecenterMapProps {
  center: [number, number]
}

function RecenterMap({ center }: RecenterMapProps) {
  const map = useMap()

  useEffect(() => {
    map.setView(center, Math.max(map.getZoom(), 14))
  }, [center, map])

  return null
}

interface DemandMapProps {
  regions: Region[]
  userLocation: UserLocation | null
  onSelectRegion: (region: Region) => void
}

export function DemandMap({
  regions,
  userLocation,
  onSelectRegion,
}: DemandMapProps) {
  const center = useMemo<[number, number]>(() => {
    if (!userLocation) {
      return DEFAULT_CENTER
    }

    return [userLocation.latitude, userLocation.longitude]
  }, [userLocation])

  return (
    <MapContainer
      center={center}
      zoom={DEFAULT_ZOOM}
      className="h-full w-full"
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <RecenterMap center={center} />
      <RegionLayer regions={regions} onSelect={onSelectRegion} />
      {userLocation ? <UserMarker location={userLocation} /> : null}
    </MapContainer>
  )
}
