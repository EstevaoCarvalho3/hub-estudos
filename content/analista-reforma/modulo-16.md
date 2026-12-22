**O IBS vai para o lugar do consumo, não para o lugar de quem vende.** Para o sistema, o lugar da entrega, do imóvel ou de quem compra passa a decidir o imposto, conforme o tipo de venda.

<figure class="desenho"><svg viewBox="0 0 620 340" role="img" aria-label="Na regra geral de hoje, o ISS fica onde está o prestador, com exceções. O IBS segue para o destino." font-family="Outfit,Inter,sans-serif">
<defs><marker id="b8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<g fill="currentColor" font-size="13">
<path d="M60 40 C120 20 220 30 260 70 C300 110 330 130 380 120 C450 105 520 60 580 80 L580 300 C470 320 300 310 200 300 C120 292 60 290 40 260 Z" opacity=".08"/>
<g><rect x="70" y="150" width="20" height="60" opacity=".35"/><rect x="94" y="130" width="24" height="80" opacity=".35"/><rect x="122" y="165" width="18" height="45" opacity=".35"/></g>
<text x="105" y="232" text-anchor="middle" font-weight="700" font-size="15">Curitiba</text><text x="105" y="250" text-anchor="middle" font-size="12">quem presta</text>
<g><rect x="470" y="140" width="22" height="70" opacity=".35"/><rect x="496" y="120" width="20" height="90" opacity=".35"/><rect x="520" y="160" width="24" height="50" opacity=".35"/></g>
<text x="507" y="232" text-anchor="middle" font-weight="700" font-size="15">Recife</text><text x="507" y="250" text-anchor="middle" font-size="12">quem compra</text>
<path d="M150 170 C250 120 360 120 460 170" fill="none" stroke="currentColor" stroke-width="3" marker-end="url(#b8)"/><text x="305" y="120" text-anchor="middle">serviço prestado a distância</text>
<rect x="40" y="58" width="150" height="52" rx="8" opacity=".2"/><text x="115" y="80" text-anchor="middle" font-weight="700">Hoje: ISS</text><text x="115" y="98" text-anchor="middle" font-size="12">fica na origem*</text>
<line x1="105" y1="112" x2="105" y2="126" stroke="currentColor" stroke-width="2" marker-end="url(#b8)"/>
<rect x="430" y="270" width="160" height="52" rx="8" fill="#ff7a1a"/><text x="510" y="292" text-anchor="middle" font-weight="700" fill="#10223a">IBS: destino</text><text x="510" y="310" text-anchor="middle" font-size="12" fill="#10223a">estado + município de Recife</text>
<line x1="507" y1="268" x2="507" y2="256" stroke="currentColor" stroke-width="2" marker-end="url(#b8)"/>
</g>
</svg><figcaption>Na regra geral de hoje, o ISS fica onde está o prestador, com exceções. O IBS segue para o destino.</figcaption></figure>

### A regra por tipo de venda

| O que é vendido | Para onde vai o IBS |
| --- | --- |
| Produto físico | Local da entrega |
| Serviço ligado a um imóvel | Local do imóvel |
| Serviço presencial na pessoa, como corte de cabelo | Local onde é prestado |
| Serviço a distância e a maior parte dos demais | Domicílio de quem compra |

Há regras próprias para casos como transporte e eventos.

```questao
Uma empresa de Curitiba vende assinatura de software para uma empresa de Recife. Para onde vai o IBS?
A) Paraná e Curitiba
*B) Pernambuco e Recife
C) Metade para cada cidade
> É um serviço a distância: vale o domicílio de quem compra.
```

```pratica
tipo: classificar
id: destino
titulo: Que endereço vale?
pedido: Escolha o que define o destino do IBS em cada venda.
grupos: Local da entrega | Local do imóvel | Onde é prestado | Domicílio de quem compra
item: Geladeira entregue em Natal | Local da entrega | Produto físico segue a entrega.
item: Pintura de um galpão em Joinville | Local do imóvel | O serviço está ligado ao imóvel.
item: Corte de cabelo em Recife | Onde é prestado | É um serviço presencial na pessoa.
item: Consultoria on-line para quem mora em Porto Alegre | Domicílio de quem compra | É um serviço a distância.
```

```pratica
tipo: criar
id: pergunta-da-tela
titulo: Que pergunta a tela faz?
pedido: Um cliente encomenda a pintura de um galpão. Escreva a pergunta que a tela deve fazer para o imposto ir para a cidade certa.
campo: A pergunta da tela | Uma frase só
modelo: Em que cidade fica o imóvel que vai ser pintado?
confira: Não perguntei só o endereço do cliente
confira: A resposta é uma cidade
```

### Durante a transição, dois endereços

Enquanto ISS e IBS convivem, o mesmo serviço pode ter ISS para uma cidade e IBS para outra. O sistema não pode copiar a cidade de um imposto para o outro.

### O cadastro vira regra fiscal

Um endereço errado antes atrasava a entrega. Agora também manda imposto para a cidade errada.

```questao
Um técnico de Curitiba conserta o ar-condicionado de um prédio em Joinville. O dono do prédio tem sede em São Paulo. Para onde vai o IBS?
A) Curitiba
B) São Paulo
*C) Joinville
> O serviço está ligado a um imóvel, então vale o local do imóvel.
```

### Agora é com você

```pratica
tipo: criar
id: minha-venda
titulo: Invente uma venda e prove o destino
pedido: Crie uma venda em que o vendedor, o comprador e a entrega (ou o imóvel) ficam em cidades diferentes. Depois escreva o critério.
campo: A venda | Quem vende, o quê, para quem e onde
campo: Critério | Dado..., quando..., então o destino é...
campo: Se faltar o endereço | O que o sistema faz?
modelo: A Loja Aurora, em Curitiba, vende um sofá para um cliente que mora em São Paulo. A entrega é na casa de praia, em Florianópolis.
modelo: Dado um pedido com entrega em Florianópolis, quando emito a nota, então o IBS usa Santa Catarina e Florianópolis.
modelo: Bloqueia a emissão e pede o endereço de entrega. Não usa a cidade da loja.
confira: Usei três cidades diferentes
confira: O destino segue a regra do tipo de venda
confira: O sistema não escolhe uma cidade por conta própria
```

### Em dupla

Cada um inventa duas vendas. O outro diz para onde vai o IBS e qual linha da tabela usou.
