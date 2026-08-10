# Regras Operacionais

> **As cinco regras são obrigatórias e não negociáveis. Não são sugestões.**
>
> **Regra 1** descoberta de ferramental · **Regra 2** plano antes de código ·
> **Regra 3** registro em `sessões.md` · **Regra 4** segurança verificada, nunca presumida ·
> **Regra 5** nada é "pronto" sem verde e lint limpo

---

## Contexto do Projeto

**Painel de cuidado para filhos de pais idosos** — um painel para o filho adulto que unifica **risco
financeiro** e **saúde** do pai ou mãe idoso, aprende o padrão normal, detecta desvio e alerta —
**sem exigir que a pessoa idosa instale, aprenda ou coopere com nada além do WhatsApp que ela já
usa.**

Trabalho da disciplina **Métodos Ágeis e Desenvolvimento de Software · Ibmec BH**.

### A restrição central de design

> **Dar visibilidade ao filho com o mínimo de cooperação ativa exigida do idoso e o mínimo de
> sensação de controle sobre ele.**

Isso não é requisito de interface — é restrição de arquitetura. Ela elimina de saída câmera,
rastreamento contínuo e qualquer app que a pessoa idosa precise lembrar de abrir. **Toda proposta que
exija instalação por ela é rejeitada sem discussão** (ver `02-backlog-sprints.md`, linha "Descartado").

### As três decisões que definem o projeto

1. **A pessoa idosa não instala nada.** O canal dela é o WhatsApp. Precedente: a espanhola Tucuvi
   opera por ligação telefônica comum pelo mesmo motivo.
2. **Dinheiro antes de saúde.** Saúde é oceano vermelho; proteção financeira do idoso é whitespace na
   Ibero-América. Se o semestre apertar, corta-se o commodity e entrega-se o diferencial.
   ⚠️ *Hipótese a validar no Sprint 0 — se as entrevistas mostrarem que o medo dominante é queda e
   remédio trocado, inverte-se sem drama.*
3. **Interceptar na mensagem, não na transação.** No Brasil o golpe chega por WhatsApp antes de virar
   Pix. Intervenção mais cedo, sem depender de Open Finance.

### Personas

| | Quem | Papel |
|---|---|---|
| **Primária** | Filho/filha adulto, 35–55, trabalha em tempo integral, sente culpa e ansiedade | **Pagante e usuária principal** |
| **Secundária** | Mulher idosa, 75+, perda funcional que ela não reconhece, fluente em WhatsApp | **Usuária, não pagante. Vai sabotar qualquer coisa que a faça se sentir incapaz** |
| **Terciária** | O irmão que divide o cuidado e discorda | **Fora do MVP** |

### Documentação do projeto

| Documento | Conteúdo |
|---|---|
| [`00-README.md`](./00-README.md) | Índice, as três decisões, pendências de pesquisa |
| [`01-visao-produto.md`](./01-visao-produto.md) | Problema, solução, personas, escopo, dados de mercado |
| [`02-backlog-sprints.md`](./02-backlog-sprints.md) | Decisões de escopo, Sprints 0–4, riscos, métrica de sucesso |
| [`03-benchmark-internacional.md`](./03-benchmark-internacional.md) | EUA — EverSafe, Carefull, True Link, CarePredict, Sensi.AI, Medisafe |
| [`04-benchmark-iberoamerica.md`](./04-benchmark-iberoamerica.md) | Espanha, México, Colômbia — Tucuvi, Kwido, Familiados, Aiudo, ANA Care |
| [`05-roteiros-entrevista.md`](./05-roteiros-entrevista.md) | Roteiros do Sprint 0, prontos pra campo |
| [`06-stack-tecnica.md`](./06-stack-tecnica.md) | Stack, modelo de dados, estrutura de pastas, ordem de setup |
| [`sessões.md`](./sessões.md) | Histórico de trabalho ← **ler sempre ao iniciar** |

### Stack

Decidida em `06-stack-tecnica.md`. Os critérios foram: um semestre, equipe pequena, deploy gratuito,
**menos peças móveis possível** — cada serviço a mais é uma superfície de falha na véspera da
apresentação.

| Camada | Escolha |
|---|---|
| Frontend + Backend | **Next.js (App Router) + TypeScript** — API Routes no mesmo repositório |
| Estilo | **Tailwind + shadcn/ui** |
| Banco + Auth | **Supabase (Postgres)** — RLS, auth pronto |
| Canal | **Meta WhatsApp Cloud API** (oficial) · Plano B: Telegram Bot API |
| Classificação de golpe | **Claude via API**, resposta em JSON estruturado |
| Jobs agendados | **Vercel Cron** |
| Hospedagem · Repo | **Vercel** · **GitHub** |

**Fora de propósito:** app mobile nativo · microsserviços, filas, **Docker como arquitetura de
deploy** (containerizar a aplicação), Kubernetes · Open Finance (Pluggy/Belvo). Complexidade aqui não
impressiona banca — atrapalha entrega.

> **Docker Desktop continua sendo pré-requisito _local_**, porque o `supabase start` exigido pela
> Regra 5.1 sobe o Postgres em container. "Fora de propósito" se refere a containerizar a aplicação,
> não a rodar o banco de desenvolvimento. Sem essa distinção, o primeiro merge que tocar schema trava
> num pré-requisito que este mesmo documento parecia proibir.

### Arquitetura — as duas peças que carregam a tese

