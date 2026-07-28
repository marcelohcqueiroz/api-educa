const baseConhecimento = [
  {
    topic: "api",
    keywords: ["o que e api", "o que é api", "definicao de api", "definição de api", "o que e uma api", "o que é uma api", "significado de api", "para que serve api"],
    resposta: `Uma API (Application Programming Interface) é um conjunto de regras e protocolos que permite que diferentes softwares se comuniquem entre si. 

Ela define os métodos e formatos de dados que os aplicativos podem usar para solicitar e trocar informações. 

Analogia: imagine que você está em um restaurante. Você (cliente) faz um pedido ao garçom (API), que leva o pedido à cozinha (servidor) e traz a resposta (comida) de volta para você. Você não precisa saber como a cozinha prepara o prato — só precisa saber o que pedir.`,
    glossario: { termo: "API", definicao: "Interface que permite a comunicação entre diferentes softwares." }
  },
  {
    topic: "rest",
    keywords: ["o que e rest", "o que é rest", "definicao de rest", "definição de rest", "rest api", "api rest", "o que é uma api rest", "o que e uma api rest", "restful"],
    resposta: `REST (Representational State Transfer) é um estilo arquitetural para projetar APIs web. 

Princípios do REST:
• Cliente-Servidor: separação entre quem consome e quem provê dados
• Stateless: cada requisição contém tudo que precisa, sem guardar estado no servidor
• Cacheável: respostas podem ser armazenadas em cache
• Interface uniforme: uso consistente de URLs e verbos HTTP
• Sistema em camadas: permite escalabilidade

Uma API RESTful opera sobre HTTP e manipula recursos identificados por URLs, como:
GET /usuarios/1
POST /usuarios
PUT /usuarios/1
DELETE /usuarios/1`,
    glossario: { termo: "REST", definicao: "Estilo arquitetural para APIs baseadas em HTTP e recursos." }
  },
  {
    topic: "graphql",
    keywords: ["o que e graphql", "o que é graphql", "graphql", "diferenca entre rest e graphql", "diferença entre rest e graphql", "rest vs graphql", "graphql vs rest"],
    resposta: `GraphQL é uma linguagem de consulta para APIs criada pelo Facebook (Meta) em 2015.

Diferenças principais em relação ao REST:
• O cliente especifica exatamente quais campos deseja — evitando over-fetching (receber dados demais) e under-fetching (receber dados de menos)
• Usa um único endpoint (ex: /graphql) em vez de múltiplas URLs
• Suporta queries (leitura), mutations (escrita) e subscriptions (tempo real)

Exemplo de query GraphQL:
query {
  usuario(id: 1) {
    nome
    email
    posts { titulo }
  }
}

Isso retorna apenas os campos solicitados em uma única requisição.`,
    glossario: { termo: "GraphQL", definicao: "Linguagem de consulta que permite buscar apenas os dados necessários em um único endpoint." }
  },
  {
    topic: "verbos-http",
    keywords: ["verbos http", "metodos http", "métodos http", "get post put patch delete", "o que e get", "o que é get", "o que e post", "o que é post", "o que e put", "o que é put", "o que e delete", "o que é delete", "o que e patch", "o que é patch", "diferenca entre get e post", "diferença entre get e post", "get vs post"],
    resposta: `Os verbos HTTP (métodos) definem a ação a ser executada em um recurso:

• GET — Recupera dados. Não deve modificar nada no servidor (seguro e idempotente).
  Ex: GET /usuarios/1 → retorna o usuário 1

• POST — Cria um novo recurso. Envia dados no corpo da requisição.
  Ex: POST /usuarios com body { "nome": "João" }

• PUT — Substitui completamente um recurso existente.
  Ex: PUT /usuarios/1 com body completo { "nome": "João", "email": "joao@email.com" }

• PATCH — Atualiza parcialmente um recurso.
  Ex: PATCH /usuarios/1 com body { "email": "novo@email.com" }

• DELETE — Remove um recurso.
  Ex: DELETE /usuarios/1

GET vs POST: o GET envia parâmetros na URL e é seguro/cacheável; o POST envia dados no corpo e não é cacheável.`,
    glossario: { termo: "Verbos HTTP", definicao: "Métodos que indicam a ação sobre um recurso: GET, POST, PUT, PATCH, DELETE." }
  },
  {
    topic: "status-codes",
    keywords: ["status code", "status codes", "codigo de status", "código de status", "codigos http", "códigos http", "http status", "status http", "quais sao os status", "quais são os status"],
    resposta: `Os códigos de status HTTP indicam o resultado de uma requisição. São agrupados em 5 classes:

• 1xx — Informativos (raramente usados)
  100 Continue, 101 Switching Protocols

• 2xx — Sucesso
  200 OK (tudo certo)
  201 Created (recurso criado)
  204 No Content (sucesso sem corpo de resposta)

• 3xx — Redirecionamento
  301 Moved Permanently (URL mudou permanentemente)
  302 Found (redirecionamento temporário)
  304 Not Modified (use o cache)

• 4xx — Erro do cliente
  400 Bad Request (requisição malformada)
  401 Unauthorized (não autenticado)
  403 Forbidden (autenticado, mas sem permissão)
  404 Not Found (recurso não existe)
  429 Too Many Requests (rate limiting)

• 5xx — Erro do servidor
  500 Internal Server Error (erro genérico)
  502 Bad Gateway (servidor intermediário falhou)
  503 Service Unavailable (servidor indisponível)`,
    glossario: { termo: "Status Codes", definicao: "Códigos HTTP que indicam o resultado da requisição (sucesso, erro, etc.)." }
  },
  {
    topic: "autenticacao",
    keywords: ["autenticacao", "autenticação", "autenticar", "api key", "apikey", "api keys", "chave de api", "oauth", "oauth2", "oauth 2", "basic auth", "autenticacao basica", "autenticação básica"],
    resposta: `Existem vários métodos de autenticação em APIs:

• API Key — Uma chave única enviada no header ou query string.
  Ex: Authorization: Bearer abc123
  Simples, mas sem escopo granular.

• Basic Auth — Envia username e password codificados em Base64 no header.
  Ex: Authorization: Basic dXNlcjpwYXNz
  Pouco seguro — sempre use com HTTPS.

• OAuth 2.0 — Protocolo que permite acesso delegado sem compartilhar senhas. O cliente obtém um access token que pode ter escopo e prazo de validade. Usado por Google, GitHub, Facebook, etc.

• JWT (JSON Web Token) — Token autocontido com payload assinado. Ver mais detalhes em "JWT".`,
    glossario: { termo: "Autenticação", definicao: "Processo de verificar a identidade de quem consome a API. Métodos: API Key, Basic Auth, OAuth 2.0, JWT." }
  },
  {
    topic: "jwt",
    keywords: ["jwt", "json web token", "o que e jwt", "o que é jwt", "como funciona jwt", "token jwt"],
    resposta: `JWT (JSON Web Token) é um padrão (RFC 7519) para criação de tokens de acesso autocontidos.

Estrutura do JWT (3 partes separadas por ponto):
1. Header — algoritmo e tipo do token
2. Payload — claims (dados do usuário, permissões, expiração)
3. Signature — assinatura que garante a integridade

Formato: xxxxx.yyyyy.zzzzz

Fluxo típico:
1. O cliente envia login/senha e recebe um JWT
2. Nas próximas requisições, envia o token no header:
   Authorization: Bearer <token>
3. O servidor valida a assinatura sem precisar consultar o banco a cada request

Vantagens: stateless, escalável e autocontido.
Atenção: não criptografa os dados (é apenas assinado) — não coloque dados sensíveis no payload.`,
    glossario: { termo: "JWT", definicao: "Token autocontido com payload assinado, usado para autenticação stateless." }
  },
  {
    topic: "cors",
    keywords: ["cors", "o que e cors", "o que é cors", "cross origin", "cross-origin", "cors error", "erro de cors", "blocked by cors"],
    resposta: `CORS (Cross-Origin Resource Sharing) é um mecanismo de segurança dos navegadores que restringe requisições entre origens diferentes (protocolo + domínio + porta).

Por padrão, navegadores bloqueiam requisições de frontend para APIs em outro domínio. O servidor da API precisa incluir headers CORS para permitir:

• Access-Control-Allow-Origin: define quais origens podem acessar
  Ex: Access-Control-Allow-Origin: https://meusite.com ou * (qualquer origem)

• Access-Control-Allow-Methods: métodos permitidos
  Ex: GET, POST, PUT, DELETE

• Access-Control-Allow-Headers: headers permitidos

Preflight: para requisições "complexas", o navegador envia uma requisição OPTIONS antes para verificar permissões.

Nota: CORS é uma proteção do navegador (frontend), não do servidor. Ferramentas como curl e Postman não sofrem bloqueio CORS.`,
    glossario: { termo: "CORS", definicao: "Mecanismo do navegador que controla requisições entre origens diferentes." }
  },
  {
    topic: "json",
    keywords: ["json", "o que e json", "o que é json", "javascript object notation", "formato json"],
    resposta: `JSON (JavaScript Object Notation) é um formato leve de troca de dados, legível por humanos e fácil de processar por máquinas. É o formato mais usado em APIs modernas.

Sintaxe básica:
{
  "nome": "Maria",
  "idade": 30,
  "ativo": true,
  "tags": ["dev", "api"],
  "endereco": {
    "cidade": "São Paulo",
    "uf": "SP"
  }
}

Regras:
• Chaves sempre entre aspas duplas
• Tipos suportados: string, number, boolean, array, objeto, null
• Não suporta comentários nem funções

A maioria das APIs REST usa JSON no corpo das requisições e respostas, com o header Content-Type: application/json.`,
    glossario: { termo: "JSON", definicao: "Formato leve de troca de dados baseado em pares chave-valor." }
  },
  {
    topic: "endpoint",
    keywords: ["endpoint", "endpoints", "o que e endpoint", "o que é endpoint", "rota", "rotas de api"],
    resposta: `Um endpoint é a URL específica de uma API onde um recurso pode ser acessado. É o ponto final da comunicação entre cliente e servidor.

Estrutura típica de um endpoint:
https://api.exemplo.com/v1/usuarios/1

Partes:
• https:// — protocolo
• api.exemplo.com — domínio/host
• /v1 — versão da API
• /usuarios — recurso (coleção de usuários)
• /1 — identificador de um recurso específico

Boas práticas:
• Use nomes no plural para coleções (/usuarios, não /usuario)
• Versione a API (/v1, /v2) para evitar breaking changes
• Use substantivos para recursos e verbos HTTP para ações
• Mantenha URLs em minúsculas com hifens se necessário`,
    glossario: { termo: "Endpoint", definicao: "URL específica onde um recurso da API pode ser acessado." }
  },
  {
    topic: "rate-limiting",
    keywords: ["rate limit", "rate limiting", "rate limiting", "limite de requisicoes", "limite de requisições", "throttle", "429"],
    resposta: `Rate Limiting (limite de taxa) é uma técnica que controla quantas requisições um cliente pode fazer em um determinado período.

Por que usar:
• Proteger o servidor contra sobrecarga e ataques (ex: DDoS)
• Garantir uso justo dos recursos entre todos os clientes
• Monetização em APIs pagas (planos com limites diferentes)

Como funciona:
• O servidor conta as requisições por IP, token de API ou chave de acesso
• Quando o limite é atingido, retorna o status 429 (Too Many Requests)
• Headers comuns: 
  X-RateLimit-Limit: 100
  X-RateLimit-Remaining: 42
  X-RateLimit-Reset: 1625097600

Estratégias comuns: token bucket, leaky bucket, fixed window e sliding window.`,
    glossario: { termo: "Rate Limiting", definicao: "Limite de requisições que um cliente pode fazer em um período determinado." }
  },
  {
    topic: "headers",
    keywords: ["header", "headers", "o que sao header", "o que são headers", "cabecalho http", "cabeçalho http", "http header"],
    resposta: `Headers HTTP são pares chave-valor enviados entre cliente e servidor que trazem metadados sobre a requisição ou resposta.

Headers comuns de requisição:
• Content-Type: tipo de dado enviado (ex: application/json)
• Authorization: credenciais de autenticação (ex: Bearer <token>)
• Accept: tipo de resposta esperado
• User-Agent: identifica o cliente que fez a requisição
• Accept-Language: idioma preferido

Headers comuns de resposta:
• Content-Type: tipo de dado retornado
• Cache-Control: instruções de cache
• Access-Control-Allow-Origin: configuração de CORS
• Set-Cookie: define cookies no cliente
• X-RateLimit-Remaining: requisições restantes

Formato:
Nome-Do-Header: valor
Content-Type: application/json`,
    glossario: { termo: "Headers HTTP", definicao: "Metadados enviados entre cliente e servidor em requisições e respostas." }
  },
  {
    topic: "webhooks",
    keywords: ["webhook", "webhooks", "o que e webhook", "o que é webhook", "callback", "eventos"],
    resposta: `Webhooks são chamadas HTTP automatizadas que um sistema faz para outro quando um evento específico ocorre.

Como funciona:
1. Você registra uma URL de callback no sistema provedor
2. Quando o evento acontece, o provedor envia uma requisição HTTP POST para sua URL com os dados do evento
3. Seu servidor processa a notificação

Diferença de API tradicional:
• API: o cliente pede dados ao servidor (pull)
• Webhook: o servidor notifica o cliente quando algo acontece (push)

Casos de uso comuns:
• Pagamento confirmado por gateway de pagamento
• novo commit em um repositório (GitHub Webhooks)
• nova mensagem recebida (Slack, WhatsApp)

Segurança: valide a assinatura do payload para garantir que veveio do sistema correto.`,
    glossario: { termo: "Webhook", definicao: "Notificação HTTP automática enviada quando um evento específico ocorre." }
  },
  {
    topic: "soap",
    keywords: ["soap", "o que e soap", "o que é soap", "soap vs rest", "rest vs soap", "diferenca entre soap e rest", "diferença entre soap e rest"],
    resposta: `SOAP (Simple Object Access Protocol) é um protocolo de troca de mensagens baseado em XML.

Características:
• Usa exclusivamente XML para mensagens
• Possui um envelope rigoroso: Envelope, Header, Body
• Pode operar sobre HTTP, SMTP, TCP, etc.
• Suporta transações e WS-Security (segurança embutida)
• Tem contrato definido por WSDL (Web Services Description Language)

SOAP vs REST:

SOAP:
- Protocolo rígido e estruturado
- Apenas XML
- Mais pesado, com overhead de XML
- Ideal para integrações corporativas que exigem segurança e transações

REST:
- Estilo arquitetural mais flexível
- Múltiplos formatos (JSON, XML, etc.)
- Mais leve e rápido
- Mais usado em APIs web modernas`,
    glossario: { termo: "SOAP", definicao: "Protocolo de mensagens baseado em XML, com estrutura rígida e suporte a transações." }
  },
  {
    topic: "api-gateway",
    keywords: ["api gateway", "gateway", "o que e api gateway", "o que é api gateway", "gateway de api"],
    resposta: `Um API Gateway é um servidor que atua como ponto de entrada único para múltiplas APIs/serviços backend.

O que ele faz:
• Roteamento — direciona cada requisição ao serviço correto
• Autenticação — valida tokens/credenciais antes de chamar o backend
• Rate Limiting — controla volume de requisições
• Caching — armazena respostas para reduzir carga
• Transformação — converte protocolos ou formatos (ex: REST → gRPC)
• Monitoramento — coleta métricas e logs
• Load Balancing — distribui carga entre instâncias

Exemplos: Kong, AWS API Gateway, NGINX, Apigee, Traefik.

Em arquiteturas de microsserviços, o gateway abstrai a complexidade de múltiplos serviços do lado do cliente.`,
    glossario: { termo: "API Gateway", definicao: "Servidor que centraliza entrada para múltiplos serviços backend, com auth, rate limiting e roteamento." }
  },
  {
    topic: "idempotencia",
    keywords: ["idempotente", "idempotencia", "idempotência", "o que e idempotente", "o que é idempotente"],
    resposta: `Idempotência significa que múltiplas execuções da mesma requisição produzem o mesmo resultado que uma única execução.

Verbos HTTP e idempotência:
• GET — idempotente (ler várias vezes não muda nada)
• PUT — idempotente (substituir o mesmo recurso repetidas vezes dá o mesmo resultado)
• DELETE — idempotente (deletar o mesmo recurso duas vezes → mesma resposta final)
• POST — NÃO é idempotente (chamar POST duas vezes pode criar dois recursos)
• PATCH — depende (pode ou não ser idempotente)

Por que importa:
• Em redes instáveis, o cliente pode reenviar uma requisição. Se for idempotente, não há problema.
• Permite implementar retry seguro.

Padrão: enviar um header "Idempotency-Key" único para que o servidor reconheça retries e não duplique operações.`,
    glossario: { termo: "Idempotência", definicao: "Propriedade em que repetir a mesma requisição produz o mesmo resultado." }
  },
  {
    topic: "resful",
    keywords: ["restful", "restful api"],
    resposta: `Uma API RESTful é uma API que segue os princípios do REST (Representational State Transfer).

Características de uma API RESTful:
1. Manipula recursos identificados por URLs (ex: /usuarios, /produtos)
2. Usa verbos HTTP corretamente (GET, POST, PUT, DELETE, PATCH)
3. Retorna representações em JSON ou XML
4. É stateless — o servidor não guarda estado entre requisições
5. Usa status HTTP apropriados (200, 201, 400, 404, 500)
6. Suporta cache quando aplicável
7. HATEOAS (opcional): as respostas incluem links para ações relacionadas

Boas práticas RESTful:
• Substantivos no plural nas URLs: /usuarios (não /getUsuarios)
• Nada de verbos na URL: a ação fica no verbo HTTP
• Versionamento: /v1/usuarios
• Filtros via query string: /usuarios?ativo=true&idade=gt:18`,
    glossario: { termo: "RESTful", definicao: "API que segue os princípios do REST de forma consistente." }
  },
  {
    topic: "webhooks-2",
    keywords: ["polling", "long polling", "websocket", "websockets", "sse", "server-sent events", "tempo real", "realtime", "tempo real api"],
    resposta: `Técnicas para comunicação em tempo real entre cliente e servidor:

• Polling — o cliente pergunta ao servidor periodicamente (ex: a cada 5s). Simples, porém ineficiente (muitas requisições vazias).

• Long Polling — o cliente faz uma requisição e o servidor segura aberta até ter dados. Reduz o número de requisições, mas ainda usa HTTP.

• WebSocket — conexão bidirecional e persistente entre cliente e servidor. Permite comunicação em ambos os sentidos em tempo real. Ideal para chats, jogos, dashboards ao vivo.
  Ex: PERGUNTAS sobre "qual usar?" → depende da necessidade de bidirecionalidade.

• SSE (Server-Sent Events) — conexão unidirecional servidor → cliente. Mais simples que WebSocket, ideal para notificações e feeds ao vivo.`,
    glossario: { termo: "WebSocket", definicao: "Protocolo de comunicação bidirecional e persistente entre cliente e servidor." }
  },
  {
    topic: "documentacao",
    keywords: ["documentacao", "documentação", "swagger", "openapi", "postman", "docker", "o que e swagger", "o que é swagger", "como documentar api", "documentar api"],
    resposta: `A documentação de uma API descreve como usá-la: endpoints, parâmetros, autenticação, exemplos de requisição e resposta.

Ferramentas populares:
• OpenAPI (antigo Swagger) — especificação para descrever APIs REST em YAML/JSON.
  Gera documentação interativa e SDKs automaticamente.

• Swagger UI — interface web interativa gerada a partir de uma especificação OpenAPI. Permite testar endpoints direto do navegador.

• Postman — ferramenta para testar, documentar e automatizar requisições de API. Permite criar coleções, environments e testes automatizados.

• Redoc — gera documentação estática a partir de OpenAPI, com visual mais limpo.

Boas práticas de documentação:
• Mantenha-a sincronizada com o código
• Inclua exemplos práticos
• Documente códigos de erro e edge cases
• Disponibilize online com visual interativo`,
    glossario: { termo: "OpenAPI", definicao: "Especificação para descrever APIs REST, gerando documentação interativa." }
  },
  {
    topic: "versionamento",
    keywords: ["versionamento", "versao de api", "versão de api", "versionar api", "v1 v2", "o que e versionamento de api", "como versionar api"],
    resposta: `Versionamento de API é a prática de manter múltiplas versões de uma API para evitar que mudanças quebrem clientes existentes.

Estratégias comuns:

1. Na URL (mais popular):
   /v1/usuarios, /v2/usuarios

2. No header:
   Accept: application/vnd.minhaapi.v2+json

3. Via query string:
   /usuarios?version=2

Boas práticas:
• Incremente a versão apenas para mudanças incompatíveis (breaking changes), não para adições
• Mantenha versões antigas por um período de depreciação
• Documente claramente o que mudou entre versões
• Comunique a timeline de descontinuação aos consumidores`,
    glossario: { termo: "Versionamento de API", definicao: "Prática de manter múltiplas versões de uma API para evitar quebras em clientes." }
  },
  {
    topic: "async",
    keywords: ["async", "assincrono", "assíncrono", "fila", "filas", "rabbitmq", "kafka", "message queue", "mensageria", "pub sub", "pub/sub"],
    resposta: `APIs assíncronas permitem que processos demorados rodem em segundo plano, sem deixar o cliente esperando.

Padrão de resposta assíncrona:
1. O cliente faz uma requisição (ex: POST /relatorios)
2. O servidor responde imediatamente com 202 Accepted + um ID de tarefa + URL de status:
   Location: /relatorios/123/status
3. O cliente consulta o status periodicamente: GET /relatorios/123/status
4. Quando o processamento acaba, retorna 200 OK com o resultado

Filas/mensageria:
• RabbitMQ, Apache Kafka, AWS SQS, Redis Queue — intermediam a comunicação entre serviços de forma desacoplada e resiliente
• Producer envia mensagem → Queue/Broker → Consumer processa
• Suporta retry, dead letter queue e escalabilidade

Vantagens: desacopla o cliente do processamento, tolerante a falhas e escalável.`,
    glossario: { termo: "Assíncrono", definicao: "Processamento em segundo plano com filas intermediando cliente e servidor." }
  },
  {
    topic: "http-metodos",
    keywords: ["http", "protocolo http", "o que e http", "o que é http", "hypertext transfer protocol", "https"],
    resposta: `HTTP (HyperText Transfer Protocol) é o protocolo de comunicação usado na web para transferir dados entre cliente e servidor.

Características:
• Modelo requisição-resposta: o cliente pede, o servidor responde
• Stateless: cada requisição é independente (sem memória de requisições anteriores)
• Baseado em texto (mensagens com headers e body)
• Transporta qualquer tipo de dado (HTML, JSON, imagens, etc.)

HTTPS é HTTP sobre TLS/SSL — adiciona criptografia entre cliente e servidor, garantindo:
• Confidencialidade (dados não podem ser lidos por terceiros)
• Integridade (dados não podem ser alterados)
• Autenticidade do servidor (certificado digital)

Versões do HTTP:
• HTTP/1.1 — conexão por requisição (ou keep-alive)
• HTTP/2 — multiplexação, header compression, mais rápido
• HTTP/3 — baseado em QUIC (UDP), mais eficiente e resistente a latência`,
    glossario: { termo: "HTTP/HTTPS", definicao: "Protocolo de comunicação web; HTTPS adiciona camada de criptografia TLS." }
  },
  {
    topic: "query-params",
    keywords: ["query string", "query param", "query params", "parametros de url", "parâmetros de url", "filtro", "filtros api", "o que e query string", "o que é query string"],
    resposta: `Query strings (parâmetros de URL) permitem enviar dados na URL após o caractere "?".

Estrutura:
GET /usuarios?nome=Maria&idade=30&ativo=true

Partes:
• ? inicia a query string
• & separa parâmetros
• = associa chave e valor

Usos comuns em APIs:
• Filtros: GET /produtos?categoria=eletronicos&preco_max=1000
• Paginação: GET /usuarios?page=2&limit=20
• Busca: GET /produtos?q=celular
• Ordenação: GET /usuarios?sort=nome&order=asc

Vantagens:
• Visível e compartilhável (pode ser salva em favoritos)
• Usada pelo GET (não deve conter dados sensíveis)

Desvantagens:
• Limite de tamanho da URL
• Dados ficam visíveis em logs e histórico`,
    glossario: { termo: "Query String", definicao: "Parâmetros enviados na URL após o '?', usados para filtros, busca e paginação." }
  },
  {
    topic: "erro-handling",
    keywords: ["tratamento de erro", "error handling", "erros de api", "resposta de erro", "error response", "padrao de erro", "problem details"],
    resposta: `Tratamento de erros em APIs é essencial para a boa experiência de quem integra.

Boas práticas:

1. Use códigos HTTP corretos:
   400 — erro de validação, sintaxe inválida
   401 — não autenticado
   403 — sem permissão
   404 — não encontrado
   409 — conflito (ex: recurso duplicado)
   422 — entidade não processável
   500 — erro interno do servidor

2. Retorne um corpo de erro estruturado:
{
  "error": "VALIDATION_ERROR",
  "message": "O campo 'email' é obrigatório",
  "details": [
    { "field": "email", "issue": "required" }
  ],
  "timestamp": "2026-01-15T10:30:00Z",
  "path": "/usuarios"
}

3. RFC 7807 — Problem Details for HTTP APIs:
   Content-Type: application/problem+json
   Define campos padronizados: type, title, status, detail, instance.

4. Nunca exponha stack traces internos em produção.`,
    glossario: { termo: "Error Handling", definicao: "Prática de retornar erros estruturados com códigos HTTP apropriados." }
  },
  {
    topic: "seguranca",
    keywords: ["seguranca de api", "segurança de api", "api security", "owasp api", "api top 10", "seguranca api", "boas praticas de seguranca api"],
    resposta: `Segurança em APIs envolve múltiplas camadas. As principais recomendações:

1. Sempre use HTTPS — nunca exponha APIs em HTTP sem TLS.
2. Autenticação — inclua um método robusto (OAuth 2.0, JWT).
3. Autorização — valide se o usuário pode acessar aquele recurso (não confunda com autenticação).
4. Rate Limiting — previna abuso e DDoS.
5. Validação de entrada — confirme tipos, tamanhos e formatos no servidor.
6. Nunca exponha dados sensíveis em URLs ou logs.
7. CORS — configure apenas as origens necessárias.
8. Tokens com expiração curta + refresh tokens.
9. Monitoramento e logs — registre acessos e anomalias.

OWASP API Security Top 10 — os 10 riscos mais comuns:
• Broken Object Level Authorization (BOLA/IDOR)
• Broken Authentication
• Broken Object Property Level Authorization
• Unrestricted Resource Consumption
• Broken Function Level Authorization
• Security Misconfiguration
• Improper Inventory Management
• Unsafe Consumption of APIs`,
    glossario: { termo: "Segurança de API", definicao: "Conjunto de práticas para proteger APIs: HTTPS, auth, authz, rate limit, validação e monitoramento." }
  },
  {
    topic: "saudacao",
    keywords: ["oi", "ola", "olá", "hello", "hi", "bom dia", "boa tarde", "boa noite", "eai", "e ai", "hey", "salve"],
    resposta: `Olá! 👋 Bem-vindo ao API Educa. 

Posso te ajudar a entender:
• APIs em geral, REST, GraphQL, SOAP
• Verbos HTTP e status codes
• Autenticação (JWT, OAuth, API Keys)
• CORS, headers, endpoints
• Webhooks, rate limiting, API Gateway
• Documentação (Swagger/OpenAPI/Postman)
• Segurança, versionamento, comunicação assíncrona

O que você gostaria de saber?`,
    glossario: null
  },
  {
    topic: "ajuda",
    keywords: ["ajuda", "help", "o que voce faz", "o que você faz", "como funciona", "o que posso perguntar", "menu", "comandos"],
    resposta: `Aqui estão alguns temas sobre os quais posso responder:

📌 Conceitos Básicos
  "O que é uma API?", "O que é HTTP?", "O que é JSON?"

🏗️ Arquitetura
  "O que é REST?", "O que é GraphQL?", "SOAP vs REST?", "O que é RESTful?"

🔐 Autenticação
  "Como funciona o JWT?", "O que é OAuth?", "O que é API Key?"

📡 Comunicação
  "Quais são os verbos HTTP?", "GET vs POST?", "Quais são os status HTTP?"
  "O que é CORS?", "O que são headers?", "O que é um endpoint?"
  "O que são query params?"

⚙️ Avançado
  "O que é idempotência?", "O que é rate limiting?", "O que é um API Gateway?"
  "Como funciona API assíncrona?", "O que são webhooks?", "WebSocket vs Polling?"

📄 Práticas
  "Como documentar uma API?", "Como versionar uma API?", "Como tratar erros?"
  "Quais os cuidados de segurança?"

Digite sua pergunta!`,
    glossario: null
  }
];
