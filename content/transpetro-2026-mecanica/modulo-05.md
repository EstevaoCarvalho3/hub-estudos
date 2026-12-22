A corrente da bicicleta, a correia do carro e o rolamento do ventilador são elementos de máquinas.

Cobre o item 8 do edital. Em 2023 não teve questão isolada, mas nas provas de 2011 e 2018 foi o tema com mais citações: rolamentos, engrenagens e correias.

### Eixos, árvores e uniões

- **Eixo** apenas suporta elementos (pode nem girar); **árvore** transmite torque.
- **Chavetas** transmitem torque entre árvore e cubo: paralela (a mais comum), meia-lua (Woodruff) e inclinada. Estrias substituem chavetas em cargas maiores.
- **Acoplamentos rígidos** exigem alinhamento perfeito; **flexíveis** (de garras com elastômero, de engrenagens, de grade) toleram pequenos desalinhamentos e amortecem choques.
- O alinhamento entre motor e máquina é feito com relógio comparador ou laser. Desalinhamento é uma das principais causas de falha de rolamentos e selos.

```pratica
tipo: classificar
id: unir
titulo: Qual peça resolve?
pedido: Escolha o elemento certo para cada necessidade.
grupos: Chaveta | Acoplamento flexível | Eixo
item: Fazer a polia girar junto com a árvore | Chaveta | Ela transmite o torque entre a árvore e o cubo.
item: Ligar motor e bomba com um pequeno desalinhamento | Acoplamento flexível | Ele tolera o desvio e amortece choques.
item: Só apoiar uma roda, sem transmitir torque | Eixo | Quem transmite torque se chama árvore.
```

### Mancais e rolamentos

**Mancal** é o apoio onde o eixo gira. **Rolamento** é um mancal com esferas ou rolos dentro.

- **Carga radial:** empurra o eixo de lado. É o peso da bicicleta sobre a roda.
- **Carga axial:** empurra ao longo do eixo. É o seu peso sobre um banco giratório.

| Tipo | Carga | Uso típico |
| --- | --- | --- |
| Rígido de esferas | Radial e axial moderada | Motores elétricos, uso geral |
| Rolos cilíndricos | Radial alta, quase nenhuma axial | Redutores, cargas pesadas |
| Rolos cônicos | Radial e axial combinadas | Cubos de roda; montados aos pares |
| Autocompensador (esferas ou rolos) | Radial; aceita desalinhamento | Eixos longos, mancais bipartidos |
| Axial de esferas | Só axial | Mesas giratórias |
| Agulhas | Radial em pouco espaço | Juntas e articulações |

Mancais de deslizamento (buchas) suportam choques e trabalham bem com lubrificação hidrodinâmica, mas têm atrito de partida maior.

**Designação básica:** nos dois últimos dígitos, de 04 em diante, o diâmetro do furo é o número vezes 5. Assim, o 6205 tem furo de 25 mm, e o 6310, de 50 mm. Os códigos 00, 01, 02 e 03 correspondem a 10, 12, 15 e 17 mm.

**Montagem:** o anel que gira em relação à carga leva ajuste com interferência. Aqueça o rolamento com aquecedor indutivo ou banho de óleo até cerca de 110 °C; nunca com maçarico. Nunca transmita a força de montagem pelas esferas.

```questao
Qual é o diâmetro do furo de um rolamento 6208?
A) 80 mm
*B) 40 mm
C) 8 mm
D) 62 mm
E) 20 mm
> A partir do código 04, o furo é o número multiplicado por 5: 08 × 5 = 40 mm.
```

```pratica
tipo: classificar
id: rolamentos
titulo: Que rolamento usar?
pedido: Escolha pela carga.
grupos: Rígido de esferas | Rolos cônicos | Autocompensador | Axial de esferas
item: Motor elétrico comum, com carga radial e um pouco de axial | Rígido de esferas | É o de uso geral.
item: Cubo de roda, com carga radial e axial combinadas | Rolos cônicos | São montados aos pares.
item: Eixo longo que pode ficar desalinhado | Autocompensador | Aceita desalinhamento.
item: Mesa giratória, só com carga axial | Axial de esferas | Não serve para carga radial.
```

### Polias e correias

```latex
i = \frac{n_1}{n_2} = \frac{d_2}{d_1}
```

**i** é a relação de transmissão, **n** a rotação e **d** o diâmetro. O número 1 é a polia do motor e o 2, a da máquina.

| Correia | Destaque |
| --- | --- |
| Plana | Altas velocidades, pode escorregar |
| Em V (trapezoidal) | A mais comum; o atrito vem do encaixe nas laterais do canal |
| Sincronizada (dentada) | Sem escorregamento; mantém o sincronismo |
| Poli-V | Várias nervuras; compacta |

