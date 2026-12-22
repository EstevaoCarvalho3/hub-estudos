**A IA escreve o código. O seu trabalho passa a ser dizer o que deve acontecer, quando não deve, e como provar que aconteceu.**

Primeira vez aqui? O [Comece aqui](#/trilha/analista-reforma/ler/comece-aqui) tem o mapa do curso, as palavras que vão aparecer e um jeito de estudar em dupla.

<figure class="desenho"><svg viewBox="0 0 600 340" role="img" aria-label="Você sai do meio do processo e vai para as duas pontas: o pedido bem escrito e a conferência." font-family="Outfit,Inter,sans-serif">
<defs><marker id="a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<text x="20" y="28" font-size="18" font-weight="700" fill="currentColor">Antes</text>
<rect x="20" y="42" width="130" height="50" rx="8" fill="currentColor" opacity=".12"/><text x="85" y="64" text-anchor="middle" font-size="14" fill="currentColor">pedido vago</text><text x="85" y="82" text-anchor="middle" font-size="12" fill="currentColor">"arruma a baixa"</text>
<line x1="152" y1="67" x2="218" y2="67" stroke="currentColor" stroke-width="2" marker-end="url(#a1)"/>
<rect x="222" y="42" width="150" height="50" rx="8" fill="currentColor" opacity=".25"/><text x="297" y="64" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">você adivinha</text><text x="297" y="82" text-anchor="middle" font-size="12" fill="currentColor">e escreve o código</text>
<line x1="374" y1="67" x2="440" y2="67" stroke="currentColor" stroke-width="2" marker-end="url(#a1)"/>
<rect x="444" y="42" width="136" height="50" rx="8" fill="currentColor" opacity=".12"/><text x="512" y="64" text-anchor="middle" font-size="14" fill="currentColor">"era isso?"</text><text x="512" y="82" text-anchor="middle" font-size="12" fill="currentColor">descobre no cliente</text>
<line x1="20" y1="122" x2="580" y2="122" stroke="currentColor" stroke-width="1" stroke-dasharray="4 5" opacity=".6"/>
<text x="20" y="156" font-size="18" font-weight="700" fill="currentColor">Depois</text>
<rect x="20" y="172" width="170" height="120" rx="10" fill="#ff7a1a"/>
<text x="105" y="196" text-anchor="middle" font-size="15" font-weight="700" fill="#10223a">Você, analista</text>
<text x="34" y="222" font-size="13" fill="#10223a">1. regra</text><text x="34" y="244" font-size="13" fill="#10223a">2. exceções</text><text x="34" y="266" font-size="13" fill="#10223a">3. como verificar</text>
<line x1="192" y1="220" x2="248" y2="220" stroke="currentColor" stroke-width="2" marker-end="url(#a1)"/><text x="220" y="210" text-anchor="middle" font-size="11" fill="currentColor">card</text>
<rect x="252" y="172" width="150" height="120" rx="10" fill="currentColor" opacity=".18"/>
<text x="327" y="200" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">IA</text>
<text x="327" y="226" text-anchor="middle" font-size="13" fill="currentColor">implementa</text><text x="327" y="248" text-anchor="middle" font-size="13" fill="currentColor">revisa · corrige</text><text x="327" y="270" text-anchor="middle" font-size="13" fill="currentColor">QA quando cabe</text>
<line x1="404" y1="220" x2="440" y2="220" stroke="currentColor" stroke-width="2" marker-end="url(#a1)"/><text x="422" y="210" text-anchor="middle" font-size="11" fill="currentColor">provas</text>
<rect x="444" y="172" width="136" height="120" rx="10" fill="#ff7a1a"/>
<text x="512" y="200" text-anchor="middle" font-size="15" font-weight="700" fill="#10223a">Você confere</text>
<text x="512" y="232" text-anchor="middle" font-size="13" fill="#10223a">aprova ✓</text><text x="512" y="256" text-anchor="middle" font-size="13" fill="#10223a">ou devolve</text><text x="512" y="276" text-anchor="middle" font-size="12" fill="#10223a">dizendo o desvio</text>
<path d="M512 294 V320 H105 V294" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#a1)"/><text x="308" y="334" text-anchor="middle" font-size="12" fill="currentColor">devolução volta como card melhor</text>
</svg><figcaption>Você sai do meio do processo e vai para as duas pontas: o pedido bem escrito e a conferência.</figcaption></figure>

### O que mudou

Antes, alguém pedia "arruma o pagamento de contas" e o programador abria o código e decidia sozinho o que era "arrumar". Quando surgia uma dúvida, ele parava e perguntava.

A IA quase nunca para. Ela preenche a lacuna com um palpite razoável. Em dinheiro ou imposto, um palpite razoável é um erro que só aparece no cliente.

```questao
Por que um pedido vago ficou mais perigoso com a IA?
*A) Ela completa o que falta com um palpite, sem avisar
B) Ela para e devolve uma lista longa de perguntas
C) Ela só trabalha com pedidos escritos em inglês técnico
> Uma pessoa costuma parar e perguntar. A IA tende a decidir sozinha e seguir em frente.
```

### As três perguntas

Antes de entregar qualquer tarefa, responda:

1. **O que acontece?** É a regra.
2. **Quando não acontece?** São as exceções.
3. **Como eu provo?** É a verificação.

**Exemplo na Loja Aurora:** venda acima do limite de crédito do cliente.

| Pergunta | Resposta |
| --- | --- |
| O que acontece? | O pedido acima do limite nasce bloqueado |
| Quando não? | O gerente pode liberar, e o sistema grava quem liberou |
| Como eu provo? | Limite de R$ 1.000, pedido de R$ 1.200: nasce bloqueado. Com o usuário gerente, aparece o botão Liberar |

```pratica
tipo: classificar
id: qual-pergunta
titulo: Qual pergunta cada frase responde?
pedido: A regra é: a loja só entrega mercadoria com o pedido pago.
grupos: O que acontece | Quando não | Como provo
item: O botão Entregar só aparece em pedido pago | O que acontece | É a regra em funcionamento.
item: Cliente com contrato mensal pode receber antes de pagar | Quando não | É uma exceção à regra.
item: Pedido 10 sem pagamento: o botão não aparece. Registro o pagamento: aparece | Como provo | É um teste que qualquer pessoa repete.
item: O gerente pode liberar uma entrega urgente | Quando não | Também é uma exceção. Falta dizer se fica gravado quem liberou.
```

```pratica
tipo: criar
id: uma-prova
titulo: Crie uma prova
pedido: A regra é: a Loja Aurora só troca produto em até 30 dias. Escreva uma prova com dois casos, um de cada lado do prazo.
campo: Minha prova | Compra de ... dias: ... Compra de ... dias: ...
modelo: Compra feita há 30 dias: o botão Trocar aparece. Compra feita há 31 dias: o botão não aparece, e a tela diz "Prazo de troca encerrado".
confira: Tenho um caso em que troca e um em que não troca
confira: Usei números
```

### Conferir também é seu trabalho

No fim chegam provas: imagens de tela, registros, resultado de testes. Você compara cada prova com o que pediu. "Não ficou bom" não ajuda ninguém. Diga o que esperava e o que viu.

### O que a experiência com sistemas ainda vale

Muito. Quem sabe como um sistema funciona por dentro enxerga a exceção que o cliente esqueceu de contar.

```questao
Qual destas é uma devolução bem feita?
A) Paguei uma conta e o sistema não se comportou como eu esperava; favor corrigir
B) O pagamento de contas está com erro no valor; testar de novo antes de mandar
*C) Paguei R$ 600 numa conta de R$ 500 e o sistema aceitou; deveria recusar
> Ela mostra o que foi feito, o que aconteceu e o que era esperado.
```

### Agora é com você

```pratica
tipo: criar
id: tres-perguntas
titulo: O desconto do cliente bom em três respostas
pedido: "Quero que o sistema dê um desconto para cliente bom, mas sem virar bagunça." Responda às três perguntas. Pode inventar os números: decidir é parte do treino.
campo: O que acontece? | Ex.: quem comprou mais de...
campo: Quando não acontece? | Ex.: se o cliente estiver devendo...
campo: Como eu provo? | Ex.: um cliente que comprou R$ ... vê ...
modelo: Quem comprou R$ 5.000 ou mais nos últimos 90 dias recebe 5% de desconto no pedido.
modelo: Não vale para cliente com conta vencida. Em produto em promoção, os descontos não se somam: vale o maior.
modelo: Cliente com R$ 5.200 em compras faz um pedido de R$ 100: o total fica R$ 95. Cliente com R$ 4.900: o total fica R$ 100.
confira: Troquei "cliente bom" por algo que o sistema consegue verificar
confira: Escrevi pelo menos uma situação em que o desconto não vale
confira: Minha prova tem números
```

### Em dupla

Leia sua resposta em voz alta. O colega só pode perguntar "e se...?". Cada pergunta sem resposta é algo para melhorar na sua versão.
