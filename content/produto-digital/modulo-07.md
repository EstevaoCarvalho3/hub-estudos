**Roteiro de produto é uma lista de apostas em ordem, não uma promessa de datas.** O trabalho de quem gerencia o produto é decidir o que não fazer agora.

### Do sonho ao backlog

| Nível | Pergunta | Exemplo |
| --- | --- | --- |
| Visão | Aonde queremos chegar? | Fazer até quem odeia estudar ter vontade de aprender |
| Objetivo da fase | O que precisa ser verdade ao fim desta etapa? | Amigos voltam sozinhos por duas semanas |
| Iniciativas | O que pode mover esse objetivo? | Meta diária, revisão espaçada, caderno de erros |
| Backlog | Tarefas concretas, em ordem | "Mostrar a próxima revisão no fim da sessão" |

Cada item do backlog deve dizer **para quem**, **o quê** e **para quê**. Um formato comum é a história de usuário: "Como aluno, quero ver quantos cartões tenho hoje, para saber quanto tempo vou gastar".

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
| Esforço | Quanto trabalho exige? | Pessoa-semana |

Exemplo: uma função alcança 100 pessoas, impacto 2, confiança 80% e esforço de 2 semanas. RICE = 100 × 2 × 0,8 ÷ 2 = 80.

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
pedido: A ideia A alcança {a} pessoas, com impacto 1, confiança 50% e esforço de 2 semanas. A ideia B alcança {b} pessoas, com impacto 2, confiança 80% e esforço de 1 semana.
dica: Alcance × impacto × confiança ÷ esforço. Use 0,5 para 50% e 0,8 para 80%.
pergunta: RICE da ideia A | a*0.5/2 | A: {a} × 1 × 0,5 ÷ 2 = {a*0.5/2}
pergunta: RICE da ideia B | b*2*0.8 | B: {b} × 2 × 0,8 ÷ 1 = {b*2*0.8}. A nota maior vem primeiro.
```

### MoSCoW para cortar escopo

Outra técnica, boa para fechar o escopo de uma versão, divide os itens em quatro grupos:

- **Must have:** sem isso a versão não faz sentido.
- **Should have:** importante, mas a versão sobrevive sem.
- **Could have:** desejável, se sobrar tempo.
- **Won't have (desta vez):** fica de fora, por escolha consciente.

### Ciclos curtos e feedback

1. Escolha um objetivo para as próximas 2 semanas.
2. Construa a menor versão que testa a ideia.
3. Coloque na mão das pessoas e meça o que combinou antes.
4. Converse com quem usou e com quem largou.
5. Decida: continuar, ajustar ou abandonar.

Registre cada decisão com o motivo. Daqui a três meses, você vai querer lembrar por que algo foi feito ou descartado.

```questao
Na técnica MoSCoW, um item marcado como "Won't have" significa que
A) ele foi rejeitado para sempre
*B) ficou de fora desta versão por decisão consciente
C) é obrigatório na próxima semana
D) depende de aprovação do cliente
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

### No seu Hub

1. Escreva o objetivo de cada fase em uma frase verificável. Exemplo da fase 0: "5 amigos estudam pelo menos 3 dias por semana durante 2 semanas".
2. Liste 10 ideias de funções e dê nota RICE a cada uma.
3. Separe as próximas entregas com MoSCoW e mantenha o "Won't have" escrito. Ele protege o foco.
