**Roteiro de produto é uma lista de apostas em ordem, não uma promessa de datas.** O trabalho de quem gerencia o produto é decidir o que não fazer agora.

### Do sonho ao backlog

| Nível | Pergunta | Exemplo |
| --- | --- | --- |
| Visão | Aonde queremos chegar? | Fazer até quem odeia estudar ter vontade de aprender |
| Objetivo da fase | O que precisa ser verdade ao fim desta etapa? | Amigos voltam sozinhos por duas semanas |
| Iniciativas | O que pode mover esse objetivo? | Meta diária, revisão espaçada, caderno de erros |
| Backlog (lista de tarefas) | Tarefas concretas, em ordem | "Mostrar a próxima revisão no fim da sessão" |

Cada item do backlog deve dizer **para quem**, **o quê** e **para quê**. Um formato comum é a história de usuário: "Como aluno, quero ver quantos cartões tenho hoje, para saber quanto tempo vou gastar".

```pratica
tipo: criar
id: historia
titulo: Escreva uma história de usuário
pedido: Um aluno desiste da aula porque não sabe quanto tempo ela leva. Transforme isso em uma história de usuário.
campo: A história | Como..., quero..., para...
modelo: Como aluno com pouco tempo, quero ver quantos minutos faltam na aula, para decidir se começo agora.
confira: Diz para quem é
confira: Diz para quê, não só o quê
```

### Priorização com RICE

O método RICE, popularizado pela Intercom, dá uma nota para comparar ideias:

```latex
\text{RICE} = \frac{\text{Alcance} \times \text{Impacto} \times \text{Confiança}}{\text{Esforço}}
```

| Fator | Pergunta | Escala comum |
| --- | --- | --- |
| Alcance | Quantas pessoas afeta em um período? | Número de pessoas |
| Impacto | Quanto muda para cada uma? | 3 enorme, 2 alto, 1 médio, 0,5 baixo |
| Confiança | Quão seguro você está das estimativas? | 100%, 80%, 50% |
| Esforço | Quanto trabalho exige? | Semanas de trabalho de uma pessoa |

Exemplo: uma função alcança 100 pessoas, impacto 2, confiança 80% e esforço de 2 semanas. RICE = 100 × 2 × 0,8 ÷ 2 = 80.

<figure class="desenho compacto"><svg viewBox="0 0 340 310" role="img" aria-label="Uma barra de chocolate vale 160 pontos: 100 pessoas vezes 2 vezes 80 por cento. Dividida por 2 semanas, cada pedaço vale 80. Dividida por 4 semanas, cada pedaço vale 40.">
<g fill="currentColor" font-size="14">
<text x="170" y="22" text-anchor="middle" font-weight="700">100 pessoas × 2 × 80% = 160 pontos</text>
<path d="M20 34h300v34h-300z" fill="#1f63c4" opacity="0.4"/><path d="M20 34h300v34h-300zM20 51h300M57.5 34v34M95 34v34M132.5 34v34M170 34v34M207.5 34v34M245 34v34M282.5 34v34" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="20" y="106" font-weight="700">Esforço de 2 semanas: RICE 80</text>
<rect x="20" y="116" width="144" height="34" fill="#e8590c" opacity="0.75"/><path d="M20 116h144v34h-144zM20 133h144M56.0 116v34M92.0 116v34M128.0 116v34" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><text x="92" y="168" text-anchor="middle" font-size="13" font-weight="700">semana 1</text><rect x="176" y="116" width="144" height="34" fill="#1f63c4" opacity="0.4"/><path d="M176 116h144v34h-144zM176 133h144M212.0 116v34M248.0 116v34M284.0 116v34" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><text x="248" y="168" text-anchor="middle" font-size="13">semana 2</text>
<text x="20" y="212" font-weight="700">Se fossem 4 semanas: RICE 40</text>
<rect x="20" y="222" width="66" height="34" fill="#e8590c" opacity="0.75"/><path d="M20 222h66v34h-66zM20 239h66M53.0 222v34" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><text x="53" y="274" text-anchor="middle" font-size="13" font-weight="700">semana 1</text><rect x="98" y="222" width="66" height="34" fill="#1f63c4" opacity="0.4"/><path d="M98 222h66v34h-66zM98 239h66M131.0 222v34" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><text x="131" y="274" text-anchor="middle" font-size="13">semana 2</text><rect x="176" y="222" width="66" height="34" fill="#1f63c4" opacity="0.4"/><path d="M176 222h66v34h-66zM176 239h66M209.0 222v34" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><text x="209" y="274" text-anchor="middle" font-size="13">semana 3</text><rect x="254" y="222" width="66" height="34" fill="#1f63c4" opacity="0.4"/><path d="M254 222h66v34h-66zM254 239h66M287.0 222v34" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><text x="287" y="274" text-anchor="middle" font-size="13">semana 4</text>
</g></svg><figcaption>A nota é um pedaço: mais esforço, pedaço menor.</figcaption></figure>

