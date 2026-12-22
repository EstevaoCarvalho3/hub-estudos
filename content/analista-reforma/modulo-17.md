**Cada item da nota ganha um bloco novo, que diz qual regra foi usada e quanto deu de CBS e IBS.**

### Três tipos de nota

- **NF-e:** venda de produto, geralmente entre empresas ou com entrega.
- **NFC-e:** venda no balcão para o consumidor.
- **NFS-e:** prestação de serviço.

```pratica
tipo: classificar
id: qual-nota
titulo: Que nota sai aqui?
pedido: Escolha o tipo de nota de cada situação.
grupos: NF-e | NFC-e | NFS-e
item: A loja vende 50 cadeiras para um hotel e entrega | NF-e | Venda de produto entre empresas, com entrega.
item: Um cliente compra um caderno no balcão | NFC-e | Venda ao consumidor, na hora.
item: A loja cobra pela montagem de um móvel | NFS-e | É prestação de serviço.
```

### Os dois códigos que mandam

| Código | O que diz | Exemplo |
| --- | --- | --- |
| CST, 3 dígitos | A situação geral | 000 tributado, 200 com redução |
| cClassTrib, 6 dígitos | A regra exata, com a redução | Começa pelos 3 dígitos do CST |

Não decore os nomes do desenho. Repare em três coisas: o **CST** diz a situação, o **cClassTrib** diz a regra exata, e as linhas de baixo trazem base, alíquotas e valores. NCM e CFOP são códigos que a nota já usava: um identifica o produto, e o outro, o tipo de operação.

<figure class="desenho"><svg viewBox="0 0 620 380" role="img" aria-label="Nomes simplificados. Confira o leiaute oficial antes de implementar." font-family="Outfit,Inter,sans-serif">
<g fill="currentColor" font-size="13">
<rect x="20" y="14" width="330" height="352" rx="10" opacity=".08"/><rect x="20" y="14" width="330" height="352" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="36" y="42" font-weight="700" font-size="15">NF-e · item 1</text>
<rect x="36" y="54" width="298" height="22" rx="4" opacity=".14"/><text x="44" y="70" font-size="12">NCM · CFOP · ICMS · PIS/Cofins (até fev/2027)</text>
<rect x="36" y="88" width="298" height="214" rx="8" fill="#ff7a1a" opacity=".2"/>
<rect x="36" y="88" width="298" height="214" rx="8" fill="none" stroke="#ff7a1a" stroke-width="3"/>
<text x="48" y="112" font-weight="700">grupo IBSCBS</text>
<g font-family="ui-monospace,Consolas,monospace" font-size="12">
<text x="48" y="138">CST ........... 200</text>
<text x="48" y="160">cClassTrib .... 200xxx</text>
<text x="48" y="182">vBC ........... 100,00</text>
<text x="48" y="204">pIBSUF ........ alíq. estado</text>
<text x="48" y="226">pIBSMun ....... alíq. município</text>
<text x="48" y="248">pCBS .......... alíq. CBS</text>
<text x="48" y="270">pRedAliq ...... 60%</text>
<text x="48" y="292">vIBS · vCBS ... valores</text>
</g>
<rect x="36" y="316" width="298" height="34" rx="6" opacity=".2"/><text x="48" y="338" font-weight="700">total: IBSCBSTot</text>
<g stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 3"><line x1="190" y1="134" x2="380" y2="80"/><line x1="230" y1="156" x2="380" y2="150"/><line x1="290" y1="226" x2="380" y2="226"/><line x1="230" y1="266" x2="380" y2="296"/></g>
<text x="386" y="76" font-weight="700">CST: a situação</text><text x="386" y="94" font-size="12">tributado, com redução,</text><text x="386" y="110" font-size="12">sem cobrança…</text>
<text x="386" y="146" font-weight="700">cClassTrib: a regra exata</text><text x="386" y="164" font-size="12">6 dígitos; começa pelo CST;</text><text x="386" y="180" font-size="12">diz qual artigo e qual redução</text>
<text x="386" y="222" font-weight="700">uma alíquota por governo</text><text x="386" y="240" font-size="12">estado + município (IBS)</text><text x="386" y="256" font-size="12">e União (CBS)</text>
<text x="386" y="292" font-weight="700">redução vem da classe</text><text x="386" y="310" font-size="12">não é digitada à mão</text>
</g>
</svg><figcaption>Nomes simplificados. Confira o leiaute oficial antes de implementar.</figcaption></figure>

