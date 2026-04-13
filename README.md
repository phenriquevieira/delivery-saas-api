# Delivery SaaS API

Backend SaaS multi-tenant para delivery de restaurantes com NestJS, Prisma, PostgreSQL, JWT, Swagger e Docker.

## Stack

- NestJS
- Prisma ORM
- PostgreSQL
- JWT Auth
- Swagger
- Docker / Docker Compose

## Visão da Arquitetura

O projeto foi organizado em camadas inspiradas em DDD e SOLID:

- `src/core`: infraestrutura compartilhada, autenticação, banco e recursos transversais
- `src/modules`: módulos de domínio e aplicação
- `prisma`: schema e seed do banco

Cada módulo concentra:

- `application`: regras de aplicação e acesso ao repositório via Prisma
- `presentation`: controllers e DTOs

## Multi-tenancy

O tenant principal é o `Restaurant`. As entidades transacionais ficam associadas a `restaurantId`.

As requisições autenticadas usam:

- JWT com `sub`, `email`, `role` e `restaurantId`
- Header opcional `x-tenant-id` para integração externa, validado contra o token quando presente

## Principais recursos

- Autenticação com login e registro
- CRUD de restaurantes
- CRUD de usuários
- CRUD de clientes
- CRUD de endereços
- CRUD de produtos
- CRUD de cupons
- CRUD de formas de pagamento
- CRUD de histórico do cliente
- CRUD de vendas com itens do pedido
- Swagger em `/docs`

## Como rodar

1. Copie o arquivo de ambiente:

```bash
cp .env.example .env
```

2. Suba os containers:

```bash
docker compose up --build
```

3. Aplique migrations localmente se desejar trabalhar sem rebuild:

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run start:dev
```

## Seed inicial

Usuário demo:

- Email: `admin@restaurante.com`
- Senha: `admin123`

## Webhooks / n8n

As rotas autenticadas podem ser consumidas pelo n8n via webhook usando:

- `Authorization: Bearer <token>`
- `x-tenant-id: <restaurantId>` quando fizer sentido explicitar o tenant

## Observações

- Não consegui executar instalação de dependências nem build neste ambiente, então a estrutura foi preparada de forma consistente, mas a validação final depende de `npm install`, migration e bootstrap do container no seu ambiente.
