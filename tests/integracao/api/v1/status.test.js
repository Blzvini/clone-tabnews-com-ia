import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = new Date(corpo.atualizado_em).toISOString();
    expect(corpo.atualizado_em).toBe(atualizadoEm);
    expect(Math.abs(Date.now() - Date.parse(atualizadoEm))).toBeLessThan(60000);

    expect(corpo.dependencias.banco_de_dados).toEqual({
      versao: "19.0",
      max_conexoes: 100,
      // Só a conexão que a própria rota abriu para fazer essa contagem.
      conexoes_abertas: 1,
    });
  });

  // Quebra proposital: teste sem expect para testar o ESLint no CI.
  test("responde sem erro", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
