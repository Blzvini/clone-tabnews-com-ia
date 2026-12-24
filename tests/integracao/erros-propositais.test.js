import { expect, test, vi } from "vitest";

const variavelNaoUsada = 42;

test("usa um mock", () => {
  const funcaoFalsa = vi.fn();
  funcaoFalsa();
  expect(funcaoFalsa).toHaveBeenCalled();
});

test("tem um expect que nunca é executado", () => {
  const condicao = false;
  if (condicao) {
    expect(condicao).toBe(true);
  }
});
