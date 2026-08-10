import { expect, test } from 'vitest'
import { formatarSeveridade } from '@/lib/toolchain-sonda'

// Este arquivo NÃO testa produto — não existe produto ainda (Sprint 0).
// Ele prova que o ferramental da Regra 5.1 está de fato ligado: que o Vitest roda,
// que o ambiente jsdom sobe, e que o alias `@/*` do tsconfig resolve dentro do Vitest.
// Sem ele, `npx vitest run` sairia com "no test files" — que é verde por ausência,
// não por funcionamento, e a Regra 5.3 não aceita isso como prova.
//
// Some quando as áreas de veredito binário da 5.1.1 ganharem seus testes de verdade.

test('o ambiente jsdom está disponível', () => {
  expect(typeof document).toBe('object')
})

test('o alias @/* resolve dentro do Vitest', () => {
  expect(formatarSeveridade(3)).toBe('alta')
})