**`eventos` é a espinha.** Golpe detectado, dose perdida e qualquer coisa futura entram na **mesma
tabela**, com `payload` em `jsonb` para o que varia. É isso que permite dinheiro e saúde no mesmo
painel sem duplicar código — é o argumento técnico que sustenta a tese do produto, não um detalhe de
schema. Cinco tabelas resolvem o MVP: `usuarios`, `vinculos`, `eventos`, `medicacoes`, `doses`.

**`/lib/canal` é o adaptador que isola o WhatsApp do resto.** Nenhum código fora dessa pasta sabe
qual canal está em uso. É o que torna o Plano B (Telegram) viável sem reescrever o sistema — e o que
permite afirmar na apresentação que o canal é intercambiável.

```
/app  /(painel) rotas autenticadas · /api/webhook/whatsapp · /api/cron
/lib  /canal · /classificador · /eventos · /db
/components
```

### Estado atual

**Sprint 0 — Descoberta. Nenhuma linha de código escrita ainda.** A stack está decidida e o setup
técnico corre **em paralelo** às entrevistas, mas o Sprint 1 não começa antes do relatório de
descoberta existir: o Sprint 0 existe para derrubar hipóteses erradas antes de custarem engenharia.

Ordem de setup (de `06-stack-tecnica.md`), com duas prioridades fora de ordem por serem as de maior
risco:

1. **Cadastro no Meta for Developers** — comece por aqui, a aprovação demora e é caminho crítico.
2. **Teste do classificador com 5 golpes brasileiros reais** — se ele não funcionar com golpe de
   verdade, isso tem de aparecer na semana 1, não na semana 10.
3. Repo + Next.js + Tailwind + shadcn, deploy vazio na Vercel.
4. Supabase: projeto, schema aplicado, auth funcionando.

### Honestidade metodológica — vale como regra, não como nota de rodapé

- Tudo na documentação é **pesquisa de escrivaninha**. Nenhuma entrevista formal foi realizada.
- A ordem dos sprints, a dor prioritária e o perfil das personas são **hipóteses**, não conclusões.
- Ao falar de concorrentes, use **"não identificamos"**, nunca "não existe". Uma palavra mal escolhida
  derruba o argumento inteiro se alguém da banca conhecer um caso.
- Nenhum dado de golpe citado é recortado por idade. **Não afirme o recorte etário sem fonte.**

---

## REGRA 1 — Descoberta de Ferramentas ANTES de Agir

**Nunca comece a construir usando apenas conhecimento próprio.** Antes de qualquer ação substantiva
(escrever código, planejar, integrar, depurar), é obrigatório procurar ferramental existente que
resolva melhor o problema.

### Protocolo de descoberta (nesta ordem)

1. **Skills** — buscar skills aplicáveis à tarefa. Se retornar algo relevante, **usar**, não apenas
   mencionar.
2. **MCP servers** — verificar servidores conectados que cubram o domínio (docs de bibliotecas,
   banco, pagamentos, testes de UI, erros, segurança).
3. **Plugins e agentes** — checar agentes especializados disponíveis antes de improvisar.
4. **Documentação viva** — usar docs oficiais em vez de memória para qualquer API, SDK ou framework.
   **Memória de modelo desatualiza; documentação não.**

### Filtro de qualidade

Não adote ferramenta de terceiro só porque ela existe. Verifique **volume de adoção** e
**reputação da fonte** — pacote pouco usado, de autor desconhecido, adiciona mais risco do que
resolve. Ferramenta oficial do próprio fornecedor da tecnologia é o caso forte.

### Verificação
Antes de escrever a primeira linha de código, a resposta deve conter explicitamente:

> **Ferramental encontrado:** `<skills / MCPs / agentes usados>` — ou "nenhum aplicável, motivo: ..."

Pular esta etapa é violação da Regra 1. **"É uma tarefa simples" não é justificativa válida.**

> **O que esperar:** na maioria das buscas o resultado é *"nenhum aplicável"*. Isso **não** invalida
> a regra — a busca é barata e o custo de reimplementar algo que já existia é alto. O padrão típico:
> o núcleo do domínio é escrito do zero, ferramental de terceiro entra na periferia.

---

## REGRA 2 — Plano de Implementação + Arquitetura de Agentes

**Toda tarefa começa por um plano escrito. Nada de código antes do plano aprovado.**

### 2.1 O plano deve conter

| Seção | Conteúdo obrigatório |
|---|---|
| Objetivo | O que muda no produto, em uma frase |
| Arquivos | Lista exata de arquivos a criar/alterar |
| Casos de borda | **Todos** os antecipados — não "os principais" |
| Critério de aceite | Como se prova que funcionou, de forma **executável** |
| Riscos | O que pode quebrar em produção |
| Modelagem de ameaça | Ver **Regra 4.1** |

### 2.2 Arquitetura de agentes — estratégia **DEV** (padrão)

Fluxo obrigatório para qualquer feature. Cada etapa entrega para a seguinte:

```
   ┌─────────┐    spec    ┌───────┐   código   ┌────────┐  evidência  ┌──────────┐
   │ PLANNER │ ─────────▶ │ CODER │ ─────────▶ │ TESTER │ ──────────▶ │ REVIEWER │
   └─────────┘            └───┬───┘            └────────┘             └────┬─────┘
    modelo mais           modelo mais            foca em               read-only
    capaz                  barato                falha                quality gate
        ▲                     │                                             │
        │ decisão não prevista│                    ❌ REPROVADO ────────────┘
        └─────────────────────┘
```

