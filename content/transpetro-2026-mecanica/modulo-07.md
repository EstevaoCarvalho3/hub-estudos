Sem o óleo certo, um motor pode travar em minutos.

Cobre o item 10 do edital. Em 2023 caíram 2 questões, ambas de classificação: categoria API de óleo diesel e lubrificante AGMA para engrenagens. Lubrificação aparece em todas as provas de Mecânica da Transpetro.

### Funções e regimes

Lubrificar reduz atrito e desgaste, retira calor, limpa, protege contra corrosão e ajuda a vedar.

| Regime | O que acontece |
| --- | --- |
| Limite | Película muito fina; as rugosidades se tocam. Típico na partida e em baixa rotação |
| Misto | Parte da carga na película, parte no contato |
| Hidrodinâmico | Película completa separa as superfícies. Mancais de deslizamento em regime |
| Elasto-hidrodinâmico | Película finíssima sob pressão altíssima. Rolamentos e dentes de engrenagens |

```pratica
tipo: classificar
id: regimes
titulo: Qual regime de lubrificação?
pedido: Imagine o óleo entre as peças. A película é fina, some ou separa tudo?
grupos: Limite | Hidrodinâmico | Elasto-hidrodinâmico
item: Motor parado há dias, no primeiro giro da partida | Limite | A película ainda não se formou, e as rugosidades se tocam.
item: Eixo girando em velocidade normal em um mancal de deslizamento | Hidrodinâmico | O giro forma uma película completa, que separa as superfícies.
item: Esferas de um rolamento carregado | Elasto-hidrodinâmico | O contato é pequeno, e a pressão fica altíssima.
item: Dentes de duas engrenagens se empurrando | Elasto-hidrodinâmico | O contato é uma linha fina, com pressão muito alta.
```

### Viscosidade e classificações

A viscosidade é a propriedade mais importante de um óleo. O **índice de viscosidade (IV)** mostra quanto ela varia com a temperatura: quanto maior o IV, menor a variação.

| Classificação | Para quê | Como ler |
| --- | --- | --- |
| ISO VG | Óleos industriais | Viscosidade cinemática média a 40 °C, em cSt. ISO VG 68 fica entre 61,2 e 74,8 cSt |
| SAE J300 | Óleos de motor | 15W-40: o número com W vale para o frio (winter); o segundo, a 100 °C |
| SAE J306 | Óleos de engrenagens automotivas | 75W-90, 80W-90 |
| API | Desempenho de óleos de motor | S para motores a gasolina (spark); C para diesel (compression). A segunda letra cresce com a geração, como SN, SP, CJ-4 e CK-4 |
| AGMA | Engrenagens industriais | Graus numéricos com sufixos: EP (extrema pressão), S (sintético), Comp (composto) |
| NLGI | Graxas | Consistência de 000 (fluida) a 6 (dura). A NLGI 2 é a mais usada |

