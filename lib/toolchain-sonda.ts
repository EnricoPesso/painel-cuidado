// Sonda do ferramental — existe só para o teste em `toolchain.test.ts` provar que o
// alias `@/*` resolve dentro do Vitest. NÃO é a regra de severidade do produto:
// aquela é área de veredito binário (CLAUDE.md 5.1.1) e nasce com teste próprio,
// derivada das entrevistas do Sprint 0, não de um palpite.
//
// Apagar quando `lib/eventos/` existir.
export function formatarSeveridade(nivel: number): string {
  if (nivel >= 3) return 'alta'
  if (nivel === 2) return 'media'
  return 'baixa'
}
