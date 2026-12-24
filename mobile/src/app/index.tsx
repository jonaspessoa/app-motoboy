import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton, RadarLogo, SimulatedBadge } from '../components/ui';
import { colors, fonts, spacing } from '../theme/tokens';

/** Telas 01 Splash + 05 Boas-vindas do Figma, combinadas no protótipo. */
export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.hero}>
        <RadarLogo size={120} />
        <Text style={styles.title}>Moto Radar</Text>
        <Text style={styles.slogan}>Encontre demanda. Faça mais entregas.</Text>
        <Text style={styles.body}>
          Veja quais regiões estão movimentadas agora e escolha onde vale a pena ficar.
        </Text>
        <SimulatedBadge />
      </View>
      <View style={styles.actions}>
        <PrimaryButton label="Entrar" onPress={() => router.push('/login')} />
        <PrimaryButton
          label="Criar conta"
          variant="ghost"
          onPress={() => router.push('/cadastro')}
        />
        <Text style={styles.note}>Protótipo — dados de demanda simulados.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night, paddingHorizontal: spacing.xl },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg },
  title: { fontFamily: fonts.display, fontSize: 40, color: colors.cloud, letterSpacing: -0.5 },
  slogan: {
    fontFamily: fonts.displaySemi,
    fontSize: 18,
    color: colors.mint,
    textAlign: 'center',
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.steel,
    textAlign: 'center',
    maxWidth: 320,
  },
  actions: { gap: spacing.md, paddingBottom: spacing.xl },
  note: { fontFamily: fonts.body, fontSize: 12, color: colors.steel, textAlign: 'center' },
});
