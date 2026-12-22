**CBS e IBS são gêmeos com donos diferentes. O Imposto Seletivo é outra coisa: pesa só sobre o que faz mal à saúde ou ao meio ambiente.**

<figure class="desenho"><svg viewBox="0 0 620 340" role="img" aria-label="Três tributos e seus donos." font-family="Outfit,Inter,sans-serif">
<g fill="currentColor" font-size="13" text-anchor="middle">
<path d="M30 120 L110 80 L190 120 Z" opacity=".35"/><rect x="40" y="120" width="140" height="130" opacity=".18"/>
<g opacity=".4"><rect x="58" y="140" width="14" height="80"/><rect x="88" y="140" width="14" height="80"/><rect x="118" y="140" width="14" height="80"/><rect x="148" y="140" width="14" height="80"/></g>
<rect x="60" y="226" width="100" height="40" rx="8" fill="#ff7a1a"/><text x="110" y="252" font-size="18" font-weight="700" fill="#10223a">CBS</text>
<text x="110" y="290" font-weight="700">União · Receita</text><text x="110" y="308">no lugar de PIS/Cofins</text>
<rect x="230" y="96" width="70" height="154" opacity=".18"/><rect x="310" y="120" width="80" height="130" opacity=".18"/>
<g opacity=".4"><rect x="244" y="112" width="14" height="14"/><rect x="272" y="112" width="14" height="14"/><rect x="244" y="140" width="14" height="14"/><rect x="272" y="140" width="14" height="14"/><rect x="326" y="136" width="14" height="14"/><rect x="356" y="136" width="14" height="14"/><rect x="326" y="164" width="14" height="14"/><rect x="356" y="164" width="14" height="14"/></g>
<text x="265" y="90" font-size="11">estado</text><text x="350" y="114" font-size="11">município</text>
<rect x="260" y="226" width="100" height="40" rx="8" fill="#ff7a1a"/><text x="310" y="252" font-size="18" font-weight="700" fill="#10223a">IBS</text>
<text x="310" y="290" font-weight="700">Estados + municípios</text><text x="310" y="308">Comitê Gestor · no lugar de ICMS/ISS</text>
<path d="M430 120 L510 80 L590 120 Z" opacity=".35"/><rect x="440" y="120" width="140" height="130" opacity=".18"/>
<g opacity=".55"><rect x="462" y="150" width="20" height="44" rx="4"/><rect x="468" y="140" width="8" height="12"/><rect x="500" y="170" width="44" height="24" rx="6"/><circle cx="510" cy="198" r="5"/><circle cx="534" cy="198" r="5"/><rect x="552" y="160" width="12" height="34" rx="2"/></g>
<rect x="460" y="226" width="100" height="40" rx="8" fill="#ff7a1a"/><text x="510" y="252" font-size="18" font-weight="700" fill="#10223a">IS</text>
<text x="510" y="290" font-weight="700">União · Receita</text><text x="510" y="308">uma vez, só no que faz mal</text>
</g>
</svg><figcaption>Três tributos e seus donos.</figcaption></figure>

### Lado a lado

| | CBS | IBS | Imposto Seletivo |
| --- | --- | --- | --- |
| De quem é | União | Estados, DF e municípios | União |
| Quem administra | Receita Federal | Comitê Gestor do IBS | Receita Federal |
| Substitui | PIS e Cofins | ICMS e ISS | Parte do papel do IPI |
| Incide sobre | Quase tudo que é vendido | Quase tudo que é vendido | Itens listados em lei, uma vez só |
| A partir de 01/03/2027 | 10,4% | 0,05% estadual + 0,05% municipal | Conforme o produto |

```questao
Quem administra o IBS?
A) A Receita Federal
B) Cada prefeitura, separadamente
*C) O Comitê Gestor do IBS
> A Receita cuida da CBS. O Comitê Gestor reúne estados e municípios para administrar o IBS.
```

A alíquota de referência da CBS para 2027 foi fixada em 10,5% pela Resolução do Senado 61/2026. Com o redutor de 0,1 ponto, fica em 10,4%.

### Por fora: a conta fica visível

