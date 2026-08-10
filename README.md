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
| [`CLAUDE.md`](./CLAUDE.md) | **As regras operacionais deste projeto.** Leia antes de contribuir |
| [`sessões.md`](./sessões.md) | Histórico de trabalho ← **ler sempre ao iniciar** |
| [`00-README.md`](./00-README.md) | Índice, as três decisões, pendências de pesquisa |
| [`01-visao-produto.md`](./01-visao-produto.md) | Problema, solução, personas, escopo, mercado |
| [`02-backlog-sprints.md`](./02-backlog-sprints.md) | Escopo, Sprints 0–4, riscos, métrica de sucesso |
| [`03-benchmark-internacional.md`](./03-benchmark-internacional.md) | EUA |
| [`04-benchmark-iberoamerica.md`](./04-benchmark-iberoamerica.md) | Espanha, México, Colômbia |
| [`05-roteiros-entrevista.md`](./05-roteiros-entrevista.md) | Roteiros do Sprint 0 |
| [`06-stack-tecnica.md`](./06-stack-tecnica.md) | Stack, modelo de dados, estrutura de pastas |
| [`CLAUDE-TEMPLATE.md`](./CLAUDE-TEMPLATE.md) | ⚠️ **Não é o arquivo de regras deste projeto** — molde vazio e reutilizável. Os comandos da Regra 5.1 nele são exemplos de outra stack |

---

## Stack

Next.js (App Router) + TypeScript · Tailwind + shadcn/ui · Supabase (Postgres) ·
WhatsApp Cloud API · Claude API · Vercel

Justificativa de cada escolha em [`06-stack-tecnica.md`](./06-stack-tecnica.md).

---

## Pré-requisitos

- **Node.js** LTS
- **Supabase CLI** — exigido pela Regra 5.1 antes de qualquer merge que toque schema
- **Docker Desktop** — o `supabase start` sobe o Postgres local em container

> Sobre o Docker: `06-stack-tecnica.md` lista Docker em "fora de propósito", e está certo — isso se
> refere a **containerizar a aplicação** como arquitetura de deploy, que continua fora. Docker
> Desktop como pré-requisito **local** do Supabase CLI é outra coisa, e é obrigatório.

## Setup

```bash
# 1. app
cp .env.example .env.local   # preencha; nunca commite
npm install
npm run dev

# 2. banco local — exigido pela Regra 5.1 antes de qualquer merge
supabase start               # imprime URL e chaves LOCAIS; use essas no .env.local
supabase migration up
supabase gen types --lang typescript --local > lib/database.types.ts
```

> Os passos acima só funcionam a partir do item 3 da ordem de setup (repo + Next.js). **Hoje, em
> Sprint 0, `npm install` falha com ENOENT — é esperado**, ainda não existe `package.json`.

**`supabase migration up` aplica no banco LOCAL, não no hospedado.** Provar o schema localmente e
testar o painel contra o projeto hospedado é provar um schema e exercitar outro. Migrar o hospedado
é `supabase db push`, e é decisão do dono — não passo de setup.

Comandos obrigatórios antes de qualquer merge: **Regra 5.1** do [`CLAUDE.md`](./CLAUDE.md).

## Configuração de cada clone

**Obrigatório, e não é automático — o Git nunca ativa hooks sozinho:**

```bash
git config core.hooksPath .githooks
git config --local user.email "SEU_ID+SEU_LOGIN@users.noreply.github.com"
git config --local core.quotepath false
```

A primeira linha liga os hooks versionados (abaixo). A segunda mantém e-mail pessoal fora do metadado
imutável dos commits. A terceira faz o Git imprimir `sessões.md` legível — por padrão ele emite
`sess\303\265es.md`, e qualquer script ou CI que procure o nome do arquivo devolve zero resultados
**em silêncio**. Script que consome caminho do Git deve usar `-z` (`git diff --name-only -z`).

### Os hooks

| Hook | O que faz |
|---|---|
| `pre-commit` | Recusa o commit se as linhas **adicionadas** carregarem credencial ou dado pessoal de terceiro (telefone, CPF, marcador de ficha de campo) |
| `pre-push` | Recusa push direto para `main` — a declaração da Regra 4.6 mora no corpo do PR |

Os padrões vivem em `.githooks/padroes-*.txt` e `.githooks/` inteiro fica fora da varredura. Isso não
é organização: um hook que carrega os literais que procura **casa a própria linha-fonte e recusa o
commit que o instala** — foi medido, não suposto.

> Os hooks são a **primeira** camada e são contornáveis: valem só em quem rodar o `git config` acima,
> e `--no-verify` os desliga. Eles existem para dar erro cedo e barato, na sua máquina.
> A camada que **ninguém contorna** é a do servidor, abaixo.

### Proteção do lado do servidor

Este repositório é **público**, e é isso que torna gratuito o que em repositório privado exigiria
GitHub Pro:

| Mecanismo | Estado | O que faz |
|---|---|---|
| Ruleset `Protege main` | ativo | Exige pull request · bloqueia force-push · bloqueia deleção da branch |
| Secret scanning | ativo | Varre o histórico atrás de credencial |
| Push protection | ativo | **Recusa o push** que carrega segredo, antes de ele existir no servidor |

Público foi decisão consciente: o repositório não contém segredo nem dado de terceiro e, **por
política, nunca conterá** — ver as três regras no fim deste arquivo. Em troca, ganha-se a revogação
automática de chave que Anthropic e Supabase fazem quando o GitHub encontra uma, que **só funciona em
repositório público**.

## Fluxo de trabalho

```bash
git switch -c sprint0/minha-mudanca
git push -u origin sprint0/minha-mudanca
gh pr create        # as três linhas da Regra 4.6 vão no CORPO do PR
gh pr merge --squash --delete-branch
```

---

## Três regras que valem para qualquer contribuição

**1. Dados de entrevista não entram neste repositório.** Áudio, transcrição, print de golpe e notas
com nome são dados pessoais de terceiros, gravados sob a promessa explícita de que não circulariam.
O identificador que entra em `sessões.md` é **E1 a E6** — nunca nome, apelido, bairro, valor exato ou
data exata. A chave E1↔pessoa vive fora do repositório.

**2. Citação literal nunca entra em arquivo versionado**, nem anonimizada. O que entra é a paráfrase
e a hipótese que ela moveu. Uma frase idiossincrática de fala espontânea reidentifica melhor que um
nome, e a autorização dada na entrevista foi para **gravar**, não para publicar.

**3. Nenhuma afirmação de mercado sem fonte.** E, ao falar de concorrentes, use *"não identificamos"*
— nunca *"não existe"*.
