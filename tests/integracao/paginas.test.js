import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra 'Em construção'", async () => {
    const resposta = await fetch(`${urlBase}/`);
    const html = await resposta.text();
    // Remove o <head> e os <script> e olha só o conteúdo visível: o <title>
    // da aba também tem "Em construção" (e o Next o repete nos scripts), o
    // que faria o teste passar mesmo com o conteúdo da página quebrado.
    const conteudoVisivel = html
      .replace(/<head[\s\S]*?<\/head>/, "")
      .replace(/<script[\s\S]*?<\/script>/g, "");

    expect(resposta.status).toBe(200);
    expect(conteudoVisivel).toContain("Em construção");
  });
});

describe("GET de um endereço que não existe", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/endereco-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
