**Uma tarefa bem escrita tem sete partes, e cada uma responde a uma pergunta.** Ela descreve um resultado pequeno o bastante para outra pessoa testar sozinha.

<figure class="desenho"><svg viewBox="0 0 620 400" role="img" aria-label="As sete partes de um card e a pergunta que cada uma responde." font-family="Outfit,Inter,sans-serif">
<rect x="20" y="14" width="300" height="372" rx="12" fill="currentColor" opacity=".1"/>
<rect x="20" y="14" width="300" height="372" rx="12" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-size="13" fill="currentColor">
<rect x="36" y="30" width="268" height="40" rx="6" fill="#ff7a1a"/><text x="48" y="55" font-weight="700" fill="#10223a">Título: verbo + resultado</text>
<text x="48" y="96" font-weight="700">Problema</text><rect x="48" y="104" width="230" height="6" rx="3" opacity=".35" fill="currentColor"/><rect x="48" y="116" width="180" height="6" rx="3" opacity=".35" fill="currentColor"/>
<text x="48" y="146" font-weight="700">O que fazer</text><rect x="48" y="154" width="240" height="6" rx="3" opacity=".35" fill="currentColor"/><rect x="48" y="166" width="150" height="6" rx="3" opacity=".35" fill="currentColor"/>
<rect x="36" y="180" width="268" height="72" rx="6" fill="#ff7a1a" opacity=".85"/><text x="48" y="200" font-weight="700" fill="#10223a">Critérios de aceite</text><text x="48" y="220" font-size="12" fill="#10223a">Dado … quando … então …</text><text x="48" y="238" font-size="12" fill="#10223a">Dado … quando … então …</text>
<text x="48" y="278" font-weight="700">Fora do escopo</text><rect x="48" y="286" width="200" height="6" rx="3" opacity=".35" fill="currentColor"/>
<text x="48" y="316" font-weight="700">Impacto fiscal</text><rect x="48" y="324" width="120" height="6" rx="3" opacity=".35" fill="currentColor"/>
<text x="48" y="354" font-weight="700">Testes</text><rect x="48" y="362" width="210" height="6" rx="3" opacity=".35" fill="currentColor"/>
</g>
<g font-size="13" fill="currentColor"><g stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 3">
<line x1="306" y1="50" x2="350" y2="50"/><line x1="290" y1="108" x2="350" y2="108"/><line x1="296" y1="158" x2="350" y2="158"/><line x1="306" y1="216" x2="350" y2="216"/><line x1="256" y1="282" x2="350" y2="282"/><line x1="176" y1="320" x2="350" y2="320"/><line x1="266" y1="358" x2="350" y2="358"/></g>
<text x="356" y="54">O que vai mudar, numa frase?</text>
<text x="356" y="112">Onde dói hoje? Exemplo?</text>
<text x="356" y="162">Qual a regra, já decidida?</text>
<text x="356" y="212" font-weight="700">Como alguém prova que</text><text x="356" y="228" font-weight="700">ficou certo?</text>
<text x="356" y="286">O que NÃO mexer?</text>
<text x="356" y="324">Mexe em imposto?</text>
<text x="356" y="362">Que cenários e dados?</text></g>
</svg><figcaption>As sete partes de um card e a pergunta que cada uma responde.</figcaption></figure>

### As sete partes

| Parte | Pergunta | Dica |
| --- | --- | --- |
| Título | O que vai mudar? | Verbo + resultado |
| Problema | Onde dói hoje? | Um exemplo que dê para repetir |
| O que fazer | Qual é a regra? | Já decidida, com as exceções, sem "avaliar" |
| Critérios de aceite | Como provo? | Dado, quando, então |
| Fora do escopo | O que não mexer? | A cerca da tarefa |
| Impacto fiscal | Mexe em imposto ou nota? | "Nenhum" também é resposta |
| Testes | Com quais dados? | Cenários e usuários |

```pratica
tipo: classificar
id: partes
titulo: Onde esta frase entra?
pedido: As frases são de uma tarefa sobre a busca de clientes.
grupos: Problema | O que fazer | Fora do escopo | Testes
item: Hoje, buscar "Jose" não encontra "José" | Problema | Mostra a dor com um exemplo que dá para repetir.
item: A busca passa a ignorar acentos | O que fazer | É a regra, já decidida.
item: Não mudar a busca de produtos | Fora do escopo | É a cerca da tarefa.
item: Uma base com os clientes "José", "Jose" e "Joseane" | Testes | São os dados para conferir.
```

### Por que "fora do escopo" ganhou importância

A IA gosta de melhorar o que está perto. Você pede uma mensagem nova e recebe também um botão com outro nome. A cerca evita isso e facilita a conferência.

