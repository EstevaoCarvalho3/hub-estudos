**O Simples Nacional é um regime para empresas menores: elas pagam vários impostos em uma guia só, o DAS.** Ele continua. A novidade é uma escolha: manter CBS e IBS dentro do DAS ou pagar os dois por fora, como no regime normal.

<figure class="desenho"><svg viewBox="0 0 620 340" role="img" aria-label="Nos dois caminhos, os outros tributos continuam no DAS." font-family="Outfit,Inter,sans-serif">
<g fill="currentColor" font-size="13">
<path d="M290 330 L330 330 L330 200 L470 70 L440 50 L310 170 L180 50 L150 70 L290 200 Z" opacity=".16"/>
<rect x="250" y="250" width="120" height="44" rx="8" fill="#ff7a1a"/><text x="310" y="270" text-anchor="middle" font-weight="700" fill="#10223a">Empresa do</text><text x="310" y="286" text-anchor="middle" font-weight="700" fill="#10223a">Simples</text>
<rect x="20" y="20" width="230" height="150" rx="10" opacity=".14"/>
<text x="34" y="46" font-weight="700" font-size="15">Fica dentro</text>
<text x="34" y="72">IBS/CBS dentro do DAS</text><text x="34" y="92">não toma crédito nas compras</text><text x="34" y="112">cliente toma crédito só do</text><text x="34" y="130">valor pago no DAS</text><text x="34" y="154" font-size="12" font-weight="600">quem vende ao consumidor</text>
<rect x="370" y="20" width="230" height="150" rx="10" fill="#ff7a1a" opacity=".85"/>
<text x="384" y="46" font-weight="700" font-size="15" fill="#10223a">Recolhe por fora</text>
<text x="384" y="72" fill="#10223a">IBS/CBS como no regime normal</text><text x="384" y="92" fill="#10223a">destaca e toma crédito</text><text x="384" y="112" fill="#10223a">cliente empresa toma</text><text x="384" y="130" fill="#10223a">crédito cheio</text><text x="384" y="154" font-size="12" font-weight="600" fill="#10223a">quem vende a empresas</text>
<text x="310" y="228" text-anchor="middle" font-size="12">escolha semestral a partir de 2027</text>
</g>
</svg><figcaption>Nos dois caminhos, os outros tributos continuam no DAS.</figcaption></figure>

### Os dois caminhos

| | Dentro do DAS | Por fora |
| --- | --- | --- |
| Rotina | Mais simples | Mais controle |
| Crédito nas próprias compras | Não | Sim |
| Crédito para o cliente empresa | Só o valor pago no DAS | O imposto cheio destacado |
| Tende a servir para | Quem vende ao consumidor | Quem vende a empresas |

É uma tendência, não uma recomendação. Cada empresa precisa fazer a conta com o contador.

```questao
Por que uma empresa do Simples poderia escolher pagar CBS e IBS por fora?
A) Para vender mais barato a pessoas físicas do bairro
*B) Para dar mais crédito aos clientes que são empresas
C) Porque o Simples deixa de existir no ano de 2027
> O cliente empresa desconta o crédito. Quanto maior o crédito, mais atraente a compra.
```

```pratica
tipo: classificar
id: tendencia
titulo: Quem tem mais motivo para estudar a opção por fora?
pedido: Todas são empresas do Simples. É uma tendência para conversar com o contador, não uma recomendação.
grupos: Tende a ficar no DAS | Vale estudar por fora
item: Papelaria que vende para moradores do bairro | Tende a ficar no DAS | Pessoa física não usa o crédito.
item: Oficina que conserta caminhões de transportadoras | Vale estudar por fora | Os clientes são empresas e podem descontar o crédito.
item: Fábrica pequena que vende peças para indústrias | Vale estudar por fora | A indústria compara também o crédito que recebe.
item: Salão de beleza | Tende a ficar no DAS | Quase todos os clientes são pessoas físicas.
```

```pratica
tipo: criar
id: pergunta-contador
titulo: A pergunta para o contador
pedido: Invente uma empresa do Simples e diga para quem ela vende. Escreva a pergunta que ela deveria levar ao contador antes de escolher.
campo: A pergunta | Quem sou, para quem vendo e o que quero saber
modelo: Tenho uma oficina, e quase todos os meus clientes são transportadoras. Se eu pagar CBS e IBS por fora, quanto pago a mais e quanto de crédito eles ganham?
confira: Disse para quem a empresa vende
confira: A resposta pode vir com números
```

### Os prazos

- A escolha para janeiro a junho de 2027 terminou em **30/10/2026**. A cobrança de CBS e IBS, porém, só começa em 01/03/2027.
- O cancelamento dessa escolha terminou em **20/12/2026**.
- A próxima janela esperada é março de 2027, para o segundo semestre. Confirmem no ato oficial.

### Na nota

Preencher a nota e pagar o imposto têm prazos diferentes. As datas de cada tipo de nota estão no módulo 17.

### O que o sistema precisa guardar

A escolha vale por **semestre**. Então não pode ser um campo único no cadastro da empresa: precisa de histórico, com início e fim.

```questao
Uma empresa muda de opção em julho. Como o sistema decide a regra de cada nota?
A) Usa sempre a opção mais recente
B) Pergunta ao vendedor
*C) Usa a opção que valia na data da nota
> Notas de junho e de julho seguem regras diferentes. Sem histórico, o sistema erra uma delas.
```

### Agora é com você

```pratica
tipo: criar
id: historico
titulo: Guarde a escolha do jeito certo
pedido: A empresa ficou no DAS no primeiro semestre de 2027 e foi para fora no segundo. Escreva o que o sistema guarda e um critério que prove que ele usa a opção certa.
campo: O que o sistema guarda | Que campos?
campo: Critério | Dado..., quando..., então...
modelo: A opção, a data de início, a data de fim e quem registrou. Uma linha por semestre.
modelo: Dado que a empresa estava no DAS até 30/06/2027 e por fora desde 01/07/2027, quando consulto uma nota de 15/06 e outra de 10/07, então a primeira usa a regra do DAS e a segunda usa a regra por fora.
confira: Guardei início e fim, não só a opção atual
confira: Meu critério tem uma data de cada lado da mudança
```

### Em dupla

Cada um inventa uma empresa do Simples e diz para quem ela vende. O outro responde se vale estudar a opção por fora, e por quê.
