# Stack técnica
### Métodos Ágeis e Desenvolvimento de Software · Ibmec BH

---

## Critérios que guiaram a escolha

1. **Um semestre, equipe pequena.** Nada que exija especialista dedicado ou setup longo.
2. **Deploy gratuito ou quase.** Projeto de faculdade não tem orçamento.
3. **Menos peças móveis possível.** Cada serviço a mais é uma superfície de falha na véspera da apresentação.
4. **WhatsApp é requisito, não opção.** A decisão de arquitetura central — a pessoa idosa não instala nada — depende disso.
5. **Compatível com o fluxo spec-first no Claude Code.**

---

## A stack

| Camada | Escolha | Por quê |
|---|---|---|
| **Frontend** | Next.js (App Router) + TypeScript | Painel do filho. SSR resolve auth sem gambiarra |
| **Estilo** | Tailwind + shadcn/ui | Componentes prontos e acessíveis. Não gaste sprint desenhando botão |
| **Backend** | Next.js API Routes | Mesmo repositório, mesmo deploy. Só separe se aparecer motivo real |
| **Banco + Auth** | Supabase (Postgres) | Postgres de verdade, auth pronto, Row Level Security, dashboard pra debugar. Free tier cobre o projeto |
| **WhatsApp** | Meta Cloud API (oficial) | Ver seção dedicada abaixo |
| **Classificação de golpe** | Claude via API | Ver seção dedicada abaixo |
| **Jobs agendados** | Vercel Cron | Checar doses perdidas, disparar lembretes. Um arquivo de config, sem worker |
| **Hospedagem** | Vercel | Você já tem a CLI configurada. Deploy por push |
| **Repositório** | GitHub | Já tem CLI. Issues como backlog vivo |

Contas a criar: Supabase, Meta for Developers, Anthropic. Todas com free tier ou crédito inicial.

---

## As duas decisões que merecem justificativa

### WhatsApp: Cloud API oficial, não biblioteca não-oficial

Existe uma tentação grande de usar `whatsapp-web.js`, Baileys ou Venom. São mais rápidos de subir e não exigem aprovação da Meta.

**Não faça isso neste projeto.** Em ordem de importância:

1. **Violam os termos do WhatsApp.** O número pode ser banido — inclusive um número pessoal, se você testar com o seu.
2. **Quebram sozinhos.** Dependem de engenharia reversa do WhatsApp Web; uma atualização do lado deles derruba o seu na véspera da entrega.
3. **É contradição no pitch.** Você vai apresentar um produto de proteção contra fraude construído sobre uma integração que viola os termos da plataforma. A primeira pergunta da banca é essa.

A Cloud API tem tier gratuito de conversas de serviço, sandbox pra desenvolvimento sem número de produção e webhook nativo. O custo é a burocracia de cadastro no Meta for Developers — resolva no Sprint 0, em paralelo às entrevistas, porque a aprovação demora.

**Plano B, se a aprovação travar:** Telegram Bot API. Setup em 10 minutos, sem burocracia. Perde realismo (sua avó não usa Telegram), mas demonstra a arquitetura completa. Na apresentação você explica que o canal é intercambiável — o que é verdade, se você isolar o adaptador de canal.

> ⚠️ **Plano B não é equivalente ao A.** Ele demonstra a arquitetura, mas quebra a decisão central do produto — "ela não instala nada, o canal é o WhatsApp que ela já usa há anos". Como plano de demonstração serve; como resposta de produto, não.

### A regra das 24 horas — e por que ela decide o Sprint 3, não o 2

Verificado na documentação oficial (Twilio, *Session Definitions* e *Content API*), descrevendo a regra da plataforma WhatsApp:

| Quem inicia | Janela | Precisa de template aprovado? |
|---|---|---|
| **Ela** encaminha a mensagem suspeita | Abre sessão de **24 h** | **Não.** Resposta livre dentro da janela |
| **O sistema** fala com ela sem ela ter escrito antes | Fora de sessão | **Sim.** Template aprovado pela Meta |

**Consequência prática, e ela é assimétrica entre os sprints:**

- **Sprint 2 (dinheiro) é o caso fácil.** Todo o fluxo é iniciado por ela — encaminha, o sistema
  responde dentro da janela. **Nenhuma aprovação de conteúdo envolvida.** O ângulo "interceptar na
  mensagem" não é só mais barato de construir: é o que se encaixa na regra da plataforma sem atrito.
