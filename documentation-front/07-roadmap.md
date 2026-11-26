# 07 - Roadmap de Implementação

Este roadmap transforma a SPEC em fases executáveis. Cada fase deve ser validada antes de avançar.

## Fase 0 - Preparação técnica

Objetivo: preparar o projeto para desenvolvimento real.

Tarefas:

- Preparar aplicação React com TypeScript e Vite.
- Instalar e configurar Zustand e TanStack Query, incluindo o provider de consultas.
- Instalar e configurar React Router.
- Instalar e configurar Axios.
- Instalar e configurar TailwindCSS.
- Configurar ESLint e Prettier.
- Configurar Vitest e React Testing Library.
- Remover componentes padrão do template Vite.

Entrega:

- Projeto limpo, buildando, com estrutura de pastas base.

## Fase 1 - Design System base

Objetivo: criar a fundação visual.

Tarefas:

- Definir tokens Tailwind.
- Criar layout base.
- Criar `AppButton`.
- Criar `AppInput`.
- Criar `AppCard`.
- Criar `AppBadge`.
- Criar `AppTooltip`.
- Criar `AppSkeleton`.
- Criar `AppEmptyState`.
- Criar `AppErrorState`.

Entrega:

- Biblioteca mínima de UI pronta para telas.

## Fase 2 - Home e busca

Objetivo: permitir que o usuário inicie uma análise.

Tarefas:

- Criar `HomeView`.
- Criar validação de Riot ID.
- Criar hook `useRiotId`.
- Criar service de análise com contrato inicial.
- Criar mutação `useCreateAnalysis` com TanStack Query.
- Implementar estados de loading e erro.
- Navegar para tela de processamento.

Entrega:

- Busca funcional contra backend ou mock controlado.

## Fase 3 - Processamento e polling

Objetivo: acompanhar a análise até conclusão.

Tarefas:

- Criar `AnalysisLoadingView`.
- Criar `useAnalysisStatus` com polling do TanStack Query.
- Implementar status de análise.
- Implementar timeout e retry.
- Criar skeletons da futura dashboard.
- Redirecionar para dashboard ao concluir.

Entrega:

- Fluxo assíncrono robusto.

## Fase 4 - Dashboard MVP

Objetivo: exibir relatório principal.

Tarefas:

- Criar `DashboardLayout`.
- Criar `DashboardView`.
- Criar `PlayerHeader`.
- Criar `StatCard`.
- Criar grid de estatísticas.
- Criar `AIReport`.
- Criar tratamento para dados ausentes.
- Carregar dashboard diretamente por URL.

Entrega:

- Primeira versão completa da experiência principal.

## Fase 5 - Seções analíticas

Objetivo: expandir profundidade do relatório.

Tarefas:

- Criar seção de evolução.
- Criar gráficos de histórico.
- Criar cards de agentes.
- Criar cards de mapas.
- Criar cards de armas.
- Criar cards de companheiros.
- Definir estados vazios por seção.

Entrega:

- Dashboard com estrutura profissional e expansível.

## Fase 6 - Histórico e comparação

Objetivo: permitir evolução temporal.

Tarefas:

- Criar consulta de histórico com TanStack Query e filtros adequados.
- Criar `HistoryView`.
- Listar análises anteriores.
- Comparar períodos.
- Permitir reanálise.

Entrega:

- Produto passa de relatório único para acompanhamento contínuo.

## Fase 7 - Funcionalidades futuras

Possibilidades:

- Login.
- Histórico por usuário.
- Favoritos.
- Comparação entre jogadores.
- Rankings.
- Compartilhamento público.
- Dashboard pessoal.
- Assinatura premium.

## Ordem recomendada de validação

1. Validar contratos de API com backend.
2. Validar layout e identidade visual.
3. Validar fluxo de polling.
4. Validar qualidade do relatório IA.
5. Validar responsividade.
6. Validar testes críticos.

## Riscos principais

- Backend demorar para gerar análise IA.
- Dados do Tracker.gg ficarem incompletos ou indisponíveis.
- Relatório IA ser genérico demais.
- Dashboard ficar visualmente poluído.
- Falta de tipagem causar retrabalho nos contratos.

## Mitigações

- Polling com estados claros e timeout.
- Componentes preparados para dados parciais.
- Prompt/contrato do relatório IA estruturado.
- Design system enxuto antes das telas.
- Tipos compartilhados desde a primeira integração.

