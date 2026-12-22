**Uma métrica só é útil se muda uma decisão.** Visitas e cadastros fazem bem ao ego, mas o que mostra se o produto funciona é quantas pessoas voltam e quantas pagam.

### Métricas de vaidade e métricas de decisão

| Vaidade | Por que engana | Troque por |
| --- | --- | --- |
| Total de cadastros | Só cresce, mesmo se ninguém usa | Usuários ativos na semana |
| Visualizações de página | Uma pessoa perdida gera muitas | Pessoas que completaram a primeira sessão de estudo |
| Seguidores | Não estudam nem pagam | Visitantes que viraram usuários |

```pratica
tipo: criar
id: trocar-vaidade
titulo: Troque o número que engana
pedido: Um aplicativo de receitas comemora 10 mil downloads. Escreva um número que mostre se ele é útil de verdade.
campo: O número novo | Quem fez o quê, em quanto tempo
modelo: Quantas pessoas cozinharam pelo menos uma receita nesta semana.
confira: O número fala de uso, não de visita
confira: Ele pode diminuir se o produto piorar
```

### O funil AARRR

Dave McClure organizou as métricas de uma startup em cinco etapas, apelidadas de "métricas pirata" pela sigla:

| Etapa | Pergunta | Exemplo num site de estudos |
| --- | --- | --- |
| Aquisição | As pessoas chegam? | Visitas vindas de um vídeo ou indicação |
| Ativação | Tiveram uma boa primeira experiência? | Responderam o primeiro teste rápido e revisaram cartões no primeiro dia |
| Retenção | Voltam? | Estudaram de novo na semana seguinte |
| Indicação | Chamam outras pessoas? | Convidaram um colega |
| Receita | Pagam? | Assinaram o plano completo |

Trabalhe na etapa mais fraca. Não adianta trazer mais gente (aquisição) se quase ninguém volta (retenção): é encher um balde furado.

### Retenção e coortes

**Coorte** é um grupo de pessoas que começou no mesmo período. Em vez de olhar "usuários ativos hoje", você acompanha cada grupo separadamente: dos que entraram na semana 1, quantos voltaram na semana 2, 3, 4?

<figure class="desenho compacto"><svg viewBox="0 0 340 260" role="img" aria-label="Gráfico de quantas pessoas voltam a cada semana. As duas linhas começam em 100 por cento e caem. Uma fica reta: um grupo fiel ficou. A outra segue até quase zero.">
<g fill="currentColor" font-size="14">
<path d="M56.0 45.0L63.5 69.4L71.0 88.7L78.5 103.9L86.0 115.8L93.5 125.3L101.0 132.7L108.5 138.6L116.0 143.2L123.5 146.9L131.0 149.8L138.5 152.0L146.0 153.8L153.5 155.2L161.0 156.3L168.5 157.2L176.0 157.9L183.5 158.5L191.0 158.9L198.5 159.2L206.0 159.5L213.5 159.7L221.0 159.9L228.5 160.0L236.0 160.1L243.5 160.2L251.0 160.3L258.5 160.3L266.0 160.4L273.5 160.4L281.0 160.4L288.5 160.4L296.0 160.4L296 210L56 210Z" fill="#1f63c4" opacity="0.2"/>
<path d="M56 36V210H310" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M56.0 45.0L63.5 68.7L71.0 89.0L78.5 106.4L86.0 121.2L93.5 134.0L101.0 144.9L108.5 154.2L116.0 162.3L123.5 169.1L131.0 175.0L138.5 180.0L146.0 184.3L153.5 188.0L161.0 191.2L168.5 193.9L176.0 196.2L183.5 198.2L191.0 199.9L198.5 201.3L206.0 202.6L213.5 203.6L221.0 204.5L228.5 205.3L236.0 206.0L243.5 206.6L251.0 207.1L258.5 207.5L266.0 207.8L273.5 208.2L281.0 208.4L288.5 208.6L296.0 208.8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 6"/>
<path d="M56.0 45.0L63.5 69.4L71.0 88.7L78.5 103.9L86.0 115.8L93.5 125.3L101.0 132.7L108.5 138.6L116.0 143.2L123.5 146.9L131.0 149.8L138.5 152.0L146.0 153.8L153.5 155.2L161.0 156.3L168.5 157.2L176.0 157.9L183.5 158.5L191.0 158.9L198.5 159.2L206.0 159.5L213.5 159.7L221.0 159.9L228.5 160.0L236.0 160.1L243.5 160.2L251.0 160.3L258.5 160.3L266.0 160.4L273.5 160.4L281.0 160.4L288.5 160.4L296.0 160.4" fill="none" stroke="#e8590c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<text x="48" y="50" text-anchor="end">100%</text>
<text x="48" y="215" text-anchor="end">0%</text>
<text x="56" y="22" font-weight="700">Quem voltou (exemplo)</text>
<text x="176" y="142" font-size="13" font-weight="700">Fica reta: grupo fiel</text>
<text x="190" y="186" font-size="13">Some: ninguém fica</text>
<text x="56" y="232" text-anchor="middle">início</text>
<text x="176" y="232" text-anchor="middle">semana 4</text>
<text x="292" y="232" text-anchor="middle">semana 8</text>
</g></svg><figcaption>Cair é normal. O bom sinal é a linha ficar reta.</figcaption></figure>

- **D1, D7 e D30:** a porcentagem que voltou 1, 7 e 30 dias depois do primeiro uso.
- **Curva de retenção:** sempre cai no começo. O que importa é ela **achatar** em algum ponto, sinal de que um grupo fiel ficou.
- **Churn:** a porcentagem de assinantes que cancela em um período. Se 10% cancelam no mês, 90% ficaram: os dois sempre somam 100%.

