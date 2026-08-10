import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Diretórios de ferramenta que não são código do projeto. Sem estas linhas o
    // `npx eslint .` da Regra 5.1 reporta problemas de arquivos que ninguém aqui
    // escreveu — e lint sujo por ruído alheio treina a equipe a ignorar o lint.
    ".remember/**",
    ".claude/**",
    "supabase/.temp/**",
    "coverage/**",
  ]),
]);

export default eslintConfig;
