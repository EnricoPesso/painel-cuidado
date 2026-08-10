# Visão de Produto
### Métodos Ágeis e Desenvolvimento de Software · Ibmec BH

---

## O problema

Filhos adultos são responsáveis pelo bem-estar de um pai ou mãe idoso que **não reconhece a própria perda de autonomia**. O filho precisa de visibilidade. O idoso rejeita qualquer coisa que pareça vigilância ou tutela.

Na América Latina isso não é caso isolado: segundo o BID, **80% do cuidado a pessoas idosas recai sobre familiares, sem remuneração** — majoritariamente sobre mulheres. Nosso usuário não é nicho, é a norma da região.

## A restrição central de design

> **Dar visibilidade ao filho com o mínimo de cooperação ativa exigida do idoso e o mínimo de sensação de controle sobre ele.**

Isso não é requisito de interface. É a restrição de arquitetura que elimina a maioria das soluções óbvias: câmera, rastreamento contínuo, app que o idoso precisa lembrar de abrir.

**Consequência prática, e é a decisão mais importante do projeto: a pessoa idosa não instala nada.** O canal dela é o WhatsApp, que ela já usa há anos. Precedente: a espanhola Tucuvi opera por ligação telefônica comum justamente por isso — comportamento que a pessoa já domina há décadas, adoção próxima de zero atrito.

## A solução

Um painel para o filho adulto que unifica **risco financeiro** e **saúde** do pai idoso, operando sobre uma única espinha técnica:

```
aprender o padrão normal → detectar desvio → alertar o filho
```

Um remédio não tomado por três dias e uma abordagem de golpe chegando no WhatsApp dela são o mesmo tipo de evento: algo saiu do padrão. Um motor, um painel, duas fontes de sinal.

## Por que isso não existe ainda

| Quem | O que faz | Dinheiro | Saúde |
|---|---|:---:|:---:|
| EverSafe, Carefull, True Link (EUA) | Monitoram contas, cartões e investimentos | ✅ | ❌ |
| CarePredict, Sensi.AI (EUA) | Monitoramento passivo por wearable ou áudio | ❌ | ✅ |
| Kwido, Tucuvi, Sensovida (Espanha) | Telemedicina, adesão a medicação, teleassistência | ❌ | ✅ |
| ANA Care (México) | Capacita cuidador e reporta à família | ❌ | ✅ |
| **Este projeto** | **Painel único de risco para o filho** | ✅ | ✅ |

**Ninguém junta as duas colunas** — nem nos EUA, nem na Espanha, nem no México. E na Ibero-América inteira não identificamos nenhum produto de proteção financeira do idoso: o que existe é cartilha de banco e checklist antifraude. Conselho, não software.

## O diferencial brasileiro

Todos os produtos americanos leem a conta bancária, porque lá o golpe se materializa como transação.

**No Brasil o golpe chega por WhatsApp antes de virar Pix.** Interceptar na mensagem é intervir mais cedo na cadeia, não exige integração com Open Finance, e é culturalmente correto pro nosso contexto. Os materiais espanhóis e mexicanos confirmam o mesmo padrão: WhatsApp é o vetor principal na Ibero-América.

Não é adaptação do modelo americano. É um modelo diferente para um problema que se comporta de outro jeito.

## Personas

**Primária — pagante e usuária principal.** Filha ou filho adulto, 35–55 anos, trabalha em tempo integral. Sente culpa constante e ansiedade difusa. Já teve pelo menos um susto. Quer dormir tranquilo sem virar carcereiro do próprio pai.

**Secundária — usuária, não pagante.** Mulher idosa, 75+, com perda funcional em curso que ela não reconhece. Valoriza autonomia acima de segurança. Usa WhatsApp com fluência. **Vai sabotar qualquer coisa que a faça se sentir incapaz.** Sua adesão é requisito, não bônus.

**Terciária — fora do MVP.** O irmão que divide o cuidado e discorda sobre quem faz o quê.

## Escopo

**No MVP:** painel do filho, motor de alertas, verificador de golpe por WhatsApp, palavra-código familiar, adesão a medicação.

**No roadmap:** integração bancária via Open Finance, solidão e vínculo social, coordenação entre irmãos, venda B2B2C para bancos ou operadoras de saúde.

## Contexto de mercado

Dados do IBGE (Projeções da População 2024, base Censo 2022):

- Idosos (60+) passaram de 8,7% da população em 2000 para **15,6% em 2023** — de 15,2 para 33 milhões de pessoas
- Projeção para 2070: **37,8% da população, 75,3 milhões de idosos**
- Idade média: 28,3 (2000) → 35,5 (2023) → 48,4 (2070)
- A população para de crescer em 2041
- **Minas Gerais é o 3º estado mais envelhecido** do país (idade média 37,1 anos)

Contra-argumento pronto para "idoso não usa tecnologia": mais de **90% da população de 10 anos ou mais usava internet em 2025**, com internet em 95% dos domicílios (PNAD Contínua, jul/2026). A pessoa que terá 75 anos em 2035 é quem tem 65 hoje e usa WhatsApp o dia inteiro.

Sobre golpes: cerca de **24 milhões de brasileiros foram vítimas de golpe com Pix ou boleto** entre julho de 2024 e junho de 2025 (Agência Senado); estudo citado pela CNN Brasil projeta perdas acima de R$ 12 bilhões até 2028.

> ⚠️ Nenhum desses recortes é específico de pessoa idosa. **Não afirme o recorte etário sem fonte.** Pendência de pesquisa em aberto.

## Referência de preço (para o modelo de negócio)

Carefull US$ 12,99/mês · Persefoni US$ 500/mês · CarePredict US$ 499 de entrada + US$ 69,99/mês.

Nenhum desses opera no Brasil. A ancoragem em reais precisa sair das entrevistas — pergunte o que a família **já gasta** hoje com cuidador, câmera ou plano, não o que ela "pagaria".
