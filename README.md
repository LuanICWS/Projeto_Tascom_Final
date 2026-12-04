# Projeto Tascom: Finanças Pessoais

Sistema para organizar gastos pessoais por categoria, com login. Tem uma API REST em NestJS e uma interface simples em React.

## Estrutura

- `Back_End/`: API em NestJS, TypeScript, TypeORM e SQLite, com login JWT e documentação Swagger.
- `Front_End/`: interface em React (Vite), com tela de login, categorias e gastos.

## Como rodar

Requisitos: Node.js 20.19 ou mais novo, npm e Git. Use dois terminais.

### 1. Back-end

```bash
cd Back_End
npm install
copy .env.example .env      # no Linux/macOS: cp .env.example .env
```

Abra o `.env` e preencha `JWT_SECRET` (um texto longo qualquer) e `JWT_EXPIRES_IN` (por exemplo `1h`). Depois:

```bash
npm run migration:run
npm run start:dev
```

A API sobe em http://localhost:3000 e a documentação (Swagger) em http://localhost:3000/docs.

### 2. Front-end

```bash
cd Front_End
npm install
npm run dev
```

Abra http://localhost:5173, cadastre um usuário na tela inicial e use o sistema.

## Mais detalhes

As rotas, regras de negócio e variáveis de ambiente da API estão em [Back_End/README.md](Back_End/README.md).