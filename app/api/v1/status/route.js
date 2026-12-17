import database from "@/infra/database";

// Sem isso o Next poderia gerar a resposta uma vez só, no build.
export const dynamic = "force-dynamic";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  const resultadoVersao = await database.query("SHOW server_version;");
  const versao = resultadoVersao.rows[0].server_version;

  const resultadoMaxConexoes = await database.query("SHOW max_connections;");
  const maxConexoes = Number(resultadoMaxConexoes.rows[0].max_connections);

  // current_database() funciona tanto com as credenciais separadas quanto
  // com a DATABASE_URL, onde não existe POSTGRES_DB.
  const resultadoConexoesAbertas = await database.query(
    "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = current_database();",
  );
  const conexoesAbertas = resultadoConexoesAbertas.rows[0].total;

  return Response.json({
    atualizado_em: atualizadoEm,
    dependencias: {
      banco_de_dados: {
        versao,
        max_conexoes: maxConexoes,
        conexoes_abertas: conexoesAbertas,
      },
    },
  });
}
