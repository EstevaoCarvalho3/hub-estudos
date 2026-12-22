**Modelo de negócio é a resposta a quatro perguntas: quem usa, quem paga, o que paga e quanto custa entregar.** Preço não é só um número; é parte da promessa do produto.

### Formas comuns de cobrar

| Modelo | Como funciona | Bom quando |
| --- | --- | --- |
| Freemium | Uma parte grátis para sempre; recursos extras pagos | O custo de atender quem não paga é baixo |
| Teste grátis | Tudo liberado por alguns dias, depois paga | O valor aparece rápido |
| Pagamento único | Paga uma vez por um curso ou material | O conteúdo tem começo e fim, como um edital |
| Assinatura | Paga todo mês ou ano | O valor se renova, com conteúdo e ferramentas contínuas |
| Anúncios | O usuário não paga; anunciantes pagam | Há muito tráfego |

No freemium, só uma pequena parte dos usuários costuma pagar. Taxas de conversão de 2% a 5% são muito citadas como referência. Isso significa que **o grátis precisa ser barato de manter** e que você precisa de muita gente no topo do funil.

```questao
Por que, no modelo freemium, é importante que o plano grátis seja barato de manter?
A) Porque o plano grátis precisa dar lucro antes de existir um pago
B) Porque quem usa de graça gasta mais recursos do que quem assina
*C) Porque poucos pagam, e eles cobrem o custo de quem usa de graça
D) Porque o preço do plano pago é calculado a partir do plano grátis
> Se 2% a 5% pagam, cada assinante cobre o custo de cerca de 19 a 49 pessoas que usam de graça.
```

```pratica
tipo: conta
id: freemium
titulo: Quem paga cobre quem não paga?
var: p = 10..30 passo 5
var: c = 100..250 passo 50
pedido: Um app tem 1.000 usuários. Só 3% pagam, e cada um paga R$ {p} por mês. Manter o app no ar custa R$ {c} por mês.
dica: Primeiro descubra quantas pessoas pagam: 3% de 1.000.
pergunta: Receita do mês | 30*p | 30 pessoas × R$ {p} = R$ {30*p}
pergunta: Sobra do mês | 30*p-c | {30*p} − {c} = R$ {30*p-c}. Ainda faltam impostos, taxas e o seu tempo.
```

### O que deixar grátis

O plano grátis tem dois trabalhos: mostrar o valor e criar o desejo pelo resto. Duas abordagens:

- **Limite de quantidade:** tudo funciona, mas com teto. Exemplo: 10 cartões novos por dia e um simulado por mês.
- **Limite de profundidade:** uma trilha inteira grátis e amostras das outras.

Evite deixar grátis justamente o que tem custo variável alto, como chamadas de IA. Coloque cota nelas.

```pratica
tipo: criar
id: gratis-ou-pago
titulo: Onde você põe a linha?
pedido: Pense em um aplicativo de treinos. Decida uma coisa grátis e uma paga.
campo: Grátis | O quê e por quê
campo: Pago | O quê e por quê
modelo: Três treinos prontos por semana. Mostram o valor e custam quase nada para manter.
modelo: Um plano montado por um professor, porque o tempo dele tem custo.
confira: O grátis é barato de manter
confira: O pago entrega algo a mais, não só tira um incômodo
```

### Como pensar o preço

| Ponto de partida | Pergunta |
| --- | --- |
| Custo | Quanto custa atender um usuário por mês? Esse é o piso. |
| Concorrência | Quanto custam as alternativas que o seu público já conhece? |
| Valor | Quanto vale passar no concurso ou aprender a habilidade? |

O preço ideal fica entre o custo (piso) e o valor percebido (teto). A concorrência mostra onde o cliente espera que ele esteja.

