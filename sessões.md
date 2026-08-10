# Sessões

Registro de cada sessão e sprint do projeto, em ordem cronológica.

Este arquivo é a **memória persistente do projeto entre sessões** (Regra 3 do [`CLAUDE.md`](./CLAUDE.md)).
Existe para documentar o que foi feito, decidido e aprendido. **Leia antes de responder qualquer coisa
ao iniciar uma sessão**, localize o último bloco `Próximos passos` e confirme com o dono:
*"Paramos em X. Seguimos daí?"*

---

## Contexto do negócio

**O que é.** Um painel para o **filho adulto** que unifica **risco financeiro** e **saúde** do pai ou
mãe idoso: aprende o padrão normal, detecta desvio e alerta. Trabalho da disciplina *Métodos Ágeis e
Desenvolvimento de Software · Ibmec BH*.

**A restrição que define tudo.** Dar visibilidade ao filho **com o mínimo de cooperação exigida da
pessoa idosa e o mínimo de sensação de controle sobre ela**. Não é requisito de interface — é
restrição de arquitetura, e elimina de saída câmera, rastreamento contínuo e app que ela precise
lembrar de abrir. **Consequência: a pessoa idosa não instala nada.** O canal dela é o WhatsApp que
ela já usa há anos.

**Uma espinha técnica, duas fontes de sinal.**

```
aprender o padrão normal → detectar desvio → alertar o filho
```

Um remédio não tomado por três dias e um golpe chegando no WhatsApp dela são o mesmo tipo de evento:
algo saiu do padrão. Um motor, um painel, duas fontes.

**Por quem se paga e quem usa.** Quem paga é o filho (35–55, trabalha em tempo integral, sente culpa
e ansiedade, já teve um susto). Quem precisa aderir é ela (75+, perda funcional que não reconhece,
valoriza autonomia acima de segurança, **sabota qualquer coisa que a faça se sentir incapaz**). São
pessoas diferentes com interesses que não coincidem — e é aí que o produto vive ou morre.

**O whitespace.** Os americanos (EverSafe, Carefull, True Link) cuidam do dinheiro; os
ibero-americanos (Kwido, Tucuvi, ANA Care, Medisafe) cuidam da saúde. **Ninguém junta as duas
colunas**, e na Ibero-América não identificamos nenhum produto de proteção financeira do idoso — o
que existe é cartilha de banco. Conselho, não software.

**O diferencial brasileiro.** Lá fora o golpe se materializa como transação, e por isso os produtos
leem a conta bancária. **Aqui o golpe chega por WhatsApp antes de virar Pix.** Interceptar na
mensagem é intervir mais cedo, não exige Open Finance e é culturalmente correto. Não é adaptação do
modelo americano — é outro modelo para um problema que se comporta de outro jeito.

**As três decisões, em uma linha cada.**
1. A pessoa idosa não instala nada.
2. Dinheiro antes de saúde — se o semestre apertar, corta-se o commodity e entrega-se o diferencial.
3. Interceptar na mensagem, não na transação.

**Estado atual: Sprint 0 — Descoberta.** Cinco entrevistas com cuidadores familiares e uma com a
persona secundária, usando [`05-roteiros-entrevista.md`](./05-roteiros-entrevista.md). A **stack já
está decidida** ([`06-stack-tecnica.md`](./06-stack-tecnica.md): Next.js + Supabase + WhatsApp Cloud
API + Claude, na Vercel) e o setup técnico corre em paralelo — mas o Sprint 1 não começa antes do
relatório de descoberta existir.

**A espinha técnica em uma linha:** tabela `eventos` única para golpe e para dose perdida, com
`payload` em `jsonb`. É isso que permite dinheiro e saúde no mesmo painel sem duplicar código — o
argumento técnico que sustenta a tese do produto.

**Honestidade metodológica (vale como regra).** Tudo é pesquisa de escrivaninha; nenhuma entrevista
formal foi feita. Ordem dos sprints, dor prioritária e personas são **hipóteses**. O Sprint 0 existe
para derrubar as erradas — e se derrubar, o método funcionou. Ao falar de concorrentes, use
**"não identificamos"**, nunca "não existe".

Detalhamento em [`00-README.md`](./00-README.md), [`01-visao-produto.md`](./01-visao-produto.md) e
[`02-backlog-sprints.md`](./02-backlog-sprints.md).

---

## Template do registro

Formato canônico da Regra 3.3 do [`CLAUDE.md`](./CLAUDE.md). Campos sem conteúdo na sessão são
preenchidos com `—`, não removidos: campo ausente esconde etapa pulada.

