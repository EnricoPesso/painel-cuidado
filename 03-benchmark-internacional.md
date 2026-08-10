# Benchmark internacional — software de cuidado ao idoso
### Complemento ao projeto de Métodos Ágeis · Ibmec BH

---

## Resumo executivo (o slide de uma frase)

O mercado internacional está dividido em dois blocos que **não conversam**: quem protege o dinheiro do idoso e quem monitora a saúde dele. Nenhum player relevante junta as duas coisas num painel único para o filho adulto. **Essa é a lacuna que o projeto ocupa** — e ela existe também nos EUA, não só no Brasil.

Além disso, todos os players resolvem, cada um do seu jeito, exatamente a mesma tensão que você identificou sozinho: dar visibilidade ao filho sem humilhar o idoso. Isso confirma que sua restrição central de design é o eixo real da categoria.

---

## Bloco A — Proteção financeira do idoso
*(o mais próximo do seu MVP)*

### EverSafe (Bethesda, EUA)

**Como funciona:** o usuário conecta contas bancárias, cartões, corretora e contas de aposentadoria por **acesso somente-leitura**. O sistema roda o histórico de transações através de um modelo comportamental personalizado e dispara alertas sobre saques em horários incomuns, depósitos recorrentes que sumiram, mudanças bruscas no padrão de pagamento de contas e transferências fora do perfil histórico.

**Detalhes de produto que valem copiar:**
- **A idade entra no modelo.** A COO explica: sacar dinheiro de madrugada aos 35 anos é normal; aos 55 ou 65 pode não ser. O baseline é ajustado por faixa etária.
- **Look-back de 6 meses** na inscrição — varre o histórico pra trás e mostra anomalias já existentes. Isso resolve o problema do "produto vazio no dia 1".
- **Trusted Advocate:** o filho adulto entra como "par de olhos extra" com acesso ao monitoramento. O idoso mantém a titularidade da assinatura.
- Extra de US$ 4,99/mês pra monitorar imóveis (mudança de titularidade, penhora).

**A tese de existência deles** (ótima pra citar): a cofundadora argumenta que os bancos não conseguem proteger de forma holística porque as regras de privacidade impedem que o banco converse com a corretora sobre atividade irregular. Golpistas raramente tiram valor alto de uma conta só — pulverizam. Só um terceiro que vê tudo junto detecta o padrão.

> **Paralelo direto pro Brasil:** essa é literalmente a justificativa do Open Finance. O argumento de "por que não é o banco que resolve isso" já está pronto pra você.

### Carefull (EUA)

**Como funciona:** analisa conta corrente, poupança, cartão e investimento 24/7, com alertas para sinais de fraude e problemas típicos da população idosa.

**Detalhes de produto:**
- **Os alertas vêm com passos de ação.** O material deles é explícito sobre o motivo: dar agência ao próprio idoso pra resolver sozinho, reduzindo a dependência de terceiros. Exatamente o princípio de dignidade que você definiu.
- **Contatos de confiança com níveis variados de permissão somente-leitura.** Não é acesso tudo-ou-nada — é granular.
- **Preço:** US$ 12,99/mês ou US$ 119,99/ano, incluindo monitoramento de crédito e seguro contra roubo de identidade.
- **Pivô de modelo:** hoje vende B2B2C para instituições financeiras, que oferecem a seus correntistas idosos. Caso divulgado: detecção de uma série de cheques fraudulentos, incluindo um de US$ 40 mil, num banco de Boston.

### True Link Financial (EUA)

**Abordagem oposta e inteligente:** não monitora — **previne por design**. Oferece um cartão pré-pago Visa configurável, onde dá pra limitar valor, restringir tipo de compra, autorizar só certos estabelecimentos e bloquear cobranças de telemarketing.

> **Por que isso importa pro seu trabalho:** é a prova de que existe mais de um caminho arquitetural. Monitorar e alertar é um. Restringir a superfície de ataque é outro. Citar essa alternativa e explicar por que você não a escolheu é exatamente o tipo de justificativa de decisão que a matéria avalia.

---

## Bloco B — Monitoramento passivo de saúde

### CarePredict (EUA, ~US$ 48,7 mi captados)

Wearable de pulso ("Tempo") mais beacons de contexto espalhados pela casa para rastreio por cômodo. A IA aprende o padrão normal de alimentação, banho, locomoção e sono, e alerta a família sobre mudanças que podem sinalizar ITU, depressão ou aumento de risco de queda. App TouchPoint para a família.

**Preço:** US$ 499 de entrada + US$ 69,99/mês após 45 dias de teste, sem contrato de fidelidade.

**O posicionamento** é "detectar antes de virar emergência", em oposição ao botão de pânico tradicional.

