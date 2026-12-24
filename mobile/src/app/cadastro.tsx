import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Field, PrimaryButton, RadarLogo } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { colors, fonts, spacing } from '../theme/tokens';

/** Tela 07 Cadastro do Figma (PBI 49 no Azure; aqui demonstrativo). */
export default function RegisterScreen() {
  const { signIn } = useAuth();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | undefined>();

  function cadastrar() {
    if (nome.trim().length < 2) {
      setErro('Informe seu nome.');
      return;
    }
    if (!email.includes('@') || senha.length < 4) {
      setErro('Informe um e-mail válido e uma senha com pelo menos 4 caracteres.');
      return;
    }
    signIn(nome.trim(), email.trim());
    router.replace('/inicio');
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Pressable onPress={() => router.back()} accessibilityRole="button">
            <Text style={styles.back}>‹ Voltar</Text>
          </Pressable>
          <View style={styles.header}>
            <RadarLogo size={64} />
            <Text style={styles.title}>Criar conta</Text>
            <Text style={styles.subtitle}>Leva menos de um minuto.</Text>
          </View>
          <View style={styles.form}>
            <Field
              label="Nome completo"
              placeholder="Seu nome"
              value={nome}
              onChangeText={setNome}
              autoCapitalize="words"
              autoComplete="name"
            />
            <Field
              label="E-mail"
              placeholder="voce@email.com"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
            />
            <Field
              label="Senha"
              placeholder="Crie uma senha"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
              autoComplete="new-password"
            />
            {erro ? <Text style={styles.error}>{erro}</Text> : null}
            <PrimaryButton label="Criar conta e entrar" onPress={cadastrar} />
            <Text style={styles.terms}>
              Ao continuar, você concorda com os termos de uso e a política de privacidade.
            </Text>
            <Pressable onPress={() => router.push('/login')} accessibilityRole="button">
              <Text style={styles.link}>
                Já tem conta? <Text style={styles.linkStrong}>Entrar</Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.night },
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.xl },
  back: { fontFamily: fonts.bodySemi, fontSize: 15, color: colors.radar },
  header: { alignItems: 'center', gap: spacing.md, marginTop: spacing.lg },
  title: { fontFamily: fonts.display, fontSize: 28, color: colors.cloud },
  subtitle: { fontFamily: fonts.body, fontSize: 15, color: colors.steel },
  form: { gap: spacing.lg },
  error: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.pulse,
    backgroundColor: colors.redTint,
    borderRadius: 12,
    padding: 12,
  },
  terms: { fontFamily: fonts.body, fontSize: 12, lineHeight: 17, color: colors.steel, textAlign: 'center' },
  link: { fontFamily: fonts.body, fontSize: 14, color: colors.steel, textAlign: 'center' },
  linkStrong: { fontFamily: fonts.bodySemi, color: colors.radar },
});
