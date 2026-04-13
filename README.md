# Delivery SaaS API

Backend SaaS multi-tenant para delivery de restaurantes, desenvolvido com NestJS, Prisma e PostgreSQL. A API foi pensada para ser consumida por fluxos do n8n via webhook, que por sua vez podem se integrar ao WhatsApp.

Este README foi escrito como um guia de onboarding para qualquer dev conseguir subir o projeto pela primeira vez sem depender de contexto prévio.

## Visão geral

O sistema atende um cenário de delivery para restaurantes em modelo multi-tenant.

Cada restaurante é um tenant, e os dados transacionais são isolados por `restaurantId`.

Principais entidades já modeladas:

- Restaurantes
- Usuários
- Clientes
- Endereços
- Produtos
- Vendas / Pedidos
- Itens do pedido
- Histórico do cliente
- Cupons de desconto
- Formas de pagamento

## Stack e versões

As versões abaixo refletem o que está configurado neste projeto hoje.

### Runtime e infraestrutura

- Node.js: `20` via [Dockerfile](/Users/pedro/Documents/delivery-saas-backend/Dockerfile)
- PostgreSQL: `16-alpine` via [docker-compose.yml](/Users/pedro/Documents/delivery-saas-backend/docker-compose.yml)
- Docker Compose: arquivo no padrão `3.9`

### Backend

- NestJS: `10.4.2`
- Prisma: `5.20.0`
- Prisma Client: `5.20.0`
- Swagger: `8.0.7`
- TypeScript: `5.5.4`
- JWT: `@nestjs/jwt 10.2.0`
- Passport JWT: `4.0.1`
- Class Validator: `0.14.1`
- Class Transformer: `0.5.1`
- Bcrypt: `5.1.1`

## Arquitetura do projeto

O projeto foi organizado com uma base inspirada em DDD e SOLID.

### Estrutura principal

- `src/core`
  Recursos compartilhados da aplicação, como autenticação, decorators, utilitários e acesso ao banco.

- `src/modules`
  Módulos de domínio e aplicação.

- `prisma`
  Schema do banco e seed inicial.

### Organização interna dos módulos

Cada módulo foi estruturado para separar responsabilidades:

- `application`
  Regras de aplicação e orquestração de acesso a dados.

- `presentation`
  Controllers, DTOs e contratos HTTP.

## Multi-tenancy

O tenant principal é o `Restaurant`.

As entidades de negócio associadas ao tenant possuem `restaurantId`.

As requisições autenticadas trabalham com:

- JWT contendo `sub`, `email`, `role` e `restaurantId`
- Header opcional `x-tenant-id`

Quando o header `x-tenant-id` é enviado junto com o token, ele é validado contra o tenant do token.

Nas rotas de domínio multi-tenant, a API exige contexto de tenant via:

- `restaurantId` no token
- ou `x-tenant-id` no header

## Funcionalidades implementadas

- Autenticação com login e registro
- CRUD de restaurantes
- CRUD de usuários
- CRUD de clientes
- CRUD de endereços
- CRUD de produtos
- CRUD de cupons
- CRUD de formas de pagamento
- CRUD de histórico do cliente
- CRUD de vendas/pedidos com itens
- Documentação Swagger

## Pré-requisitos

Você pode executar o projeto de 2 formas:

- com Docker, que é o caminho mais simples para onboarding
- sem Docker, rodando tudo localmente

### Opção 1: com Docker

Instale:

- Docker Desktop
- Docker Compose

Verifique:

```bash
docker --version
docker compose version
```

### Opção 2: sem Docker

Instale:

- Node.js 20
- npm
- PostgreSQL 16

Verifique:

```bash
node -v
npm -v
psql --version
```

## Configuração do ambiente

Na raiz do projeto, crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Arquivo base disponível em [.env.example](/Users/pedro/Documents/delivery-saas-backend/.env.example).

### Variáveis de ambiente

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@db:5432/delivery_saas?schema=public
JWT_SECRET=change-me
JWT_EXPIRES_IN=1d
SWAGGER_PATH=docs
```

### Atenção para `DATABASE_URL`

Se estiver rodando com Docker Compose, a URL pode continuar assim:

```env
DATABASE_URL=postgresql://postgres:postgres@db:5432/delivery_saas?schema=public
```

Se estiver rodando localmente sem Docker, normalmente você vai trocar `db` por `localhost`:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/delivery_saas?schema=public
```

## Como executar com Docker

Este é o fluxo recomendado para qualquer dev entrando no projeto.

### 1. Acesse a pasta do projeto

```bash
cd '/Users/pedro/Documents/delivery-saas-backend'
```

### 2. Crie o `.env`

```bash
cp .env.example .env
```

### 3. Suba os containers

```bash
docker compose up --build
```

Esse comando sobe:

- API NestJS
- Banco PostgreSQL

### 4. Em outro terminal, execute as migrations

Se o container da API já estiver no ar, aplique as migrations:

```bash
docker compose exec api npx prisma migrate dev --name init
```

Se preferir apenas gerar o client:

```bash
docker compose exec api npx prisma generate
```

### 5. Rode o seed

```bash
docker compose exec api npm run seed
```

### 6. Acesse a API

