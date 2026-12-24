import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DemandMap } from '../../components/DemandMap';
import { Card, Chip, DemandPill } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { formatDistanceKm, haversineKm, listRegions } from '../../services/demandService';
import { REFERENCE_LOCATION } from '../../services/location';
import { colors, fonts, radius, spacing } from '../../theme/tokens';

/** Tela 10 Início do Figma: saudação, banner, mapa e métricas. */
export default function HomeScreen() {
  const { user } = useAuth();
  const regions = listRegions();
  const top = regions[0];
  const highCount = regions.filter((r) => r.demandLevel === 'alta').length;
  const totalPedidos = regions.reduce((acc, r) => acc + r.pedidosPorHora, 0);
  const firstName = user?.nome.split(' ')[0] ?? 'motoboy';

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greetingSmall}>Bem-vindo de volta</Text>
            <Text style={styles.greeting}>Olá, {firstName}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{firstName.charAt(0).toUpperCase()}</Text>
          </View>
        </View>

        <Pressable
          onPress={() => router.push(`/regiao/${top.id}`)}
          accessibilityRole="button"
          style={styles.banner}>
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.bannerKicker}>Melhor região agora</Text>
            <Text style={styles.bannerTitle}>
              {top.nome} · {top.pedidosPorHora} pedidos/h
            </Text>
            <Text style={styles.bannerBody}>Pico {top.picoHorario} (simulado)</Text>
          </View>
          <Text style={styles.bannerArrow}>›</Text>
        </Pressable>

        <DemandMap
          regions={regions}
          height={280}
          onSelect={(region) => router.push(`/regiao/${region.id}`)}
        />

        <View style={styles.metrics}>
          <Card style={styles.metric}>
            <Text style={styles.metricValue}>{highCount}</Text>
            <Text style={styles.metricLabel}>Regiões em alta</Text>
          </Card>
          <Card style={styles.metric}>
            <Text style={styles.metricValue}>{totalPedidos}</Text>
            <Text style={styles.metricLabel}>Pedidos/h no total</Text>
          </Card>
          <Card style={styles.metric}>
            <Text style={styles.metricValue}>{regions.length}</Text>
            <Text style={styles.metricLabel}>Regiões no radar</Text>
          </Card>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Regiões por demanda</Text>
          <Chip label="Agora" active />
        </View>

        {regions.map((region) => (
          <Pressable
            key={region.id}
            onPress={() => router.push(`/regiao/${region.id}`)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.regionRow, pressed && { opacity: 0.85 }]}>
            <View style={{ flex: 1, gap: 6 }}>
              <Text style={styles.regionName}>{region.nome}</Text>
              <DemandPill level={region.demandLevel} />
            </View>
            <View style={{ alignItems: 'flex-end', gap: 4 }}>
              <Text style={styles.regionOrders}>{region.pedidosPorHora}/h</Text>
              <Text style={styles.regionDistance}>
                {formatDistanceKm(haversineKm(REFERENCE_LOCATION, region))}
              </Text>
            </View>
          </Pressable>
        ))}

        <Text style={styles.note}>
          Valores demonstrativos. Potencial estimado não é contagem real de pedidos.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  content: { padding: spacing.xl, gap: spacing.lg, paddingBottom: spacing.xxl },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greetingSmall: { fontFamily: fonts.body, fontSize: 14, color: colors.steel },
  greeting: { fontFamily: fonts.display, fontSize: 28, color: colors.cloud },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.greenTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.displaySemi, fontSize: 20, color: colors.radar },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.greenTint,
    borderWidth: 1,
    borderColor: colors.radar,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  bannerKicker: {
    fontFamily: fonts.bodySemi,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.mint,
  },
  bannerTitle: { fontFamily: fonts.displaySemi, fontSize: 19, color: colors.cloud },
  bannerBody: { fontFamily: fonts.body, fontSize: 13, color: colors.steel },
  bannerArrow: { fontFamily: fonts.display, fontSize: 32, color: colors.radar },
  metrics: { flexDirection: 'row', gap: spacing.md },
  metric: { flex: 1, gap: 4, padding: spacing.md },
  metricValue: { fontFamily: fonts.display, fontSize: 26, color: colors.cloud },
  metricLabel: { fontFamily: fonts.body, fontSize: 12, lineHeight: 16, color: colors.steel },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  sectionTitle: { fontFamily: fonts.displaySemi, fontSize: 18, color: colors.cloud },
  regionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.carbon,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  regionName: { fontFamily: fonts.displaySemi, fontSize: 17, color: colors.cloud },
  regionOrders: { fontFamily: fonts.displaySemi, fontSize: 17, color: colors.mint },
  regionDistance: { fontFamily: fonts.body, fontSize: 13, color: colors.steel },
  note: { fontFamily: fonts.body, fontSize: 12, lineHeight: 17, color: colors.steel },
});
