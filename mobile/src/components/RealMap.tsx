import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Polyline, UrlTile, type Region as MapRegion } from 'react-native-maps';
import { useTheme } from '../context/ThemeContext';
import { demandColor, fonts, radius } from '../theme/tokens';
import type { DemandLevel } from '../types';
import type { LatLng } from '../services/routing';

export interface MapPoint extends LatLng {
  id: string;
  title: string;
  level?: DemandLevel;
  description?: string;
}

/**
 * Mapa REAL: react-native-maps + tiles OpenStreetMap (CartoDB basemaps,
 * dark/light conforme o tema). Funciona no Expo Go. Atribuição exibida.
 */
export function RealMap({ points, userLocation, route, height = 300, onSelectPoint, initialCenter }: {
  points: MapPoint[];
  userLocation?: LatLng | null;
  route?: LatLng[];
  height?: number;
  onSelectPoint?: (point: MapPoint) => void;
  initialCenter?: LatLng;
}) {
  const { colors, resolved } = useTheme();
  const center = initialCenter ?? userLocation ?? points[0] ?? { latitude: -23.5614, longitude: -46.6559 };
  const region: MapRegion = useMemo(() => ({
    latitude: center.latitude, longitude: center.longitude,
    latitudeDelta: 0.09, longitudeDelta: 0.09,
  }), [center.latitude, center.longitude]);
  const tileUrl = resolved === 'dark'
    ? 'https://basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'
    : 'https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png';
  return (
    <View style={{ height, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.line }}>
      <MapView style={StyleSheet.absoluteFill} initialRegion={region} showsUserLocation={!!userLocation} showsMyLocationButton={false} toolbarEnabled={false}>
        <UrlTile urlTemplate={tileUrl} maximumZ={19} flipY={false} />
        {route && route.length > 1 ? (
          <Polyline coordinates={route} strokeColor={colors.radar} strokeWidth={5} />
        ) : null}
        {points.map((p) => (
          <Marker key={p.id} coordinate={p} title={p.title} description={p.description}
            pinColor={p.level ? demandColor(colors, p.level) : colors.radar}
            onPress={() => onSelectPoint?.(p)} />
        ))}
      </MapView>
      <View style={{ position: 'absolute', right: 6, bottom: 4, backgroundColor: colors.carbon, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, opacity: 0.9 }}>
        <Text style={{ fontFamily: fonts.body, fontSize: 9, color: colors.steel }}>© OpenStreetMap • © CARTO</Text>
      </View>
    </View>
  );
}
