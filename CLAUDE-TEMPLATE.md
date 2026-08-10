# Regras Operacionais — template reutilizável

> **O que é isto:** as cinco regras de trabalho, sem nada específico de projeto.
> Copie este arquivo para a raiz de qualquer repositório com o nome **`CLAUDE.md`**
> e preencha os três blocos marcados com `<!-- PREENCHER -->`.
>
> **As cinco regras são obrigatórias e não negociáveis. Não são sugestões.**
>
> **Regra 1** descoberta de ferramental · **Regra 2** plano antes de código ·
> **Regra 3** registro em `sessões.md` · **Regra 4** segurança verificada, nunca presumida ·
> **Regra 5** nada é "pronto" sem verde e lint limpo

---

<!-- PREENCHER 1 — Contexto do projeto -->
## Contexto do Projeto

**\<NOME\>** — \<uma frase sobre o que o produto é\>.

- Especificação técnica: [`\<arquivo\>`](./)
- Histórico de trabalho: [`sessões.md`](./sessões.md) ← **ler sempre ao iniciar**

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

### Verificação
Uma sessão que produziu mudanças e não atualizou `sessões.md` está **incompleta**.

---

## REGRA 4 — Segurança Verificada, Nunca Presumida

**O produto é alvo.** Um atacante não precisa "invadir o servidor" — basta encontrar **uma** rota que
confie num dado que ele controla.

> **O princípio é uma pergunta, não uma etapa:**
> **"o que um atacante ganha com isto, e quanto custa a ele?"**

### 4.1 Modelagem de ameaça — obrigatória DENTRO do plano

Nenhum plano é aprovado sem esta tabela:

| Campo | Conteúdo |
|---|---|
| **Quem é o adversário** | Usuário comum · usuários coordenados · anônimo em massa · insider · fornecedor externo |
| **O que ele ganha** | Dinheiro · conta alheia · informação · negar serviço · burlar controle regulatório |
| **Quanto custa a ele** | Em requisições, CPU, contas, endereços, dinheiro. **Um ataque que custa zero será executado** |
| **Qual regime ele escolhe** | Rajada · **flood sustentado** · gota lenta · concorrência exata |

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

### 4.5 Higiene permanente

- **Segredos:** nada de credencial no repositório. Segredo que vazou está **queimado** — rotaciona,
  não se "remove do commit".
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

<!-- PREENCHER 2 — Áreas de veredito binário -->
### 4.6 O que NUNCA é ressalva

Nestas áreas o veredito é **binário** e *"melhorou"* não é aprovação:

> \<listar as áreas críticas do seu domínio — ex.: cálculo financeiro, geração de aleatoriedade,
> mutação de saldo, autenticação, webhooks de pagamento, controles regulatórios\>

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

<!-- PREENCHER 3 — Comandos por stack -->
### 5.1 O que rodar, por stack

| Stack | Comandos obrigatórios |
|---|---|
| \<stack A\> | `<test>` · `<lint>` · `<typecheck>` |
| \<stack B\> | `pytest -q` · `ruff check` |
| \<migrações de banco\> | aplicar **em banco real** + suíte de schema correspondente |

Se a mudança toca mais de uma stack, **todas** as suítes rodam. *"Não mexi nisso"* não dispensa
rodar quando há import, contrato ou schema compartilhado no meio.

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

## Ordem de precedência

1. Instruções diretas do dono na conversa
2. Este arquivo
3. Skills e workflows padrão
4. Comportamento default do modelo

<!-- Opcional: acrescente abaixo uma seção "Regras específicas do domínio" com as
     invariantes do seu produto (tipos para dinheiro, requisitos regulatórios,
     restrições de infraestrutura de produção verificadas na documentação, etc.). -->
