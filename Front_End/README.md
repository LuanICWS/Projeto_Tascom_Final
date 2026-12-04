# Front-end: Finanças

Interface em React (Vite) do sistema de finanças pessoais: login, cadastro, categorias e gastos, em tons de azul royal.

## Como rodar

A API (pasta `Back_End`) precisa estar rodando em http://localhost:3000.

```bash
npm install
npm run dev
```

Abra http://localhost:5173.

## Arquivos principais

- `src/api.js`: função que chama a API e envia o token JWT.
- `src/Login.jsx`: telas de login e cadastro.
- `src/Painel.jsx`: total gasto, categorias e lista de gastos.
- `src/App.jsx`: escolhe entre a tela de login e o painel.