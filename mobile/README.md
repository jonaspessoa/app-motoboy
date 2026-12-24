# Moto Radar — protótipo mobile (Expo)

Primeiro protótipo nativo do App Motoboy em **React Native + Expo + TypeScript**,
com Expo Router, seguindo o design system do Figma (tema escuro, Sora + Inter).

> ⚠️ **Dados simulados.** Demanda, pedidos/hora e localização são demonstrativos.
> Não há integração com iFood, Keeta ou qualquer plataforma. Potencial estimado
> não é contagem real de pedidos.

## Como rodar (Expo Go)

```bash
npm install
npx expo start
```

Escaneie o QR code com o app **Expo Go** (Android/iOS) na mesma rede Wi-Fi.
Alternativas: `npm run android`, `npm run ios` (macOS) ou `npm run web`.

Verificação de tipos: `npm run typecheck`.

## O que tem neste protótipo

- **Boas-vindas** (Figma 01/05), **Login** (06) e **Cadastro** (07) demonstrativos
- **Início** (10): saudação, banner da melhor região, mapa ilustrativo com
  marcadores de demanda simulados, métricas e lista de regiões
- **Região** (11): pedidos/hora, horário de pico, distância, gráfico ilustrativo
- **Perfil** (18): usuário, preferências e sobre
- Tab bar inferior no espírito do componente do Figma
- Tokens do design system em `src/theme/tokens.ts`

## Estrutura

```
src/
  app/            rotas (Expo Router): index, login, cadastro,
                  (tabs)/inicio, (tabs)/perfil, regiao/[id]
  components/     ui.tsx (botão, chip, pill, logo) e DemandMap.tsx
  context/        AuthContext (login demonstrativo)
  data/           mockRegions.ts (10 regiões simuladas de SP)
  services/       demandService.ts (fonte mock) e location.ts (placeholder)
  theme/          tokens.ts (cores, fontes, espaçamento, raio)
  types.ts        Region, DemandLevel, User
```

## Próximos passos

1. Onboarding (02–04), recuperar senha (08) e permissão de localização (09)
   com `expo-location` de verdade.
2. Mapa real (react-native-maps/MapLibre) no lugar do ilustrativo.
3. Estabelecimentos lista/mapa/detalhe (12–14), rotas (15), movimento por
   horário (16), notificações (17) e estados de exceção (21–25).
4. Tema claro reusando os tokens; teste de contraste ao sol (task 143).
5. API real de demanda substituindo `demandService` mock e autenticação no back.
6. Subir para o repo Azure `App-Motoboy-Front` via branch + PR (aguardando
   alinhamento develop × main com o time).
