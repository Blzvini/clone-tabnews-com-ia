import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra 'Em construção'", async () => {
    const resposta = await fetch(`${urlBase}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    expect(html).toContain("Em construção");
  });
});

describe("GET de um endereço que não existe", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/endereco-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
