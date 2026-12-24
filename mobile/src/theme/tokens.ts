/**
 * Tokens do design system Moto Radar (Figma DPp7DOXkaARozpAHasFqie).
 * Tema escuro primeiro; o tema claro do Figma entra depois reusando
 * os mesmos nomes semânticos.
 */
export const colors = {
  night: '#101715',
  carbon: '#19221f',
  raised: '#22302b',
  line: '#2a3631',
  radar: '#00c781',
  mint: '#8affc8',
  cloud: '#f1f5f3',
  steel: '#929e98',
  amber: '#f5b942',
  pulse: '#f05b62',
  greenTint: '#0e2e24',
  redTint: '#3a1d20',
  amberTint: '#3a2e14',
  onGreen: '#06130e',
} as const;

export const fonts = {
  display: 'Sora_700Bold',
  displaySemi: 'Sora_600SemiBold',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 10, md: 14, lg: 20, xl: 28, pill: 999 } as const;

export const demandColors = {
  alta: colors.pulse,
  media: colors.amber,
  baixa: colors.radar,
} as const;

export const demandTints = {
  alta: colors.redTint,
  media: colors.amberTint,
  baixa: colors.greenTint,
} as const;