```questao
Veja a retenção nas semanas 1, 2, 4 e 8. App A: 60%, 40%, 22% e 9%. App B: 45%, 30%, 25% e 25%. Qual tem o melhor sinal?
A) App A, porque começou mais alto
*B) App B, porque a curva parou de cair
C) Os dois são iguais, porque toda curva cai no começo
D) Nenhum, porque o App B perdeu 75% das pessoas
> Toda curva cai no início. A de B parou em 25%: ficou um grupo de pessoas para quem o produto tem valor. A de A continua caindo.
```

```pratica
tipo: conta
id: coorte
titulo: Quantos ficaram?
var: a = 20..35 passo 5
var: b = 8..18 passo 2
unidade: %
pedido: Na semana 1, 50 pessoas começaram a usar um app. Na semana 2, {a} delas voltaram. Na semana 4, {b} voltaram.
dica: Divida quem voltou por quem começou e multiplique por 100. O grupo do começo é sempre o mesmo: 50.
pergunta: Retenção na semana 2 | a*2 | {a} ÷ 50 × 100 = {a*2}%
pergunta: Retenção na semana 4 | b*2 | {b} ÷ 50 × 100 = {b*2}%. A base continua 50, não {a}.
```

### Economia da assinatura

| Sigla | O que é | Conta simplificada |
| --- | --- | --- |
| MRR | Receita recorrente mensal | Assinantes × preço mensal |
| Churn | Taxa de cancelamento mensal | Cancelados no mês ÷ assinantes no início do mês |
| LTV | Quanto um cliente paga, no total, enquanto fica (sem descontar custos) | Preço mensal ÷ churn mensal |
| CAC | Custo para conquistar um cliente pagante | Gasto com marketing ÷ novos clientes |

Exemplo: assinatura de R$ 15 por mês com churn de 10% ao mês. O cliente fica, em média, 1 ÷ 0,10 = 10 meses, e o LTV é R$ 150. Se cada cliente custa R$ 30 em anúncios, a relação LTV/CAC é 5.

Uma referência muito citada, que varia por setor, é manter **LTV/CAC de pelo menos 3**. Abaixo disso, pode sobrar pouco para pagar os outros custos. Muito acima pode indicar que você está investindo pouco em crescer.

```questao
Um app cobra R$ 20 por mês e tem churn mensal de 5%. Pela conta simplificada, o LTV é
A) R$ 100
B) R$ 200
*C) R$ 400
D) R$ 20
> O cliente fica em média 1 ÷ 0,05 = 20 meses. LTV = R$ 20 × 20 = R$ 400.
```

```pratica
tipo: conta
id: assinatura
titulo: A assinatura se paga?
var: p = 10..40 passo 5
var: c = 20..60 passo 10
pedido: Um app cobra R$ {p} por mês e tem churn de 10% ao mês. Cada cliente novo custa R$ {c} em anúncios.
dica: Com 10% de churn, o cliente fica em média 1 ÷ 0,10 = 10 meses.
pergunta: LTV | p*10 | LTV: {p} × 10 meses = R$ {p*10}
pergunta: Sobra depois do CAC | p*10-c | Sobra: {p*10} − {c} = R$ {p*10-c}
```

### Métrica norte

A métrica norte (*North Star metric*) é o número que melhor representa o valor entregue ao usuário. Ela orienta o time inteiro. Para um site de estudos, um bom candidato é **minutos de estudo ativo por semana** ou **dias com a meta cumprida por usuário**. Receita é consequência, não métrica norte.

### Agora é com você

```pratica
tipo: classificar
id: funil
titulo: Em que etapa está o vazamento?
pedido: Descubra a etapa do funil em cada caso.
grupos: Aquisição | Ativação | Retenção | Receita
item: Muita gente entra e sai sem responder nenhuma questão | Ativação | A primeira experiência não mostrou valor.
item: Quem usa gosta, mas só chegam 3 pessoas por semana | Aquisição | Falta gente chegando.
item: Todos usam no primeiro dia e somem na semana seguinte | Retenção | As pessoas não voltam.
item: Usam todo dia, mas ninguém assina | Receita | O valor existe, mas a cobrança não convenceu.
```

```pratica
tipo: criar
id: metricas
titulo: Os três números do seu produto
pedido: Defina os números que você olharia toda semana.
campo: Usuário ativado é quem | O que a pessoa fez no primeiro dia?
campo: Minha métrica norte | O número que mostra valor entregue
campo: Se a métrica norte cair, eu | A decisão que esse número muda
campo: Quantos voltam | De cada 10 pessoas, quantas quero ver de novo em 7 dias?
modelo: Respondeu 3 questões e criou 1 texto no primeiro dia.
modelo: Dias de estudo por pessoa, por semana.
modelo: Antes de criar função nova, converso com 3 pessoas que pararam.
modelo: 4 de cada 10 pessoas voltam 7 dias depois do primeiro uso.
confira: Os números dependem do que a pessoa faz, não só de visitas
confira: Sei o que faço se a métrica norte cair
```

### Em dupla

Diga um número do seu produto, real ou inventado, como "tivemos 500 cadastros". O colega pergunta: "e que decisão isso muda?". Se não houver resposta, troquem a métrica.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.

### Se quiser ir além

1. Anote numa planilha, por pessoa, os dias em que ela usou o produto ou o protótipo.
2. Ao fim de 4 semanas, desenhe a curva de retenção.
