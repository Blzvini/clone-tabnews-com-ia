import { spawn } from "node:child_process";
import database from "../infra/database.js";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;
const TEMPO_LIMITE_MS = 30000;

async function esperarServidor() {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${URL_BASE} a tempo.`);
}

async function esperarBancoDeDados() {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    try {
      await database.query("SELECT 1;");
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(
    "O banco de dados não respondeu a tempo. Ele está de pé? Rode `npm run services:up`.",
  );
}

export default async function iniciarServidor({ provide }) {
  // O `next start` só carrega o `.env.production`; os testes usam o banco
  // local, então as credenciais do `.env.development` são carregadas aqui e
  // repassadas ao servidor pelo `process.env`.
  process.loadEnvFile(".env.development");

  await esperarBancoDeDados();

  // Usa o build gerado por `next build` (rodado antes pelo `npm test`).
  const servidor = spawn("npx", ["next", "start", "--port", String(PORTA)], {
    stdio: "ignore",
    detached: true,
  });

  // Encerra o grupo de processos inteiro (npx e o next filho).
  const desligar = () => {
    try {
      process.kill(-servidor.pid, "SIGTERM");
    } catch {
      // O servidor já foi encerrado.
    }
  };

  try {
    await esperarServidor();
  } catch (erro) {
    desligar();
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return desligar;
}
