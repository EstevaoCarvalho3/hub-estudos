**Um produto pode ser muito bem construído e fracassar mesmo assim, porque ninguém precisava dele.** Validar é descobrir, gastando pouco, se o problema existe, se dói e se alguém pagaria para resolvê-lo.

```pratica
tipo: criar
id: ideia
titulo: Sua ideia hoje
pedido: Escreva em poucas frases a ideia de produto que você tem ou inventaria agora. No último módulo, você compara com o seu plano de uma página.
campo: Minha ideia | Do seu jeito
livre: sim
```

### Problema antes da solução

Uma ideia de produto tem três apostas escondidas. Separe cada uma e teste a mais arriscada primeiro.

<figure class="desenho compacto"><svg viewBox="0 0 340 290" role="img" aria-label="A ideia é uma caixa sobre uma mesa de três pernas: problema, solução e negócio. A perna do negócio está rachada, com o aviso teste esta primeiro.">
<g fill="currentColor" font-size="14">
<path d="M132 18h76v44h-76z" fill="#1f63c4" opacity="0.35"/>
<path d="M132 18h76v44h-76z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="170" y="45" text-anchor="middle" font-weight="700">Ideia</text>
<rect x="24" y="62" width="292" height="12" rx="3" fill="currentColor"/>
<path d="M50 76V166M70 76V166M160 76V166M180 76V166" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M50 76h20v90h-20zM160 76h20v90h-20z" fill="#1f63c4" opacity="0.35"/>
<path d="M270 76V110L277 119L283 109L290 118V76M278 166V124L285 133L291 123L298 132V166" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20 168H320" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="60" y="192" text-anchor="middle" font-weight="700">Problema</text>
<text x="170" y="192" text-anchor="middle" font-weight="700">Solução</text>
<text x="280" y="192" text-anchor="middle" font-weight="700">Negócio</text>
<text x="60" y="212" text-anchor="middle" font-size="13">a dor existe?</text>
<text x="170" y="212" text-anchor="middle" font-size="13">resolve melhor?</text>
<text x="280" y="212" text-anchor="middle" font-size="13">alguém paga?</text>
<path d="M280 246V226" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M273 231L280 224L287 231" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<text x="320" y="266" text-anchor="end" font-size="13">Neste exemplo, teste esta primeiro</text>
</g></svg><figcaption>Se uma perna falha, tudo cai. Teste a mais arriscada primeiro.</figcaption></figure>

| Aposta | Pergunta | Como testar barato |
| --- | --- | --- |
| Problema | Essa dor existe e é frequente? | Conversas com pessoas do público |
| Solução | O meu jeito resolve melhor que as alternativas? | Protótipo, versão manual, teste com poucos |
| Negócio | Alguém paga o suficiente, e consigo alcançar essas pessoas? | Pré-venda, lista de espera, teste de preço |

Toda pessoa com um problema já usa alguma alternativa, mesmo que seja ruim: um PDF, uma planilha, um grupo de WhatsApp, um cursinho caro. **O seu concorrente real é essa alternativa**, não só as outras empresas.

### Como entrevistar sem se enganar

O livro *The Mom Test*, de Rob Fitzpatrick, resume a regra: até a sua mãe mente para você quando você pergunta se a sua ideia é boa. Ela quer ser gentil. Por isso, pergunte sobre o passado e sobre fatos, não sobre opiniões e o futuro.

| Pergunta ruim | Pergunta boa |
| --- | --- |
| "Você usaria um site de estudos com flashcards?" | "Como você estudou para o último concurso?" |
| "Você pagaria R$ 20 por mês?" | "Você já pagou por algum curso ou app de estudo? Quanto? Por que parou?" |
| "Você acha a ideia boa?" | "Qual foi a parte mais difícil de manter a rotina de estudo?" |

Sinais fortes são ações: a pessoa já gastou dinheiro ou tempo tentando resolver, pede para testar, indica um amigo. Elogio não é sinal.

```questao
Qual pergunta segue melhor a regra do The Mom Test?
A) Você usaria um app de flashcards para concursos?
B) Quanto você pagaria por um app assim?
*C) Como você organizou seus estudos para a última prova que fez?
D) Você acha que a minha ideia tem futuro?
> Perguntas sobre o que a pessoa já fez revelam o comportamento real. Perguntas sobre o futuro e opiniões geram respostas gentis e pouco confiáveis.
```

### MVP: a menor coisa que testa a aposta

MVP, do inglês *minimum viable product*, é a versão mais simples que permite aprender algo verdadeiro com usuários reais. O termo ficou conhecido com o livro *A Startup Enxuta*, de Eric Ries, que propõe o ciclo **construir, medir, aprender**.

