import { Client } from "pg";

// Na Vercel (ex.: preview com Neon) existe a DATABASE_URL, que é preferida.
// Bancos gerenciados exigem SSL; o Postgres local do Docker não usa SSL.
function obterConfiguracao() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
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