```questao
Uma ideia alcança 200 pessoas, tem impacto 1, confiança 50% e esforço de 4 semanas. A nota RICE é
A) 100
*B) 25
C) 50
D) 400
> 200 × 1 × 0,5 ÷ 4 = 25.
```

```pratica
tipo: conta
id: rice
unidade: pontos
titulo: Qual ideia vem primeiro?
var: a = 100..400 passo 100
var: b = 50..200 passo 50
pedido: A ideia A alcança {a} pessoas, com impacto 1, confiança 50% e esforço de 2 semanas. A ideia B alcança {b} pessoas, com impacto 1, confiança 80% e esforço de 2 semanas. Calcule as duas notas e veja qual vem primeiro.
dica: Alcance × impacto × confiança ÷ esforço. Use 0,5 para 50% e 0,8 para 80%.
pergunta: RICE da ideia A | a*0.5/2 | A: {a} × 1 × 0,5 ÷ 2 = {a*0.5/2}
pergunta: RICE da ideia B | b*0.8/2 | B: {b} × 1 × 0,8 ÷ 2 = {b*0.8/2}. A nota maior vem primeiro.
```

### MoSCoW para cortar escopo

Outra técnica, boa para fechar o escopo de uma versão, divide os itens em quatro grupos:

- **Must have:** sem isso a versão não faz sentido.
- **Should have:** importante, mas a versão sobrevive sem.
- **Could have:** desejável, se sobrar tempo.
- **Won't have (desta vez):** fica de fora, por escolha consciente.

```pratica
tipo: classificar
id: cortar
titulo: O que entra na primeira versão?
pedido: Você vai lançar um site de cartões de estudo para cinco amigos. O objetivo é saber se eles voltam por duas semanas. Aqui usamos só três dos quatro grupos.
grupos: Must | Could | Won't
item: Mostrar um cartão e a resposta | Must | Sem isso não existe produto.
item: Registrar em que dias cada amigo entrou | Must | Sem isso, você não sabe se eles voltaram.
item: Escolher a cor dos cartões | Could | Agradável, se sobrar tempo.
item: Cobrar assinatura | Won't | O objetivo agora é saber se voltam. Cobrar fica para depois.
item: Aplicativo na loja do celular | Won't | Custa muito e não ajuda a responder à pergunta.
```

### Ciclos curtos e feedback

1. Escolha um objetivo para as próximas 2 semanas.
2. Construa a menor versão que testa a ideia.
3. Coloque na mão das pessoas e meça o que combinou antes.
4. Converse com quem usou e com quem largou.
5. Decida: continuar, ajustar ou abandonar.

Registre cada decisão com o motivo. Daqui a três meses, você vai querer lembrar por que algo foi feito ou descartado.

```questao
Na técnica MoSCoW, um item marcado como "Won't have" significa que
A) foi descartado e não volta em versões futuras
B) pode entrar nesta versão, se sobrar tempo
*C) fica fora desta versão, por escolha consciente
D) é importante, mas a versão sobrevive sem ele
> "Won't have (this time)" deixa claro o que não entra agora, sem descartar a ideia no futuro.
```

### Agora é com você: o plano de uma página

```pratica
tipo: criar
id: plano
titulo: Seu plano de uma página
pedido: Junte o que você criou no curso. Já trouxemos o que dá. Corte o que sobra e complete o que falta.
antes: modulo-01/ideia
campo: Problema e público | Quem e o quê | modulo-01/problema
campo: Como sei que funciona | Os números | modulo-02/metricas
campo: Como ganha dinheiro | A oferta | modulo-03/oferta
campo: Primeiro dia da pessoa | O caminho | modulo-05/primeiro-dia
campo: Próximas 2 semanas | Um objetivo só, verificável
campo: Não vou fazer agora | O que fica de fora de propósito
modelo: Quem trabalha e estuda à noite perde o ritmo e não sabe o que revisar.
modelo: Dias de estudo por pessoa, por semana.
modelo: Uma trilha grátis. O plano completo custa R$ 20 por mês.
modelo: Escolhe o tema, responde três questões e recebe o próximo passo.
modelo: Cinco pessoas estudam pelo menos três dias por semana.
modelo: Aplicativo de celular, ranking e novas trilhas.
confira: Cabe em uma página
confira: O objetivo das duas semanas tem um número
confira: Escrevi o que não vou fazer
```

Olhe o quadro **Veja o quanto você evoluiu**: é a sua ideia do primeiro módulo ao lado do seu plano.

### Em dupla

O colega tem poder para cortar uma coisa do seu plano. Ele escolhe e explica. Você defende ou aceita, em uma frase.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.

### Se quiser ir além

1. Liste 10 ideias de funções e dê nota RICE a cada uma.
2. Separe as próximas entregas com MoSCoW e mantenha o "Won't have" escrito. Ele protege o foco.
