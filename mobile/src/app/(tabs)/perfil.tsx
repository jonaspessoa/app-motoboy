import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Chip, PrimaryButton, SimulatedBadge } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { colors, fonts, spacing } from '../../theme/tokens';

/** Tela 18 Perfil e preferências do Figma (versão protótipo). */
export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const nome = user?.nome ?? 'Motoboy';
  const email = user?.email ?? 'sem login';

  function sair() {
    signOut();
    router.replace('/');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Perfil</Text>

        <Card style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{nome.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={styles.userName}>{nome}</Text>
            <Text style={styles.userEmail}>{email}</Text>
            <SimulatedBadge />
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Preferências</Text>
        <Card style={{ gap: spacing.lg }}>
          <Row label="Tema" value={<Chip label="Escuro" active />} />
          <Row label="Alertas de demanda" value={<Chip label="Em breve" />} />
          <Row label="Localização" value={<Chip label="Simulada" />} />
          <Row label="Região favorita" value={<Text style={styles.rowValue}>Sé</Text>} />
        </Card>

        <Text style={styles.sectionTitle}>Sobre</Text>
        <Card style={{ gap: spacing.sm }}>
          <Text style={styles.aboutTitle}>Moto Radar</Text>
          <Text style={styles.aboutBody}>
            Inteligência geográfica de demanda para motoboys. Este é um protótipo: os dados
            exibidos são simulados e não vêm de plataformas de entrega.
          </Text>
          <Text style={styles.version}>Versão 0.1.0 · protótipo Expo</Text>
        </Card>

        <PrimaryButton label="Sair" variant="ghost" onPress={sair} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      {value}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  content: { padding: spacing.xl, gap: spacing.lg, paddingBottom: spacing.xxl },
  title: { fontFamily: fonts.display, fontSize: 28, color: colors.cloud },
  userCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.greenTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.display, fontSize: 28, color: colors.radar },
  userName: { fontFamily: fonts.displaySemi, fontSize: 20, color: colors.cloud },
  userEmail: { fontFamily: fonts.body, fontSize: 14, color: colors.steel },
  sectionTitle: { fontFamily: fonts.displaySemi, fontSize: 18, color: colors.cloud },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowLabel: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.cloud },
  rowValue: { fontFamily: fonts.bodySemi, fontSize: 14, color: colors.mint },
  aboutTitle: { fontFamily: fonts.displaySemi, fontSize: 17, color: colors.cloud },
  aboutBody: { fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: colors.steel },
  version: { fontFamily: fonts.body, fontSize: 12, color: colors.steel },
});
