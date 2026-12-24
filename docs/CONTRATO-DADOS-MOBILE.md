# Contrato de dados e integrações — Moto Radar

> Documento de integração para o app mobile React Native + Expo. É uma proposta técnica de fronteiras entre a interface e os provedores de dados; não afirma que exista backend, API de demanda ou parceria com plataformas de entrega.

## 1. Princípios

- A interface não deve depender diretamente de mocks, SDKs de mapas ou respostas HTTP.
- Dados simulados devem carregar `source: "simulated"` e ser identificados como simulados em toda tela que os apresente.
- Dados reais só podem ser marcados como `source: "live"` quando vierem de uma integração operacional e verificável.
- Ausência de dados, permissão negada e falha de rede são estados distintos; não converter falhas em dados fictícios.
- Não coletar nem transmitir localização sem permissão explícita do sistema e contexto claro para o usuário.
- Chaves privadas nunca ficam no bundle do Expo. Configuração pública de mapas pode ser client-side apenas quando o provedor permitir.

## 2. Modelo de domínio sugerido

```ts
type DataSource = "simulated" | "live";

type Coordinates = {
  latitude: number;
  longitude: number;
};

type DemandLevel = "low" | "medium" | "high";

type DemandZone = {
  id: string;
  name: string;
  center: Coordinates;
  level: DemandLevel;
  ordersPerHour?: number;
  peakWindow?: { start: string; end: string };
  distanceMeters?: number;
  updatedAt: string; // ISO-8601
  source: DataSource;
};

type LocationPermission =
  | "granted"
  | "denied"
  | "undetermined"
  | "restricted";

type LocationSnapshot = {
  coordinates: Coordinates;
  accuracyMeters?: number;
  capturedAt: string; // ISO-8601
};
```

Campos de demanda são opcionais porque um provedor real pode não fornecer todos. Não inferir pedidos/hora ou horários de pico quando a fonte não os disponibilizar.

## 3. Fronteiras de serviço

A camada de apresentação deve consumir contratos equivalentes a estes (ajustar nomes à arquitetura final do projeto):

```ts
interface DemandRepository {
  listZones(input: {
    center?: Coordinates;
    radiusMeters?: number;
    at?: string;
  }): Promise<DemandZone[]>;
  getZone(id: string): Promise<DemandZone | null>;
}

interface DeviceLocationProvider {
  getPermission(): Promise<LocationPermission>;
  requestPermission(): Promise<LocationPermission>;
  getCurrentLocation(): Promise<LocationSnapshot>;
}

interface RoutingProvider {
  getRoute(input: {
    origin: Coordinates;
    destination: Coordinates;
    profile: "motorcycle" | "driving" | "cycling";
  }): Promise<RouteResult>;
}

type RouteResult = {
  geometry: Coordinates[];
  distanceMeters: number;
  durationSeconds: number;
  source: string;
};
```

O contrato de rota é independente do fornecedor. A disponibilidade de perfil de motocicleta varia por serviço; não rotular uma rota como específica para moto se o provedor só oferecer carro, bicicleta ou caminhada.

## 4. Mapas, geolocalização e rotas

- Usar um SDK compatível com React Native/Expo para renderizar mapas nativos; Leaflet/React Leaflet do MVP web não deve ser reutilizado diretamente no app nativo.
- Separar renderização do mapa, tiles/cartografia, localização do dispositivo, geocodificação e cálculo de rota. São capacidades diferentes.
- Exibir estados de carregamento, localização indisponível, permissão negada, erro do mapa e erro de rota.
- Solicitar localização em contexto (por exemplo, quando o usuário abre o mapa), explicar o motivo e oferecer alternativa manual quando possível.
- Não simular posição GPS, tráfego, distância de rota ou navegação ativa.
- Respeitar atribuição, limites de uso, cache e política de privacidade do fornecedor de tiles/rotas escolhido.

## 5. Estados de carregamento e erro

Padronizar resultados sem esconder falhas:

```ts
type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "empty" }
  | { status: "error"; code: string; message: string };
```

Códigos sugeridos: `PERMISSION_DENIED`, `LOCATION_UNAVAILABLE`, `NETWORK_ERROR`, `PROVIDER_UNAVAILABLE`, `INVALID_RESPONSE`, `RATE_LIMITED`. Mensagens técnicas devem ser registradas sem incluir coordenadas precisas ou dados pessoais desnecessários.

## 6. Critérios para substituir mocks por dados reais

1. Identificar formalmente a fonte, autorização de uso e cobertura geográfica/temporal.
2. Documentar esquema, autenticação, limites, custos, retenção e atribuição.
3. Implementar adaptador isolado atrás de `DemandRepository`.
4. Validar resposta em runtime; rejeitar coordenadas inválidas e timestamps malformados.
5. Preservar `source` e a proveniência de cada registro.
6. Testar offline, timeout, limite de requisições, resposta vazia e dados desatualizados.
7. Só então habilitar o provedor real por configuração. Não declarar integração com iFood, Keeta ou outra plataforma sem acesso oficial comprovado.

## 7. Checklist de aceite

- [ ] Nenhum dado simulado aparece rotulado como real.
- [ ] A tela diferencia vazio, carregando, erro e permissão negada.
- [ ] O app continua utilizável sem permissão de localização, dentro das funcionalidades possíveis.
- [ ] Distâncias e rotas exibidas vêm de cálculo identificado e verificável.
- [ ] Nenhuma chave privada está no código cliente ou no repositório.
- [ ] A origem e a atualização dos dados ficam visíveis ao usuário.
- [ ] Testes cobrem sucesso, falha, timeout e resposta inválida.

## 8. Decisões ainda necessárias

- Fonte autorizada de demanda real (se houver).
- Backend e autenticação, caso sejam necessários.
- Fornecedor de mapas, geocodificação e rotas, considerando suporte a motocicletas, custos e atribuição.
- Política de retenção e compartilhamento da localização.

Até essas decisões serem tomadas, manter o modo demonstrativo claramente identificado e não preencher lacunas com dados inventados.
