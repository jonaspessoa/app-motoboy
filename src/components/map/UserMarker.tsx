import { Circle, CircleMarker, Tooltip } from 'react-leaflet'
import type { UserLocation } from '../../hooks/useGeolocation'

interface UserMarkerProps {
  location: UserLocation
}

export function UserMarker({ location }: UserMarkerProps) {
  const position: [number, number] = [location.latitude, location.longitude]

  return (
    <>
      <Circle
        center={position}
        radius={location.accuracy}
        pathOptions={{
          color: '#2563eb',
          weight: 1,
          fillColor: '#3b82f6',
          fillOpacity: 0.12,
        }}
      />
      <CircleMarker
        center={position}
        radius={7}
        pathOptions={{
          color: '#ffffff',
          weight: 2,
          fillColor: '#2563eb',
          fillOpacity: 1,
        }}
      >
        <Tooltip direction="top" offset={[0, -6]}>
          Você está aqui
        </Tooltip>
      </CircleMarker>
    </>
  )
}