- **Sprint 3 (saúde) é o caso caro.** O item "lembrete configurável" é o sistema falando com ela sem
  provocação — **business-initiated**, fora de sessão, **exige template aprovado pela Meta**. Isso é
  uma dependência externa com prazo de aprovação, dentro de um sprint que o backlog trata como
  "buildável sem integração externa".
- O alerta para o **filho** não é afetado: ele sai por push ou e-mail, não por WhatsApp.

Isto **reforça** a decisão de ordenar dinheiro antes de saúde, agora por um motivo técnico e não só
de mercado — e acrescenta um item de espera ao Sprint 3 que não estava previsto.

### Classificação de golpe: LLM, não regex

Golpe é linguagem, não padrão fixo. Lista de palavra-chave morre no primeiro golpe reescrito.

Chame a API do Claude com um prompt estruturado que devolve JSON:

```json
{
  "risco": "alto | medio | baixo",
  "sinais": ["urgência artificial", "pede código de verificação"],
  "explicacao_simples": "texto curto, em linguagem de conversa, pra ela ler",
  "acao_sugerida": "não responda e ligue para o banco pelo número do cartão"
}
```

Três exigências de implementação:

**Sempre dois textos diferentes.** Um para a pessoa idosa (curto, gentil, sem repreensão) e um para o filho (com os sinais técnicos). São públicos diferentes.

**Postura em caso de dúvida: classifique como suspeito.** Falso positivo custa um susto desnecessário. Falso negativo custa o dinheiro dela — com o agravante de que ela confiou no sistema. A assimetria é clara.

**Nunca deixe o LLM sozinho no caminho crítico.** Se a API cair ou devolver lixo, o fallback é "não consegui analisar, na dúvida não responda e fale com alguém da família". Nunca "parece seguro".

---

## Modelo de dados inicial

Cinco tabelas resolvem o MVP:

```
usuarios      id, nome, email, tipo (filho | idoso), criado_em
vinculos      id, filho_id, idoso_id, nivel_permissao, status
eventos       id, idoso_id, tipo, severidade, payload (jsonb), lido_em, criado_em
medicacoes    id, idoso_id, nome, horarios[], ativo
doses         id, medicacao_id, previsto_para, confirmado_em, status
```

Duas observações que importam:

**`eventos` é a espinha do sistema.** Golpe detectado, dose perdida e qualquer coisa futura entram na mesma tabela, com `payload` em JSONB pro que varia. É isso que permite dinheiro e saúde no mesmo painel sem duplicar código — e é o argumento técnico que sustenta a tese do produto.

**`nivel_permissao` no vínculo desde o começo.** Inspirado no Carefull: acesso não é tudo ou nada. Mesmo que a UI do MVP tenha só um nível, deixe o campo no schema — refatorar isso depois é caro.

---

## Estrutura de pastas

```
/app
  /(painel)               rotas autenticadas do filho
  /api
    /webhook/whatsapp     recebe mensagens
    /cron                 jobs agendados
/lib
  /canal                  adaptador de canal — isola WhatsApp do resto
  /classificador          chamada ao LLM + parsing + fallback
  /eventos                criação e regras de severidade
  /db                     queries
/components
CLAUDE.md
```

A pasta `/lib/canal` é o que torna o Plano B viável: se o WhatsApp travar, você troca o adaptador e o resto do sistema não percebe.

---

## O que ficou de fora de propósito

**App mobile nativo.** A persona secundária não instala nada, e o filho acessa o painel pelo navegador do celular. Next.js responsivo resolve. React Native custaria um sprint sem entregar valor novo.

**Microsserviços, filas, Docker, Kubernetes.** Não há problema de escala a resolver. Complexidade aqui não impressiona banca — atrapalha entrega.

**Open Finance / Pluggy / Belvo.** Fora do MVP por decisão de escopo. Se for demonstrar, use sandbox e diga que é sandbox.

**Testes automatizados extensivos.** Cubra o classificador e as regras de severidade, que é onde o bug é silencioso e caro. O resto, teste manual.

---

## Ordem de setup

Faça o Sprint 0 técnico em paralelo às entrevistas, pro Sprint 1 começar destravado:

1. Repositório + Next.js + Tailwind + shadcn, deploy vazio na Vercel
2. Supabase: projeto criado, schema aplicado, auth funcionando
3. **Cadastro no Meta for Developers** — comece por aqui, é o que demora
4. Chave da API do Claude + primeiro teste do classificador com 5 golpes brasileiros reais
5. `CLAUDE.md` do projeto com contexto, decisões de arquitetura e convenções

O item 4 é o que eu faria primeiro pra reduzir risco: se o classificador não funcionar bem com golpe brasileiro de verdade, você descobre na semana 1 e não na semana 10.
