**No split payment, o banco ou a maquininha separa o imposto no momento do pagamento.** A empresa recebe só a parte dela.

<figure class="desenho"><svg viewBox="0 0 620 360" role="img" aria-label="Valores ilustrativos: venda de 100 mais 10 de imposto." font-family="Outfit,Inter,sans-serif">
<defs><marker id="b4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<g fill="currentColor" font-size="13" text-anchor="middle">
<text x="20" y="26" text-anchor="start" font-size="16" font-weight="700">Hoje</text>
<rect x="20" y="40" width="110" height="46" rx="8" opacity=".2"/><text x="75" y="68" font-weight="700">Cliente</text>
<line x1="132" y1="63" x2="236" y2="63" stroke="currentColor" stroke-width="3" marker-end="url(#b4)"/><text x="184" y="54">paga 110</text>
<rect x="240" y="40" width="130" height="46" rx="8" opacity=".2"/><text x="305" y="60" font-weight="700">Empresa</text><text x="305" y="77" font-size="11">fica com 110</text>
<path d="M372 63 C420 63 440 63 470 63" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" fill="none" marker-end="url(#b4)"/><text x="420" y="54" font-size="11">paga dias depois</text>
<rect x="474" y="40" width="120" height="46" rx="8" opacity=".2"/><text x="534" y="68" font-weight="700">Governo: 10</text>
<line x1="20" y1="118" x2="600" y2="118" stroke="currentColor" stroke-dasharray="4 5" opacity=".5"/>
<text x="20" y="150" text-anchor="start" font-size="16" font-weight="700">Com split payment</text>
<rect x="20" y="200" width="110" height="50" rx="8" opacity=".2"/><text x="75" y="230" font-weight="700">Cliente</text>
<line x1="132" y1="225" x2="226" y2="225" stroke="currentColor" stroke-width="3" marker-end="url(#b4)"/><text x="179" y="216">paga 110</text>
<rect x="230" y="186" width="150" height="78" rx="10" fill="#ff7a1a"/><text x="305" y="214" font-weight="700" fill="#10223a">Banco/maquininha</text><text x="305" y="234" font-size="12" fill="#10223a">Pix · boleto · cartão</text><text x="305" y="252" font-size="12" fill="#10223a">separa ao pagar</text>
<path d="M382 206 C430 190 440 176 470 176" stroke="currentColor" stroke-width="3" fill="none" marker-end="url(#b4)"/><text x="430" y="172">100</text>
<path d="M382 246 C430 262 440 276 470 276" stroke="currentColor" stroke-width="3" fill="none" marker-end="url(#b4)"/><text x="430" y="290">10</text>
<rect x="474" y="152" width="120" height="46" rx="8" opacity=".2"/><text x="534" y="180" font-weight="700">Empresa: 100</text>
<rect x="474" y="254" width="120" height="46" rx="8" opacity=".2"/><text x="534" y="276" font-weight="700">Governo: 10</text><text x="534" y="292" font-size="11">sem passar pela loja</text>
<text x="310" y="340" font-size="13">A empresa nunca "segura" o imposto: ele sai do caminho antes</text>
</g>
</svg><figcaption>Valores ilustrativos: venda de 100 mais 10 de imposto.</figcaption></figure>

### Como funciona

1. O cliente paga R$ 110 por Pix, boleto ou cartão.
2. A empresa de pagamento separa R$ 10 de imposto.
3. A loja recebe R$ 100 e o imposto segue para o governo.

O objetivo é reduzir sonegação e dar segurança a quem compra e vai usar o crédito.

```pratica
tipo: conta
id: separar
titulo: Separe o pagamento
var: v = 200..3000 passo 50
pedido: Uma venda de R$ {v} mais 10% de imposto por fora foi paga por Pix, com split payment. Valores ilustrativos.
dica: O cliente paga preço mais imposto. A loja recebe só o preço.
pergunta: O cliente paga | v*1.1 | Cliente: {v} + {v*0.1} = R$ {v*1.1}
pergunta: Vai para o governo | v*0.1 | Governo: 10% de {v} = R$ {v*0.1}
pergunta: Cai na conta da loja | v | Loja: R$ {v}
```

```pratica
tipo: criar
id: cade-o-dinheiro
titulo: "Cadê os R$ 10?"
pedido: Um cliente pagou R$ 110 por Pix, e caíram R$ 100 na conta da loja. A dona achou que o banco cobrou tarifa. Responda em até duas frases.
campo: Minha resposta | Simples e com os números
modelo: O banco não cobrou tarifa: os R$ 10 eram o imposto da venda e já foram para o governo. A sua parte, R$ 100, está completa.
confira: Expliquei para onde foram os R$ 10
confira: Uma pessoa sem contato com impostos entende
```

### Dois modelos

| Modelo | Como calcula | Consequência |
| --- | --- | --- |
| Padrão | Liga o pagamento à nota | Usa o imposto daquela venda |
| Simplificado | Percentual fixo | O valor separado não gera crédito para quem compra (LC 214, art. 33, § 7º) |

```questao
O que o modelo padrão exige de um sistema?
A) Aplicar um percentual fixo em toda venda
*B) Ligar cada pagamento à sua nota fiscal
C) Calcular o imposto só no fim do mês
> Sem esse vínculo, não dá para saber qual imposto pertence àquele pagamento.
```

### Onde estamos

Os testes de integração começaram em 15/10/2026. Até 21/12/2026 **não havia data de obrigatoriedade**, e a implantação será gradual.

### O cuidado no financeiro

A conta era de R$ 110 e entraram R$ 100 no banco. Os R$ 10 não são desconto, tarifa nem dívida: são imposto já recolhido. Se o sistema tratar errado, o cliente aparece como devedor.

```questao
A conta era de R$ 110 e o banco depositou R$ 100, com R$ 10 separados de imposto. Como fica a conta do cliente?
A) Em aberto, com R$ 10 ainda a receber do cliente
B) Quitada, com R$ 10 registrados como desconto dado
*C) Quitada, com R$ 10 registrados como imposto recolhido
> O cliente pagou tudo. A diferença foi para o governo.
```

### Agora é com você

```pratica
tipo: criar
id: criterio-baixa
titulo: Prove que o cliente não ficou devendo
pedido: Escreva um critério de aceite para a baixa de uma conta paga com split payment. Use números seus.
campo: Dado | O valor da conta e do imposto
campo: Quando | O que chega do banco
campo: Então | Como fica a conta e onde aparece o imposto
modelo: Uma conta de R$ 220, sendo R$ 200 de venda e R$ 20 de imposto.
modelo: O banco informa R$ 200 depositados e R$ 20 separados de imposto.
modelo: A conta fica quitada, com R$ 200 no caixa e R$ 20 em "imposto recolhido no pagamento". O cliente não aparece como devedor.
confira: Os valores somam o total da conta
confira: O imposto não foi tratado como desconto nem como dívida
```

### Em dupla

Sem data oficial, vocês colocariam o split payment para ser desenvolvido agora? Escrevam uma frase com a decisão e outra com o que mudaria essa decisão.

<details><summary>Ver uma resposta possível</summary>

"Ainda não vamos desenvolver, mas vamos mapear onde o sistema liga nota e pagamento." "Começamos quando sair o ato oficial com a data e o formato da integração."

</details>