O vendedor não digita o imposto. O sistema lê a classificação do produto, a data e o destino, e calcula.

```questao
Um item tem o cClassTrib 200999 (número inventado). O que dá para saber só olhando para ele?
A) A redução é de 99,9%
*B) O CST é 200, com redução
C) O imposto é de R$ 200
> Os 3 primeiros dígitos são o CST. O percentual exato está na tabela oficial, na linha desse código.
```

```pratica
tipo: criar
id: comparar-codigos
titulo: Explique com uma comparação
pedido: Um colega não entendeu a diferença entre CST e cClassTrib. Explique com algo do dia a dia.
campo: Minha comparação | É como...
modelo: É como um endereço: o CST é o bairro, e o cClassTrib é a rua com o número. O primeiro diz a região, e o segundo leva à regra exata.
confira: Um é geral e o outro é exato
confira: Meu colega entenderia sem abrir a tabela
```

### Quando passa a valer

| Nota | Campos novos exigidos a partir de |
| --- | --- |
| NF-e e NFC-e, regime normal | 03/08/2026 |
| NFS-e, serviços em geral, regime normal | 01/10/2026 |
| NFS-e, serviços em geral, Simples | 01/01/2027 |
| Parte das NFS-e, como locação e condomínio | 01/01/2027 |
| NF-e e NFC-e do Simples | 01/03/2027 |
| NFS-e de licenciamento de software e streaming | 01/03/2027 |

Fontes: [cronograma da Receita](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma), atualizado em 19/11/2026, e [Ato Conjunto nº 7/2026](https://normasinternet2.receita.fazenda.gov.br/api/consulta-externa/ato/154548/visao/original).

**Cobrar e informar são datas diferentes.** A decisão do STF de 21/12/2026 adiou o começo da cobrança para março. Até 22/12/2026, não achamos ato oficial mudando as datas desta tabela. Confira o cronograma antes de usar uma data no trabalho.

### Aceita não quer dizer certa

Até o fim de 2026, o ambiente nacional de NFS-e pode aceitar uma nota sem o bloco novo, mesmo quando ele é obrigatório. A Receita já trata essa falta como desconformidade. O sistema precisa validar antes de enviar.

```questao
O governo autorizou uma nota de serviço sem um campo obrigatório. O que o sistema deve fazer nas próximas?
A) Continuar igual, já que passou
*B) Validar o campo antes de enviar
C) Parar de emitir notas
> Autorização técnica e obrigação legal são coisas diferentes.
```

### Uma nota antiga precisa ter explicação

As tabelas oficiais mudam várias vezes por ano. Guarde na nota a classificação e a **versão da tabela** usada. Sem isso, ninguém explica daqui a dois anos por que o imposto saiu daquele jeito.

### Agora é com você

```pratica
tipo: criar
id: validar
titulo: A conferência antes de enviar
pedido: Escreva o que o sistema confere em cada item antes de enviar a nota e a mensagem quando algo falta.
campo: O que ele confere | Liste os dados
campo: Mensagem quando falta algo | Diga qual item e o que fazer
campo: O que fica guardado | Para explicar a nota daqui a dois anos
modelo: Data da operação, valor e descontos, classificação do produto, estado e município de destino e regime da empresa naquela data.
modelo: "Item 3, Cadeira: falta a classificação fiscal. Complete o cadastro do produto e tente de novo."
modelo: A classificação, a alíquota usada, a data e a versão da tabela.
confira: A lista tem data, destino e classificação
confira: A mensagem diz o item e o próximo passo
confira: Guardei a versão da tabela
```

### Em dupla

Um faz o papel do sistema e o outro, o do vendedor. O vendedor descreve uma venda e esconde um dado. O sistema descobre o que falta e diz a mensagem que apareceria na tela.
