# AGENTS.md

Este arquivo orienta agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

Clone do **TabNews** construído com a ajuda de agentes de IA, como parte do **curso.dev**.

- Repositório: `Blzvini/clone-tabnews-com-ia` (GitHub)
- Idioma do projeto e da interface: português (pt-BR)

## Stack

- **Next.js** com **App Router** (diretório `app/`)
- **React**
- JavaScript puro (sem TypeScript)

As versões exatas estão no `package.json`.

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — sobe o build de produção
- `npm run services:up` — sobe o Postgres local no Docker (`infra/compose.yaml`)
- `npm test` — faz o build e roda os testes (o banco precisa estar de pé)

## Testes

- **Toda rota precisa de um teste E2E.** O teste acessa o servidor de verdade
  (`next start`, via `fetch`) e o banco de verdade (Postgres local do Docker):
  nada de mocks do servidor ou do banco.
- Os testes ficam em `tests/integracao/`, espelhando o caminho da rota (ex.:
  `/api/v1/status` → `tests/integracao/api/v1/status.test.js`).
- O `tests/servidor.js` carrega as credenciais do `.env.development`, espera o
  banco responder e sobe o servidor; a URL chega nos testes por
  `inject("urlBase")`.