| Papel | Modelo | Mandato | Proibição |
|---|---|---|---|
| **Planner** | O mais capaz | Transformar ideia bruta em especificação exata. Antecipar **cada** caso de borda | Deixar decisão arquitetural para o Coder |
| **Coder** | O de menor custo | Executar **estritamente** a spec | Improvisar. Decisão não prevista → **volta ao Planner** |
| **Tester** | — | Cenários de falha e casos atípicos que humanos negligenciam | Testar só o caminho feliz |
| **Reviewer** | — | Avaliar a entrega **contra o plano original** | **Alterar código** — é read-only |

**Por que o Coder é o modelo mais barato:** não é economia, é **arquitetura**. Se o Coder é barato,
cada peça a mais no desenho é uma decisão que ele pode errar sozinho. Isso torna **simplicidade um
critério de segurança**, não de estética.

**Os papéis devem ser agentes distintos, com contextos distintos.** Um único modelo fingindo os
quatro papéis não produz revisão — produz auto-elogio. O Reviewer precisa não ter escrito o código
que julga.

### 2.3 O contrato de handoff

Cada etapa entrega um **artefato verificável**, não uma conversa:

| De → Para | Artefato |
|---|---|
| Planner → Coder | Spec com arquivos, casos de borda, critério de aceite executável |
| Coder → Tester | Código + typecheck limpo + o que ficou fora da spec, **declarado** |
| Tester → Reviewer | Suíte com contagem de asserções **e o que NÃO foi coberto, por escrito** |
| Reviewer → Coder | Veredito + motivo explícito por bloqueador |

**Regra de honestidade:** declarar o que **não** foi coberto vale mais que o número de asserções
verdes.

### 2.4 Os três vereditos

| Veredito | Significado | Consequência |
|---|---|---|
| ✅ `APROVADO` | Atende o plano, sem pendências | Segue para merge |
| ⚠️ `APROVADO COM RESSALVAS` | Funciona e é seguro; há melhorias não-bloqueantes | Merge **e** cada ressalva vira item em `Problemas em aberto`, **com prazo** |
| ❌ `REPROVADO` | Desvia do plano, tem bug, falha de segurança ou risco material | Volta ao Coder com motivo explícito |

**Regra anti-dívida:** ressalvas nunca desaparecem sozinhas. Se `Problemas em aberto` acumular
**mais de 5 ressalvas** ou alguma passar de **2 sessões**, o próximo ciclo é obrigatoriamente de
**quitação** — nenhuma feature nova até zerar.

**Nunca use `APROVADO COM RESSALVAS`** nas áreas de veredito binário (ver Regra 4.6). Nelas,
**"melhorou" não é um veredito.**

### 2.5 Estratégias complementares

- **TAKES (Best of N)** — para decisões críticas ou código de alto risco: gerar N versões
  **isoladas**, cada uma sob uma restrição diferente, e um **grader anônimo** que pontua sem saber a
  origem. Vence o melhor desenho, não o primeiro. O grader também extrai dos **perdedores** os
  **enxertos obrigatórios**, e registra **anti-enxertos** (o que o Coder *não* pode trazer).
- **Lentes adversariais** — ver Regra 4.3. **Não é opcional.**
- **ROAST** — `Believer` × `Skeptic` × `Investor` × `Judge`, para validar decisões de produto
  **antes** de investir engenharia. *TAKES decide **como** construir; ROAST decide **se** vale.*
- **Observabilidade** — instrumentação padronizada (ex.: OpenTelemetry) antes de qualquer serviço ir
  para produção. Sem tracing, o serviço é caixa-preta e **não vai para prod**.

### Verificação
Nenhum arquivo é escrito antes do plano existir na conversa e do dono aprová-lo.

---

## REGRA 3 — Registro Obrigatório em `sessões.md`

**Toda ação executada é registrada.** Esse arquivo é a memória persistente do projeto entre sessões.

### 3.1 Ao INICIAR qualquer sessão
1. Ler `sessões.md` **antes de responder qualquer coisa**.
2. Identificar o último bloco `Próximos passos`.
3. Confirmar com o dono: *"Paramos em X. Seguimos daí?"*

### 3.2 Ao EXECUTAR qualquer ação
Registrar **imediatamente após concluir** — não acumular para o fim da sessão. Se a sessão for
interrompida, o registro já tem de estar em disco.

### 3.3 Formato do registro

