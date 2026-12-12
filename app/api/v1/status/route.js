import database from "@/infra/database";

// Sem isso o Next poderia gerar a resposta uma vez só, no build.
export const dynamic = "force-dynamic";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  // Quebra proposital: versão errada para testar o CI.
  const versao = "16.0";

  const resultadoMaxConexoes = await database.query("SHOW max_connections;");
  const maxConexoes = Number(resultadoMaxConexoes.rows[0].max_connections);

  const resultadoConexoesAbertas = await database.query({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });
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
