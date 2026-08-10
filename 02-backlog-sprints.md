# Backlog e planejamento de sprints
### Métodos Ágeis e Desenvolvimento de Software · Ibmec BH

*Assume 4 sprints de 2 semanas após o Sprint 0. Ajustar ao calendário da matéria.*

---

## Decisões de escopo (leve isso pro slide — o corte é o que a matéria avalia)

| Decisão | Justificativa |
|---|---|
| **Entra:** painel do filho + motor de eventos | É a espinha; sem ela nada existe |
| **Entra:** verificador de golpe via WhatsApp | Whitespace na Ibero-América; não exige Open Finance |
| **Entra:** palavra-código familiar | Recomendada por autoridades públicas, hoje só existe no boca a boca |
| **Entra:** adesão a medicação | Valor imediato, buildável sem integração externa |
| **Roadmap:** integração bancária (Open Finance) | Dependência externa de alto risco |
| **Roadmap:** solidão e vínculo social | Dor real, produto diferente |
| **Roadmap:** coordenação entre irmãos | Persona terciária |
| **Descartado:** app instalado pela pessoa idosa | Viola a restrição central de design |

### Por que dinheiro vem antes de saúde

Saúde é oceano vermelho: Kwido já faz alerta de medicação conectado com familiar, Medisafe é referência mundial com modo cuidador, ANA Care registra medicação para o cuidador prestar contas à família. Seríamos o quinto.

Dinheiro é whitespace, e o ângulo por mensagem não tem ninguém.

**Ordenar assim significa que, se o semestre apertar, cortamos o commodity e entregamos o diferencial.** Na ordem inversa entregaríamos mais um app de remédio e cortaríamos justamente a parte que ninguém tem.

> ⚠️ **Esta ordem é uma hipótese, não um fato.** Ela vem de análise de lacuna de mercado, não de usuário. Se o Sprint 0 mostrar que o medo dominante das famílias é queda e remédio trocado, inverta sem drama — isso é o método funcionando.

---

## Sprint 0 — Descoberta e setup técnico, em paralelo
*O Sprint 1 só começa com o relatório de descoberta pronto — o setup não espera por ele*

**Objetivo:** transformar vivência em evidência registrada, decidir a ordem dos Sprints 2 e 3 com dado em vez de palpite, e destravar o que tem espera longa antes que ele vire caminho crítico.

### Trilha A — Descoberta

- [ ] Entrevista **E1**: cuidadora familiar da própria família (roteiro A)
- [ ] Pedir a ela indicação de outras cuidadoras familiares — igreja, prédio, fila da geriatria
- [ ] Entrevistas **E2 a E5** com cuidadores de **configurações diferentes**: quem mora junto, quem mora longe, quem divide com irmãos, quem paga cuidador
- [ ] Entrevista **E6** com a persona secundária (roteiro B)
- [ ] Fechar pendências de pesquisa: estatística de golpe **recortada por idade**; verificar concorrentes brasileiros (Kinsy, Cora Saúde, linhas sênior de operadoras)
- [ ] Definir a métrica de sucesso do MVP
- [ ] **Decidir a ordem dos Sprints 2 e 3 com base nas entrevistas**

> **Identificador é E1 a E6, nunca nome.** A chave E1↔pessoa vive fora do repositório, e nenhuma ficha preenchida, gravação ou citação literal entra no Git. Ver Regra 3.4 do `CLAUDE.md`.

### Trilha B — Setup técnico

Ordenada por **espera**, não por dependência: o que demora vai primeiro.

- [ ] **Cadastro no Meta for Developers** ← *caminho crítico do projeto*. A aprovação demora e trava o Sprint 2 inteiro. Começar no dia 1
- [ ] **Coletar 5 golpes brasileiros reais** e testar o classificador contra eles. Se ele não funcionar com golpe de verdade, isso muda o produto — e tem de aparecer na semana 1, não na semana 10
- [ ] Repositório + Next.js + Tailwind + shadcn, deploy vazio na Vercel
- [ ] Supabase: projeto criado, schema aplicado, auth funcionando
- [ ] Chave da API do Claude
- [ ] Preencher a tabela da Regra 5.1 do `CLAUDE.md` **rodando cada comando de verdade** e registrar o resultado

> **O corpus de golpes é redigido antes de tocar a pasta do projeto:** número por `+55 XX 9XXXX-XXXX`, nome por `<NOME>`. Ele vive como **texto**, nunca como captura de tela — um print de WhatsApp carrega número do remetente, nome do contato e foto de perfil numa imagem só.

**Entregável:** relatório de descoberta com personas validadas ou corrigidas, e a ordem dos sprints justificada. Ele carrega padrões e contagens — **nunca citação literal nem nome**.

---

