import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DemandMap } from '../../components/DemandMap';
import { Card, DemandPill, PrimaryButton, SimulatedBadge } from '../../components/ui';
import { formatDistanceKm, getRegion, haversineKm, listRegions } from '../../services/demandService';
import { REFERENCE_LOCATION } from '../../services/location';
import { colors, demandColors, fonts, radius, spacing } from '../../theme/tokens';

/** Tela 11 Região do Figma: detalhe com pedidos/h, pico e distância. */
export default function RegionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const region = getRegion(id ?? '');
  const [saved, setSaved] = useState(false);

  if (!region) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Região não encontrada.</Text>
          <PrimaryButton label="Voltar ao início" onPress={() => router.replace('/inicio')} />
        </View>
      </SafeAreaView>
    );
  }

  const distance = haversineKm(REFERENCE_LOCATION, region);
  // Curva ilustrativa de movimento por horário (simulada).
  const bars = [0.25, 0.4, 0.85, 1, 0.7, 0.45, 0.6, 0.95];
  const hours = ['8h', '10h', '12h', '13h', '15h', '17h', '19h', '21h'];

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()} accessibilityRole="button">
          <Text style={styles.back}>‹ Início</Text>
        </Pressable>

        <View style={{ gap: spacing.sm }}>
          <Text style={styles.title}>{region.nome}</Text>
          <View style={styles.pills}>
            <DemandPill level={region.demandLevel} />
            <SimulatedBadge />
          </View>
          <Text style={styles.description}>{region.descricao}</Text>
        </View>

        <DemandMap regions={listRegions()} height={220} highlightId={region.id} />

        <View style={styles.metrics}>
          <Card style={styles.metric}>
            <Text style={[styles.metricValue, { color: demandColors[region.demandLevel] }]}>
              {region.pedidosPorHora}
            </Text>
            <Text style={styles.metricLabel}>Pedidos por hora</Text>
          </Card>
          <Card style={styles.metric}>
            <Text style={styles.metricValueSmall}>{region.picoHorario}</Text>
            <Text style={styles.metricLabel}>Horário de pico</Text>
          </Card>
          <Card style={styles.metric}>
            <Text style={styles.metricValue}>{formatDistanceKm(distance)}</Text>
            <Text style={styles.metricLabel}>Distância de você</Text>
          </Card>
        </View>

        <Card style={{ gap: spacing.md }}>
          <Text style={styles.sectionTitle}>Movimento por horário</Text>
          <View style={styles.chart}>
            {bars.map((value, i) => (
              <View key={hours[i]} style={styles.barCol}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: 24 + value * 76,
                      backgroundColor: value > 0.8 ? colors.radar : colors.raised,
                    },
                  ]}
                />
                <Text style={styles.barLabel}>{hours[i]}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.note}>Curva ilustrativa com dados simulados.</Text>
        </Card>

        <PrimaryButton
          label={saved ? 'Região salva ✓' : 'Ir para esta região'}
          onPress={() => setSaved(true)}
        />
        <Text style={styles.note}>
          Distância calculada a partir de uma posição de referência simulada (Sé/SP).
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  content: { padding: spacing.xl, gap: spacing.lg, paddingBottom: spacing.xxl },
  back: { fontFamily: fonts.bodySemi, fontSize: 15, color: colors.radar },
  title: { fontFamily: fonts.display, fontSize: 34, color: colors.cloud, letterSpacing: -0.5 },
  pills: { flexDirection: 'row', gap: spacing.sm },
  description: { fontFamily: fonts.body, fontSize: 15, lineHeight: 22, color: colors.steel },
  metrics: { flexDirection: 'row', gap: spacing.md },
  metric: { flex: 1, gap: 4, padding: spacing.md },
  metricValue: { fontFamily: fonts.display, fontSize: 30, color: colors.cloud },
  metricValueSmall: { fontFamily: fonts.displaySemi, fontSize: 15, lineHeight: 21, color: colors.cloud },
  metricLabel: { fontFamily: fonts.body, fontSize: 12, lineHeight: 16, color: colors.steel },
  sectionTitle: { fontFamily: fonts.displaySemi, fontSize: 17, color: colors.cloud },
  chart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 128 },
  barCol: { alignItems: 'center', gap: 6, flex: 1 },
  bar: { width: 22, borderRadius: radius.sm },
  barLabel: { fontFamily: fonts.body, fontSize: 11, color: colors.steel },
  note: { fontFamily: fonts.body, fontSize: 12, lineHeight: 17, color: colors.steel },
  empty: { flex: 1, justifyContent: 'center', padding: spacing.xl, gap: spacing.lg },
  emptyText: { fontFamily: fonts.body, fontSize: 16, color: colors.steel, textAlign: 'center' },
});