<figure class="desenho compacto"><svg viewBox="0 0 340 290" role="img" aria-label="Uma sala: o piso é o custo, 5 reais, e o teto é o valor percebido, 60 reais. A etiqueta do preço, 20 reais, fica entre os dois, perto da concorrência, 30 reais.">
<g fill="currentColor" font-size="14">
<path d="M110 52H320V233.5H110Z" fill="#1f63c4" opacity="0.15"/>
<path d="M34 35.5V250" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M34 250h8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="48" y="255" font-size="13">0</text>
<path d="M34 184h8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="48" y="189" font-size="13">20</text>
<path d="M34 118h8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="48" y="123" font-size="13">40</text>
<path d="M34 52h8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="48" y="57" font-size="13">60</text>
<path d="M110 52H320M110 233.5H320" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="215" y="40" text-anchor="middle" font-weight="700">Teto: valor, R$ 60</text>
<text x="215" y="257.5" text-anchor="middle" font-weight="700">Piso: custo, R$ 5</text>
<path d="M110 151H128" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M128 151H140M290 151H320" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="215" y="156" text-anchor="middle" font-size="13">concorrência, R$ 30</text>
<path d="M110 184H136" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M136 184L152 168H288V200H152Z" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-linejoin="round"/>
<circle cx="156" cy="184" r="3.5" fill="currentColor"/>
<text x="224" y="189" text-anchor="middle" font-weight="700">Preço, R$ 20</text>
<text x="14" y="20" font-size="13">R$ (exemplo)</text>
</g></svg><figcaption>Cobre acima do custo e abaixo do valor percebido.</figcaption></figure>

Algumas práticas conhecidas:

- **Plano anual com desconto:** melhora o caixa e reduz cancelamento. É comum oferecer o equivalente a dois meses grátis.
- **Ancoragem:** mostrar um plano mais caro ao lado faz o plano do meio parecer razoável.
- **Preço por ciclo do concurso:** muitos alunos estudam por um período definido até a prova. Um passe até a data da prova pode fazer mais sentido que uma assinatura sem fim.
- **Teste de preço:** antes de decidir, ofereça dois preços a grupos diferentes ou pergunte "quanto é caro demais" e "quanto é barato demais" para achar a faixa aceitável.

```questao
Um curso cobra R$ 19,90 por mês ou R$ 199 por ano. O plano anual equivale a pagar
A) 12 meses, sem desconto
*B) 10 meses e ganhar 2
C) 11 meses e ganhar 1
D) 9 meses e ganhar 3
> R$ 199 ÷ R$ 19,90 = 10 mensalidades. Doze meses avulsos custariam R$ 238,80.
```

```pratica
tipo: conta
id: plano-anual
titulo: Monte o plano anual
var: m = 10..40 passo 5
pedido: O plano mensal custa R$ {m}. No anual, você quer dar 2 meses grátis.
dica: O ano tem 12 meses. A pessoa paga 10.
pergunta: Preço do plano anual | m*10 | Anual: 10 × {m} = R$ {m*10}
pergunta: Quanto a pessoa economiza | m*2 | Economia: 2 × {m} = R$ {m*2}
```

### Custos de um produto digital

| Custo | Exemplos | Comportamento |
| --- | --- | --- |
| Fixo | Domínio, hospedagem, ferramentas | Não muda com o número de usuários, até certo ponto |
| Variável | Taxa do meio de pagamento, IA, armazenamento | Cresce com o uso |
| Seu tempo | Criar conteúdo, suporte, código | O custo mais caro e mais esquecido |

Meios de pagamento cobram uma porcentagem por transação, que varia entre Pix, boleto e cartão. Some essa taxa ao custo antes de definir o preço.

### Agora é com você

```pratica
tipo: criar
id: oferta
titulo: Sua oferta
pedido: Monte a primeira versão de como o seu produto ganha dinheiro.
campo: Quem paga | Nem sempre é quem usa
campo: O que é grátis | E por quê
campo: O que é pago | O que a pessoa ganha a mais?
campo: Preço e motivo | Compare com o que ela já usa
modelo: O próprio aluno.
modelo: Uma trilha inteira, para ele sentir o valor antes de pagar.
modelo: Todas as trilhas, simulados ilimitados e plano até a data da prova.
modelo: R$ 20 por mês. Fica abaixo de um cursinho e cobre os custos por pessoa.
confira: O grátis é barato de manter
confira: O preço tem um motivo além de "parece bom"
```

### Em dupla

Apresente a sua oferta em trinta segundos. O colega faz o papel de cliente e pergunta: "o que eu ganho?", "quanto pago?" e "por que não uso a opção grátis?". Você responde em uma frase cada.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.

### Se quiser ir além

1. Pesquise o preço atual de três concorrentes e anote o que cada plano entrega.
2. Estime o custo mensal por usuário e veja se a parte grátis cabe nele.