## Sprint 1 — A espinha

**Meta:** um painel que exibe eventos e notifica, com dados inseridos manualmente.

- [ ] Cadastro e autenticação do filho
- [ ] Vínculo com o perfil da pessoa idosa
- [ ] Modelo de dados de evento: tipo, origem, severidade, timestamp, status
- [ ] Painel com linha do tempo de eventos
- [ ] Motor de notificação (push ou e-mail)
- [ ] **Níveis graduais de permissão** — inspirado no Carefull, o acesso não é tudo-ou-nada; o filho pode ter visão parcial
- [ ] Estrutura de múltiplos contatos de confiança (mesmo sem UI completa)

**Critério de aceite:** um evento inserido manualmente aparece no painel e dispara notificação ao filho em menos de 1 minuto.

---

## Sprint 2 — Dinheiro

**Meta:** a pessoa idosa encaminha uma mensagem suspeita pelo WhatsApp e recebe uma avaliação; o filho é notificado.

- [ ] Canal de entrada via WhatsApp (número do serviço)
- [ ] Recebimento de texto, link e imagem encaminhados
- [ ] Classificação de risco da mensagem
- [ ] **Resposta em linguagem simples com passos de ação** — inspirado no Carefull: a resposta dá agência a ela para resolver sozinha, não apenas alerta o filho
- [ ] Geração de evento no painel do filho
- [ ] Histórico de abordagens recebidas
- [ ] **Palavra-código familiar:** cadastro de uma palavra secreta e fluxo de verificação para quando alguém liga se passando por parente

**Critério de aceite:** mensagem encaminhada retorna avaliação em menos de 30 segundos e gera evento no painel.

**Nota de design:** a resposta a ela nunca deve soar como repreensão. "Essa mensagem tem sinais de golpe, veja o porquê" — não "você quase caiu num golpe".

---

## Sprint 3 — Saúde

**Meta:** ciclo completo de adesão a medicação com detecção de desvio.

- [ ] Cadastro de medicação com horários (feito pelo filho)
- [ ] Registro de tomada pelo canal mais leve possível — **definir pela entrevista**, não por suposição; provavelmente resposta simples no WhatsApp
- [ ] Regra de desvio: N doses perdidas → evento de severidade crescente
- [ ] Visualização de adesão no painel
- [ ] Lembrete configurável
- [ ] ⚠️ **Submeter o template do lembrete para aprovação da Meta — no início do sprint, não no fim.** O lembrete é o sistema falando com ela sem ela ter escrito antes: é *business-initiated*, cai fora da janela de 24 h e **exige template aprovado**. É dependência externa com prazo, num sprint que este documento tratava como "buildável sem integração externa". Ver `06-stack-tecnica.md`, "A regra das 24 horas"

**Critério de aceite:** três doses perdidas consecutivas geram evento de severidade alta no painel.

---

## Sprint 4 — Fechamento

- [ ] **Onboarding** — é onde o produto morre; tratar como feature, não como tela
- [ ] Resolver o problema do dia 1: o painel não pode estar vazio na primeira sessão (o EverSafe resolve com look-back de 6 meses; pensar no equivalente)
- [ ] Ajustes de acessibilidade
- [ ] Teste com pelo menos uma dupla real (filho + pessoa idosa)
- [ ] Preparação da apresentação e do pitch

---

## Riscos

**1 — Adesão da persona secundária.** Mitigado pela decisão de não exigir instalação, mas não eliminado: ela ainda precisa querer encaminhar mensagem. Validar cedo.

**2 — Open Finance.** Acesso a dados bancários exige instituição regulada ou agregador (Pluggy, Belvo). Já está fora do MVP por decisão de escopo. Se for demonstrar, use sandbox e diga que é sandbox.

**3 — LGPD e consentimento.** Quem consente pelo tratamento de dados de alguém cuja capacidade está em declínio, mas que não foi interditada? Juridicamente ela consente por si; na prática quem instala é o filho. **Discutir essa tensão abertamente vale muito** — quase nenhum grupo vai enxergar.

**4 — Classificação de golpe.** Falso negativo custa caro (ela cai no golpe e confiou no sistema). Definir postura: na dúvida, classificar como suspeito.

**5 — Escopo.** Duas dores em um semestre. A ordem dos sprints é a mitigação: se atrasar, corta saúde.

---

## Métrica de sucesso do MVP

*Definir no Sprint 0, com base nas entrevistas.* Candidatas:

- Nº de mensagens encaminhadas por semana pela pessoa idosa (mede adesão da persona secundária — a mais difícil)
- Tempo entre evento e ciência do filho
- Redução autorrelatada de ansiedade do filho (survey antes/depois)

A primeira é a mais honesta: se ela não encaminhar nada, nada mais importa.
