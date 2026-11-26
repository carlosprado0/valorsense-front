# Valorant AI Coach - Frontend SPEC

Este diretório contém a SPEC técnica do frontend do projeto **Valorant AI Coach**.

O objetivo desta fase é definir a base de produto e engenharia antes de qualquer implementação. Nenhuma funcionalidade deve ser criada a partir desta SPEC sem uma etapa posterior de validação.

## Leitura recomendada

1. [Visão do produto e experiência](./01-product-ux.md)
2. [Arquitetura frontend e estrutura de pastas](./02-frontend-architecture.md)
3. [Telas, navegação e fluxos](./03-screens-navigation.md)
4. [Componentes e Design System](./04-components-design-system.md)
5. [Estado, API e processamento assíncrono](./05-state-api.md)
6. [Qualidade, testes e padrões de código](./06-quality-testing.md)
7. [Roadmap de implementação](./07-roadmap.md)

## Decisões principais

- Stack alvo: React, TypeScript, Vite, Zustand, TanStack Query, Axios, TailwindCSS, ESLint, Prettier.
- Dark mode como experiência padrão.
- Arquitetura orientada a domínio, separando UI genérica de componentes específicos de jogador, estatísticas e análise de IA.
- API organizada por services, com tratamento global de erros e suporte a polling para análises demoradas.
- Zustand para estado global de interface; TanStack Query para dados do servidor, cache, mutações e polling.
- Componentes visuais devem ser burros sempre que possível; regras de negócio ficam em hooks, stores, services e utils.
- A experiência principal deve parecer uma plataforma profissional de análise de eSports, não apenas uma lista de estatísticas.

## Escopo da primeira versão

A primeira versão deve entregar o fluxo completo:

1. Usuário informa Riot ID.
2. Frontend solicita análise ao backend.
3. Backend processa dados em background.
4. Frontend acompanha o status.
5. Dashboard exibe estatísticas, contexto do jogador e relatório do Coach IA.

Funcionalidades como login, favoritos, comparação entre jogadores, assinatura premium e rankings devem ser previstas na arquitetura, mas não entram no MVP.

