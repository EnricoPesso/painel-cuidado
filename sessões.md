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

---

## Sessão 003 — 2026-08-10

**Objetivo:** criar o repositório Git e submetê-lo à revisão adversarial da Regra 4.3 **antes** do
primeiro push.
**Sprint:** 0

### Ferramental utilizado (Regra 1)
- **Workflow multiagente**: 4 lentes adversariais independentes + 1 crítico de completude, com
  perspectivas distintas (exfiltração de segredo · dado pessoal/LGPD · contradição entre peças ·
  completude técnica contra a documentação oficial).
- MCP **context7** — usado pela lente técnica para comparar o `.gitignore` com os templates oficiais
  do `create-next-app`, do Supabase CLI e da Vercel.
- `git check-ignore -q` como instrumento de prova, por **código de saída** e não por presença de
  saída — `-v` também imprime quando quem casa é uma **negação**, e ler isso como "ignorado" é falso
  positivo fácil.

### Plano (Regra 2)
- Criar repo local → `.gitignore`/`.env.example`/`README.md` → commit → **lentes adversariais** →
  aplicar achados → só então criar o remoto privado e empurrar.
- Etapa DEV: Planner ☐ · Coder ☐ · Tester ☐ · Reviewer ☑ — o papel de Reviewer foi exercido pelas
  lentes e pelo crítico, que **não escreveram** o que julgaram (Regra 2.2).

### Ações executadas
- [x] `git init -b main`, `.gitignore`, `.env.example`, `README.md` → commit `abf03e3`
- [x] Sessão interrompida com o crítico em execução; retomada lendo o disco **antes** de redespachar
      (Lição 6) → 4 lentes já haviam concluído e o trabalho estava salvo, não relatado
- [x] Workflow retomado por `resumeFromRunId`: as 4 lentes voltaram do cache, só o agente morto rodou
      de novo → **29 achados + 12 itens do crítico**
- [x] `.gitignore` reescrito com a união das correções → **verificado por execução em 66 caminhos:
      66/66 corretos** (11 variantes de `.env`, 20 vetores de dado pessoal, 19 arquivos legítimos que
      **não** podem ser ignorados)
- [x] `.env.example` → marcação `SERVIDOR APENAS` em todas as 5 variáveis de servidor, distinção
      banco local × hospedado, `SUPABASE_ACCESS_TOKEN` acrescentado ao inventário
- [x] `README.md` → pré-requisitos (incluindo Docker Desktop), setup em duas etapas, config por
      clone, e a terceira regra de contribuição (citação literal)
- [x] `CLAUDE.md` → 6 correções (ver `Decisões tomadas`)
- [x] Identidade local corrigida: `user.email` → noreply, `user.name` → `EnricoPesso`,
      `core.quotepath false` — tudo em escopo `--local`, para viajar com o projeto
- [x] Commit inicial refeito por `--amend --reset-author`: autoria corrigida e
      `CLAUDE-TEMPLATE.md` acrescentado ao inventário da mensagem
- [x] Correções da revisão em **commit separado** (`ee0bd72`), de propósito — o histórico mostra que
      a revisão aconteceu e o que ela mudou
- [x] `gh repo create EnricoPesso/painel-cuidado --private --source=. --remote=origin --push`, com
      `--private` **explícito** → **https://github.com/EnricoPesso/painel-cuidado**
- [x] Verificado **no servidor**, não localmente: `visibility: PRIVATE` · owner `EnricoPesso` ·
      ambos os commits com e-mail noreply · 13 arquivos, sem `.claude/`, sem `files.zip`, sem
      credencial
- [x] Trailer `Co-Authored-By` removido dos 3 commits por `filter-branch --msg-filter` +
      `push --force-with-lease` → verificado no servidor (`0` commits citando Claude), autoria
      preservada, `git diff` entre a história velha e a nova **vazio** (só mensagens mudaram),
      `refs/original` e reflog limpos

### Segurança (Regra 4)
- Superfície de ataque: **nenhuma exposta** — o remoto ainda não existe. O valor da sessão foi
  fechar buracos enquanto fechar ainda é barato. `git ls-files` tem 13 arquivos, todos markdown mais
  `.gitignore` e `.env.example`; varredura por padrão de credencial nos rastreados: **zero
  ocorrências**.
- Lentes rodadas: **4 + 1 crítico**. Veredito: `quebrou: true` nas quatro, unânime. O crítico validou
  os 29 achados reexecutando `git check-ignore` no repositório real e **rejeitou 4** — dois
  duplicados e duas severidades infladas.
- Regime medido: 90 caminhos hipotéticos testados um a um pela lente de segredos (37 ignorados, 53
  passaram); 66 caminhos na verificação final da correção.

### Suítes (Regra 5)
- **Nenhuma** — não existe código. A prova desta sessão foi `git check-ignore` por código de saída.
- Tentativas: 1 — a única "falha" foi **erro do instrumento, não do arquivo**: classifiquei
  `app/build/page.tsx` e `docs/out/x.md` como "deve ignorar" quando o correto é passarem (era
  justamente a correção de ancorar `/build/` e `/out/` na raiz). Evidência declarada antes de mexer
  no teste, conforme a Regra 5.4.

