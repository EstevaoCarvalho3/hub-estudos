**Existe uma alíquota padrão e três degraus de redução: 30%, 60% e 100%.** A redução é sobre a alíquota, não sobre o preço.

<figure class="desenho"><svg viewBox="0 0 620 330" role="img" aria-label="Exemplo com alíquota padrão de 25%, só para facilitar a conta." font-family="Outfit,Inter,sans-serif">
<g fill="currentColor" font-size="13">
<line x1="40" y1="270" x2="600" y2="270" stroke="currentColor" stroke-width="2"/>
<rect x="60" y="70" width="90" height="200" fill="#ff7a1a"/><text x="105" y="60" text-anchor="middle" font-size="18" font-weight="700">25</text>
<rect x="200" y="130" width="90" height="140" fill="#ff7a1a" opacity=".75"/><text x="245" y="120" text-anchor="middle" font-size="18" font-weight="700">17,5</text>
<rect x="340" y="190" width="90" height="80" fill="#ff7a1a" opacity=".5"/><text x="385" y="180" text-anchor="middle" font-size="18" font-weight="700">10</text>
<rect x="480" y="266" width="90" height="4" fill="#ff7a1a"/><text x="525" y="256" text-anchor="middle" font-size="18" font-weight="700">0</text>
<g text-anchor="middle" font-weight="700"><text x="105" y="292">padrão</text><text x="245" y="292">−30%</text><text x="385" y="292">−60%</text><text x="525" y="292">−100%</text></g>
<g text-anchor="middle" font-size="11"><text x="105" y="310">regra geral</text><text x="245" y="310">profissões com conselho</text><text x="385" y="310">saúde, educação, alimentos</text><text x="525" y="310">cesta básica, hortifrúti</text></g>
<text x="40" y="28" font-size="14">Imposto sobre uma venda de R$ 100 (alíquota padrão ilustrativa de 25%)</text>
</g>
</svg><figcaption>Exemplo com alíquota padrão de 25%, só para facilitar a conta.</figcaption></figure>

### A conta

**Alíquota final = alíquota padrão × (1 − redução)**

Com padrão de 25% e redução de 60%: 25% × 40% = **10%**.

```questao
A alíquota padrão do exemplo é 25% e o item tem redução de 60%. Qual é a alíquota final?
A) 15%
B) 60%
*C) 10%
> Reduzir 60% é pagar os 40% restantes: 25% × 0,4 = 10%.
```

```pratica
tipo: conta
id: carrinho
titulo: Passe o carrinho no caixa
var: a = 10..80 passo 10
var: b = 20..100 passo 20
pedido: Use a alíquota padrão de 25%, só como exemplo. O carrinho tem um sabonete de R$ {a}, com redução de 60%, e um copo de R$ {b}, sem redução. Quanto há de imposto?
dica: Com redução de 60%, sobram 40% da alíquota: 25% × 0,4 = 10%.
pergunta: Imposto do sabonete | a*0.1 | Sabonete: 10% de {a} = R$ {a*0.1}
pergunta: Imposto do copo | b*0.25 | Copo: 25% de {b} = R$ {b*0.25}
```

### Quem entra em cada degrau

| Redução | Exemplos |
| --- | --- |
| 30% | Serviços de profissões regulamentadas, como advocacia, engenharia e contabilidade |
| 60% | Educação, saúde, parte dos medicamentos, dos alimentos e dos itens de higiene |
| 100% | Cesta Básica Nacional, frutas, ovos e hortaliças |

"É alimento, então tem 60%" está errado. O item precisa estar na lista da lei. Setores como combustíveis, bancos, imóveis, bares e restaurantes têm regras próprias, que este curso não detalha.

```questao
Como saber se um alimento tem redução?
*A) Conferindo se ele está nas listas da lei
B) Todo alimento tem 60%
C) O caixa decide na hora da venda
> A redução vem do enquadramento legal, registrado no cadastro do produto.
```

### Zero não é "fora da nota"

Um item com alíquota zero continua aparecendo na nota, com o código que explica o motivo.

### Cashback

Famílias do CadÚnico com renda de até meio salário mínimo por pessoa recebem parte do imposto de volta. Em contas como energia, água e gás de cozinha, a devolução prevista é de 100% da CBS e 20% do IBS. Nos demais casos, a regra geral é de 20% de cada um. Começa em 2027 para a CBS e em 2029 para o IBS.

```pratica
tipo: classificar
id: degraus
titulo: Qual é a redução?
pedido: Tente lembrar sem olhar a tabela.
grupos: 30% | 60% | 100%
item: Serviço de contabilidade | 30% | É profissão regulamentada.
item: Mensalidade de escola | 60% | Educação está no degrau de 60%.
item: Arroz da Cesta Básica Nacional | 100% | A alíquota fica zero, mas o item continua na nota.
item: Ovos | 100% | Entram com frutas e hortaliças.
```

### Agora é com você

```pratica
tipo: criar
id: sem-classificacao
titulo: O produto sem classificação
pedido: Alguém cadastrou um sabonete e deixou a classificação fiscal em branco. O que o sistema faz na hora da venda?
campo: O que o sistema faz | Ele bloqueia? Avisa? Quem resolve?
campo: O que o caixa vê | Escreva a mensagem
campo: Como provo | Dado, quando, então
modelo: Não emite a nota com esse item e avisa quem cuida do cadastro. Nunca assume redução nem alíquota zero.
modelo: "Sabonete X está sem classificação fiscal. Peça ao responsável pelo cadastro para completar."
modelo: Dado um produto sem classificação, quando tento emitir a nota, então a emissão é bloqueada e a mensagem diz o nome do produto.
confira: O sistema não adivinhou o imposto
confira: A mensagem diz qual é o produto e o próximo passo
```

### Em dupla

Com padrão de 25%, calculem o imposto de: arroz da cesta básica por R$ 30, sabonete com redução de 60% por R$ 10 e um copo de vidro sem redução por R$ 8.

<details><summary>Ver a resposta</summary>

Arroz: **R$ 0**. Sabonete: 10% de 10 = **R$ 1**. Copo: 25% de 8 = **R$ 2**. Total: **R$ 3**.

Se o sabonete fosse cadastrado sem redução, sairia com R$ 2,50. O erro nasce no cadastro, não no caixa.

</details>