Um MVP não precisa ser software:

- **Concierge:** você faz à mão o que o produto faria. Exemplo: montar o plano de estudos de cinco amigos numa planilha antes de automatizar.
- **Página de espera:** uma página explica o produto e coleta e-mails. Mede interesse, não uso.
- **Mágico de Oz:** a pessoa acha que é automático, mas há alguém operando por trás.
- **Versão de uma função só:** um site que faz muito bem uma coisa.

Antes de começar, escreva o critério de sucesso. Exemplo: "Se 6 de 10 amigos usarem pelo menos 3 dias na primeira semana, sigo em frente". Sem critério definido antes, qualquer resultado parece bom.

```pratica
tipo: criar
id: teste-barato
titulo: Teste sem escrever código
pedido: Alguém quer criar um aplicativo que monta o cardápio da semana. Invente um teste que caiba em 7 dias e custe quase nada.
campo: O que eu faço à mão | Sem programar
campo: Com quem | Quantas pessoas, e onde as encontro
campo: Sigo em frente se | Um número, escrito antes de começar
modelo: Amanhã, monto o cardápio de sete dias de cada pessoa e envio por mensagem.
modelo: Cinco colegas de trabalho que reclamam de não saber o que cozinhar.
modelo: Três das cinco cozinharem pelo menos quatro dos pratos e pedirem o cardápio seguinte.
confira: Dá para começar amanhã
confira: O critério é uma ação da pessoa, não um elogio
```

### Encaixe entre produto e mercado

*Product-market fit* é quando o produto atende tão bem um mercado que a demanda puxa o crescimento. Um teste conhecido, proposto por Sean Ellis, pergunta aos usuários: "Como você se sentiria se não pudesse mais usar este produto?". Se 40% ou mais responderem "muito desapontado", é um bom sinal.

```questao
No teste de Sean Ellis, qual resultado indica um bom encaixe entre produto e mercado?
A) 40% dos usuários dizem que recomendariam o produto
*B) 40% ou mais dizem que ficariam muito desapontados sem o produto
C) 40% dos visitantes se cadastram
D) 40% dos usuários abrem o produto todo dia
> A pergunta é sobre perda: quanto a pessoa sentiria falta. Recomendação e cadastro medem outras coisas.
```

### Agora é com você

```pratica
tipo: classificar
id: perguntas
titulo: Pergunta boa ou ruim?
pedido: Você vai entrevistar alguém que estuda para uma prova.
grupos: Boa | Ruim
item: Conte como foi seu último dia de estudo | Boa | Fala de um fato que já aconteceu.
item: Você usaria um app que organiza seus estudos? | Ruim | Pede opinião sobre o futuro. A pessoa tende a ser gentil.
item: O que você já tentou para não perder o ritmo? | Boa | Mostra esforço e gasto reais.
item: Não seria ótimo ter tudo num lugar só? | Ruim | A pergunta já traz a resposta.
```

```pratica
tipo: criar
id: problema
titulo: O problema em uma página
pedido: Descreva o problema que o seu produto resolve e como você vai testar se ele existe.
campo: Quem tem o problema | Um grupo que você consegue encontrar
campo: O problema, na voz da pessoa | "Eu começo e..."
campo: O que ela usa hoje | A alternativa atual
campo: Três perguntas de entrevista | Só sobre o passado
campo: Sigo em frente se | Um número
modelo: Pessoas que trabalham o dia todo e estudam à noite para concurso.
modelo: "Eu começo animado, perco o ritmo em uma semana e não sei o que revisar."
modelo: PDFs, planilha e um grupo de mensagens.
modelo: Como foi a sua última semana de estudo? O que você fez quando parou? Quanto já gastou com isso?
modelo: Três de cinco pessoas contarem que já tentaram resolver isso.
confira: Consigo encontrar cinco dessas pessoas nesta semana
confira: Nenhuma pergunta usa "você usaria" ou "você pagaria"
confira: O critério para seguir tem um número
```

### Em dupla

Entreviste o colega por três minutos sobre um problema real dele. Não fale da sua ideia. No fim, ele diz qual pergunta tentou puxar a resposta para o seu lado.

Está sozinho? Escreva cinco perguntas de entrevista. Risque as que pedem opinião ou falam do futuro.

### Se quiser ir além

1. Converse com 5 pessoas que têm o problema, usando só perguntas sobre o passado.
2. Volte ao exercício e guarde uma versão com as palavras que elas usaram.
