import { Pressable, StyleSheet, Text, View } from 'react-native';
import { REFERENCE_LOCATION } from '../services/location';
import { colors, demandColors, fonts, radius } from '../theme/tokens';
import type { Region } from '../types';
import { SimulatedBadge } from './ui';

/**
 * Mapa ilustrativo do protótipo (sem SDK de mapas ainda).
 * Marcadores posicionados por lat/lng normalizados sobre uma
 * grade estilizada, como nas telas 10/13 do Figma.
 * Próximo passo: mapa real (react-native-maps / MapLibre).
 */
export function DemandMap({
  regions,
  height = 260,
  onSelect,
  highlightId,
}: {
  regions: Region[];
  height?: number;
  onSelect?: (region: Region) => void;
  highlightId?: string;
}) {
  const lats = regions.map((r) => r.latitude);
  const lons = regions.map((r) => r.longitude);
  const minLat = Math.min(...lats, REFERENCE_LOCATION.latitude);
  const maxLat = Math.max(...lats, REFERENCE_LOCATION.latitude);
  const minLon = Math.min(...lons, REFERENCE_LOCATION.longitude);
  const maxLon = Math.max(...lons, REFERENCE_LOCATION.longitude);
  const pos = (lat: number, lon: number) => ({
    left: `${8 + ((lon - minLon) / (maxLon - minLon || 1)) * 84}%` as const,
    top: `${10 + (1 - (lat - minLat) / (maxLat - minLat || 1)) * 76}%` as const,
  });

  return (
    <View style={[styles.map, { height }]}>
      {[0.2, 0.4, 0.6, 0.8].map((f) => (
        <View key={`h${f}`} style={[styles.gridH, { top: `${f * 100}%` }]} />
      ))}
      {[0.2, 0.4, 0.6, 0.8].map((f) => (
        <View key={`v${f}`} style={[styles.gridV, { left: `${f * 100}%` }]} />
      ))}
      <View style={[styles.road, { top: '62%', transform: [{ rotate: '-14deg' }] }]} />
      <View style={[styles.road, { top: '30%', transform: [{ rotate: '9deg' }] }]} />

      {regions.map((region) => {
        const size = region.demandLevel === 'alta' ? 30 : region.demandLevel === 'media' ? 24 : 18;
        const active = highlightId === region.id;
        return (
          <Pressable
            key={region.id}
            onPress={() => onSelect?.(region)}
            accessibilityRole="button"
            accessibilityLabel={`Região ${region.nome}`}
            style={[
              styles.markerWrap,
              pos(region.latitude, region.longitude),
              { marginLeft: -size / 2, marginTop: -size / 2 },
            ]}>
            <View
              style={[
                styles.markerHalo,
                {
                  width: size * 1.9,
                  height: size * 1.9,
                  borderRadius: size,
                  backgroundColor: demandColors[region.demandLevel],
                  opacity: active ? 0.35 : 0.16,
                },
              ]}
            />
            <View
              style={[
                styles.marker,
                {
                  width: size,
                  height: size,
                  borderRadius: size / 2,
                  backgroundColor: demandColors[region.demandLevel],
                  borderColor: active ? colors.cloud : colors.night,
                },
              ]}>
              <Text style={styles.markerText}>{region.pedidosPorHora}</Text>
            </View>
          </Pressable>
        );
      })}

      <View
        style={[
          styles.userDotWrap,
          pos(REFERENCE_LOCATION.latitude, REFERENCE_LOCATION.longitude),
        ]}>
        <View style={styles.userHalo} />
        <View style={styles.userDot} />
      </View>

      <View style={styles.badgePos}>
        <SimulatedBadge />
      </View>
      <View style={styles.legend}>
        {(['alta', 'media', 'baixa'] as const).map((level) => (
          <View key={level} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: demandColors[level] }]} />
            <Text style={styles.legendLabel}>
              {level === 'alta' ? 'Alta' : level === 'media' ? 'Média' : 'Baixa'}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.carbon,
    overflow: 'hidden',
  },
  gridH: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: colors.line, opacity: 0.5 },
  gridV: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: colors.line, opacity: 0.5 },
  road: {
    position: 'absolute',
    left: '-10%',
    right: '-10%',
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.raised,
  },
  markerWrap: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  markerHalo: { position: 'absolute' },
  marker: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerText: { fontFamily: fonts.bodyBold, fontSize: 9, color: colors.night },
  userDotWrap: {
    position: 'absolute',
    marginLeft: -9,
    marginTop: -9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userHalo: {
    position: 'absolute',
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.mint,
    opacity: 0.22,
  },
  userDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.mint,
    borderWidth: 2,
    borderColor: colors.night,
  },
  badgePos: { position: 'absolute', top: 12, left: 12 },
  legend: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    gap: 12,
    backgroundColor: colors.night,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendLabel: { fontFamily: fonts.bodySemi, fontSize: 11, color: colors.steel },
});