A API CJ-4 foi criada para os diesel com normas de emissão de 2007, com baixo teor de enxofre, fósforo e cinzas. A CK-4 a sucedeu em 2016. A próxima, [CL-4](https://www.motor.com/2026/04/api-cl-4-fb-4-diesel-oil-specs-released/), começa a ser licenciada em janeiro de 2027.

```questao
Um óleo industrial ISO VG 220 tem, a 40 °C, viscosidade cinemática média de
A) 22 cSt
*B) 220 cSt
C) 220 cP a 100 °C
D) 2.200 cSt
E) 220 SUS
> O número ISO VG é a viscosidade cinemática média em centistokes a 40 °C.
```

```pratica
tipo: criar
id: ler-rotulo
titulo: Leia o rótulo para um amigo
pedido: No frasco está escrito "SAE 5W-30". Explique o que os dois números dizem.
campo: Minha explicação | Um número de cada vez
modelo: 5W é o comportamento no frio: quanto menor, mais fácil o óleo circula na partida. 30 é a viscosidade a quente, a 100 °C.
confira: Falei do frio e do quente
confira: Não disse que o número é a temperatura
```

### Aditivos

| Aditivo | Função |
| --- | --- |
| Antioxidante | Retarda a oxidação e o envelhecimento do óleo |
| Antidesgaste | Forma película protetora em cargas moderadas |
| Extrema pressão (EP) | À base de enxofre e fósforo; reage com o metal sob carga alta, como em engrenagens |
| Detergente e dispersante | Mantém a sujeira em suspensão, típico de óleo de motor |
| Antiespumante | Quebra bolhas |
| Abaixador do ponto de fluidez | Mantém o óleo fluido no frio |
| Melhorador de IV | Reduz a variação da viscosidade com a temperatura |

```pratica
tipo: classificar
id: aditivos
titulo: Que aditivo resolve?
pedido: Escolha o aditivo para cada problema.
grupos: Extrema pressão | Antioxidante | Antiespumante | Detergente e dispersante
item: Engrenagens com carga alta e choques | Extrema pressão | Reage com o metal sob carga.
item: O óleo envelhece rápido no calor | Antioxidante | Retarda a oxidação.
item: Bolhas se formam no reservatório | Antiespumante | Ajuda a quebrar as bolhas.
item: A sujeira do motor precisa ficar em suspensão | Detergente e dispersante | Evita depósitos até a troca.
```

### Graxas

Graxa é óleo base mais espessante, geralmente um sabão de lítio, cálcio, sódio ou um complexo. Use graxa onde o óleo escorreria, onde é preciso vedar contra contaminação ou onde a relubrificação é rara. O **ponto de gota** indica a temperatura em que a graxa começa a escorrer. Não misture graxas com espessantes incompatíveis.

Excesso de graxa em rolamento aquece: em geral, preencha de 30% a 50% do espaço livre.

```questao
Para relubrificar um mancal de rolamento em local úmido e sujeito a respingos, a escolha mais adequada é
A) grafite seco aplicado em pó
B) óleo de motor SAE 5W-30
*C) graxa, que adere e ajuda a vedar contra contaminação
D) nenhuma lubrificação, para não acumular água
E) óleo de baixa viscosidade aplicado por gotejamento
> Graxa permanece no lugar e forma barreira contra água e sujeira, o que o óleo não faz em mancais sem carcaça estanque.
```

```pratica
tipo: classificar
id: siglas
titulo: Que classificação é esta?
pedido: Descubra de onde vem cada código.
grupos: ISO VG | SAE | API | NLGI
item: 68, medido a 40 °C, em óleo industrial | ISO VG | É a viscosidade média em cSt.
item: 15W-40 em óleo de motor | SAE | W vale para o frio.
item: CK-4 em óleo para motor diesel | API | C indica diesel.
item: Consistência 2 em graxa | NLGI | A escala vai de 000 a 6.
```

### Métodos e análise de óleo

Métodos: manual (almotolia, pincel), copo conta-gotas, banho, salpico, anel ou colar, névoa, circulação forçada e sistema centralizado.

A **análise de óleo** é ferramenta de manutenção preditiva: viscosidade, teor de água, acidez, contagem de partículas (código ISO 4406) e ferrografia, que identifica o tipo de desgaste pelas partículas metálicas.

Óleo lubrificante usado deve ser recolhido e destinado ao rerrefino, conforme a Resolução Conama nº 362/2005.

### Armadilhas de prova

- ISO VG se mede a 40 °C; o segundo número do SAE de motor, a 100 °C.
- No SAE, W é de *winter*, não de *weight*.
- API S é gasolina; API C é diesel.
- Aditivo EP é para cargas altas e choques; não é o mesmo que antidesgaste.

### Agora é com você

```pratica
tipo: criar
id: plano
titulo: Crie um plano de lubrificação
pedido: Escolha uma máquina simples, real ou imaginada, e monte o plano no papel. Não lubrifique máquina ligada: ela precisa estar parada e bloqueada.
campo: Ponto e lubrificante | Óleo ou graxa? Por quê?
campo: Método e frequência | Como e quando?
campo: Sinal de problema | O que observar?
modelo: Mancal de rolamento externo: graxa NLGI 2, porque ajuda a vedar contra umidade.
modelo: Bomba de graxa manual, no intervalo do manual do fabricante.
modelo: Aquecimento depois de engraxar pode ser excesso de graxa.
confira: Expliquei óleo ou graxa
confira: O intervalo vem do fabricante, não do chute
```

### Em dupla

Diga um rótulo, como SAE 5W-30 ou ISO VG 46. O colega explica cada parte sem olhar. Quem errar cria a próxima pergunta.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