```questao
Para que serve a parte "Fora do escopo"?
A) Para guardar ideias que ficam para a próxima tarefa
*B) Para dizer o que não deve ser alterado nesta tarefa
C) Para listar as pessoas que não participam da entrega
> Ela limita a mudança e dá um motivo claro para recusar alterações extras.
```

```pratica
tipo: criar
id: cerca
titulo: Levante a cerca
pedido: A tarefa é: "Na tela de cliente, trocar o texto do botão Salvar por Guardar." Escreva duas coisas que ninguém deve mudar.
campo: Fora do escopo | Não mudar...
modelo: Não mudar o botão das outras telas. Não mudar a cor, o lugar nem o que o botão faz.
confira: São coisas que a IA poderia querer mudar por conta própria
```

### Um exemplo pronto

- **Título:** Mostrar por que a lista de pedidos ficou vazia ao filtrar
- **Problema:** ao filtrar por "Aberto" sem pedidos abertos, a tabela fica em branco. A pessoa não sabe se carregou.
- **O que fazer:** mostrar "Nenhum pedido encontrado para este filtro" e manter o filtro marcado.
- **Critérios de aceite:**
  1. Dado que não há pedidos abertos, quando filtro por Aberto, então a mensagem aparece depois da busca.
  2. Dado que há pedidos abertos, quando filtro por Aberto, então a lista aparece sem a mensagem.
- **Fora do escopo:** mudar os outros filtros.
- **Impacto fiscal:** nenhum.
- **Testes:** uma empresa com pedidos abertos e outra sem.

```questao
Qual título está melhor?
A) Corrigir o problema que aparece no filtro da lista
B) Melhorar a experiência de quem usa a lista de pedidos
*C) Mostrar por que a lista de pedidos ficou vazia ao filtrar
> Começa com um verbo e já diz o resultado que a pessoa vai ver.
```

### Agora é com você: a tarefa completa

No formulário, as exceções têm um campo só delas, para você não esquecer nenhuma. Na tarefa pronta, elas entram em **O que fazer**.

```pratica
tipo: criar
id: card
titulo: Sua primeira tarefa completa
pedido: Junte tudo o que você criou sobre o desconto. Já trouxemos a regra, as exceções e os critérios das aulas anteriores. Escreva o que falta e ajuste o resto.
antes: comece-aqui/ponto-de-partida
campo: Título | Verbo + resultado
campo: Problema | Onde dói hoje? Dê um exemplo
campo: O que fazer | A regra, já decidida | modulo-03/regra
campo: Exceções | O que pode dar errado | modulo-04/excecoes
campo: Critérios de aceite | Dado, quando, então | modulo-05/criterios
campo: Fora do escopo | O que não deve mudar?
campo: Impacto fiscal | Mexe em imposto ou nota?
campo: Testes | Com quais dados e usuários?
modelo: Dar 5% de desconto automático ao cliente frequente
modelo: Hoje cada vendedor decide o desconto. Na mesma semana, um cliente recebeu 3% e depois 10%.
modelo: Quando o vendedor escolhe o cliente, se ele comprou R$ 5.000 ou mais em 90 dias e não tem conta vencida, então o sistema aplica 5% e avisa. Senão, usa o preço normal.
modelo: Produto em promoção usa só o maior desconto. Clique duplo não aplica duas vezes. Conta vencida no meio do pedido retira o desconto.
modelo: Dado um cliente com R$ 5.200 em compras e sem conta vencida, quando crio um pedido de R$ 100, então o total é R$ 95. Dado um cliente com R$ 4.900 em compras, quando crio um pedido de R$ 100, então o total é R$ 100. Dado um cliente com R$ 5.200 em compras e uma conta vencida, quando crio um pedido de R$ 100, então o total é R$ 100.
modelo: Mudar o desconto manual do gerente e os preços promocionais.
modelo: Sim. O desconto muda o valor da venda e pode mudar a base do imposto. Confirmar com o responsável fiscal como ele sai na nota.
modelo: Um cliente com R$ 5.200, um com R$ 4.900 e um com conta vencida. Usuário vendedor.
confira: O título começa com um verbo e diz o resultado
confira: O problema tem um exemplo real ou imaginado
confira: Escrevi o que não deve ser alterado
confira: Alguém que não me ouviu conseguiria começar
```

Olhe o quadro **Veja o quanto você evoluiu**, logo depois de guardar. É o mesmo pedido, escrito por você, antes e depois de seis aulas.

### Em dupla

Troquem as tarefas e façam o papel de revisor sem contexto. Cada um aponta uma lacuna, e o autor guarda uma nova versão.