```markdown
## Sessão NNN — AAAA-MM-DD

**Objetivo:** <o que se buscava nesta sessão>
**Sprint:** <0 | 1 | 2 | 3 | 4>

### Ferramental utilizado (Regra 1)
- skills / MCPs / agentes: ...

### Plano (Regra 2)
- <resumo ou link>
- Etapa DEV: Planner ☐ · Coder ☐ · Tester ☐ · Reviewer ☐

### Ações executadas
- [x] <ação> → `arquivo/afetado`
- [x] <ação> → resultado observado

### Segurança (Regra 4)
- Superfície de ataque: <o que um atacante ganha e quanto lhe custa>
- Lentes rodadas: <quantas, e o veredito de cada uma>
- Regime medido: <rajada / flood sustentado / concorrente — com números>

### Suítes (Regra 5)
- <comando> → <resultado>, por stack tocada
- Tentativas: <1 / 2 / 3 — parou>

### Decisões tomadas
- <decisão> — **motivo:** <por quê>

### Problemas em aberto
- <bloqueio ou dúvida pendente>

### Próximos passos
1. <próxima ação concreta>
```

**Sessão de entrevista (Sprint 0)** registra, em `Ações executadas`: perfil do entrevistado (não o
nome completo), configuração de cuidado (mora junto / longe / divide com irmãos / paga cuidador) e —
o que mais importa — **qual hipótese a entrevista confirmou ou derrubou**.

---

<!-- Registros a partir daqui, do mais antigo para o mais recente -->

## Sessão 001 — 2026-08-10

**Objetivo:** instalar as regras operacionais no repositório e dar ao projeto memória persistente.
**Sprint:** 0

### Ferramental utilizado (Regra 1)
- skills / MCPs / agentes: **nenhum aplicável.** Motivo: a tarefa é instanciar um template de
  governança já escrito pelo dono e redigir contexto de negócio a partir dos documentos do próprio
  repositório. As skills de gestão de `CLAUDE.md` disponíveis tratam de *revisar/melhorar* um arquivo
  existente, não de preencher um template fornecido.

### Plano (Regra 2)
- Copiar `CLAUDE-TEMPLATE.md` → `CLAUDE.md` preenchendo os três blocos `<!-- PREENCHER -->`
  (contexto do projeto · áreas de veredito binário · comandos por stack); depois dar a `sessões.md`
  um contexto de negócio e alinhar seu template ao formato da Regra 3.3.
- Etapa DEV: Planner ☐ · Coder ☐ · Tester ☐ · Reviewer ☐ — **não aplicável**, nenhuma linha de código
  foi escrita.

### Ações executadas
- [x] Extraído `files.zip` na raiz → `00-README.md`, `01-visao-produto.md`, `02-backlog-sprints.md`,
      `03-benchmark-internacional.md`, `04-benchmark-iberoamerica.md`, `05-roteiros-entrevista.md`
- [x] Criado `CLAUDE.md` a partir de `CLAUDE-TEMPLATE.md`, com os três blocos preenchidos
- [x] Bloco 1 — contexto do produto, restrição central, três decisões, personas, índice de documentos
      e nota de honestidade metodológica elevada a regra
- [x] Bloco 2 — oito áreas de veredito binário derivadas do domínio (ver `Decisões tomadas`)
- [x] Bloco 3 — **deixado explicitamente em aberto e marcado como bloqueio** (ver
      `Problemas em aberto`)
- [x] Acrescentada à Regra 4.1 uma tabela de adversários específicos do produto, e à Regra 4.5 a
      invariante de que conteúdo encaminhado pela pessoa idosa é a entrada mais hostil do sistema
- [x] Acrescentada seção `Regras específicas do domínio` com 8 invariantes do produto
- [x] `sessões.md` → contexto do negócio, template alinhado à Regra 3.3, este registro

### Segurança (Regra 4)
- Superfície de ataque: **nenhuma alterada.** Nenhum código, rota, dado ou dependência foi tocado —
  apenas documentos de governança.
- Lentes rodadas: **nenhuma.** Não há entrega em área de veredito binário; a Regra 4.3 não dispara.
- Regime medido: **—** (não aplicável).

### Suítes (Regra 5)
- **Nenhuma.** Não existe suíte: o projeto não tem código nem stack definida.
- Tentativas: —

### Decisões tomadas
- **`CLAUDE.md` é o formato canônico do registro de sessão; o template antigo de `sessões.md` foi
  substituído** — **motivo:** os dois divergiam (o antigo tinha `Participantes` e não tinha
  Ferramental, Segurança nem Suítes). Dois formatos concorrentes fazem o registro degradar até parar
  de acontecer, e o formato da Regra 3.3 é o único que força declarar ferramental, segurança e
  suítes.
