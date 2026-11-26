# 04 - Componentes e Design System

## Direção visual

Identidade moderna inspirada em Tracker.gg, dashboards profissionais e produtos de eSports.

Características:

- Dark mode padrão.
- Alto contraste em áreas importantes.
- Cores de status claras.
- Densidade boa para leitura de dados.
- Animações suaves e funcionais.
- Bordas discretas, cards com raio moderado.
- Pouco ornamento; a energia visual vem dos dados, ranks, ícones e estados.

## Tokens de design

### Cores

Base:

- `background`: preto azulado quase neutro.
- `surface`: painel escuro.
- `surface-elevated`: painel elevado.
- `border`: linhas discretas.
- `text-primary`: branco suave.
- `text-secondary`: cinza frio.
- `text-muted`: cinza escuro.

Marca:

- `brand-primary`: vermelho Valorant.
- `brand-secondary`: ciano/azul elétrico para dados e foco.
- `brand-accent`: amarelo/âmbar para destaque pontual.

Status:

- `success`: verde para evolução positiva.
- `warning`: amarelo para atenção.
- `danger`: vermelho para queda ou erro.
- `info`: azul para contexto.

### Tipografia

- Fonte principal: sans-serif moderna, legível em dashboards.
- Pesos: 400, 500, 600, 700.
- Números de métricas podem usar fonte com boa leitura tabular.

Escala:

- `display`: títulos de páginas.
- `heading`: títulos de seções.
- `body`: textos normais.
- `caption`: labels, tooltips e metadados.
- `metric`: números grandes de cards.

### Espaçamento

Usar escala baseada em Tailwind:

- 4px para ajustes pequenos.
- 8px para agrupamentos próximos.
- 16px para espaçamento padrão.
- 24px a 32px para seções.
- 48px+ apenas em áreas hero ou respiro entre grandes blocos.

### Bordas e sombras

- Cards: raio de até 8px.
- Inputs e botões: consistentes com cards.
- Sombras discretas; preferir contraste, borda e elevação por cor.

## Componentes React

Usar componentes funcionais em arquivos `.tsx`, com props tipadas e callbacks para ações. Componentes visuais recebem dados e estados de carregamento ou erro por props; hooks e telas coordenam consultas e mutações.

## Componentes UI

### `AppButton`

Variações:

- `primary`
- `secondary`
- `ghost`
- `danger`
- `icon`

Estados:

- default.
- hover.
- focus visible.
- disabled.
- loading.

### `AppInput`

Usos:

- Riot ID.
- Filtros futuros.
- Busca no histórico.

Estados:

- normal.
- focused.
- error.
- disabled.
- loading/validating.

### `AppTooltip`

Usado para explicar métricas:

- K/D.
- KAST.
- ADR.
- ACS.
- HS%.
- Win Rate.

Deve funcionar com mouse, teclado e toque.

### `AppBadge`

Usos:

- Rank.
- Região.
- Status de análise.
- Variação positiva/negativa.

### `AppCard`

Base visual para cards individuais. Não deve ser usado para transformar seções inteiras em cartões aninhados.

### `AppSkeleton`

Usado em:

- Cards de estatísticas.
- Player header.
- Gráficos.
- Relatório IA.

### `AppEmptyState`

Usado quando uma seção futura ainda não tem dados:

- Histórico vazio.
- Sem dados de armas.
- Sem dados de companheiros.

### `AppErrorState`

Estados de erro com mensagem, detalhe técnico opcional e ação.

## Componentes de domínio

### `PlayerHeader`

Mostra identidade e contexto do jogador.

Props previstas:

- player.
- rank.
- season.
- analyzedAt.
- isLoading.

### `StatCard`

Mostra métrica principal.

Campos:

- label.
- value.
- unit.
- icon.
- description.
- trend.
- benchmark.
- status.

### `RankCard`

Mostra rank atual, evolução e contexto competitivo.

### `AIReport`

Componente principal do Coach IA.

Subcomponentes:

- `CoachMessage`.
- `StrengthsList`.
- `WeaknessesList`.
- `TrainingRecommendations`.

### `MatchHistoryChart`

Gráfico de evolução por partidas ou análises.

### `AgentPerformanceCard`

Dados:

- agente.
- partidas.
- win rate.
- K/D.
- ACS.

### `MapPerformanceCard`

Dados:

- mapa.
- partidas.
- win rate.
- ADR.
- pontos fortes/fracos.

### `WeaponPerformanceCard`

Dados:

- arma.
- uso.
- HS%.
- precisão.
- eficiência.

### `TeammateCard`

Dados:

- jogador.
- partidas juntos.
- win rate.
- sinergia.

## Ícones

Recomendação: usar uma biblioteca como `lucide-react` para ações e ícones genéricos, e assets próprios apenas para elementos específicos como ranks, agentes ou mapas.

Ícones devem ser usados em:

- Botões de ações.
- Cards de métrica.
- Status.
- Tooltips.
- Navegação.

## Animações

Animações devem ser curtas e úteis:

- Transição de rota.
- Entrada de cards no dashboard.
- Skeleton shimmer.
- Feedback de botão.
- Expansão de seções.

Evitar animações constantes que disputem atenção com os dados.

## Acessibilidade

- Contraste adequado no dark mode.
- Foco visível.
- Botões com labels claros.
- Tooltips acessíveis.
- Estados de loading anunciáveis.
- Não depender apenas de cor para indicar performance.

