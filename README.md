# ValorSense frontend

Aplicação React + TypeScript para solicitar análises e consultar relatórios do Valorant AI Coach. Consulte [a documentação](documentation-front/README.md) para visão de produto e arquitetura.

## Desenvolvimento

Requer Node.js 20 ou superior e npm. Inicie o backend conforme o [README do backend](../valorsense-back/README.md), incluindo banco, fila e integrações configuradas.

```sh
npm install
npm run dev
```

O Vite encaminha `/api` para `http://localhost:8080` durante o desenvolvimento. Para outro endereço, configure `VITE_API_BASE_URL` em `.env.local` (por exemplo, `http://localhost:8080/api`); nesse caso o backend precisa permitir a origem do frontend via CORS. Em produção, sirva a aplicação com fallback de rotas para `index.html` e configure um proxy `/api` ou a variável de ambiente na compilação.

```sh
npm run build
npm run lint
npm test
```

O backend atual retorna status `queued`, `processing`, `completed` e `failed` em `GET /api/analyses/{id}`. O relatório usa dados reais; o contexto vem do snapshot associado à análise; relatórios antigos preservam os dados da sua coleta. A barra mostra etapas reais, sem prever tempo de conclusão. A API atual não oferece endpoint de retry ou métricas agregadas completas; uma nova solicitação é feita pela tela inicial.

Quando o snapshot já estiver pronto, o usuário pode abrir as estatísticas mesmo enquanto a IA estiver em espera ou após uma falha. Se o coach falhar, é possível solicitá-lo novamente sem repetir a coleta.