- **As áreas de veredito binário (4.6) são oito:** classificação de risco de mensagem · vínculo
  filho↔perfil da pessoa idosa · autenticação e níveis graduais de permissão · palavra-código
  familiar · webhook do WhatsApp · dados sensíveis e base legal LGPD · entrega do alerta ao filho ·
  custo por mensagem recebida — **motivo:** são os pontos onde "melhorou" descreve um dano que
  continua acontecendo. Falso negativo no classificador não é métrica pior, é a pessoa idosa caindo
  no golpe *porque o produto disse que estava tudo bem*; alerta não entregue não é degradação, é a
  negação da proposta de valor inteira.
- **Entrega do alerta e custo por mensagem entraram como área binária, embora não sejam "segurança"
  no sentido clássico** — **motivo:** ambos são modos de falha silenciosa com adversário de custo
  zero. O canal do WhatsApp é público; quem o floda gasta nada e queima o orçamento do semestre.
- **A tabela de comandos por stack (5.1) ficou vazia, com bloqueio escrito, em vez de preenchida com
  comandos plausíveis** — **motivo:** comando inventado é pior que campo vazio. Levaria a reportar
  "verde" sem nada ter rodado, que é exatamente o que a Regra 5 existe para impedir.

### Problemas em aberto
- ⛔ **Stack não escolhida — bloqueia a Regra 5 por inteiro.** Enquanto a tabela 5.1 do `CLAUDE.md`
  estiver vazia não existe comando para provar que algo está verde, logo **nenhuma tarefa de código
  pode ser reportada como concluída**. Preencher é a primeira tarefa do Sprint 1, antes de qualquer
  arquivo de aplicação. *Prazo: até a abertura do Sprint 1.*
- `files.zip` e `CLAUDE-TEMPLATE.md` continuam na raiz. O zip é redundante com os arquivos extraídos;
  o template é a fonte reutilizável para outros repositórios. Decidir se ficam, se vão para uma
  subpasta ou se saem. *Não urgente.*
- O repositório não está sob controle de versão (`git init` nunca foi rodado). Sem isso não há
  histórico, não há como saber quem mudou o quê, e a Regra 2.4 (veredito antes do merge) não tem
  merge a que se aplicar.

### Próximos passos
1. **Rodar o Sprint 0 — nenhuma linha de código antes disso.** Entrevista 1 com a cuidadora familiar
   mais próxima (roteiro A de `05-roteiros-entrevista.md`) e pedir a ela indicação para as outras
   quatro.
2. Fechar as pendências de pesquisa do `00-README.md` — principalmente a **estatística de golpe
   recortada por idade**, hoje afirmada sem fonte.
3. Decidir a ordem dos Sprints 2 e 3 com base nas entrevistas, não com o palpite atual.
4. Definir a métrica de sucesso do MVP.
5. Escolher a stack e preencher a tabela 5.1 do `CLAUDE.md`.

---

## Sessão 002 — 2026-08-10

**Objetivo:** absorver a stack técnica no `CLAUDE.md` e fechar o bloqueio da Regra 5 aberto na
Sessão 001.
**Sprint:** 0

### Ferramental utilizado (Regra 1)
- MCP **context7** — documentação oficial de Next.js (`/vercel/next.js`) e Supabase
  (`/supabase/supabase`), consultada para não escrever comandos de memória.
- Rendeu **três correções** sobre o que eu teria escrito sozinho: `next lint` foi **removido no
  Next.js 16** (o comando é `npx eslint .`); **Vitest não suporta Server Components `async`**;
  `supabase migration up` é o comando de aplicar pendentes (`db reset` apaga o banco local).

### Plano (Regra 2)
- Ler `06-stack-tecnica.md`; refletir stack, arquitetura e invariantes no `CLAUDE.md`; substituir a
  tabela 5.1 bloqueada por comandos reais **verificados na documentação**; registrar aqui.
- Etapa DEV: Planner ☐ · Coder ☐ · Tester ☐ · Reviewer ☐ — **não aplicável**, nenhuma linha de
  código foi escrita.

### Ações executadas
- [x] Lido `06-stack-tecnica.md` (entregue pelo dono) → `CLAUDE.md`
- [x] `CLAUDE.md` → seções novas **Stack** e **Arquitetura — as duas peças que carregam a tese**
      (`eventos` como espinha; `/lib/canal` como adaptador), mais o doc 06 no índice
- [x] `CLAUDE.md` → **Estado atual** reescrito com a ordem de setup, promovendo os dois itens de
      maior risco (cadastro na Meta; classificador contra golpe brasileiro real) para o topo
