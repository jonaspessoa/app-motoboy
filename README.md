# APP MOTO

Aplicativo mobile-first para motoboys identificarem regiões com maior concentração de pedidos de entrega, ajudando a escolher onde trabalhar com base em dados de demanda simulados.

## Sobre o projeto

O APP MOTO é um MVP (Produto Mínimo Viável) desenvolvido para apoiar entregadores autônomos na tomada de decisão sobre onde se posicionar para receber mais pedidos. O aplicativo exibe um mapa interativo com marcadores de demanda por região, permitindo que o motoboy visualize áreas de alta, média e baixa concentração de pedidos próximo à sua localização.

**Este é um projeto demonstrativo.** Os dados de demanda são simulados e não há integração real com iFood, Keeta ou qualquer outra plataforma de entrega. A arquitetura foi preparada para receber integrações futuras por meio de uma camada de serviço isolada.

## Funcionalidades

- **Tela de login demonstrativa** — cadastro simples com nome e e-mail (armazenado localmente)
- **Dashboard com mapa interativo** — visualização de regiões com indicadores de demanda por cor
- **Localização do usuário** — marcador de posição atual com círculo de precisão do GPS
- **Regiões por nível de demanda** — marcadores coloridos (alta, média, baixa)
- **Painel de detalhes da região** — informações ao selecionar um marcador: nome, pedidos por hora, horário de pico, descrição e distância estimada
- **Menu de navegação inferior** — alternância entre Mapa e Perfil
- **Tela de perfil** — dados do usuário, opção de sair e informações sobre o aplicativo

## Stack tecnológica

- [React](https://react.dev/) — interface do usuário
- [TypeScript](https://www.typescriptlang.org/) — tipagem estática
- [Tailwind CSS](https://tailwindcss.com/) — estilização utilitária mobile-first
- [Leaflet](https://leafletjs.com/) + [React Leaflet](https://react-leaflet.js.org/) — mapas interativos
- [OpenStreetMap](https://www.openstreetmap.org/) — camada de tiles do mapa
- [React Router DOM](https://reactrouter.com/) — roteamento entre telas
- [Vite](https://vitejs.dev/) — build tool e servidor de desenvolvimento

## Estrutura de pastas

```
src/
├── main.tsx              # Ponto de entrada da aplicação
├── App.tsx               # Configuração de rotas
├── index.css             # Tailwind CSS e estilos globais
│
├── types/                # Tipos TypeScript compartilhados
│   └── index.ts
│
├── context/              # Estado global (React Context)
│   └── AuthContext.tsx   # Autenticação demonstrativa
│
├── data/                 # Dados simulados
│   └── mockRegions.ts    # Regiões de demanda fictícias
│
├── hooks/                # Hooks customizados
│   ├── useGeolocation.ts # Acesso à localização do dispositivo
│   └── useRegions.ts     # Carregamento de regiões via serviço
│
├── services/             # Camada de integração com dados
│   ├── demandService.ts  # Provedor de regiões (mock, pronto para API)
│   └── geoService.ts     # Utilitários geográficos (haversine, formatação)
│
├── components/
│   ├── layout/           # Layout comum
│   │   ├── AppShell.tsx  # Container com navegação inferior
│   │   └── BottomNav.tsx # Menu inferior fixo
│   │
│   ├── map/              # Componentes do mapa
│   │   ├── DemandMap.tsx # Mapa Leaflet com marcadores
│   │   ├── RegionLayer.tsx # Camada de regiões por demanda
│   │   └── UserMarker.tsx # Marcador de localização do usuário
│   │
│   └── ui/               # Componentes de interface reutilizáveis
│       ├── DemandBadge.tsx
│       ├── EmptyState.tsx
│       ├── LocationStatus.tsx
│       ├── RegionDetailSheet.tsx
│       └── StatCard.tsx
│
└── pages/                # Telas da aplicação
    ├── LoginPage.tsx
    ├── DashboardPage.tsx
    ├── RegionDetailPage.tsx
    └── ProfilePage.tsx
```

## Como rodar localmente

### Pré-requisitos
- Node.js 18 ou superior
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/jonaspessoa/app-motoboy.git
cd app-motoboy

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173`.

### Build para produção

```bash
npm run build
```

A saída será gerada na pasta `dist/`.

## Arquitetura de dados

O fluxo de dados segue uma camada de serviços isolada, facilitando a substituição dos dados mock por uma API real no futuro:

1. `demandService` expõe a interface `DemandProvider` com `getRegions()` e `getRegionById(id)`.
2. Atualmente, a implementação consome `mockRegions.ts` com delay simulado.
3. Para integrar com uma API real, basta criar uma nova implementação de `DemandProvider` e injetar no serviço.

## Telas

| Tela | Descrição |
|------|-----------|
| Login | Acesso demonstrativo com validação de e-mail |
| Dashboard | Mapa interativo com regiões de demanda e localização do usuário |
| Região | Detalhes de uma região selecionada no mapa |
| Perfil | Dados do usuário, logout e informações sobre o app |

## Roadmap

- [x] MVP com mapa e regiões simuladas
- [ ] Integração com API real de demanda
- [ ] Filtros por horário e tipo de entrega
- [ ] Histórico de rotas e ganhos estimados
- [ ] Notificações de zonas de alta demanda
- [ ] Suporte a múltiplas cidades

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

Desenvolvido com foco em experiência mobile para motoboys.
