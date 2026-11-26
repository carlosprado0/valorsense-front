# 06 - Qualidade, Testes e Padrões de Código

## TypeScript

O projeto deve usar TypeScript desde a preparação da aplicação React.

Objetivos:

- Tipar respostas da API.
- Tipar props e callbacks.
- Tipar stores.
- Evitar `any`.
- Representar estados assíncronos com unions quando fizer sentido.

## Regras de componentes

- Componentes de UI não conhecem domínio.
- Componentes de domínio recebem dados por props.
- Views orquestram, mas não concentram transformação complexa.
- Hooks do TanStack Query chamam services; stores Zustand mantêm estado global de interface.
- Services não sabem sobre componentes.
- Utils devem ser funções puras.

## ESLint e Prettier

Configurar:

- React e hooks.
- TypeScript.
- Regras de hooks do React.
- Ordenação consistente de imports, se adotada pelo time.
- Prettier como formatador único.

## Testes

Stack recomendada:

- Vitest.
- React Testing Library.
- jsdom.
- Mock Service Worker no futuro, caso os fluxos de API fiquem complexos.

## Estratégia de testes

### Unitários

Focar em:

- Validação de Riot ID.
- Formatadores de métricas.
- Classificação de performance.
- Normalização de erros.
- Lógica de polling.

### Componentes

Testar comportamento acessível com React Testing Library: consultar por papel e nome, simular interação do usuário e evitar detalhes internos de implementação.

Priorizar:

- `AppInput`.
- `AppButton`.
- `StatCard`.
- `PlayerHeader`.
- `AIReport`.
- Estados de erro e vazio.

### Hooks e estado

Testar consultas e mutações com um `QueryClient` isolado por teste e providers necessários. Simular respostas da API e verificar transições de status, parada de polling em estados terminais ou desmontagem, timeout e tratamento de erros. Testar ações e persistência da store Zustand quando houver lógica relevante; limpar estado e cache entre testes.

### Integração leve

Fluxos críticos:

- Home envia Riot ID válida e navega para loading.
- Loading conclui e navega para dashboard.
- Dashboard carrega análise diretamente por URL.
- Erro de jogador não encontrado exibe mensagem acionável.

## Critérios de pronto por feature

Uma feature só deve ser considerada pronta quando:

- Está tipada.
- Tem loading e erro.
- Funciona em desktop e mobile.
- Não chama API direto dentro de componente visual.
- Tem pelo menos testes para lógica crítica.
- Não quebra build.
- Mantém consistência visual com o design system.

## Performance

Cuidados:

- Lazy loading de rotas.
- Evitar gráficos pesados antes de serem necessários.
- Skeletons em vez de layout shift.
- Usar memoização para cálculos caros apenas quando necessário.
- Não renderizar listas grandes sem paginação ou virtualização futura.

## Segurança e privacidade

- Não expor detalhes internos de erro do backend para o usuário final.
- Não salvar payloads grandes ou sensíveis em local storage.
- Sanitizar mensagens vindas da IA se houver qualquer possibilidade de HTML.
- Usar renderização de texto simples para relatório IA por padrão.

## Observabilidade futura

Preparar pontos para:

- Eventos de análise iniciada.
- Análise concluída.
- Falha de análise.
- Tempo de polling.
- Erros de API.

Ferramentas podem ser adicionadas depois, mas os nomes de eventos devem nascer consistentes.

