# 05 - Estado, API e Processamento Assíncrono

## Estado global e dados do servidor

Usar **Zustand** para estado compartilhado de interface, como tema, sidebar e notificações. Estado local de formulário e filtros que não precisam ser compartilhados permanece nos componentes ou na URL.

Usar **TanStack Query** para jogador, análise, status e histórico: consultas, cache, loading, erros, revalidação e mutações. Não duplicar esses dados nas stores Zustand. Os hooks de consulta e mutação chamam os services Axios.

### `uiStore`

Estado global previsto: `theme`, `sidebarCollapsed`, `lastVisitedDashboard` e `toastQueue`. Persistir apenas preferências não sensíveis quando necessário.

### Hooks de dados

- `useCreateAnalysis`: mutação para criar análise e obter seu identificador.
- `useAnalysisStatus`: consulta de status com polling enquanto o processamento estiver ativo.
- `useAnalysis`: consulta da análise completa, habilitada após conclusão ou no acesso direto ao dashboard.
- Hooks de jogador e histórico: consultas com chaves que incluam os parâmetros relevantes.

## Persistência local

Usar local storage apenas para dados não sensíveis:

- Tema.
- Última Riot ID pesquisada.
- Último dashboard visitado.
- Preferências de layout futuras.

Não persistir tokens, dados privados ou payloads grandes de análise sem decisão explícita.

## Tipos principais

### Riot ID

```text
RiotId
  gameName
  tagLine
  display
```

### Player

```text
Player
  id
  riotId
  avatarUrl
  region
  accountLevel
  currentRank
```

### Analysis

```text
Analysis
  id
  player
  season
  status
  createdAt
  completedAt
  metrics
  aiReport
  performance
```

### AnalysisStatus

```text
queued
collecting_data
analyzing_stats
generating_ai_report
completed
failed
expired
```

### AIReport

```text
AIReport
  summary
  strengths
  weaknesses
  mistakes
  recommendations
  trainingPlan
  priorityFocus
```

## Camada de API

### `httpClient.ts`

Responsabilidades:

- Criar instância Axios.
- Definir `baseURL`.
- Definir timeout.
- Incluir headers padrão.
- Interceptar respostas.
- Normalizar erros.

### `analysisService.ts`

Endpoints previstos:

```text
POST /analyses
GET /analyses/:analysisId
GET /analyses/:analysisId/status
POST /analyses/:analysisId/retry
```

Responsabilidades:

- Criar análise.
- Buscar análise completa.
- Buscar status.
- Solicitar retry.

### `playerService.ts`

Endpoints previstos:

```text
GET /players/:region/:gameName/:tagLine
GET /players/search
```

Responsabilidades:

- Buscar dados públicos do jogador quando necessário.
- Normalizar identidade do jogador.

### `historyService.ts`

Endpoints futuros:

```text
GET /analyses
GET /players/:playerId/analyses
```

## Fluxo assíncrono principal

```text
Usuário informa Riot ID
  -> validação local
  -> mutação useCreateAnalysis chama analysisService
  -> backend retorna analysisId e status inicial
  -> navegar para /analysis/:analysisId
  -> useAnalysisStatus consulta status com polling
  -> status completed
  -> navegar para /dashboard/:analysisId e consultar análise completa
```

## Estratégia de polling

Configurar a consulta de status no TanStack Query com intervalo inicial de 2s e backoff leve até 5s, se necessário. O intervalo deve retornar desativado em `completed`, `failed` ou `expired`; ao sair da rota, a consulta deixa de ter observadores e o polling para. Implementar timeout configurável, por exemplo 90s, e apresentar ação de retry; timeout local não implica falha da análise no backend. Cancelar requisições quando possível e respeitar o ciclo de vida da consulta.

Buscar status leve durante o processamento. Carregar a análise completa após `completed`, salvo se o contrato do backend prever dados parciais. O intervalo, timeout e comportamento em segundo plano devem ser validados com o backend.

## Tratamento global de erros

Criar um formato interno:

```text
AppError
  code
  message
  userMessage
  statusCode
  retryable
  details
```

Categorias:

- `validation_error`
- `not_found`
- `rate_limited`
- `tracker_unavailable`
- `analysis_failed`
- `network_error`
- `server_error`
- `unknown_error`

## Loading

Loading deve existir em três níveis:

- **Local:** botão, input, card.
- **Seção:** skeleton de bloco.
- **Página:** análise em processamento ou carregamento inicial de dashboard.

Evitar uma flag global única para toda a aplicação. Cada consulta ou mutação expõe seus próprios estados; ações puramente locais usam estado do componente ou da store de interface.

## Cache e revalidação

TanStack Query mantém o cache em memória. Definir chaves por recurso e parâmetros, por exemplo análise por ID e histórico por jogador e filtros. Configurar `staleTime` conforme o recurso; ao acessar o dashboard diretamente, consultar pelo ID e revalidar conforme a política de frescor. Após mutações que alterem dados existentes, invalidar as consultas afetadas. Não persistir o cache sem decisão explícita.