O imposto não entra na própria base. Produto de R$ 100 com alíquota de 10%: imposto de R$ 10, e o cliente paga R$ 110.

```questao
Um produto custa R$ 200 e o imposto por fora é de 10%. Quanto o cliente paga?
A) R$ 200
*B) R$ 220
C) R$ 222,22
> 10% de 200 são 20, somados ao preço. O imposto não incide sobre ele mesmo.
```

```pratica
tipo: conta
id: venda-2027
titulo: Uma venda em abril de 2027
var: v = 200..5000 passo 100
pedido: A Loja Aurora vende um produto de R$ {v}, sem redução nem Imposto Seletivo. Considere só CBS (10,4%) e IBS (0,1%), por fora do preço.
dica: Calcule cada imposto sobre o preço. No fim, some os dois ao preço.
pergunta: CBS | v*0.104 | CBS: 10,4% de {v} = R$ {v*0.104}
pergunta: IBS | v*0.001 | IBS: 0,1% de {v} = R$ {v*0.001}
pergunta: Total que o cliente paga | v*1.105 | Total: {v} + {v*0.104} + {v*0.001} = R$ {v*1.105}
```

```pratica
tipo: criar
id: montar-cupom
titulo: Monte um cupom
pedido: Invente um produto e um preço. Escreva as linhas do cupom com CBS de 10,4%, IBS de 0,1% e o total.
campo: Meu cupom | Produto, CBS, IBS e total
modelo: Mochila: R$ 100,00. CBS: R$ 10,40. IBS: R$ 0,10. Total: R$ 110,50.
confira: Calculei os dois impostos sobre o preço
confira: A soma fecha com o total
```

### O IBS é uma soma

A alíquota do IBS é a do **estado** mais a do **município** de destino. Por isso o sistema precisa saber para onde vai a venda.

```pratica
tipo: conta
id: dividir-ibs
titulo: Quem recebe quanto?
var: v = 2000..20000 passo 2000
pedido: Em abril de 2027, a Loja Aurora vende R$ {v} para um cliente de outra cidade. O IBS é de 0,05% para o estado e 0,05% para o município de destino.
dica: 0,1% é dividir por 1.000. 0,05% é a metade disso.
pergunta: Parte do estado | v*0.0005 | Estado: 0,05% de {v} = R$ {v*0.0005}
pergunta: Parte do município | v*0.0005 | Município: 0,05% de {v} = R$ {v*0.0005}
```

### O Imposto Seletivo

É conhecido como "imposto do pecado". Alcança, entre outros, cigarros, bebidas alcoólicas e açucaradas, veículos e apostas. As regras de 2027 estão na Lei 15.588/2026. A cobrança também começa em 01/03/2027, pela decisão explicada no módulo 10.

```pratica
tipo: classificar
id: de-quem
titulo: CBS, IBS ou Imposto Seletivo?
pedido: Escolha o tributo de cada frase.
grupos: CBS | IBS | Seletivo
item: Substitui PIS e Cofins | CBS | É o tributo federal sobre o consumo.
item: Soma a parte do estado e a do município | IBS | Por isso o destino da venda importa.
item: Só alcança itens listados em lei, como cigarros e bebidas alcoólicas | Seletivo | Alcança o que faz mal à saúde ou ao meio ambiente.
item: É administrado pelo Comitê Gestor | IBS | O comitê reúne estados e municípios.
```

### Agora é com você

```pratica
tipo: criar
id: cupom
titulo: O texto do cupom
pedido: Um cliente vai estranhar o imposto separado no cupom. Escreva a mensagem que o sistema mostra ao lado dos valores, em até duas frases.
campo: Mensagem para o cliente | Curta e sem juridiquês
modelo: O imposto agora aparece separado do preço. A CBS é a parte do governo federal, e o IBS é a parte do estado e do município.
confira: Tem no máximo duas frases
confira: Uma pessoa sem contato com impostos entende
livre: sim
```

### Em dupla

Cada um inventa uma venda de abril de 2027 com um erro escondido na conta de CBS, IBS ou total. O outro acha o erro e explica.
