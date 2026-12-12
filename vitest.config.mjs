import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o servidor de produção (`next start`) antes dos testes e o
    // desliga ao final, mesmo que algum teste falhe.
    globalSetup: ["./tests/servidor.js"],
    testTimeout: 15000,
  },
});
