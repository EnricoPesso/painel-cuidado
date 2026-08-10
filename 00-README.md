# Projeto — Painel de cuidado para filhos de pais idosos
### Métodos Ágeis e Desenvolvimento de Software · Ibmec BH

---

## Em uma frase

Um painel para o filho adulto que unifica risco financeiro e saúde do pai idoso, detectando desvio de padrão e alertando — **sem exigir que a pessoa idosa instale, aprenda ou coopere com nada além do WhatsApp que ela já usa.**

---

## Os documentos

| # | Documento | Pra que serve |
|---|---|---|
| 01 | **Visão de Produto** | O problema, a solução, personas, escopo e dados de mercado. É a base da apresentação |
| 02 | **Backlog e Sprints** | Decisões de escopo, sprints do 0 ao 4, riscos e métrica de sucesso |
| 03 | **Benchmark Internacional** | EUA — EverSafe, Carefull, True Link, CarePredict, Sensi.AI, Medisafe |
| 04 | **Benchmark Ibero-americano** | Espanha, México, Colômbia — Tucuvi, Kwido, Familiados, Aiudo, ANA Care |
| 05 | **Roteiros de Entrevista** | Prontos pra levar a campo no Sprint 0 |
| 06 | **Stack Técnica** | Stack, modelo de dados, estrutura de pastas e ordem de setup |
| — | **`CLAUDE.md`** | As regras operacionais do projeto. Ler antes de contribuir |
| — | **`sessões.md`** | Memória entre sessões. **Ler sempre ao iniciar** |

---

## As três decisões que definem o projeto

**1. A pessoa idosa não instala nada.** A restrição central é dar visibilidade ao filho sem exigir cooperação nem gerar sensação de vigilância. O canal dela é o WhatsApp. Precedente: a espanhola Tucuvi opera por ligação telefônica comum pelo mesmo motivo.

**2. Dinheiro antes de saúde.** Saúde é oceano vermelho (Kwido, Medisafe, ANA Care). Proteção financeira do idoso é whitespace na Ibero-América inteira. Se o semestre apertar, cortamos o commodity e entregamos o diferencial. *Hipótese a validar no Sprint 0.*

**3. Interceptar na mensagem, não na transação.** Os americanos leem a conta bancária porque lá o golpe vira transação. Aqui o golpe chega por WhatsApp antes de virar Pix. Intervenção mais cedo, sem depender de Open Finance.

---

## Próximo passo

**Rodar o Sprint 0 antes de escrever qualquer código de produto.** Cinco entrevistas com cuidadores familiares e uma com a persona secundária, usando o documento 05.

O **setup técnico corre em paralelo** — cadastro na Meta, contas e scaffold não dependem das entrevistas e o item de maior espera é justamente o cadastro. O que espera o relatório de descoberta é o Sprint 1, não o setup. Os itens técnicos estão no checklist do Sprint 0 em `02-backlog-sprints.md`.

Comece pela cuidadora familiar mais próxima e peça indicação dela para as outras quatro — cuidadora familiar conhece outras cuidadoras familiares.

---

## Pendências de pesquisa em aberto

- [ ] Estatística de golpe financeiro **recortada por idade** no Brasil (tentar Febraban, Banco Central, comissões do Senado)
- [ ] Concorrentes brasileiros: Kinsy, Cora Saúde, linhas sênior de operadoras de saúde
- [ ] Equivalentes em Portugal (não encontrados na primeira rodada)
- [ ] TAM construído de baixo pra cima a partir dos dados do IBGE

---

## Nota de honestidade metodológica

Tudo aqui é pesquisa de escrivaninha, com exceção da intuição central sobre autonomia percebida versus real, que veio de vivência familiar direta.

Nenhuma entrevista formal foi realizada até aqui. A ordem dos sprints, a escolha da dor prioritária e o perfil das personas são **hipóteses**, não conclusões. O Sprint 0 existe pra derrubar as que estiverem erradas — e se derrubar, o método funcionou.

Na apresentação, use "não identificamos" em vez de "não existe" ao falar de concorrentes. Se alguém da banca conhecer um caso que você afirmou não existir, você perde o argumento inteiro por causa de uma palavra.