### Decisões tomadas
- **O push foi SEGURADO até a revisão terminar** — **motivo:** segredo que chega ao remoto está
  queimado, e dado pessoal de terceiro que chega ao remoto é **irreversível**. Era a última janela
  em que a correção custava um `git commit --amend` em vez de `git filter-repo` com force-push sobre
  o clone de todo mundo.
- **Bloco de dado pessoal deliberadamente mais largo que o de segredos** — **motivo:** a assimetria
  acima. Não existe rotacionar o nome de uma senhora de 78 anos.
- **Tabela 5.1.1 corrigida de 5 para 8 linhas, com o mecanismo de prova por área** — **motivo:** ela
  afirmava cobrir "exatamente as áreas de veredito binário" e cobria 5 de 8, rotulando "regras de
  severidade" como **4.6.7**, que é *entrega do alerta*. Quem a usasse como prova de cobertura
  marcaria como coberta a área que o próprio documento chama de "o modo de falha que nega a proposta
  de valor". Duas das que faltavam (4.6.4 e 4.6.8) são justamente as que a Regra 4.4 proíbe provar
  por teste manual.
- **Docker desambiguado em CLAUDE.md** — **motivo:** a Regra 5.1 exige `supabase start`, que precisa
  de Docker, enquanto "fora de propósito" listava Docker sem qualificar. Eram duas linhas corretas se
  anulando aos pares — Lição 9. "Fora de propósito" é Docker **como arquitetura de deploy**; Docker
  Desktop local é pré-requisito.
- **Regra 3.4: identificador passa a ser E1–E6, e citação literal fica fora do repositório** —
  **motivo:** *"perfil, não nome completo"* autorizava o primeiro nome, e regra negativa sempre deixa
  passar o que não lembrou de listar. `sessões.md` é rastreado, de atualização obrigatória e de
  leitura obrigatória: o dado seria reexposto para sempre.
- **Regra 4.3 passa a disparar em entrega só de documentação** — **motivo:** o achado mais sutil da
  revisão. As Sessões 001 e 002 declararam "lentes rodadas: nenhuma" por serem de documentação — e
  documentação é exatamente o único caminho pelo qual dado pessoal real entra neste repositório.
  O portão não disparava justamente quando era necessário.
- **Hook `pre-commit` NÃO foi instalado** — **motivo:** duas lentes o propuseram como "a única defesa
  mecânica"; o crítico **executou** os dois e ambos **recusam o próprio commit que os instala** (o
  regex casa a própria linha-fonte). O da lente de dados pessoais ainda recusaria todo commit futuro
  que editasse `05-roteiros-entrevista.md`, arquivo já rastreado que contém os literais procurados —
  e o caminho de menor resistência que isso ensina é `git commit --no-verify`, que mata o hook para
  sempre. Instalar depois, com escopo restrito e com o teste de aceitação de três commits.

### Correção de registro
A Sessão 002 afirma que cobrir só duas áreas deixaria **"três"** áreas binárias descobertas. São
**seis** (8 − 2). O erro está preservado acima de propósito; a aritmética correta é esta.

### Decisões do dono (as quatro que travavam o push)
- **Conta de destino: `EnricoPesso`.** O `gh auth status` exibe `Jairzera`, mas o token pertence a
  `EnricoPesso` (id 176525973) — repositório privado com owner errado devolve **404**,
  indistinguível de "não existe" numa entrega de nota.
- **E-mail nos commits: noreply.** A conta esconde o e-mail (`gh api user` → `email: null`); o commit
  o expunha.
- **Nome: `painel-cuidado`.** Descritivo, sobrevive à transição de trabalho para produto.
- **`CLAUDE-TEMPLATE.md` fica**, com aviso no `README.md` marcando que **não** são as regras vigentes
  — a tabela 5.1 dele traz `pytest -q` e `ruff check`, de outra stack.

