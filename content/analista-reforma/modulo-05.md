**Critério de aceite é uma pergunta de sim ou não: passou ou não passou?** Se a resposta depende de opinião, é um desejo, não um critério.

<figure class="desenho"><svg viewBox="0 0 620 330" role="img" aria-label="Quanto mais à direita, menos espaço para adivinhação." font-family="Outfit,Inter,sans-serif">
<defs><linearGradient id="g5" x1="0" x2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".15"/><stop offset="1" stop-color="#ff7a1a"/></linearGradient></defs>
<g fill="currentColor" font-size="13">
<rect x="20" y="140" width="580" height="40" rx="8" fill="url(#g5)"/>
<g stroke="currentColor" stroke-width="2"><line x1="70" y1="132" x2="70" y2="188"/><line x1="220" y1="132" x2="220" y2="188"/><line x1="380" y1="132" x2="380" y2="188"/><line x1="550" y1="132" x2="550" y2="188"/></g>
<g stroke="currentColor" stroke-width="1" opacity=".5"><line x1="110" y1="140" x2="110" y2="160"/><line x1="150" y1="140" x2="150" y2="160"/><line x1="185" y1="140" x2="185" y2="160"/><line x1="260" y1="140" x2="260" y2="160"/><line x1="300" y1="140" x2="300" y2="160"/><line x1="340" y1="140" x2="340" y2="160"/><line x1="420" y1="140" x2="420" y2="160"/><line x1="460" y1="140" x2="460" y2="160"/><line x1="505" y1="140" x2="505" y2="160"/></g>
<text x="20" y="214" font-weight="700">vago</text><text x="600" y="214" text-anchor="end" font-weight="700">verificável</text>
<text x="70" y="70" text-anchor="middle" font-size="14" font-weight="700">"funcionar</text><text x="70" y="88" text-anchor="middle" font-size="14" font-weight="700">direito"</text>
<text x="220" y="52" text-anchor="middle">mostrar mensagem</text><text x="220" y="70" text-anchor="middle">quando não houver</text><text x="220" y="88" text-anchor="middle">pedidos</text>
<text x="380" y="52" text-anchor="middle">ao filtrar por Aberto</text><text x="380" y="70" text-anchor="middle">sem pedidos abertos,</text><text x="380" y="88" text-anchor="middle">mostrar a mensagem</text>
<rect x="440" y="16" width="176" height="104" rx="8" fill="#ff7a1a"/>
<text x="452" y="38" fill="#10223a" font-size="12"><tspan font-weight="700">Dado</tspan> lista sem abertos,</text><text x="452" y="56" fill="#10223a" font-size="12"><tspan font-weight="700">quando</tspan> filtro Aberto,</text><text x="452" y="74" fill="#10223a" font-size="12"><tspan font-weight="700">então</tspan> a mensagem</text><text x="452" y="92" fill="#10223a" font-size="12">aparece após a busca e</text><text x="452" y="110" fill="#10223a" font-size="12">o filtro segue marcado</text>
<text x="70" y="250" text-anchor="middle" font-size="12">sem prova</text><text x="220" y="250" text-anchor="middle" font-size="12">qual mensagem?</text><text x="380" y="250" text-anchor="middle" font-size="12">e o filtro?</text><text x="550" y="250" text-anchor="middle" font-size="12" font-weight="700">vira print ou teste</text>
<text x="310" y="300" text-anchor="middle" font-size="14" font-weight="600">Quanto mais à direita, menos a IA precisa adivinhar.</text>
</g>
</svg><figcaption>Quanto mais à direita, menos espaço para adivinhação.</figcaption></figure>

### A receita: dado, quando, então

- **Dado** o cenário de partida, com números.
- **Quando** alguém faz uma ação, uma só.
- **Então** aparece um resultado que dá para ver ou consultar.

**Vago:** "o recebimento deve ficar mais claro".

