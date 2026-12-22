**Cada empresa soma o imposto das vendas, desconta o imposto das compras e paga a diferença.**

<figure class="desenho"><svg viewBox="0 0 640 340" role="img" aria-label="Exemplo com alíquota de 10%. Cada um recolhe só a diferença, e a soma dá 10% do preço final." font-family="Outfit,Inter,sans-serif">
<defs><marker id="b3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<g fill="currentColor" font-size="13" text-anchor="middle">
<g font-weight="700" font-size="15"><text x="90" y="28">Fábrica</text><text x="260" y="28">Distribuidor</text><text x="430" y="28">Loja</text><text x="580" y="28">Cliente</text></g>
<rect x="30" y="42" width="120" height="44" rx="8" opacity=".2"/><text x="90" y="62">vende por 100</text><text x="90" y="78" font-size="12">destaca 10</text>
<rect x="200" y="42" width="120" height="44" rx="8" opacity=".2"/><text x="260" y="62">vende por 150</text><text x="260" y="78" font-size="12">destaca 15</text>
<rect x="370" y="42" width="120" height="44" rx="8" opacity=".2"/><text x="430" y="62">vende por 200</text><text x="430" y="78" font-size="12">destaca 20</text>
<rect x="530" y="42" width="100" height="44" rx="8" fill="#ff7a1a"/><text x="580" y="62" fill="#10223a" font-weight="700">paga 220</text><text x="580" y="78" font-size="12" fill="#10223a">200 + 20</text>
<line x1="152" y1="64" x2="196" y2="64" stroke="currentColor" stroke-width="2" marker-end="url(#b3)"/><line x1="322" y1="64" x2="366" y2="64" stroke="currentColor" stroke-width="2" marker-end="url(#b3)"/><line x1="492" y1="64" x2="526" y2="64" stroke="currentColor" stroke-width="2" marker-end="url(#b3)"/>
<text x="90" y="120" font-size="12">débito 10</text><text x="90" y="138" font-size="12">crédito 0</text>
<text x="260" y="120" font-size="12">débito 15</text><text x="260" y="138" font-size="12">crédito 10</text>
<text x="430" y="120" font-size="12">débito 20</text><text x="430" y="138" font-size="12">crédito 15</text>
<line x1="30" y1="290" x2="500" y2="290" stroke="currentColor" stroke-width="2"/>
<rect x="60" y="190" width="60" height="100" fill="#ff7a1a"/><text x="90" y="182" font-weight="700" font-size="15">10</text>
<rect x="230" y="240" width="60" height="50" fill="#ff7a1a"/><text x="260" y="232" font-weight="700" font-size="15">5</text>
<rect x="400" y="240" width="60" height="50" fill="#ff7a1a"/><text x="430" y="232" font-weight="700" font-size="15">5</text>
<text x="265" y="312" font-size="12">recolhe a diferença entre débito e crédito</text>
<rect x="520" y="200" width="110" height="80" rx="10" opacity=".14"/><text x="575" y="228" font-size="12">total recolhido</text><text x="575" y="256" font-size="26" font-weight="700">20</text><text x="575" y="272" font-size="11">= 10% de 200</text>
</g>
</svg><figcaption>Exemplo com alíquota de 10%. Cada um recolhe só a diferença, e a soma dá 10% do preço final.</figcaption></figure>

### Duas palavras

- **Débito:** o imposto das suas vendas.
- **Crédito:** o imposto das suas compras.

Na figura, o distribuidor comprou por 100 (crédito de 10) e vendeu por 150 (débito de 15). Ele paga 5.

```questao
Uma empresa tem R$ 900 de débito e R$ 650 de crédito. Quanto recolhe?
*A) R$ 250
B) R$ 900
C) R$ 1.550
> Débito menos crédito: 900 − 650 = 250.
```

```pratica
tipo: conta
id: fechar-mes
titulo: Feche o mês da loja
var: s = 60000..95000 passo 5000
var: c = 20000..45000 passo 5000
var: d = 2000..6000 passo 1000
pedido: Com alíquota de 10%, a Loja Aurora vendeu R$ {s}, comprou R$ {c} em mercadorias e gastou R$ {d} com aluguel e energia. Tudo com imposto destacado e direito a crédito.
dica: Débito é o imposto das vendas. Crédito é o imposto de todas as compras, inclusive aluguel e energia.
pergunta: Débito | s*0.1 | Débito: 10% de {s} = R$ {s*0.1}
pergunta: Crédito | (c+d)*0.1 | Crédito: 10% de ({c} + {d}) = R$ {(c+d)*0.1}
pergunta: Quanto recolhe | (s-c-d)*0.1 | Recolhe: {s*0.1} − {(c+d)*0.1} = R$ {(s-c-d)*0.1}
```

### O que dá crédito

Quase tudo que a empresa compra para trabalhar: mercadoria, energia, aluguel, software. A exceção principal são itens de uso e consumo pessoal.

### A pegadinha: o fornecedor pagou?

Pela lei, o crédito depende de o imposto da compra ter sido **pago**. Mas há uma dispensa enquanto o recolhimento automático na hora do pagamento (módulo 13) não estiver implantado. Hoje, portanto, vale a dispensa.

O sistema precisa estar preparado para separar três situações:

| Crédito | Significa |
| --- | --- |
| Liberado | Pode usar |
| Condicionado | Depende de o imposto ter sido pago |
| Vedado | A lei não permite |

```questao
Por que o crédito ainda não exige prova de que o fornecedor pagou?
A) Porque a lei nunca exigiu isso
B) Porque só vale para exportação
*C) Porque há uma dispensa enquanto o recolhimento automático não estiver implantado
> É o artigo 48 da LC 214, que suspende por enquanto a condição do artigo 47.
```

### Prazo de pagamento em 2027

De janeiro a outubro de 2027, a empresa paga um valor **estimado** até o último dia útil do mês seguinte e acerta o saldo depois. A regra muda o prazo, não o cálculo. Esse calendário foi publicado antes de a cobrança passar para março. Até 22/12/2026, não achamos um calendário novo.

### Agora é com você

```pratica
tipo: criar
id: regra-credito
titulo: A regra do crédito
pedido: Escreva a regra que o sistema segue ao lançar uma nota de compra. Ela precisa separar crédito liberado de crédito vedado.
campo: Quando | Em que momento?
campo: Se | Que condição libera o crédito?
campo: Então | O que grava e o que mostra?
campo: Senão | O que acontece com o que não dá direito?
modelo: Alguém lança uma nota de compra.
modelo: A nota tem CBS e IBS destacados e o item não é de uso e consumo pessoal.
modelo: Grava o crédito como liberado, com o valor e o número da nota, e soma ao total do mês.
modelo: Se o item é de uso e consumo pessoal, grava como vedado e mostra o motivo. Se falta o imposto na nota, não lança crédito e avisa qual dado falta.
confira: Guardei o motivo quando o crédito é negado
confira: Dá para saber de qual nota veio cada crédito
confira: A regra não inventa um valor quando falta dado
```

### Em dupla

Com alíquota de 10%, a Loja Aurora comprou R$ 40.000 em mercadorias, gastou R$ 5.000 com aluguel e energia e vendeu R$ 70.000. Tudo com imposto destacado e direito a crédito. Quanto recolhe?

<details><summary>Ver a resposta</summary>

Débito: R$ 7.000. Crédito: 4.000 + 500 = R$ 4.500. Recolhe **R$ 2.500**.

</details>
