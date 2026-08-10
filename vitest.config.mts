import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Extensão .mts, não .ts: o Vite avisa que carregar sintaxe ESM como CommonJS
// deixa de ser suportado no `configLoader: 'native'`, que vira o padrão.
//
// Sem `vite-tsconfig-paths`: o Vite resolve os paths do tsconfig nativamente por
// `resolve.tsconfigPaths`. Uma dependência a menos — e dependência nova é
// superfície nova (Regra 4.5).
//
// Limitação declarada, não contornável: o Vitest NÃO suporta Server Components
// `async`. Componentes assíncronos do painel se provam por teste manual ou E2E,
// e isso é declarado na entrega — nunca omitido para a suíte parecer completa.
export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'jsdom',
    include: ['{app,lib,components}/**/*.{test,spec}.{ts,tsx}'],
  },
})