### Problemas em aberto
- ⚠️ **`main` sem proteção e sem PR.** A Regra 4.3 e a 5.1 falam em "antes do merge" três vezes, e
  hoje não existe evento de merge — o portão não tem dobradiça. Criar ruleset em `main` ("Require a
  pull request" + "Block force pushes"; rulesets funcionam em repo privado no plano gratuito)
  **antes** de adicionar qualquer colaborador. *Prazo: antes do primeiro colega entrar.*
- ⚠️ **A declaração de uso de IA não existe em lugar nenhum do projeto.** Por decisão do dono, o
  trailer `Co-Authored-By` foi removido de todos os commits e não será usado daqui em diante. Se a
  disciplina exigir a declaração, ela precisa existir **onde o avaliador olha** — seção no `README.md`
  e no relatório de entrega —, não no metadado do commit. *Verificar a política do Ibmec.
  Prazo: 1 sessão.*
- [x] ~~Ativar na conta do GitHub: "Keep my email addresses private" + "Block command line pushes
  that expose my email"~~ — **feito pelo dono em 2026-08-10.** O GitHub agora recusa (`GH007`)
  qualquer push que exponha e-mail pessoal, inclusive vindo de um colega mal configurado.
- ⚠️ **Hook `pre-commit` não instalado**, e a defesa mecânica contra dado pessoal em `.md` continua
  inexistente — hoje só existe a regra escrita. Instalar com escopo restrito e com o teste de
  aceitação de três commits. *Prazo: antes da primeira entrevista.*
- ⚠️ **Comandos da 5.1 ainda verificados só por documentação.** A prova real vem no primeiro setup.
  *Herdado da Sessão 002 — 1 sessão em aberto.*
- `files.zip` continua na raiz (agora ignorado por `*.zip`). O crítico o abriu: seis documentos do
  projeto, sem segredo e sem dado de terceiro, mas é cópia congelada que **já divergiu** — não tem
  06, CLAUDE, README nem sessões. Apagar; o commit `abf03e3` é a cópia autoritativa.

### Próximos passos
1. Criar o **ruleset em `main`** antes de adicionar qualquer colaborador.
2. **Cadastro no Meta for Developers** — segue sendo o caminho crítico do projeto.
3. **Coletar 5 golpes brasileiros reais** e testar o classificador. Pedir os prints no fim de cada
   entrevista — e **redigir antes de o arquivo tocar a pasta do projeto**: o corpus vive como texto
   redigido (`+55 XX 9XXXX-XXXX`, `<NOME>`), nunca como captura de tela.
4. Rodar o Sprint 0: entrevista **E1**, roteiro A.
5. Instalar o hook `pre-commit` com escopo restrito e o teste de aceitação de três commits
   (instalar o hook · editar `05-roteiros-entrevista.md` · tentar commitar um segredo de teste).
6. Setup Next.js + Supabase e **rodar cada comando da 5.1 de verdade**, registrando o resultado.

---

## Sessão 004 — 2026-08-10

**Objetivo:** fechar as pendências de processo — alinhar os documentos de produto com o caminho
crítico real, e instalar a defesa mecânica que até aqui só existia como regra escrita.
**Sprint:** 0

### Ferramental utilizado (Regra 1)
- Nenhum agente novo — todos os achados aplicados aqui vieram da revisão adversarial da Sessão 003,
  que já estava em disco.
- `gh api` para tentar o ruleset; **a tentativa foi a descoberta** (ver `Decisões tomadas`).

### Plano (Regra 2)
- Corrigir 00/02/05 · tentar o ruleset em `main` · escrever e **testar** os hooks · registrar.
- Etapa DEV: Planner ☐ · Coder ☐ · Tester ☑ · Reviewer ☐ — o teste de aceitação dos hooks foi
  executado, não presumido.

### Ações executadas
- [x] `00-README.md` → índice completo (faltavam 06, `CLAUDE.md` e `sessões.md`); "antes de escrever
      qualquer código" alinhado com o setup em paralelo
- [x] `02-backlog-sprints.md` → Sprint 0 partido em **Trilha A (descoberta)** e **Trilha B (setup
      técnico)**. O cadastro na Meta, caminho crítico do projeto, **agora existe como item de
      backlog** — antes só existia em prosa no `CLAUDE.md` e aqui. Trilha B ordenada por espera, não
      por dependência
- [x] `05-roteiros-entrevista.md` → aviso de que o template **não se preenche dentro do
      repositório**, identificador `E_` no lugar de `#___`, e nota de que a página de fechamento
      entra no Git mas as fichas não
- [x] `.githooks/pre-commit` + `pre-push` + `padroes-credencial.txt` + `padroes-pessoal.txt`,
      versionados e com bit de execução (`update-index --chmod=+x`), ativados por
      `git config core.hooksPath .githooks`
- [x] `README.md` → seção dos hooks, config obrigatória por clone, fluxo de branch + PR, e o aviso
      de que esta defesa é do lado do cliente
- [x] `CLAUDE.md` 5.1 → linha "Documentação (`.md`)" com o hook como comando obrigatório

### Segurança (Regra 4)
- Superfície de ataque: **reduzida.** Antes desta sessão, a proteção contra colar nome real ou
  credencial num `.md` era 100% disciplina do programador — o que a Regra 4.5 proíbe expressamente.
  Agora existe mecanismo, ainda que contornável por `--no-verify`.
- Lentes rodadas: **nenhuma nova.** Aplicação de achados já verificados na Sessão 003.
- Regime medido: **teste de aceitação de 4 casos, executado**: segredo → recusado · marcador de ficha
  + telefone → recusado · CPF → recusado · markdown legítimo → **passou**. Mais o ensaio contra o
  conteúdo real do repositório, que precisa passar e passa.

### Suítes (Regra 5)
- `sh .githooks/pre-commit` contra o índice real → **exit 0** (aprovado)
- Teste de aceitação → **4/4 corretos**
- Tentativas: **2** — a primeira falhou por bug meu (ver abaixo)

### Decisões tomadas
- **O ruleset no GitHub é IMPOSSÍVEL neste plano** — **motivo:** `POST /repos/.../rulesets` devolveu
  `403 — Upgrade to GitHub Pro or make this repository public`. **O crítico da Sessão 003 afirmou o
  contrário** ("rulesets funcionam em repo privado no plano gratuito") e estava errado; só apareceu
  ao executar. É a Lição 10 de novo, agora contra um agente: execução encontra o que leitura não
  encontra.
- **Defesa de branch movida para o cliente, com o trade-off escrito no README** — **motivo:** é o que
  existe. Um `pre-push` que recusa `main` não é equivalente a um ruleset: vale só em quem rodar o
  `git config`, e `--no-verify` desliga. Escrever isso é obrigatório — defesa que se apresenta como
  mais forte do que é vira teatro, e teatro é pior que ausência porque induz confiança.
- **Padrões dos hooks em arquivo separado, com `.githooks/` fora da varredura** — **motivo:** hook que
  carrega os literais que procura recusa o commit que o instala. Foi medido pelo crítico nos dois
  hooks propostos pelas lentes.
- **A varredura de dado pessoal exclui `CLAUDE.md`, `README.md` e `05-roteiros-entrevista.md`, mas
  NÃO `sessões.md`** — **motivo:** os três primeiros *definem* a política e por isso citam os
  marcadores em prosa. `sessões.md` é o arquivo de maior risco e o que a Regra 3 manda atualizar toda
  sessão: é exatamente ele que precisa ser varrido.

### Correção de registro
A pendência de **política de IA** da Sessão 003 está **encerrada**: o dono confirmou que a disciplina
permite uso de IA. Não há declaração faltando.

### Tentativa 1 — a falha, e por que ela importa
O primeiro ensaio do `pre-commit` **recusou o próprio commit que o instalava**, pelo arquivo de
padrões. Causa raiz: escrevi a exclusão como `^(\.githooks/|...)$`, com o `$` ancorando o **grupo** —
o que exige que o caminho seja exatamente `.githooks/` e nunca exclui nada dentro dele. Corrigido
pondo o `$` em cada nome de arquivo. É literalmente a mesma classe de defeito que o crítico achou nos
hooks das lentes, cometida por mim minutos depois de lê-la — e que só apareceu porque o hook foi
**executado** antes de ser versionado, e não apenas lido.

### Problemas em aberto
- ⚠️ **Não há proteção de branch do lado do servidor.** Só duas saídas reais: GitHub Pro, ou tornar o
  repositório **público** (que também libera secret scanning com push protection e a revogação
  automática de chave, ambos indisponíveis no privado gratuito). O repositório não contém segredo nem
  dado de terceiro, e por política nunca conterá — então "público" é decisão de conforto, não de
  segurança. *Decisão do dono.*
- ⚠️ **Os hooks não valem para quem não rodar `git config core.hooksPath .githooks`.** Está no README,
  mas README é disciplina. Ao adicionar um colega, conferir na máquina dele.
- ⚠️ **Comandos da 5.1 ainda verificados só por documentação.** *Herdado da Sessão 002 — 2 sessões.*
- `files.zip` continua na raiz, ignorado e divergente. Apagar.

### Próximos passos
1. **Cadastro no Meta for Developers** — o dono assumiu. Caminho crítico.
2. Decidir entre GitHub Pro, repositório público, ou seguir só com os hooks.
3. **Coletar 5 golpes brasileiros reais**, redigidos antes de tocar a pasta, e testar o classificador.
4. Rodar o Sprint 0: entrevista **E1**, roteiro A.
5. Setup Next.js + Supabase e **rodar cada comando da 5.1 de verdade**.

---

## Sessão 005 — 2026-08-10

**Objetivo:** decidir a questão da proteção de branch e fechar a lacuna do lado do servidor.
**Sprint:** 0

### Ferramental utilizado (Regra 1)
- `gh api` / `gh repo edit`. A verificação prévia foi o trabalho principal desta sessão, não a
  execução.

### Plano (Regra 2)
- Verificar o que a abertura do repositório exporia · tornar público · ativar secret scanning, push
  protection e ruleset · corrigir a documentação que afirmava que o ruleset era impossível.
- Etapa DEV: Planner ☐ · Coder ☐ · Tester ☑ · Reviewer ☐

### Ações executadas
- [x] **Antes de publicar**, testados por API os SHAs órfãos deixados pela reescrita do trailer:
      `65cc9c1` (o único que continha o e-mail pessoal) → **404, nunca chegou ao GitHub**;
      `b5cadf4`, `cc24304`, `b5f953d` → acessíveis, mas todos já com o e-mail **noreply**
- [x] Corrigidas 3 referências a SHAs órfãos em `sessões.md` — a reescrita do trailer as invalidou e
      ponteiro para commit inexistente é referência quebrada
- [x] Repositório → **público**
- [x] Secret scanning → `enabled` · Push protection → `enabled`
- [x] Ruleset **`Protege main`** (id 20656537) → `active`: exige pull request · bloqueia
      `non_fast_forward` · bloqueia `deletion`
- [x] `README.md` e `.githooks/pre-push` corrigidos — ambos afirmavam que o ruleset era impossível,
      o que virou **falso** no momento em que o repositório mudou de visibilidade

### Segurança (Regra 4)
- Superfície de ataque: **o repositório passou de privado a público — a mudança mais exposta desta
  série.** O que um atacante ganha: leitura de documentos de produto e de processo. Custo: zero. Foi
  aceito porque não há segredo (varredura: zero ocorrências) nem dado de terceiro, e porque a
  política escrita impede que passe a haver. Em troca fechou-se uma lacuna maior: até aqui **não
  existia nenhuma defesa do lado do servidor**.
- Lentes rodadas: nenhuma nova. A verificação foi direta e executável.
- Regime medido: 4 SHAs órfãos testados por API antes de publicar; ruleset provado contra
  `push --no-verify` direto em `main`.

### Suítes (Regra 5)
- `gh api .../commits/<sha>` × 4 → 1 inacessível (o que importava), 3 acessíveis e limpos
- Push direto em `main` com `--no-verify` (contornando o hook local) → **recusado pelo servidor**
- Tentativas: 1

### Decisões tomadas
- **Repositório público** — **motivo:** é o que torna gratuitos o ruleset, o secret scanning com push
  protection e a revogação automática de chave por Anthropic e Supabase, todos indisponíveis em
  privado no plano gratuito. Público aqui é decisão de conforto, não de segurança: o conteúdo é
  documentação de produto e de processo, e a política de dado pessoal continua valendo integralmente
  — ela é o que mantém o repositório publicável.
- **Verificar os SHAs órfãos ANTES de publicar, não depois** — **motivo:** force-push não apaga
  objeto no GitHub imediatamente; URLs antigas continuam servindo por meses. Se o commit com o
  e-mail pessoal tivesse chegado ao servidor, tornar público o exporia por uma porta que ninguém
  olha. Ele não chegou — mas isso era hipótese até ser medido.

### Problemas em aberto
- ⚠️ **`--no-verify` continua desligando o `pre-commit`**, e a push protection do GitHub varre
  credencial, **não dado pessoal**. Para nome, telefone e citação literal a única defesa continua
  sendo o hook local mais a revisão humana. É a lacuna que sobra, e ela é conhecida.
- ⚠️ **Meta for Developers: o dono não está conseguindo nem entrar na plataforma.** Se o acesso não
  se resolver, o Plano B (Telegram Bot API, trocando o adaptador em `/lib/canal`) deixa de ser plano
  B e vira decisão de produto — com impacto no argumento central do pitch, que é "ela usa o WhatsApp
  que já tem". *Prazo: decidir antes do Sprint 2.*
- ⚠️ **Comandos da 5.1 ainda verificados só por documentação.** *Herdado da Sessão 002 — 3 sessões.*
- `files.zip` continua na raiz, ignorado e divergente. Apagar.

### Próximos passos
1. **Destravar o acesso ao Meta for Developers** — caminho crítico, agora com risco materializado.
2. **Coletar 5 golpes brasileiros reais**, redigidos antes de tocar a pasta.
3. Rodar o Sprint 0: entrevista **E1**, roteiro A.
4. Setup Next.js + Supabase e rodar cada comando da 5.1 de verdade.

---

## Sessão 006 — 2026-08-10

**Objetivo:** destravar o acesso ao Meta for Developers.
**Sprint:** 0

### Ferramental utilizado (Regra 1)
- MCP **context7** — documentação oficial da Twilio (*Session Definitions*, *Content API*,
  *Content Types Overview*), que descreve as regras da plataforma WhatsApp.

### Ações executadas
- [x] **Acesso ao Meta for Developers destravado pelo dono.** Cadastro feito marcando perfil de
      estudante — segmentação interna da Meta, sem efeito no acesso à Cloud API
- [x] `06-stack-tecnica.md` → nova seção "A regra das 24 horas", e a ressalva de que o Plano B
      (Telegram) demonstra a arquitetura mas **quebra a decisão central do produto**
- [x] `02-backlog-sprints.md` → item de aprovação de template acrescentado ao Sprint 3

### Segurança (Regra 4)
- Superfície de ataque: nenhuma alterada — mudança só de documentação.
- Lentes rodadas: nenhuma. Sem entrega em área de veredito binário; o commit toca `.md` mas não
  carrega dado de entrevista (Regra 4.3, gatilho de documentação).
- Regime medido: —

### Suítes (Regra 5)
- `pre-commit` → aprovado. Tentativas: 1

### Decisões tomadas
- **A regra das 24 h entra na documentação de stack e de backlog** — **motivo:** ela é assimétrica
  entre os sprints e ninguém tinha registrado. Fluxo **iniciado por ela** (encaminhar mensagem
  suspeita) abre janela de 24 h e a resposta **não precisa de template**; o sistema falando com ela
  **sem provocação** é *business-initiated* e **precisa de template aprovado pela Meta**.
  Consequência: o **Sprint 2 não tem aprovação de conteúdo envolvida**, e o **Sprint 3 tem** — o
  "lembrete configurável" é dependência externa com prazo, num sprint que o backlog tratava como
  "buildável sem integração externa". O alerta ao filho não é afetado: sai por push ou e-mail.
- **Isto reforça a ordem "dinheiro antes de saúde" por um motivo novo** — até aqui a justificativa
  era só de mercado (oceano vermelho × whitespace). Agora há uma razão técnica: o ângulo de
  interceptar na mensagem é o que se encaixa na regra da plataforma **sem atrito**.

### Problemas em aberto
- ⚠️ **Verificação de negócio da Meta não investigada.** Para número de teste em desenvolvimento não
  bloqueia; para limites de produção pode exigir. Conferir quando o Sprint 2 começar, não agora.
- ⚠️ **`--no-verify` continua desligando o `pre-commit`**, e a push protection do GitHub varre
  credencial, não dado pessoal. *Herdado da Sessão 005.*
- ⚠️ **Comandos da 5.1 ainda verificados só por documentação.** *Herdado da Sessão 002 — 4 sessões.*
- `files.zip` continua na raiz, ignorado e divergente. Apagar.

### Próximos passos
1. **Coletar 5 golpes brasileiros reais**, redigidos antes de tocar a pasta, e testar o classificador.
2. Rodar o Sprint 0: entrevista **E1**, roteiro A.
3. Setup Next.js + Supabase e rodar cada comando da 5.1 de verdade.
4. No início do Sprint 3 — não no fim — submeter o template do lembrete para aprovação.

---

## Sessão 007 — 2026-08-10

**Objetivo:** Sprint 0, Trilha B — deixar o projeto compilando, testável e com o banco reconstruível,
sem escrever código de produto.
**Sprint:** 0

### Ferramental utilizado (Regra 1)
- `create-next-app@latest`, `shadcn@latest`, Supabase CLI (como devDependency), Vitest conforme o
  guia oficial do Next.js.
- Ambiente medido **antes** de planejar: Node 24.14.1 · npm 11.11.0 · Docker 29.6.2 com daemon
  rodando · Vercel CLI 53.4.0 · **Supabase CLI ausente** (instalado nesta sessão).

### Plano (Regra 2)
- Plano escrito e **aprovado pelo dono** antes de qualquer arquivo, com modelagem de ameaça.
- Escopo negativo declarado: **nenhuma tela, rota ou lógica de produto.**
- Etapa DEV: Planner ☑ · Coder ☑ · Tester ☑ · Reviewer ☐

### Ações executadas
- [x] Scaffold Next.js **16.3.0** + React 19.2.8 + Tailwind 4 + TypeScript, gerado em **diretório
      temporário** e copiado seletivamente
- [x] shadcn/ui inicializado (`--base radix --preset nova`) → `components.json`, `lib/utils.ts`
- [x] Vitest + jsdom + Testing Library, config em `vitest.config.mts`
- [x] Supabase CLI 2.113.0 como devDependency · `supabase init`
- [x] `supabase/migrations/00000000000001_schema_inicial.sql` — as 5 tabelas, com as invariantes no
      banco e **RLS habilitada sem nenhuma policy**
- [x] `eslint.config.mjs` → ignora `.remember/`, `.claude/`, `supabase/.temp/`, `coverage/`
- [x] Removida a dependência `vite-tsconfig-paths` — o Vite resolve os paths nativamente
- [x] `CLAUDE.md` 5.1 → a dependência de ordem `next typegen` → `tsc`

### Segurança (Regra 4)
- Superfície de ataque: **363 dependências novas** entraram no projeto — dependência nova é
  superfície nova (Regra 4.5). Nenhuma escolhida a dedo: todas vêm dos geradores oficiais do Next e
  do shadcn. `npm audit` no scaffold: **0 vulnerabilidades**.
- A ameaça modelada no plano era a chave anônima do Supabase, que é **pública por projeto** e vai no
  bundle: se a RLS estiver desligada, uma requisição HTTP lê o banco inteiro. Resposta de desenho:
  **RLS habilitada nas 5 tabelas, zero policies** — negação total até a autorização passar pelo
  portão da Regra 4.3.
- Lentes rodadas: **nenhuma** — nenhuma entrega em área de veredito binário. As policies de RLS
  (4.6.3) foram **deliberadamente deixadas de fora** por isso.
- Regime medido: — (sem rota, sem código de produto)

### Suítes (Regra 5)

| Comando | Resultado |
|---|---|
| `npx next typegen` | ✓ tipos gerados |
| `npx tsc --noEmit` | **verde** |
| `npx eslint .` | **verde**, sem saída |
| `npx vitest run` | **1 arquivo, 2 testes, 1,56 s** |
| `npx next build` | **verde** — compilou em 14,5 s, 2 rotas estáticas |
| `supabase migration up` | ⛔ **NÃO RODOU** — ver bloqueio abaixo |

**Tentativas: 2.** A primeira falhou com três erros distintos; a segunda com um quarto, de causa
completamente diferente — o que a Regra 5.2 diz ser sinal de premissa errada, e era.

### Decisões tomadas
- **Scaffold gerado em diretório temporário e copiado seletivamente** — **motivo:** o
  `create-next-app` do Next 16 gera **`README.md`, `.gitignore` E um `CLAUDE.md` próprio**. Rodar na
  raiz teria sobrescrito as 600 linhas de regras e as 66 verificações do `.gitignore`. Eu havia
  previsto os dois primeiros no plano; o `CLAUDE.md` foi surpresa.
- **`AGENTS.md` do Next foi mantido** — **motivo:** ele avisa que o Next 16 diverge do conhecimento
  de treino e manda ler os docs em `node_modules/next/dist/docs/`. É a Regra 1 dita pelo próprio
  framework.
- **DESVIO CONSCIENTE do modelo de dados do `06`, documentado dentro da migração:** o documento
  previa `usuarios: id, nome, email, tipo`, o que só descreve o filho — **a pessoa idosa não instala
  nada e portanto nunca faz login**, logo não pode ter linha em `auth.users`. Resolvido mantendo uma
  tabela só, com a diferença expressa como **CHECK no banco**: filho tem `auth_id` + `email`, pessoa
  idosa tem `telefone` em E.164 (que é como o webhook a encontra). A restrição central de design
  virou constraint, não convenção.
- **Sonda de ferramental em `lib/toolchain*.ts`** — **motivo:** sem nenhum teste, `vitest run` sai
  "no tests", que é verde **por ausência** e a Regra 5.3 não aceita como prova. A sonda prova que o
  jsdom sobe e que o alias `@/*` resolve. Está marcada para apagar quando `lib/eventos/` existir.

### Tentativa 1 → 2: o que cada falha ensinou
1. **`tsc`: `Cannot find name 'LayoutProps'`.** Não era código — o tipo é **gerado** pelo Next 16 em
   `.next/types/`, que só existe após `next typegen`. Virou linha na Regra 5.1.
2. **`eslint` sujo por `.remember/`** — pasta de ferramenta, não do projeto. Lint sujo por ruído
   alheio treina a equipe a ignorar o lint.
3. **`vitest`: "Timeout waiting for worker" após 60 s.** O `vitest list` encontrava os dois testes,
   então não era o `include`. Era **contenção de I/O** com o `supabase start` baixando imagens em
   paralelo — na segunda tentativa a mesma suíte rodou em **1,56 s**.
4. **`npm ENOSPC — no space left on device`**, causa raiz das anteriores: ver bloqueio.

### Problemas em aberto
- ⛔ **BLOQUEIO — `supabase start` não completa: disco C: cheio.** Medido: **5,76 GB livres em C:**
  contra 358 GB livres em D:. O Docker Desktop guarda as imagens na `vhdx` em C: por padrão, e o
  cache do npm também vive lá. O pull encheu o disco, derrubou a VM do WSL (`docker-desktop:
  Stopped`) e o Docker parou de responder — `supabase stop` não alcança mais o daemon. Três saídas:
  liberar espaço em C:, **mover o disco do Docker para D:** (Docker Desktop → Settings → Resources →
  Advanced → Disk image location), ou usar um projeto Supabase hospedado para desenvolver.
  **Consequência: a migração NÃO foi aplicada em banco real e `lib/database.types.ts` NÃO existe.**
  O schema está escrito e versionado, mas **não provado**.
- ⚠️ **A linha "Migrações Supabase" da Regra 5.1 segue verificada só por documentação** — agora há 5
  de 6 comandos provados por execução, mas justamente o do banco não. *Herdado da Sessão 002 — 5
  sessões.*
- ⚠️ Deploy vazio na Vercel não feito — depende de autenticação do dono na CLI.
- `files.zip` continua na raiz, ignorado e divergente. Apagar.

### Próximos passos
1. **Resolver o espaço em C:** — é o que destrava `supabase start`, `migration up` e a geração de
   `lib/database.types.ts`. Mover o disco do Docker para D: resolve sem apagar nada.
2. Aplicar a migração em banco local real e gerar os tipos.
3. Deploy vazio na Vercel.
4. **Coletar 5 golpes brasileiros reais** e testar o classificador.
5. Rodar o Sprint 0: entrevista **E1**, roteiro A.

---

## Sessão 008 — 2026-08-10

**Objetivo:** destravar o Docker, aplicar a migração em banco real e fechar a Regra 5.1.
**Sprint:** 0

### Ferramental utilizado (Regra 1)
- Nenhum agente. Diagnóstico por medição direta: `Get-PSDrive`, `docker image inspect`,
  `docker exec psql`, `git check-ignore`.

### Ações executadas
- [x] **Docker movido para D:** — o disco de dados de 11,39 GB foi movido de
      `C:\...\Docker\wsl\disk\` para `D:\DockerData\disk\`, e a pasta original em C: foi
      **renomeada** (não apagada) para `disk-substituido-por-juncao`, com uma **junção de
      diretório** no lugar. C: passou de **7,02 → 18,42 GB livres**
- [x] Docker reiniciado: **17 imagens e 7,39 GB recuperados**, incluindo as suas anteriores
      (`node:22-alpine`, `redis:7-alpine`, `python:3.12-slim`, `postgres:16-alpine`)
- [x] Diagnosticada e corrigida a falha `gosu: Exec format error`
- [x] `supabase start` → **migração aplicada em banco real**
- [x] `supabase gen types` → `lib/database.types.ts`, 367 linhas
- [x] **Os 6 comandos da Regra 5.1 executados e verdes**
- [x] `CLAUDE.md` → 5.1 marcada como verificada por execução, com data

### Segurança (Regra 4)
- Superfície de ataque: **nenhuma nova**. A verificação no banco real **provou** a invariante que
  até aqui era só declaração: `pg_class.relrowsecurity = t` nas 5 tabelas e **`0` policies em todas**
  — negação total confirmada, não presumida. 8 constraints `CHECK` no banco.
- Lentes rodadas: nenhuma. Sem entrega em área de veredito binário — as policies de RLS seguem fora.
- Regime medido: — (sem rota exposta)

### Suítes (Regra 5) — a pendência de 5 sessões, fechada

| Comando | Resultado |
|---|---|
| `npx next typegen` | ✓ |
| `npx tsc --noEmit` | **verde** |
| `npx eslint .` | **verde**, exit 0 |
| `npx vitest run` | **1 arquivo, 2 testes** |
| `npx next build` | **verde**, 18,9 s |
| `supabase migration up` | **`{"applied":[],"message":"Migrations applied"}`** — idempotente |

**Tentativas: 3** na falha do `gosu` — parou na terceira, que funcionou.

### Decisões tomadas
- **Junção de diretório em vez de reconfigurar o Docker** — **motivo:** medido, o Docker Desktop
  **ignora a chave `DataFolder`** do `settings-store.json` no backend WSL2. Ela já apontava para
  `D:\DockerData` desde as 14:23 e o Docker seguia criando disco em C:. A junção funciona no nível do
  NTFS e não depende de o Docker respeitar configuração nenhuma.
- **Nada foi apagado em C:** a pasta antiga foi renomeada. Reverter é remover a junção e renomear de
  volta.
- **Só imagens do Supabase foram removidas.** Havia **dois containers de outro projeto do dono
  rodando** (`bet-postgres`, `bet-redis`) com volumes de dados. `docker system prune` teria sido
  possível e foi descartado: imagens são recuperáveis, volume de outro projeto não é problema meu
  para arriscar.
- **`lib/database.types.ts` é versionado** — **motivo:** sem ele, `npx tsc --noEmit` falha em clone
  novo, e a Regra 5.1 exige que o typecheck passe. Gerado, mas necessário.

### O diagnóstico do `gosu`, e por que as duas primeiras tentativas falharam
`supabase start` morria com `exec: /usr/local/bin/gosu: cannot execute: Exec format error`.

1. **Hipótese 1 — arquitetura.** Descartada por medição: host `linux/amd64`, todas as imagens
   `linux/amd64`, CPU Intel i5, kernel WSL `x86_64`.
2. **Hipótese 2 — imagem corrompida.** `docker rmi` + `docker pull` do postgres. **Falhou igual** —
   e causa idêntica na segunda tentativa significa, pela Regra 5.2, que o diagnóstico estava errado,
   não a correção.
3. **Medição direta dentro da imagem**, que era o que faltava:
   `-rwxr-xr-x 1 root root 0 /usr/local/bin/gosu` — **zero bytes**. Arquivo vazio não executa.
   A camada foi extraída incompleta quando o disco encheu, e o `pull` não a substituiu porque **a
   camada é compartilhada entre as imagens do Supabase**: remover só o postgres não a liberava.
4. **Correção:** remover **todas** as imagens do Supabase, forçando extração nova. Depois disso
   `gosu` tinha 1.794.210 bytes e respondia `1.19 (go1.26.1 on linux/amd64)`.

Lição de método, e é a Lição 10 outra vez: as duas primeiras tentativas foram **inferência sobre a
imagem**; a terceira foi **olhar dentro dela**. `ls -la` resolveu o que duas hipóteses não resolveram.

### Problemas em aberto
- ⚠️ **`C:\...\Docker\wsl\disk-substituido-por-juncao\docker_data.vhdx` (1,5 GB) pode ser apagado**
  pelo dono, liberando mais espaço em C:. Não apaguei: é fora do projeto e o harness bloqueia
  remoção em caminho de sistema. Só depois de confirmar que o Docker segue saudável.
- ⚠️ **A junção é uma solução de contorno**, não a configuração oficial. Se um dia o Docker Desktop
  reinstalar ou recriar `...\Docker\wsl\disk`, a junção pode ser substituída por pasta comum e os
  dados voltam a crescer em C:. Conferir depois de atualizações do Docker.
- ⚠️ Deploy vazio na Vercel não feito — depende de autenticação do dono na CLI.
- ⚠️ **`vitest` leva 45 s com os containers do Supabase de pé**, contra 1,5 s sem eles — o custo está
  no setup do ambiente jsdom. Não é falha, mas se virar atrito, `supabase stop` antes de rodar a
  suíte resolve.
- `files.zip` continua na raiz, ignorado e divergente. Apagar.

### Próximos passos
1. **Coletar 5 golpes brasileiros reais**, redigidos antes de tocar a pasta, e testar o classificador.
2. Rodar o Sprint 0: entrevista **E1**, roteiro A.
3. Deploy vazio na Vercel.
4. Quando o Sprint 1 começar: as policies de RLS, em PR próprio e **com o portão da Regra 4.3** —
   é área 4.6.3 e hoje o banco nega tudo.
