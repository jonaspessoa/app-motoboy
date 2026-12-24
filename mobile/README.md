# Moto Radar — app mobile (Expo)

Implementação React Native + Expo + TypeScript das 25 telas do Figma
(tema escuro e claro), com mapa real, localização real e rotas reais.

> **Demanda simulada.** Potencial, pedidos/hora e estabelecimentos são
> demonstrativos e rotulados na interface. Mapa (tiles padrão do OpenStreetMap, sem API key),
> localização do aparelho, rotas (OSRM) e busca de endereços (Nominatim)
> são reais. Conta e alertas são demonstrativos locais, sem backend.

## Como rodar (Expo Go)

```bash
npm install --legacy-peer-deps
npx expo start
```

Escaneie o QR code com o **Expo Go** (Android/iOS), celular e PC na mesma
rede Wi-Fi. Se a rede bloquear, use `npx expo start --tunnel`.
Verificação de tipos: `npm run typecheck`.

## O que tem

- **Entrada (01–09):** splash, onboarding 1–3, boas-vindas, login,
  cadastro, recuperar senha, permissão de localização real.
- **Principal (10–11):** início com mapa real e marcadores de regiões,
  detalhe da região com rota real até lá.
- **Estabelecimentos (12–14):** lista com busca/filtros, mapa real,
  detalhe com rota real e pontos de entrega.
- **Demanda e alertas (15–17):** rotas eficientes com distância/duração
  reais (OSRM) e busca de endereço (Nominatim), movimento por horário,
  notificações demonstrativas com leitura persistida.
- **Perfil e suporte (18–20):** preferências persistidas, tema
  claro/escuro/sistema persistido, central de ajuda, sobre e avaliação.
- **Exceções (21–25):** GPS indisponível, sem internet, carregando,
  erro de serviço, dados insuficientes (rota `estados?tipo=...`).

## Estrutura

```
src/
  app/            rotas (Expo Router): entrada, (tabs), regiao/[id],
                  estabelecimento/[id], rotas, movimento, ajuda, sobre, estados
  components/     ui.tsx (design system) e RealMap.tsx (mapa real OSM)
  context/        AuthContext (demonstrativo) e ThemeContext (persistido)
  data/           regiões, estabelecimentos e alertas demonstrativos
  hooks/          useUserLocation (posição real, sem inventar)
  services/       demandService (simulado), location, routing (OSRM/Nominatim), storage
  theme/          tokens.ts (escuro + claro, mesmos nomes do Figma)
```

## Dependências de backend (pendentes)

Demanda real, cadastro/login real, envio de recuperação de senha,
push de alertas e envio de avaliação dependem do App-Motoboy-Back.
OSRM/Nominatim públicos não exigem API key; em produção, avaliar
instância própria ou provedor comercial pelos termos de uso.
