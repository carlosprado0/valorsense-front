# 01 - Visão do Produto e Experiência

## Produto

**Valorant AI Coach** é uma plataforma de análise de desempenho para jogadores de Valorant. O usuário informa sua Riot ID, o backend coleta e processa dados vindos do Tracker.gg, e o frontend apresenta uma análise profissional com estatísticas, visualizações e recomendações geradas por IA.

O diferencial do produto é transformar dados em orientação prática. A interface não deve apenas mostrar K/D, HS% ou Win Rate; ela deve explicar o que esses números indicam, como eles se relacionam entre si e quais ações o jogador pode tomar para evoluir.

## Público-alvo

- Jogadores competitivos casuais que querem melhorar sem contratar coach.
- Jogadores ranqueados que acompanham estatísticas em Tracker.gg, Blitz, Strats.gg ou similares.
- Criadores de conteúdo e times pequenos que querem relatórios rápidos.
- Usuários com pouca leitura técnica de métricas, mas motivados a evoluir.

## Princípios de experiência

- **Coach primeiro, números depois:** estatísticas devem apoiar insights, não substituir a análise.
- **Clareza competitiva:** cada métrica relevante precisa ter contexto, explicação curta e sinal visual.
- **Fluxo direto:** a primeira tela deve levar rapidamente da Riot ID ao relatório.
- **Profissional, não carregado:** visual inspirado em eSports e SaaS, com densidade boa para dashboard.
- **Preparado para espera:** análise com IA pode demorar; loading, polling e estados intermediários precisam parecer intencionais.
- **Responsivo de verdade:** desktop é a experiência principal, mas mobile deve permitir consulta completa.

## Tom da interface

A comunicação deve soar como um coach objetivo e profissional:

- Direta, sem exageros.
- Focada em comportamento dentro do jogo.
- Capaz de elogiar pontos fortes e apontar problemas sem ser agressiva.
- Orientada a treino e decisão.

Exemplo de tom:

> Seu Headshot% está acima da média, demonstrando boa mecânica de mira. Entretanto, seu KAST está abaixo do esperado para o seu nível, o que sugere baixa participação em rounds decisivos.

## Jornada principal

1. Usuário acessa a landing funcional.
2. Informa Riot ID no formato `Nome#Tag`.
3. Clica em "Analisar meu desempenho".
4. Frontend valida o formato e envia solicitação ao backend.
5. Backend cria uma análise em background.
6. Frontend acompanha o status e mostra progresso.
7. Quando a análise termina, o usuário entra no dashboard.
8. Dashboard apresenta cabeçalho do jogador, métricas principais, relatório do Coach IA e seções analíticas.

## Estados de experiência

### Estado inicial

Tela com:

- Logo do produto.
- Frase curta de posicionamento.
- Campo de Riot ID.
- CTA principal.
- Exemplo de Riot ID.
- Indicação discreta de que os dados vêm do Tracker.gg via backend.

### Carregamento

O carregamento deve ter etapas claras:

- "Validando Riot ID"
- "Coletando estatísticas"
- "Analisando padrões de desempenho"
- "Gerando recomendações do Coach IA"

Quando houver polling, essas mensagens podem alternar sem prometer progresso falso.

### Sucesso

Leva ao dashboard com:

- Resumo do jogador.
- Estatísticas principais.
- Relatório de IA em destaque.
- Seções futuras bloqueadas por estado vazio ou parcialmente preenchidas, se os dados ainda não existirem.

### Erro

Erros precisam ser acionáveis:

- Riot ID inválida.
- Jogador não encontrado.
- Perfil privado ou dados indisponíveis.
- Tracker/backend fora do ar.
- Análise demorou demais.

Cada erro deve trazer uma mensagem clara e uma ação: corrigir Riot ID, tentar novamente ou voltar ao início.

## Métricas principais do produto

- Taxa de busca iniciada.
- Taxa de análise concluída.
- Tempo médio até relatório.
- Cliques em recomendações de treino.
- Retorno para histórico de análises.
- Compartilhamentos futuros de relatório.

