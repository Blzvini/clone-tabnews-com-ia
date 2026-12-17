import { Client } from "pg";

// Na Vercel o banco chega por uma URL: a DATABASE_URL_PROD em production e
// a DATABASE_URL no preview. Quando existe, ela é preferida.
function obterUrlDoBanco() {
  if (process.env.VERCEL_ENV === "production") {
    return process.env.DATABASE_URL_PROD;
  }

  return process.env.DATABASE_URL;
}

// Bancos gerenciados exigem SSL; o Postgres local do Docker não usa SSL.
function obterConfiguracao() {
  const urlDoBanco = obterUrlDoBanco();

  if (urlDoBanco) {
    return {
      connectionString: urlDoBanco,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão, roda a consulta e fecha a conexão, mesmo se der erro.
async function query(consulta) {
  const cliente = new Client(obterConfiguracao());

  await cliente.connect();

  try {
    return await cliente.query(consulta);
  } finally {
    await cliente.end();
  }
}

const database = { query };

export default database;
