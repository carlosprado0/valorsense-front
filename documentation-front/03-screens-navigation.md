# 03 - Telas, Navegação e Fluxos

## Rotas propostas

```text
/                         Home / busca de jogador
/analysis/:analysisId      Loading e acompanhamento de status
/dashboard/:analysisId     Dashboard do relatório concluído
/history                   Histórico futuro
/404                       Página não encontrada
```

Rotas futuras:

```text
/players/:riotId
/compare
/rankings
/favorites
/account
/billing
/share/:publicReportId
```

## Tela 1: Home

Objetivo: converter rapidamente a intenção do usuário em uma análise.

Conteúdo:

- Logo `Valorant AI Coach`.
- Headline curta: análise de performance com IA.
- Descrição curta do benefício.
- Campo de Riot ID com placeholder `youngprado#demon`.
- CTA `Analisar meu desempenho`.
- Estado de validação inline.
- Área secundária com amostras de insights que o usuário receberá.

Comportamentos:

- Validar presença de `#`.
- Separar `gameName` e `tagLine`.
- Desabilitar CTA durante envio.
- Mostrar erro claro se o backend rejeitar.
- Ao criar análise, navegar para `/analysis/:analysisId`.

## Tela 2: AnalysisLoadingView

Objetivo: acompanhar processamento sem deixar o usuário preso em uma tela genérica.

Conteúdo:

- Identificação do jogador pesquisado.
- Stepper ou timeline de etapas.
- Skeletons de cards que aparecerão no dashboard.
- Mensagem atual de processamento.
- Ação discreta para cancelar/voltar.

Estados:

- `queued`: análise criada, aguardando processamento.
- `collecting_data`: backend buscando dados.
- `analyzing_stats`: backend calculando métricas.
- `generating_ai_report`: IA gerando relatório.
- `completed`: redirecionar para dashboard.
- `failed`: mostrar erro e ações.
- `expired`: análise demorou demais ou status não está mais disponível.

## Tela 3: DashboardView

Objetivo: entregar a análise principal de forma densa, clara e acionável.

Estrutura recomendada:

1. Cabeçalho do jogador.
2. Grid de estatísticas principais.
3. Seção `Seu Coach IA`.
4. Evolução do jogador.
5. Desempenho por agentes.
6. Desempenho por mapas.
7. Desempenho por armas.
8. Companheiros de equipe.

### Cabeçalho do jogador

Dados:

- Avatar.
- Riot ID.
- Região.
- Nível da conta.
- Rank atual.
- Temporada analisada.
- Data da análise.

Comportamentos:

- Botão para nova análise do mesmo jogador.
- Botão futuro de favoritar.
- Botão futuro de compartilhar.

### Estatísticas principais

Cards:

- K/D.
- HS%.
- KAST.
- ADR.
- ACS.
- Win Rate.
- Partidas jogadas.
- Vitórias e derrotas.

Cada card deve conter:

- Valor principal.
- Ícone.
- Label.
- Tooltip de explicação.
- Indicador visual de performance.
- Comparação percentual quando disponível.

### Seu Coach IA

Seção de maior destaque após o resumo estatístico.

Blocos:

- Resumo executivo.
- Pontos fortes.
- Pontos fracos.
- Erros identificados.
- Recomendações de treino.
- Próximas prioridades.

A UI pode simular conversa, mas deve preservar leitura rápida. Uma boa direção é combinar uma mensagem principal do coach com cards estruturados abaixo.

### Evolução

Preparar componentes para:

- Evolução por temporada.
- Histórico de análises anteriores.
- Comparação entre períodos.

MVP pode exibir estado vazio caso a API ainda não forneça histórico.

### Desempenho detalhado

Preparar seções para:

- Agentes.
- Mapas.
- Armas.
- Companheiros de equipe.

Cada seção deve aceitar dados ausentes sem quebrar o layout.

## Tela 4: HistoryView

Futura tela para análises anteriores.

Conteúdo previsto:

- Lista de análises.
- Filtros por jogador, data e rank.
- Comparação entre análises.
- CTA para reanalisar.

No MVP, esta rota pode ficar fora da navegação principal ou exibir estado vazio.

## Fluxo principal

```text
Home
  -> validar Riot ID
  -> criar análise no backend
  -> AnalysisLoadingView
  -> polling de status
  -> DashboardView
```

## Fluxos alternativos

### Riot ID inválida

```text
Home
  -> validação local falha
  -> erro inline
  -> usuário corrige
```

### Jogador não encontrado

```text
Home
  -> API retorna not_found
  -> mensagem acionável
  -> manter Riot ID preenchida
```

### Análise falhou

```text
AnalysisLoadingView
  -> status failed
  -> mostrar motivo
  -> permitir tentar novamente
```

### Usuário abre dashboard diretamente

```text
/dashboard/:analysisId
  -> buscar análise por ID
  -> se completed, renderizar
  -> se processing, redirecionar para loading
  -> se not_found, mostrar erro
```

## Responsividade

Desktop:

- Dashboard em grid de 12 colunas.
- Coach IA com área ampla.
- Métricas em cards compactos.

Tablet:

- Grid de 2 a 3 colunas.
- Seções empilhadas por prioridade.

Mobile:

- Busca centralizada.
- Dashboard em uma coluna.
- Cards com altura estável.
- Gráficos com scroll horizontal apenas quando necessário.

