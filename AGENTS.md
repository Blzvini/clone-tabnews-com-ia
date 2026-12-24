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

## Fluxo de trabalho (GitHub Flow)

- Nunca faça commit direto na `main`. Toda mudança passa por uma branch e um PR.
- Antes de criar a branch, atualize a `main`: `git checkout main && git pull`.
  A branch sempre parte da `main` atualizada.
- Dê à branch um nome curto e descritivo, em português (ex.: `rota-status`).
- Faça os commits na branch, envie com `git push -u origin <branch>` e abra o
  PR para a `main` com `gh pr create`.
- Depois do merge, apague a branch remota e a local, e volte para a `main`
  atualizada:
  `git checkout main && git pull && git branch -d <branch> && git push origin --delete <branch>`
  (se o merge já apagou a remota, `gh pr merge --delete-branch` faz as duas coisas).
