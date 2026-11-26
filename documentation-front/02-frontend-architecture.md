# 02 - Arquitetura Frontend e Estrutura de Pastas

## Stack alvo

- **React** com componentes funcionais e hooks.
- **Vite** como bundler e dev server.
- **TypeScript** para tipagem completa.
- **Zustand** para estado global de interface.
- **TanStack Query** para dados do servidor, cache, mutações e polling.
- **Axios** para HTTP client.
- **TailwindCSS** para design system utilitário.
- **React Router** para navegação.
- **ESLint + Prettier** para padronização.
- **Vitest + React Testing Library** para testes.

## Visão de arquitetura

A aplicação deve ser organizada em camadas:

- **Views:** telas roteadas.
- **Layouts:** cascas de página e estrutura visual compartilhada.
- **Components:** componentes reutilizáveis, separados entre UI genérica e domínio.
- **Stores:** estado global de interface.
- **Services:** comunicação com backend.
- **Hooks:** lógica reutilizável e integração com TanStack Query.
- **Types:** contratos TypeScript compartilhados.
- **Utils:** funções puras e helpers sem dependência de React.

Componentes visuais não devem chamar Axios diretamente. Fluxos assíncronos passam por hooks do TanStack Query que utilizam services.

## Estrutura de pastas proposta

```text
src/
  assets/
    images/
    styles/
      main.css
      tailwind.css
    icons/

  components/
    ui/
      AppButton.tsx
      AppInput.tsx
      AppModal.tsx
      AppTooltip.tsx
      AppBadge.tsx
      AppCard.tsx
      AppSkeleton.tsx
      AppEmptyState.tsx
      AppErrorState.tsx

    cards/
      StatCard.tsx
      RankCard.tsx
      InsightCard.tsx
      TrendCard.tsx

    charts/
      MatchHistoryChart.tsx
      SeasonTrendChart.tsx
      MetricComparisonChart.tsx

    player/
      PlayerHeader.tsx
      PlayerIdentity.tsx
      PlayerRankSummary.tsx
      PlayerStatGrid.tsx

    analysis/
      AIReport.tsx
      CoachMessage.tsx
      StrengthsList.tsx
      WeaknessesList.tsx
      TrainingRecommendations.tsx

    performance/
      AgentPerformanceCard.tsx
      MapPerformanceCard.tsx
      WeaponPerformanceCard.tsx
      TeammateCard.tsx

  hooks/
    useAnalysis.ts
    useAnalysisStatus.ts
    useCreateAnalysis.ts
    useRiotId.ts
    useBreakpoint.ts

  layouts/
    DefaultLayout.tsx
    DashboardLayout.tsx
    EmptyLayout.tsx

  router/
    index.ts
    routes.ts

  services/
    httpClient.ts
    analysisService.ts
    playerService.ts
    historyService.ts

  stores/
    uiStore.ts

  types/
    api.ts
    player.ts
    analysis.ts
    metrics.ts
    history.ts
    ui.ts

  utils/
    formatters.ts
    metricThresholds.ts
    validators.ts
    errors.ts

  views/
    HomeView.tsx
    AnalysisLoadingView.tsx
    DashboardView.tsx
    HistoryView.tsx
    NotFoundView.tsx

  App.tsx
  main.tsx
```

## Responsabilidade por camada

### `views/`

Define telas roteadas. Compõe layouts, hooks, stores e componentes de domínio, sem concentrar transformações complexas.

### `layouts/`

Define estrutura visual macro:

- `DefaultLayout`: páginas públicas simples.
- `DashboardLayout`: navegação, container responsivo, áreas fixas de dashboard.
- `EmptyLayout`: telas isoladas, erros críticos ou loading full page.

### `components/ui/`

Componentes sem regra de negócio. Devem ser reutilizáveis, acessíveis e consistentes. Não conhecem Valorant, jogador ou análise.

### `components/player/`, `analysis/`, `performance/`

Componentes de domínio. Recebem dados tipados por props e recebem callbacks claros. Podem usar formatadores e componentes UI, mas não devem buscar dados diretamente.

### `stores/`

Gerenciam estado global de interface e persistência local quando necessário. Dados do servidor e estados de requisição pertencem ao TanStack Query.

### `services/`

Camada de API. Deve concentrar endpoints, payloads e adaptação inicial de resposta. Não deve manipular UI.

### `hooks/`

Reutilizam lógica React: consultas, mutações e polling com TanStack Query, validação de Riot ID e breakpoints.

### `types/`

Contratos compartilhados entre services, hooks, stores e componentes. Deve reduzir uso de `any` e explicitar estados possíveis.

### `utils/`

Funções puras, testáveis e sem dependência de React:

- Formatação de percentuais.
- Classificação de métricas.
- Validação de Riot ID.
- Normalização de erros.

## Convenções de nome

- Componentes React em `PascalCase`.
- Stores com sufixo `Store`.
- Services com sufixo `Service`.
- Hooks com prefixo `use`.
- Tipos e interfaces em `PascalCase`.
- Funções utilitárias em `camelCase`.

## Alias recomendados

Configurar alias para reduzir imports frágeis:

```text
@/components
@/views
@/stores
@/services
@/types
@/utils
@/hooks
@/assets
```

