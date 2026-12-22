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

- **D1, D7 e D30:** a porcentagem que voltou 1, 7 e 30 dias depois do primeiro uso.
- **Curva de retenção:** sempre cai no começo. O que importa é ela **achatar** em algum ponto, sinal de que um grupo fiel ficou.
- **Churn:** a porcentagem de assinantes que cancela em um período. Se 10% cancelam no mês, 90% ficaram: os dois sempre somam 100%.

```questao
Uma curva de retenção cai nas primeiras semanas e depois fica estável em 25%. Isso indica que
A) o produto fracassou, porque 75% saíram
*B) há um grupo fiel que continua usando, o que é um bom sinal
C) é preciso investir mais em anúncios imediatamente
D) a métrica está errada, porque retenção nunca cai
> Toda curva cai no início. Achatar significa que existe um núcleo de pessoas para quem o produto tem valor.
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