```markdown
## Sessão NNN — AAAA-MM-DD

**Objetivo:** <o que se buscava nesta sessão>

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

### 3.4 Sessões de Sprint 0 (descoberta) também são registradas

Entrevista realizada é ação executada. O registro inclui **configuração de cuidado** (mora junto /
longe / divide com irmãos / paga cuidador) e, sobretudo, **qual hipótese a entrevista confirmou ou
derrubou**. Entrevista que não move nenhuma hipótese provavelmente foi conduzida apresentando a ideia
— ver as regras de `05-roteiros-entrevista.md`.

**O identificador da pessoa é um código sequencial: E1 a E6.** Nunca nome, apelido, primeiro nome,
bairro, nome do empregador, valor exato ou data exata. Idade em faixa (70–79), local em cidade, valor
em ordem de grandeza (~R$ 3 mil). **A chave E1↔pessoa vive fora do repositório.**

> A formulação anterior era *"perfil, não nome completo"* — e regra negativa sempre deixa passar o
> que ela não lembrou de listar. Lida ao pé da letra, ela autorizava *"a Dona Maria, 78, mora sozinha
> no Sion, filha em SP, perdeu R$ 3 mil em março"*, escrito de boa-fé e **dentro da regra**. Sob a
> LGPD isso é pessoa identificável — bairro + idade + valor + parentesco identificam dentro do
> prédio, da igreja e da família. `sessões.md` é rastreado, de atualização obrigatória e de leitura
> obrigatória: o dado seria reexposto indefinidamente.
>
> **Citação literal nunca entra em arquivo versionado**, nem anonimizada. O campo "CITAÇÃO MAIS
> FORTE (palavras exatas)" de `05-roteiros-entrevista.md` **não é para ser preenchido dentro do
> repositório** — uma frase idiossincrática de fala espontânea reidentifica melhor que um nome, e a
> autorização colhida na entrevista foi para **gravar**, não para publicar. O campo "INDICAÇÕES
> RECEBIDAS" nunca entra em nenhuma forma: essas pessoas não consentiram sequer na gravação.

### Verificação
Uma sessão que produziu mudanças e não atualizou `sessões.md` está **incompleta**.

---

## REGRA 4 — Segurança Verificada, Nunca Presumida

**O produto é alvo.** Um atacante não precisa "invadir o servidor" — basta encontrar **uma** rota que
confie num dado que ele controla.

> **O princípio é uma pergunta, não uma etapa:**
> **"o que um atacante ganha com isto, e quanto custa a ele?"**

**Neste produto o alvo tem nome:** uma pessoa idosa com perda funcional em curso, e o dinheiro dela.
Quem já ataca essa população — por WhatsApp, todo dia, em escala industrial — vai atacar um serviço
que se anuncia como o guardião dela. **Um verificador de golpe é, para o golpista, o oráculo que diz
quais mensagens passam.**

### 4.1 Modelagem de ameaça — obrigatória DENTRO do plano

Nenhum plano é aprovado sem esta tabela:

| Campo | Conteúdo |
|---|---|
| **Quem é o adversário** | Usuário comum · usuários coordenados · anônimo em massa · insider · fornecedor externo |
| **O que ele ganha** | Dinheiro · conta alheia · informação · negar serviço · burlar controle regulatório |
| **Quanto custa a ele** | Em requisições, CPU, contas, endereços, dinheiro. **Um ataque que custa zero será executado** |
| **Qual regime ele escolhe** | Rajada · **flood sustentado** · gota lenta · concorrência exata |

**Adversários específicos deste produto**, a considerar em todo plano:

| Adversário | O que ele ganha |
|---|---|
| **Golpista testando o classificador** | Descobre por tentativa e erro qual redação passa como "seguro" — e daí em diante o produto **avaliza** o golpe |
| **Golpista se passando pelo serviço** | Manda para a pessoa idosa uma mensagem que imita o nosso alerta e pede dado, código ou Pix |
| **Quem quer vigiar, não cuidar** | Ex-cônjuge, filho abusivo, terceiro: vincula-se ao perfil da pessoa idosa e ganha vigilância sobre ela |
| **Anônimo em massa no canal do WhatsApp** | O canal é público por natureza; cada mensagem custa dinheiro nosso e zero dele |

### 4.2 As seis perguntas de toda rota nova ou alterada

Respondidas **por escrito**, nunca por suposição:

1. **É pública ou autenticada?** O default é autenticada. O conjunto de rotas públicas é **testado
   por inventário executável**, não por memória.
2. **Autoriza, além de autenticar?** *"Está logado"* nunca é resposta. A identidade vem sempre do
   servidor, **nunca** do corpo, header ou query.
3. **Qual o limite, e a chave dele é escassa PARA O ATACANTE?** Limitar por algo que o adversário
   multiplica de graça (IP, header, user-agent) **não é limite — é teatro.**
4. **A entrada é validada no tipo e no tamanho certos?** Tamanho em **bytes**, não caracteres;
   tipos fortes na borda; nunca ponto flutuante para dinheiro.
5. **A resposta diferencia estados que deveriam ser indistinguíveis?** Códigos distintos, mensagens
   distintas, **tempo de resposta distinto** — tudo enumera.
6. **O que acontece com 40 requisições simultâneas?** Se a resposta for *"não sei"*, a rota não está
   pronta. **Concorrência é o regime normal, não o excepcional.**

### 4.3 A lente adversarial é PORTÃO, não recomendação

Em qualquer entrega que toque área de veredito binário (4.6), **antes do merge**:

> **A 4.6.6 (LGPD) dispara também em entrega SÓ DE DOCUMENTAÇÃO.** "Entrega" e "merge" são
> vocabulário de código, e por isso as Sessões 001 e 002 declararam, ambas, *"lentes rodadas:
> nenhuma"* — eram sessões de documentação. Mas o único momento em que dado pessoal real entra neste
> repositório é exatamente uma sessão de documentação: colar um trecho de entrevista em `sessões.md`.
> **Commit que toca `.md` durante o Sprint 0 exige as três linhas de declaração da 4.6.** Nenhum dos
> comandos da Regra 5.1 olha para um `.md`; aqui o portão é a única defesa.

```
   desenho / código pronto
            ↓
   ≥2 LENTES ADVERSARIAIS independentes entre si,
   cada uma com o objetivo de QUEBRAR, com NÚMEROS
            ↓
   qualquer uma responde `quebrou: true`  →  VOLTA.
   Não é ressalva — é reprovação.