Correia em V não deve tocar o fundo do canal. Em conjuntos com várias correias, troque todas juntas.

```pratica
tipo: criar
id: escolher-correia
titulo: Escolha a correia
pedido: Uma máquina tem dois eixos que precisam girar sempre no mesmo ritmo. Escolha a correia e convença o dono da oficina.
campo: Minha escolha | Qual e por quê
modelo: Correia sincronizada: os dentes não deixam escorregar, então os dois eixos mantêm o ritmo.
confira: O motivo fala de escorregamento
```

### Engrenagens

```latex
m = \frac{d_p}{z} \qquad p = \pi\,m \qquad d_e = m\,(z + 2) \qquad i = \frac{z_2}{z_1} = \frac{n_1}{n_2}
```

**m** é o módulo, que dá o tamanho do dente. **z** é o número de dentes, **d_p** o diâmetro primitivo, **d_e** o externo e **p** o passo, a distância entre dentes. O número 1 é a engrenagem que move e o 2, a movida.

| Tipo | Eixos | Destaque |
| --- | --- | --- |
| Cilíndrica de dentes retos | Paralelos | Simples; ruidosa em alta rotação |
| Cilíndrica helicoidal | Paralelos | Silenciosa; gera força axial |
| Cônica | Concorrentes, em geral a 90° | Muda a direção do movimento |
| Coroa e sem-fim | Reversos (não se cruzam) | Grande redução em um estágio; pode ser irreversível |
| Pinhão e cremalheira | — | Converte rotação em translação |

Para engrenar, duas engrenagens precisam ter o **mesmo módulo** e o mesmo ângulo de pressão (em geral 20°). Engrenagens são fabricadas por fresamento (fresa módulo ou caracol), por entalhe (shaping) e, para precisão, por retificação.

```questao
Um pinhão de 20 dentes gira a 1.500 rpm e aciona uma coroa de 60 dentes. A rotação da coroa é de
*A) 500 rpm
B) 300 rpm
C) 1.500 rpm
D) 4.500 rpm
E) 750 rpm
> n₂ = n₁ × z₁/z₂ = 1.500 × 20/60 = 500 rpm. A coroa maior gira mais devagar e com mais torque.
```

```pratica
tipo: conta
id: relacao
unidade: rpm
titulo: Quanto gira a coroa?
var: z = 15..30 passo 5
var: k = 2..5
var: n = 600..1800 passo 300
pedido: Um pinhão de {z} dentes gira a {n} rpm e aciona uma coroa de {z*k} dentes.
dica: Relação é dentes da coroa ÷ dentes do pinhão. A maior gira mais devagar.
pergunta: Relação de transmissão | k | {z*k} ÷ {z} = {k} | para 1
pergunta: Rotação da coroa | n/k | {n} ÷ {k} = {n/k} rpm
```

### Correntes, parafusos e travas

- Corrente de rolos: transmite grandes cargas sem escorregar; exige lubrificação e tensão correta.
- Rosca métrica: M12 × 1,75 indica diâmetro nominal de 12 mm e passo de 1,75 mm. Sem o passo, é rosca grossa.
- Travamento: arruela de pressão, porca autotravante, contraporca, trava química, contrapino.

### Armadilhas de prova

- Na transmissão, a polia ou engrenagem **maior** gira mais devagar.
- Rolo cônico aceita carga axial; rolo cilíndrico comum, praticamente não.
- Mancal autocompensador compensa desalinhamento, mas não corrige a causa.
- Engrenagem helicoidal é mais silenciosa, mas exige mancal para a carga axial.

### Agora é com você

```pratica
tipo: criar
id: transmissao
titulo: Projete uma transmissão
pedido: Um motor gira a 1.800 rpm e a máquina precisa de 600 rpm. Escolha como transmitir.
campo: O tipo e o motivo | Correia, corrente ou engrenagem?
campo: As medidas | Dentes ou diâmetros
campo: A conferência | Faça a conta
modelo: Correia em V, porque é a mais comum e a máquina não precisa de sincronismo exato.
modelo: Polia motora de 100 mm e movida de 300 mm.
modelo: 1.800 × 100 ÷ 300 = 600 rpm.
confira: A polia ou engrenagem maior está na máquina
confira: A conta fecha em 600 rpm
```

### Em dupla

Desenhe duas polias de tamanhos diferentes, ligadas por uma correia. O colega diz qual gira mais devagar e por quê. Confiram com a fórmula da aula.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