- API: [http://localhost:3000](http://localhost:3000)
- Swagger: [http://localhost:3000/docs](http://localhost:3000/docs)

## Como executar sem Docker

Use este fluxo se quiser desenvolver localmente com mais controle.

### 1. Acesse a pasta do projeto

```bash
cd '/Users/pedro/Documents/delivery-saas-backend'
```

### 2. Crie o `.env`

```bash
cp .env.example .env
```

### 3. Ajuste a conexão do banco

No `.env`, troque o host do banco para `localhost`, se necessário:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/delivery_saas?schema=public
```

### 4. Instale as dependências

```bash
npm install
```

### 5. Gere o Prisma Client

```bash
npx prisma generate
```

### 6. Rode a migration inicial

```bash
npx prisma migrate dev --name init
```

### 7. Rode o seed

```bash
npm run seed
```

### 8. Inicie a aplicação

```bash
npm run start:dev
```

### 9. Acesse a aplicação

- API: [http://localhost:3000](http://localhost:3000)
- Swagger: [http://localhost:3000/docs](http://localhost:3000/docs)

## Scripts disponíveis

Definidos em [package.json](/Users/pedro/Documents/delivery-saas-backend/package.json):

```bash
npm run build
npm run start
npm run start:dev
npm run start:prod
npm run prisma:generate
npm run prisma:migrate
npm run prisma:deploy
npm run seed
```

## Banco de dados

O schema Prisma está em [prisma/schema.prisma](/Users/pedro/Documents/delivery-saas-backend/prisma/schema.prisma).

Principais enums:

- `UserRole`
- `OrderStatus`
- `PaymentStatus`
- `DiscountType`

O banco foi modelado para refletir o cenário de delivery multi-tenant.

## Seed inicial

O seed está em [prisma/seed.ts](/Users/pedro/Documents/delivery-saas-backend/prisma/seed.ts).

Ele cria:

- 1 restaurante demo
- 1 usuário administrador demo

### Credenciais iniciais

- Email: `admin@restaurante.com`
- Senha: `admin123`

## Autenticação

As rotas de autenticação estão em:

- [src/core/auth/auth.controller.ts](/Users/pedro/Documents/delivery-saas-backend/src/core/auth/auth.controller.ts)

Endpoints principais:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Como autenticar

1. Faça login em `POST /api/auth/login`
2. Copie o `accessToken`
3. Envie nas próximas requisições:

```http
Authorization: Bearer <token>
```

### Header de tenant

Quando necessário, envie também:

```http
x-tenant-id: <restaurantId>
```

## Swagger

A documentação Swagger é gerada automaticamente.

### URL padrão

- [http://localhost:3000/docs](http://localhost:3000/docs)

### O que você encontra no Swagger

- rotas disponíveis
- payloads esperados
- autenticação Bearer
- header `x-tenant-id`

## Integração com n8n

Como a API será consumida pelo n8n via webhook, o fluxo esperado é:

1. o n8n recebe um webhook/evento
2. o n8n autentica na API
3. o n8n envia requests para os endpoints necessários
4. o n8n usa o token JWT e, se necessário, o `x-tenant-id`

Exemplo de headers:

```http
Authorization: Bearer <token>
x-tenant-id: <restaurantId>
```

## Estrutura de rotas principais

Rotas já expostas:

- `/api/auth`
- `/api/restaurants`
- `/api/users`
- `/api/customers`
- `/api/addresses`
- `/api/products`
- `/api/coupons`
- `/api/payment-methods`
- `/api/customer-history`
- `/api/orders`

## Troubleshooting

### Erro de conexão com o banco

Verifique:

- se o PostgreSQL está rodando
- se a `DATABASE_URL` está correta
- se a porta `5432` está disponível

### Erro de migration

Tente novamente nesta ordem:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### Swagger não abre

Verifique:

- se a aplicação iniciou sem erro
- se a variável `SWAGGER_PATH=docs`
- se a API está respondendo em `http://localhost:3000`

### Porta 3000 ocupada

Altere a variável no `.env`:

```env
PORT=3001
```

E, se usar Docker, suba novamente:

```bash
docker compose up --build
```

## Observações importantes

- O projeto foi estruturado e versionado localmente, mas a validação completa ainda depende de instalar as dependências e rodar as migrations no ambiente do time.
- Se o objetivo for produção, o próximo passo recomendado é adicionar testes automatizados, controle de permissões por perfil e pipeline de CI/CD.
- Para integração externa via n8n, é recomendável criar depois endpoints orientados a casos de uso específicos, além dos CRUDs básicos.

## Arquivos principais

- [README.md](/Users/pedro/Documents/delivery-saas-backend/README.md)
- [package.json](/Users/pedro/Documents/delivery-saas-backend/package.json)
- [Dockerfile](/Users/pedro/Documents/delivery-saas-backend/Dockerfile)
- [docker-compose.yml](/Users/pedro/Documents/delivery-saas-backend/docker-compose.yml)
- [prisma/schema.prisma](/Users/pedro/Documents/delivery-saas-backend/prisma/schema.prisma)
- [src/main.ts](/Users/pedro/Documents/delivery-saas-backend/src/main.ts)
- [src/app.module.ts](/Users/pedro/Documents/delivery-saas-backend/src/app.module.ts)