```

**Por que isto é obrigatório:** o grader compara propostas **entre si**; a lente ataca a vencedora
**contra a realidade**. São etapas diferentes, e a segunda não é opcional — um desenho aprovado por
grader pode ser derrubado por duas lentes independentes rodando depois.

**Como fazer as lentes valerem:**
- Cada lente recebe uma **perspectiva distinta** (aritmética, simulação, interações entre peças).
  Diversidade acha o que redundância não acha.
- Instrua explicitamente: *"se você tentar e não conseguir quebrar, responda `quebrou: false`.
  Relato honesto vale mais que achado inflado."*
- **Escreva no prompt o que você mesmo desconfia do seu desenho.** Rende mais que deixar a lente
  procurar no escuro.
- **Ataque sem aritmética não conta.** Exija números.
- **Quando duas lentes divergem sobre um FATO, a fonte decide** — documentação oficial vence fórum,
  e cabe a você verificar, não escolher a versão mais assustadora.

### 4.4 Toda prova mede o regime do ADVERSÁRIO

> **Um teste que mede o regime que o AUTOR imaginou passa por construção e não prova nada.**

- Limite de taxa → prova **obrigatoriamente** com **flood sustentado**, não só rajada.
- Concorrência → adversário **simultâneo**, nunca sequencial.
- O resultado que conta é o efeito **no estado persistido**, nunca a resposta HTTP.
- O teto **nunca** é lido da configuração pelo teste — descobre-se **estourando**.
- **Classificador de golpe:** o corpus de prova é adversarial — mensagens **reescritas para escapar**,
  não as que o autor lembrou de escrever. Acurácia em corpus amigável não é evidência.

### 4.5 Higiene permanente

- **Segredos:** nada de credencial no repositório. Segredo que vazou está **queimado** — rotaciona,
  não se "remove do commit".
- **A assimetria que decide a largura de toda defesa:** segredo vazado se **rotaciona**; dado pessoal
  de terceiro vazado é **irreversível**. Não existe rotacionar o nome de uma senhora de 78 anos. Por
  isso o bloco de dado pessoal do `.gitignore` é deliberadamente mais largo que o de segredos, e por
  isso a regra ali não é uma lista de extensões: **nenhum binário ou documento entra sem um
  `git add -f` consciente.**
- **`.env.example` é arquivo RASTREADO.** Valor real colado nele não é barrado por nada — nem pelo
  `.gitignore` (que não afeta arquivo rastreado), nem pelo secret scanning do GitHub, que em
  repositório **privado** depende de plano pago, e cuja revogação automática só roda no público. Um
  `git commit -am` o leva junto sem mostrar arquivo novo nenhum. Só placeholder.
- **Nenhuma migration contém chave literal.** `supabase/migrations/` é versionado por decisão, e é
  exatamente onde a `service_role` entra sozinha: criar um Database Webhook ou `pg_cron` pelo painel
  e depois rodar `supabase db pull` faz o **CLI escrever a chave** dentro do SQL, sem ninguém digitar
  nada. Webhook e job agendado autenticam por `vault.create_secret` / `current_setting`. Depois de
  todo `db pull` ou `db diff`, varrer `supabase/` antes do `git add` — achou, é reprovação.
- **Config de MCP referencia segredo por `${VAR}`, nunca pelo valor.** `.mcp.json` é project-scoped,
  nasce na raiz e é feito para ser compartilhado com o time — é por isso mesmo que não pode carregar
  literal. O token `sbp_` da Management API vale para **todos** os projetos da conta, não só este.
- **`NEXT_PUBLIC_` é decisão de segurança, não de conveniência.** Variável com esse prefixo é inlinada
  em `.next/static` e servida a todo visitante. Como `.next/` é ignorado pelo git, esse vazamento
  **não aparece em diff nenhum** e mantém toda a Regra 5.1 verde. Só as duas `NEXT_PUBLIC_SUPABASE_*`
  podem levar o prefixo.
- **Erro nunca ensina o atacante.** Status ≥ 500 não ecoa mensagem interna. Erro de infraestrutura em
  rota pública é reconhecimento de graça.
- **Dado do cliente é hostil por definição** — inclusive cabeçalhos de proxy, user-agent e
  fingerprint. Fingerprint **nunca** vira credencial.
- **Trilha imutável** imposta por mecanismo do banco, não por disciplina.
- **A invariante mora no BANCO** (índice único, `CHECK`, trigger, lock). Isso sobrevive ao
  programador que esquecer. Um `if` no serviço, não.
- **Dependência nova é superfície nova.** Preferir o que já está no runtime a instalar binário.
- **Ordem de locks é canônica e documentada** — incluindo os invisíveis (chaves estrangeiras
  adquirem lock na linha referenciada).
- **Conteúdo encaminhado pela pessoa idosa é a entrada mais hostil do sistema** — é literalmente
  material enviado por golpista. Nunca renderizado como HTML, nunca com link clicável ativo no painel,
  nunca seguido pelo servidor para "verificar o destino" sem isolamento.

### 4.6 O que NUNCA é ressalva

Nestas áreas o veredito é **binário** e *"melhorou"* não é aprovação:

1. **Classificação de risco de mensagem.** Um falso negativo não é métrica pior — é a pessoa idosa
   caindo no golpe **porque o produto disse que estava tudo bem**. Postura definida: **na dúvida,
   classificar como suspeito.** Nenhuma mudança que aumente falso negativo entra, mesmo que melhore
   qualquer outro número.
   **O LLM nunca fica sozinho no caminho crítico.** Se a API cair, estourar timeout ou devolver JSON
   inválido, o fallback é *"não consegui analisar, na dúvida não responda e fale com alguém da
   família"*. **Nunca "parece seguro".** Fallback que aprova por omissão é falso negativo com outro
   nome — e é o modo de falha mais provável, porque acontece justamente quando ninguém está olhando.
2. **Vínculo filho ↔ perfil da pessoa idosa.** Quem se vincula ganha visibilidade sobre a vida de um
   terceiro vulnerável. Vínculo criado sem prova de consentimento válido é **vigilância**, e é
   exatamente o que a restrição central de design existe para impedir.
3. **Autenticação e autorização, incluindo os níveis graduais de permissão.** Nível parcial que vaza
   dado de nível superior é falha binária — não é "quase certo".
4. **Palavra-código familiar.** É segredo compartilhado entre pessoas. Nunca em log, nunca ecoada de
   volta, nunca comparada de forma que o tempo de resposta a revele, nunca recuperável em texto claro
   por quem opera o sistema. Palavra-código que vazou está queimada — troca-se, não se "protege
   melhor".
5. **Canal de entrada do WhatsApp (webhook).** É rota pública recebendo dado de qualquer um na
   internet: autenticidade da origem verificada, tamanho e tipo validados na borda, e limite cuja
   chave seja escassa **para o atacante**.
6. **Dados pessoais sensíveis e base legal (LGPD).** Medicação, adesão e saúde são dados sensíveis.
   Quem consente pelo tratamento de dados de alguém cuja capacidade está em declínio mas que **não
   foi interditada**? Juridicamente ela consente por si; na prática quem instala é o filho. Essa
   tensão é declarada explicitamente em todo plano que toque esses dados — não é resolvida por
   omissão.
7. **Entrega do alerta ao filho.** Alerta gerado e não entregue é **falha silenciosa** — o produto
   inteiro é a promessa de que ele chega. Perda de alerta não é degradação, é o modo de falha que
   nega a proposta de valor.
8. **Custo por mensagem recebida.** O canal é público e cada mensagem processada gasta dinheiro real.
   Um adversário que floda o número gasta zero e queima o orçamento do semestre.

### Verificação
Toda entrega que toca essas áreas declara, explicitamente, antes do merge:

> **Superfície de ataque:** `<o que um atacante ganha e quanto lhe custa>`
> **Lentes rodadas:** `<quantas, e o veredito de cada uma>`
> **Regime medido:** `<rajada / flood sustentado / concorrente — com números>`

Entrega sem essas três linhas está **incompleta, mesmo com todos os testes verdes.**
Testes verdes provam ausência de regressão nas hipóteses **existentes** — **nunca provam segurança.**

---

## REGRA 5 — Nada é "Pronto" sem Verde e Lint Limpo

**Nenhuma tarefa é considerada pronta sem a suíte verde e o lint limpo.**
Se falhar: **corrija e rode de novo**. Até **3 tentativas**. Na **terceira falha, PARE e REPORTE** —
não improvise, não contorne, não desabilite o teste.

### 5.1 O que rodar, por stack

| Stack | Comandos obrigatórios |
|---|---|
| **Next.js / TypeScript** (app + API routes + `/lib`) | `npx next typegen` **primeiro**, depois `npx tsc --noEmit` · `npx eslint .` · `npx vitest run` |
| **Migrações Supabase** | `supabase migration up` em **banco local real** (`supabase start`), depois `supabase gen types --lang typescript --local` e `npx tsc --noEmit` para provar que o schema e o código continuam de acordo |
| **Build de produção** | `npx next build` — antes de qualquer merge que toque rota, layout ou config |
| **Varredura do bundle** | `grep -rlE 'sk-ant-\|EAA[A-Za-z0-9]{20,}\|service_role\|sb_secret_' .next/static && exit 1` — achou, é **reprovado**, e a chave está queimada: rotacione na origem. Executável a partir do momento em que existir `npx next build` |
| **Documentação** (`.md`) | `git config core.hooksPath .githooks` ativo, e o `pre-commit` passando. É a **única** defesa mecânica em sessão de documentação — nenhum dos comandos acima olha para um `.md`, e é por `.md` que dado pessoal entra |

**Onde o "antes do merge" acontece:** nenhum commit entra em `main` direto. A declaração das três
linhas da Regra 4.6 e o resultado das suítes vão **no corpo do PR**. Sem PR não há momento em que
alguém pare para escrever a declaração, não há artefato para o Reviewer da Regra 2.2 julgar, e o
portão da Regra 4.3 não tem dobradiça — a invariante volta a morar na disciplina do programador, que
é o que a Regra 4.5 proíbe.

Se a mudança toca mais de uma stack, **todas** as suítes rodam. *"Não mexi nisso"* não dispensa
rodar quando há import, contrato ou schema compartilhado no meio. Aqui isso é literal: o tipo gerado
pelo Supabase é importado pelo código do painel — mexer no schema **é** mexer no frontend.

> **Estado:** os seis comandos acima foram executados neste repositório em 2026-08-10 e passaram —
> não são comandos plausíveis, são comandos medidos. O registro está na Sessão 008 do `sessões.md`.
> Quando um deles mudar, quem mudar roda e atualiza esta linha.

**A ordem importa, e isso custou uma tentativa.** `npx tsc --noEmit` falha com
`Cannot find name 'LayoutProps'` num projeto recém-clonado: o tipo é **gerado** pelo Next 16 em
`.next/types/`, que o `tsconfig.json` inclui mas que só existe depois de `next typegen`, `next dev`
ou `next build`. Rodar `tsc` primeiro dá erro que parece de código e é de ferramental.

**Notas verificadas por EXECUÇÃO** (as três primeiras vieram da documentação e foram confirmadas
rodando; não escreva estes comandos de memória — mudaram):

- **`next lint` foi removido no Next.js 16.** O lint é `npx eslint .`. Se um dia o projeto herdar um
  `package.json` com `"lint": "next lint"`, o codemod é
  `npx @next/codemod@canary next-lint-to-eslint-cli .`
- **Vitest não suporta Server Components `async`.** Isso não é contornável — é limitação declarada.
  Componentes assíncronos do painel se provam por teste manual ou E2E, e **isso é declarado na
  entrega**, nunca omitido para a suíte parecer completa.
- `supabase db reset` **apaga o banco local**. Use `supabase migration up` para aplicar pendentes; o
  reset só quando a intenção for justamente recriar do zero.
- **`supabase migration up` aplica no banco LOCAL, não no hospedado.** Provar o schema localmente e
  testar o painel contra o projeto hospedado é provar um schema e exercitar outro. Migrar o hospedado
  é `supabase db push`, e é **decisão do dono**, não passo de setup.
- **Script que consome caminho do Git usa `-z`.** Por padrão o Git imprime `sessões.md` como
  `sess\303\265es.md` (`core.quotepath`), então um `grep 'sessões.md'` sobre a saída devolve **zero**
  — em silêncio, sem erro. Qualquer hook ou CI que verifique "o commit atualizou `sessões.md`?" tem
  de usar `git diff --name-only -z`, que emite o byte cru. Em cada clone: `git config --local
  core.quotepath false`. Não renomeie o arquivo — o índice já o guarda em NFC, as referências
  apontam para ele, e o risco de normalização NFC/NFD é teórico (o Git se auto-configura no único
  sistema que produz NFD).

### 5.1.1 O que é coberto por teste automatizado

`06-stack-tecnica.md` deixou "testes automatizados extensivos" fora de propósito — e está certo: não
há problema de escala aqui e cobertura ampla custaria sprint sem comprar segurança. Mas *"cubra o
classificador e as regras de severidade"* é menos do que a Regra 4.6 exige. **A resolução é cobrir as
oito áreas de veredito binário**, cada uma pelo mecanismo que de fato a prova:

| Cobertura obrigatória | Área | Mecanismo |
|---|---|---|
| Classificador — **incluindo o fallback** de API caída, timeout e JSON inválido | 4.6.1 | Vitest, função pura em `/lib` |
| Criação de vínculo filho ↔ idoso | 4.6.2 | Vitest |
| Autorização: `nivel_permissao` e o que cada nível **não** enxerga | 4.6.3 | Vitest |
| Palavra-código: hash, ausência em log, comparação de **tempo constante** | 4.6.4 | Vitest |
| Verificação de assinatura do webhook | 4.6.5 | Vitest |
| Commit que toca `.md` durante o Sprint 0 | 4.6.6 | Ver Regra 4.3 — o portão dispara em entrega só de documentação |
| Enfileiramento e entrega do alerta, incluindo retry e falha do provedor | 4.6.7 | Vitest + teste de integração |
| Limite do webhook sob **flood sustentado** e 40 requisições simultâneas | 4.6.5 + 4.6.8 | Regra 4.4 — teste manual **não conta** aqui |

Regras de severidade do motor de eventos também são cobertas — vêm de `06-stack-tecnica.md`
("onde o bug é silencioso e caro"), não de uma área 4.6.

Todo o resto — telas, formulários, navegação — é **teste manual declarado**. Isso não é ressalva: é
escopo negativo escrito, e o que a Regra 2 chama de declarar o que não foi entregue.

> **Por que a tabela cresceu de 5 para 8 linhas:** a versão anterior afirmava cobrir "exatamente as
> áreas de veredito binário" e cobria 5 de 8, rotulando "regras de severidade" como 4.6.7 — que é
> *entrega do alerta*. Quem usasse a tabela como prova de cobertura marcaria como coberta justamente
> a área descrita como "o modo de falha que nega a proposta de valor". Duas das três que faltavam
> (4.6.4 palavra-código, 4.6.8 custo) são as que a Regra 4.4 proíbe provar por teste manual.

### 5.2 As três tentativas

1. **1ª falha** → diagnostique a causa raiz e corrija.
2. **2ª falha** → corrija de novo. Se a causa for **diferente** da primeira, isso é sinal de que o
   diagnóstico inicial estava errado — reveja a premissa, não só o sintoma.
3. **3ª falha** → **PARE.** Reporte: o comando, a **saída literal** do erro, o que foi tentado nas
   duas primeiras, e qual é a sua hipótese atual. **Não** faça uma quarta tentativa.

### 5.3 O que NUNCA conta como "verde"

- Desabilitar, pular (`skip`, `only`, `xfail`) ou apagar o teste que falhou.
- Afrouxar a asserção para o valor que o código devolveu.
- Silenciar o linter sem justificativa escrita **no próprio código**, dizendo **por quê** e o que
  seria preciso para removê-la.
- Rodar só a suíte que passa e omitir a que falha.

### 5.4 Se o teste está errado, conserte o TESTE — e diga que fez isso

Instrumento errado acontece. **Corrigir o teste é legítimo**, e é o oposto de afrouxar a asserção.
A diferença é **verificável e obrigatória de declarar**: mostre a evidência de que o comportamento
observado é o correto — a mensagem de erro, o valor real, a documentação — **antes** de mexer no
teste. Sem essa evidência declarada, mexer no teste é violação da 5.3.

### Verificação
Toda entrega declara:

> **Suítes:** `<comando> → <resultado>` para **cada** stack tocada
> **Tentativas:** `<1 / 2 / 3 — parou>`

Tarefa reportada como concluída sem essas linhas está **incompleta**.

> **Precedência sobre a Regra 4:** a Regra 5 é **piso, não teto**. Verde prova ausência de regressão
> nas hipóteses existentes; **não** prova segurança. Quem cobre segurança é a Regra 4.

---

## Lições de método que geraram estas regras

Cada uma custou uma sessão. Estão aqui para não custarem duas.

1. **O grader anônimo não basta sozinho.** Ele compara propostas entre si; a lente ataca a vencedora
   contra a realidade. Um desenho bem pontuado pode ser derrubado por duas lentes independentes.
2. **Toda prova de limite precisa medir o flood sustentado.** Medir o regime que o autor imaginou faz
   o teste passar **por construção**.
3. **"Melhorou" não é veredito em área binária.** Reduzir o custo de um ataque não é o mesmo que
   fechá-lo.
4. **A ordem de locks inclui os locks invisíveis.** Chaves estrangeiras adquirem lock na linha
   referenciada — e isso já produziu deadlock em produção.
5. **Decisão que muda o produto é do dono, não do agente.** Quando as opções têm custos de negócio
   diferentes, pare e pergunte.
6. **Quando um agente cai no meio, leia o disco antes de redespachar.** Ele pode ter deixado trabalho
   pronto e não relatado.
7. **Papéis DEV são agentes reais, não encenação.** Um modelo fingindo os quatro papéis produz
   auto-elogio.
8. **Documento-delta esconde contradição com a base.** *"O que eu não altero continua valendo"* faz
   você reescrever a regra e esquecer a coluna. **Escreva a spec completa.**
9. **Regras individualmente corretas podem se anular aos pares.** O defeito mais caro costuma nascer
   da **interação** entre duas decisões boas — e nenhuma revisão peça-por-peça o enxerga. Tenha uma
   lente cujo único trabalho é cruzar peças.
10. **Execução encontra o que leitura não encontra.** Defeitos de implementação — uma coluna, um
    gatilho ausente, um predicado que não pode ser avaliado — são invisíveis em revisão de texto e
    óbvios ao rodar. Quando o mesmo tipo de defeito escapa duas vezes, **pare de ler e execute.**
11. **Simplicidade é critério de segurança.** Se uma peça produz vários defeitos, o conserto costuma
    ser **remover a peça**, não remendá-la.
12. **Declare o que você NÃO entregou.** Escopo negativo escrito no plano impede que a revisão cobre
    o que nunca foi prometido — e impede que você se engane sozinho.

---

## Regras específicas do domínio

Invariantes deste produto. Valem como a Regra 4.6: violação é reprovação, não ressalva.

1. **Nada é instalado pela pessoa idosa.** Qualquer proposta que exija que ela baixe app, crie conta
   ou aprenda interface nova viola a restrição central e é rejeitada no plano, não na revisão.
2. **O tom nunca repreende.** *"Essa mensagem tem sinais de golpe, veja o porquê"* — nunca *"você
   quase caiu num golpe"*. A persona secundária **sabota qualquer coisa que a faça se sentir
   incapaz**, e a adesão dela é requisito, não bônus. Texto voltado a ela é decisão de produto: passa
   pelo dono.
3. **A resposta a ela dá agência, não só alerta o filho.** Passos de ação em linguagem simples, para
   que ela resolva sozinha. Um produto que só delata para o filho é o carcereiro que a persona
   primária declarou não querer ser.
4. **Sempre dois textos diferentes, gerados para públicos diferentes.** Um para a pessoa idosa
   (curto, gentil, sem repreensão, com o que fazer agora) e um para o filho (com os sinais técnicos).
   **Nunca mostre a ela o texto escrito para ele.** Reaproveitar um só texto quebra a regra 2 acima
   por acidente, e é o atalho mais provável de aparecer sob pressão de prazo.
5. **Integração de WhatsApp: só a Cloud API oficial da Meta.** `whatsapp-web.js`, Baileys, Venom e
   equivalentes estão **proibidos** — violam os termos e podem banir o número (inclusive um pessoal
   usado em teste), quebram sozinhos quando a Meta atualiza, e são contradição direta no pitch:
   um produto antifraude construído sobre integração que viola os termos da plataforma. Se a
   aprovação travar, o Plano B é **Telegram Bot API**, trocando o adaptador em `/lib/canal` — nunca
   uma biblioteca não-oficial.
6. **Nada fora de `/lib/canal` sabe qual canal está em uso.** Import de SDK de canal em rota, página
   ou componente é violação de arquitetura: destrói o Plano B e a afirmação de que o canal é
   intercambiável.
7. **`nivel_permissao` existe no schema desde a primeira migração**, mesmo que a UI do MVP tenha um
   nível só. Acesso ao painel não é tudo-ou-nada (referência: Carefull). Refatorar isso depois é caro
   e mexe em toda consulta.
8. **Todo evento novo entra na tabela `eventos`.** Criar tabela paralela para um tipo novo de sinal
   é abandonar a tese do produto — a espinha única é o que permite dinheiro e saúde no mesmo painel.
9. **Dinheiro nunca em ponto flutuante.** Tipo decimal exato ou inteiro de centavos, na borda e no
   banco.
10. **Open Finance está fora do MVP.** Se for demonstrado, é **sandbox** — e a palavra "sandbox" é
    dita em voz alta na demonstração.
11. **Alerta é evento persistido, não efeito colateral.** Tipo, origem, severidade, timestamp e
    status no banco antes de qualquer notificação sair. Notificação é consequência do evento, nunca
    o inverso.
12. **Onboarding é feature, não tela** — é onde o produto morre. E o painel **não pode estar vazio na
    primeira sessão**.
13. **Toda afirmação de mercado carrega fonte.** Número sem fonte não entra em documento, slide ou
    README. "Não identificamos" nunca vira "não existe".

---

## Ordem de precedência

1. Instruções diretas do dono na conversa
2. Este arquivo
3. Skills e workflows padrão
4. Comportamento default do modelo
