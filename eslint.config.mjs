import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

// Os testes são E2E: acessam o servidor e o banco de verdade (ver AGENTS.md).
const mensagemSemMocks =
  "Mocks são proibidos: os testes acessam o servidor e o banco de verdade (ver AGENTS.md).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.js"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-mocks-import": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: mensagemSemMocks,
          doMock: mensagemSemMocks,
          hoisted: mensagemSemMocks,
          importMock: mensagemSemMocks,
          mocked: mensagemSemMocks,
          fn: mensagemSemMocks,
          spyOn: mensagemSemMocks,
          stubGlobal: mensagemSemMocks,
          stubEnv: mensagemSemMocks,
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