- [x] `CLAUDE.md` 5.1 → **bloqueio fechado**, tabela preenchida com comandos verificados, mais uma
      subseção de notas do que mudou na documentação e não deve ser escrito de memória
- [x] `CLAUDE.md` 5.1.1 → definida a fronteira do que é coberto por teste automatizado (ver
      `Decisões tomadas`)
- [x] `CLAUDE.md` 4.6.1 → acrescentada a regra do **fallback do LLM**
- [x] `CLAUDE.md` → `Regras específicas do domínio` de 8 para 13 invariantes: dois textos para
      públicos diferentes · só Cloud API oficial · nada fora de `/lib/canal` conhece o canal ·
      `nivel_permissao` desde a primeira migração · todo evento na tabela `eventos`
- [x] `sessões.md` → contexto do negócio atualizado com a stack e a espinha técnica

### Segurança (Regra 4)
- Superfície de ataque: **nenhuma alterada** — nenhum código, rota, dado ou dependência foi tocado.
  A escolha da Cloud API oficial em vez de biblioteca não-oficial **reduz** superfície futura (não
  depende de engenharia reversa nem arrisca banimento do número), mas isso ainda é decisão em
  documento, não em código.
- Lentes rodadas: **nenhuma.** Nenhuma entrega em área de veredito binário; a Regra 4.3 não dispara.
- Regime medido: **—** (não aplicável).

### Suítes (Regra 5)
- **Nenhuma rodada.** Os comandos da tabela 5.1 estão verificados **na documentação oficial**, não
  por execução — não existe `package.json` nem projeto Supabase ainda. **A primeira execução real
  de cada comando é parte do setup e tem de ser registrada**, porque documentação correta e ambiente
  funcionando são coisas diferentes.
- Tentativas: —

### Decisões tomadas
- **A cobertura de teste automatizado é exatamente o conjunto das áreas de veredito binário (4.6)** —
  **motivo:** havia contradição real entre dois documentos corretos. O `06-stack-tecnica.md` tira
  "testes extensivos" de escopo e manda cobrir classificador e regras de severidade; a Regra 4.6
  lista oito áreas onde "melhorou" não é veredito, incluindo autorização, vínculo e webhook. Cobrir
  só duas deixaria três áreas binárias provadas por teste manual, o que a Regra 4.3 não aceita. A
  resolução mantém o espírito do doc 06 (nada de cobertura ampla) e sobe a lista de 2 para 5 itens —
  todos funções puras em `/lib`, baratas de testar. *Reversível: se você discordar, é uma linha na
  5.1.1.*
- **Vercel Cron e `next build` entraram na tabela 5.1** — **motivo:** o build de produção pega classe
  de erro que `tsc` e Vitest não pegam em App Router, e é o que roda no deploy por push.
- **`/lib/canal` virou invariante de arquitetura, não sugestão** — **motivo:** o Plano B (Telegram) só
  é viável se nada fora dessa pasta souber o canal. Como invariante escrita, o Coder não pode
  importar SDK de canal numa rota "só dessa vez".

### Problemas em aberto
- ⚠️ **Comandos da 5.1 verificados por documentação, não por execução.** Fecham o bloqueio formal da
  Regra 5, mas a prova real vem no primeiro setup. *Prazo: primeira sessão de código.*
- Repositório ainda **fora do controle de versão** (`git init` nunca rodado). Sem isso não há merge a
  que aplicar a Regra 2.4. *Herdado da Sessão 001 — 1 sessão em aberto.*
- `files.zip` e `CLAUDE-TEMPLATE.md` continuam na raiz. *Herdado da Sessão 001 — não urgente.*
- **Testes do classificador dependem de um corpus.** A Regra 4.4 exige corpus **adversarial**
  (mensagens reescritas para escapar), e o item 2 da ordem de setup pede 5 golpes brasileiros reais.
  Ninguém coletou esses golpes ainda. Peça prints às pessoas entrevistadas no Sprint 0 — elas têm.

### Próximos passos
1. **Cadastro no Meta for Developers** — caminho crítico, a aprovação demora. Começa hoje, em
   paralelo às entrevistas.
2. **Coletar 5 golpes brasileiros reais** e testar o classificador contra eles. Se falhar, isso muda
   o produto — e tem de aparecer na semana 1.
3. Rodar o Sprint 0: entrevista 1 com a cuidadora familiar mais próxima (roteiro A).
4. `git init` + repo no GitHub, antes de existir código para versionar.
5. Setup Next.js + Supabase e **rodar cada comando da 5.1 de verdade**, registrando o resultado.
