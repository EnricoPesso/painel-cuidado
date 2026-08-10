# Painel de cuidado para filhos de pais idosos

*Métodos Ágeis e Desenvolvimento de Software · Ibmec BH*

Um painel para o **filho adulto** que unifica **risco financeiro** e **saúde** do pai ou mãe idoso:
aprende o padrão normal, detecta desvio e alerta — **sem exigir que a pessoa idosa instale, aprenda
ou coopere com nada além do WhatsApp que ela já usa.**

```
aprender o padrão normal → detectar desvio → alertar o filho
```

Um remédio não tomado por três dias e um golpe chegando no WhatsApp dela são o mesmo tipo de evento:
algo saiu do padrão. **Um motor, um painel, duas fontes de sinal.**

---

## Estado: Sprint 0 — Descoberta

Nenhuma linha de código ainda, e isso é intencional. O Sprint 0 existe para derrubar hipóteses
erradas antes de custarem engenharia. A stack está decidida e o setup técnico corre em paralelo às
entrevistas.

> Tudo na documentação é pesquisa de escrivaninha — **hipótese, não conclusão**. Nenhuma entrevista
> formal foi realizada até aqui.

---

## Por onde começar

| Documento | Conteúdo |
|---|---|
| [`CLAUDE.md`](./CLAUDE.md) | **As regras operacionais.** Leia antes de contribuir |
| [`sessões.md`](./sessões.md) | Histórico de trabalho ← **ler sempre ao iniciar** |
| [`00-README.md`](./00-README.md) | Índice, as três decisões, pendências de pesquisa |
| [`01-visao-produto.md`](./01-visao-produto.md) | Problema, solução, personas, escopo, mercado |
| [`02-backlog-sprints.md`](./02-backlog-sprints.md) | Escopo, Sprints 0–4, riscos, métrica de sucesso |
| [`03-benchmark-internacional.md`](./03-benchmark-internacional.md) | EUA |
| [`04-benchmark-iberoamerica.md`](./04-benchmark-iberoamerica.md) | Espanha, México, Colômbia |
| [`05-roteiros-entrevista.md`](./05-roteiros-entrevista.md) | Roteiros do Sprint 0 |
| [`06-stack-tecnica.md`](./06-stack-tecnica.md) | Stack, modelo de dados, estrutura de pastas |

---

## Stack

Next.js (App Router) + TypeScript · Tailwind + shadcn/ui · Supabase (Postgres) ·
WhatsApp Cloud API · Claude API · Vercel

Justificativa de cada escolha em [`06-stack-tecnica.md`](./06-stack-tecnica.md).

---

## Setup

```bash
cp .env.example .env.local   # preencha; nunca commite
npm install
npm run dev
```

Comandos obrigatórios antes de qualquer merge estão na **Regra 5.1** do
[`CLAUDE.md`](./CLAUDE.md).

---

## Duas regras que valem para qualquer contribuição

**Dados de entrevista não entram neste repositório.** Áudio, transcrição e notas com nome são dados
pessoais de terceiros, gravados sob a promessa explícita de que não circulariam. O que entra em
`sessões.md` é o *perfil* e a hipótese que a entrevista moveu — nunca a pessoa.

**Nenhuma afirmação de mercado sem fonte.** E, ao falar de concorrentes, use *"não identificamos"* —
nunca *"não existe"*.
