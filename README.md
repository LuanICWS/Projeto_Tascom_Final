# Projeto Tascom: API de Finanças Pessoais

API REST para organizar gastos pessoais. Cada gasto pode pertencer a uma categoria (Mercado, Transporte, Lazer...). O acesso é protegido por login com JWT.

## Tecnologias

- Node.js, TypeScript e NestJS
- TypeORM com SQLite (banco em um arquivo)
- class-validator para validação
- JWT e bcrypt para autenticação
- Swagger (OpenAPI) para documentação

## Como rodar

Requisitos: Node.js 20.19 ou mais novo, npm e Git.

```bash
git clone https://github.com/<seu-usuario>/projeto-tascom.git
cd projeto-tascom
npm install
copy .env.example .env      # no Linux/macOS: cp .env.example .env
```

Abra o arquivo `.env` e preencha os valores (veja a tabela abaixo). Depois:

```bash
npm run migration:run       # cria as tabelas no banco
npm run start:dev           # sobe a API em http://localhost:3000
```

A documentação interativa fica em **http://localhost:3000/docs**.

## Variáveis de ambiente

| Variável | Para que serve | Exemplo |
| --- | --- | --- |
| `JWT_SECRET` | Chave que assina os tokens |
| `JWT_EXPIRES_IN` | Validade do token | `1h` |

## Rotas

As rotas de `/auth/cadastro` e `/auth/login` são públicas. Todas as outras exigem o header `Authorization: Bearer <token>`.

| Método | Rota | O que faz |
| --- | --- | --- |
| POST | `/auth/cadastro` | Cadastra um usuário |
| POST | `/auth/login` | Faz login e devolve o `access_token` |
| GET | `/auth/perfil` | Mostra o usuário logado |
| POST | `/categorias` | Cria uma categoria |
| GET | `/categorias` | Lista as categorias |
| GET | `/categorias/:id` | Busca uma categoria |
| PATCH | `/categorias/:id` | Altera uma categoria |
| DELETE | `/categorias/:id` | Apaga uma categoria |
| POST | `/gastos` | Cria um gasto (opcionalmente com `categoriaId`) |
| GET | `/gastos` | Lista os gastos com a categoria de cada um |
| GET | `/gastos/:id` | Busca um gasto |
| PATCH | `/gastos/:id` | Altera um gasto |
| DELETE | `/gastos/:id` | Apaga um gasto |

## Como usar pelo Swagger

1. Abra `/docs`, cadastre um usuário em `POST /auth/cadastro` e faça login em `POST /auth/login`.
2. Copie o `access_token`, clique em **Authorize** e cole só o token.
3. Teste as rotas de categorias e gastos.

## Regras de negócio e erros

- Não é possível cadastrar duas categorias com o mesmo nome (409).
- O valor do gasto precisa ser maior que zero e a data deve estar no formato `2026-12-02` (400).
- Gasto com `categoriaId` inexistente responde 404.
- Apagar uma categoria mantém os gastos dela, com a categoria vazia.
- Sem token ou com token inválido a resposta é 401.
- Todo erro tem o mesmo formato: `statusCode`, `message`, `path` e `timestamp`.

## Estrutura

O projeto é dividido em camadas: o **controller** recebe a requisição, o **service** aplica as regras de negócio e o **repository** (TypeORM) acessa o banco.

```
src/
  auth/          cadastro, login, guard e decorator do usuário logado
  categorias/    módulo, controller, service, DTOs e entity
  gastos/        módulo, controller, service, DTOs e entity
  usuarios/      entity de usuário
  common/        filtro global de erros
  database/      configuração do CLI e migrations
```

## Migrations

```bash
npm run migration:generate -- src/database/migrations/NomeDaMigration
npm run migration:run
npm run migration:revert
```