### Sensi.AI (EUA/Israel, US$ 31 mi em Série B)

**A decisão de design mais relevante do benchmark inteiro:** usa pods de áudio pela casa, e a fundadora afirma ter escolhido áudio explicitamente **porque câmera parece invasiva demais para muita gente**.

Detecta não só emergências como queda, mas também ITU, pneumonia, mudança no nível de atividade, no sentimento e falta de companhia — mais de 100 insights. Vende B2B para agências de home care; segundo a empresa, mais de 80% das maiores redes dos EUA usam.

> **Esse é o precedente mais forte do seu argumento.** Uma empresa que levantou US$ 31 milhões tomou a mesma decisão que você: a modalidade menos invasiva vence, mesmo custando capacidade técnica. Use isso na defesa.

### Escala do setor (para o slide de mercado)

Captação de startups do segmento: Papa US$ 241,2 mi · Birdie (Reino Unido) US$ 52,6 mi · CarePredict US$ 48,7 mi · Homage (Singapura) US$ 45,2 mi · Cariloop US$ 43,1 mi.

Vale citar também o dado da AARP de que cerca de 90% das pessoas acima de 65 anos querem envelhecer na própria casa — é o driver de toda a categoria.

---

## Bloco C — Adesão a medicação

**Medisafe** é a referência da categoria e aparece como melhor avaliada em revisão acadêmica de apps de adesão. Tem modo cuidador. Dados divulgados pela própria empresa: 93% dos pacientes relataram que os lembretes ajudaram, e mais de 70% dos usuários melhoraram a adesão ao usar o app **junto com um cuidador**.

> Esse último número é vendor-reported e de material antigo — trate com cautela. Mas a direção importa: **o efeito é maior quando há um cuidador no circuito.** É evidência a favor do seu desenho de duas pontas (idoso + filho) em vez de um app solo pro idoso.

---

## As sete lições pro seu projeto

1. **A lacuna é real e é internacional.** EverSafe e Carefull fazem dinheiro. CarePredict e Sensi fazem saúde. Ninguém junta. Seu painel unificado não é ingenuidade de estudante — é espaço vago.

2. **Sua arquitetura está certa.** Todos usam o mesmo padrão que você desenhou: aprender o comportamento normal → detectar desvio → alertar o filho. Você chegou nele sozinho.

3. **A tensão da dignidade é o eixo de design da categoria inteira.** Sensi escolhe áudio em vez de câmera. Carefull entrega os passos de ação ao próprio idoso. True Link previne em vez de vigiar. EverSafe usa acesso somente-leitura e mantém a titularidade com o idoso. Quatro empresas, quatro respostas diferentes, mesmo problema — o que você identificou olhando sua avó.

4. **Permissão não é binária.** Copie o modelo de níveis graduais de acesso do Carefull. É mais fácil de vender à persona secundária e é diferencial em relação a soluções tudo-ou-nada.

5. **Resolva o problema do dia 1.** O look-back de 6 meses do EverSafe existe porque produto que só mostra valor daqui a semanas perde o usuário. Pense no seu equivalente.

6. **Seu ângulo de golpe é diferente de todos eles — e melhor adaptado ao Brasil.** Todos os americanos leem a conta bancária, porque lá o golpe se materializa como transação. No Brasil o golpe chega por WhatsApp **antes** de virar Pix. Interceptar na mensagem é intervenção mais cedo na cadeia, não precisa de Open Finance e é culturalmente correto pro nosso contexto. Defenda isso com essa clareza.

7. **B2B2C é o destino natural do modelo de negócio.** Carefull vende para bancos, Sensi vende para agências de home care. Seu roadmap pode terminar em "vender para operadoras de plano de saúde ou bancos", o que dá ao pitch um horizonte de escala além do consumidor final.

---

## Ressalvas de método (mencione se questionado)

- Parte do material vem de páginas dos próprios fornecedores (Carefull, Sensi, Medisafe) — dados de eficácia auto-reportados.
- A matéria da AARP sobre proteção financeira é de 2021; preços e features podem ter mudado.
- A estatística de adesão do Medisafe com cuidador é de material de 2016.
- Nenhuma dessas empresas opera no Brasil, o que é oportunidade e risco: não há concorrente direto local, mas também não há prova de que o modelo funciona com consumidor brasileiro e disposição a pagar local.

---

## Pendência

Falta procurar equivalentes em mercados mais parecidos com o nosso — México, Colômbia, Portugal e Espanha. Se existir algo em espanhol funcionando, é referência mais útil que os EUA, porque a estrutura de renda familiar e a cultura de cuidado intergeracional são mais próximas da brasileira.