**Verificável:** "Dado um título com saldo de R$ 200, quando digito R$ 300, então aparece 'Valor maior que o saldo' e o botão Confirmar fica desabilitado".

```questao
Qual destes é um critério verificável?
*A) Dado estoque 3, quando reservo 5, então a reserva é recusada e aparece "disponível: 3"
B) Quando o estoque for baixo, a reserva deve se comportar da forma mais adequada
C) Dado um pedido grande, quando reservo, então o sistema trata bem o cliente
> Tem cenário, ação e um resultado que qualquer pessoa consegue conferir.
```

```pratica
tipo: classificar
id: verificavel
titulo: Dá para conferir?
pedido: Leia cada critério e decida se duas pessoas chegariam à mesma resposta.
grupos: Dá para conferir | Está vago
item: Dado um pedido de R$ 100, quando aplico 5%, então o total mostra R$ 95 | Dá para conferir | Tem cenário, ação e resultado.
item: O desconto deve aparecer de forma clara | Está vago | "Clara" depende de quem olha. Diga o texto e o lugar.
item: Dado um cliente com conta vencida, quando abro o pedido, então o desconto não aparece | Dá para conferir | O resultado também pode ser algo não aparecer.
item: O sistema calcula o desconto corretamente | Está vago | Falta dizer qual é a conta certa, com um exemplo.
```

### Pense na prova enquanto escreve

| O critério fala de | A prova é |
| --- | --- |
| Cálculo | Teste automatizado ou imagem com os valores |
| Mensagem ou botão | Imagem da tela |
| Dado gravado | Consulta ou registro do sistema |

Se você não sabe como provar, a IA também não sabe quando terminou.

```pratica
tipo: criar
id: consertar-criterio
titulo: Conserte um critério vago
pedido: O critério diz: "O desconto deve aparecer de forma clara." Reescreva para que duas pessoas cheguem à mesma resposta.
campo: O critério novo | Dado..., quando..., então...
modelo: Dado um cliente com direito a 5%, quando abro o pedido dele, então aparece "Desconto: 5%" logo abaixo do total.
confira: Tirei a palavra "clara"
confira: Escrevi o texto exato que aparece
```

### Quantos critérios escrever

Um para o caminho em que tudo dá certo e um para cada exceção que custaria dinheiro, nota fiscal ou confiança. Quatro bons critérios valem mais que quinze genéricos.

### Armadilhas

- Duas ações num critério só: separe, para saber qual falhou.
- "Em todas as telas": diga quais.
- "Rápido": vira "em até 2 segundos com 1.000 pedidos".

```questao
"A lista deve abrir rápido" fica melhor como
A) A lista abre bem rápido mesmo com muitos pedidos
B) A lista nunca pode travar no computador do cliente
*C) Com 1.000 pedidos, a lista abre em até 2 segundos
> Número e cenário transformam opinião em algo que se mede.
```

### Agora é com você

```pratica
tipo: criar
id: criterios
titulo: Os critérios do desconto
pedido: Escreva dois critérios para a sua regra no formato "dado, quando, então": um em que o desconto vale e um em que ele não vale.
campo: Quando vale | Dado..., quando..., então...
campo: Quando não vale | Dado..., quando..., então...
modelo: Dado um cliente com R$ 5.200 em compras nos últimos 90 dias e sem conta vencida, quando crio um pedido de R$ 100, então o total é R$ 95 e aparece "Desconto de cliente frequente: 5%".
modelo: Dado um cliente com R$ 4.900 em compras nos últimos 90 dias, quando crio um pedido de R$ 100, então o total é R$ 100 e nenhum desconto aparece.
confira: Cada critério tem um cenário com números
confira: Cada critério tem uma ação só
confira: O resultado dá para ver na tela ou consultar
```

### Em dupla

Troquem os critérios. Cada um diz, passo a passo, como testaria o do outro. Se precisar perguntar algo, o critério ainda não está pronto.
