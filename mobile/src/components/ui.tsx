import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { colors, demandColors, demandTints, fonts, radius, spacing } from '../theme/tokens';
import { DEMAND_LEVEL_LABEL, type DemandLevel } from '../types';

/** Logo radar: círculos concêntricos + ponto, espírito do Figma. */
export function RadarLogo({ size = 72 }: { size?: number }) {
  const ring = (scale: number, opacity: number) => ({
    position: 'absolute' as const,
    width: size * scale,
    height: size * scale,
    borderRadius: (size * scale) / 2,
    borderWidth: 2,
    borderColor: colors.radar,
    opacity,
  });
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={ring(1, 0.25)} />
      <View style={ring(0.68, 0.5)} />
      <View style={ring(0.38, 0.85)} />
      <View
        style={{
          width: size * 0.16,
          height: size * 0.16,
          borderRadius: size * 0.08,
          backgroundColor: colors.mint,
        }}
      />
      <View
        style={{
          position: 'absolute',
          right: size * 0.08,
          top: size * 0.16,
          width: size * 0.14,
          height: size * 0.14,
          borderRadius: size * 0.07,
          backgroundColor: colors.amber,
        }}
      />
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  variant = 'primary',
}: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'ghost';
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        variant === 'primary' ? styles.buttonPrimary : styles.buttonGhost,
        pressed && { opacity: 0.85 },
      ]}>
      <Text
        style={[
          styles.buttonLabel,
          { color: variant === 'primary' ? colors.onGreen : colors.cloud },
        ]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Chip({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <View style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipLabel, active && { color: colors.onGreen }]}>{label}</Text>
    </View>
  );
}

/** Pill de demanda do Figma: ponto colorido + nível. */
export function DemandPill({ level }: { level: DemandLevel }) {
  return (
    <View style={[styles.pill, { backgroundColor: demandTints[level] }]}>
      <View style={[styles.pillDot, { backgroundColor: demandColors[level] }]} />
      <Text style={[styles.pillLabel, { color: demandColors[level] }]}>
        Demanda {DEMAND_LEVEL_LABEL[level].toLowerCase()}
      </Text>
    </View>
  );
}

export function SimulatedBadge() {
  return (
    <View style={styles.simBadge}>
      <Text style={styles.simBadgeLabel}>Dados simulados</Text>
    </View>
  );
}

export function Field({
  label,
  error,
  ...props
}: { label: string; error?: string } & TextInputProps) {
  return (
    <View style={{ gap: spacing.sm }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.steel}
        style={[styles.input, error ? { borderColor: colors.pulse } : null]}
        {...props}
      />
      {error ? <Text style={styles.fieldError}>{error}</Text> : null}
    </View>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: object }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPrimary: { backgroundColor: colors.radar },
  buttonGhost: { backgroundColor: colors.carbon, borderWidth: 1, borderColor: colors.line },
  buttonLabel: { fontFamily: fonts.displaySemi, fontSize: 16 },
  chip: {
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.carbon,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipActive: { backgroundColor: colors.radar, borderColor: colors.radar },
  chipLabel: { fontFamily: fonts.bodySemi, fontSize: 13, color: colors.steel },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  pillDot: { width: 8, height: 8, borderRadius: 4 },
  pillLabel: { fontFamily: fonts.bodySemi, fontSize: 12 },
  simBadge: {
    borderRadius: radius.pill,
    backgroundColor: colors.amberTint,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  simBadgeLabel: { fontFamily: fonts.bodySemi, fontSize: 11, color: colors.amber },
  fieldLabel: { fontFamily: fonts.bodySemi, fontSize: 14, color: colors.cloud },
  input: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.raised,
    color: colors.cloud,
    fontFamily: fonts.body,
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  fieldError: { fontFamily: fonts.body, fontSize: 13, color: colors.pulse },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.carbon,
    padding: spacing.lg,
  },
});
