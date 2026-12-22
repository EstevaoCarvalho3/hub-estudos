O desenho é o que faz a peça sair igual, mesmo feita por quem nunca falou com o projetista.

Cobre os itens 11 e 18 do edital. Em 2023 caíram 3 questões: tolerância de batimento, leitura de um desenho de conjunto com rugosidade e eixos da perspectiva isométrica.

### Projeções ortogonais

Projeção ortogonal é desenhar a peça vista de frente, de cima e de lado. O diedro é a regra que diz onde cada vista fica na folha.

No 1º diedro, imagine uma caixa deitada na folha, com a frente virada para você. Tombe a caixa para a direita: aparece o lado esquerdo. Volte e tombe para baixo: aparece a parte de cima. Por isso, a vista esquerda fica à direita, e a superior, embaixo.

| | 1º diedro | 3º diedro |
| --- | --- | --- |
| Onde se usa | Brasil (ABNT), Europa, ISO | Estados Unidos |
| Vista superior | Abaixo da vista frontal | Acima da vista frontal |
| Vista lateral esquerda | À direita da frontal | À esquerda da frontal |

A vista frontal é a principal e deve mostrar a peça com o máximo de detalhes. Use só as vistas necessárias.

<figure class="desenho compacto"><svg viewBox="0 0 340 318" role="img" aria-label="Uma peça em degrau e suas três vistas no primeiro diedro. A vista frontal é a referência. A superior fica embaixo dela e a lateral esquerda fica à direita dela.">
<g fill="currentColor" font-size="14">
<path d="M148 78H192V48H236V108H148Z" fill="#1f63c4" opacity="0.4"/>
<path d="M148 78h44l-34 -24h-44Z" fill="#e8590c" opacity="0.5"/>
<path d="M192 48h44l-34 -24h-44Z" fill="#e8590c" opacity="0.5"/>
<path d="M148 78H192V48H236V108H148Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<path d="M148 78l-34 -24h44M148 108l-34 -24v-30M192 48l-34 -24h44l34 24M158 24v30l34 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<line x1="174" y1="2" x2="174" y2="12" stroke="currentColor" stroke-width="3" /><path d="M174 20L169.6 12L178.4 12Z" fill="currentColor"/>
<line x1="74" y1="84" x2="97" y2="84" stroke="currentColor" stroke-width="3" /><path d="M106 84L97 89L97 79Z" fill="currentColor"/>
<line x1="192" y1="140" x2="192" y2="123" stroke="currentColor" stroke-width="3" /><path d="M192 114L196.9 123L187.1 123Z" fill="currentColor"/>
<text x="184" y="14" font-size="13">de cima</text>
<text x="68" y="80" font-size="13" text-anchor="end">da</text>
<text x="68" y="96" font-size="13" text-anchor="end">esquerda</text>
<text x="204" y="136" font-size="13">de frente</text>
<path d="M60 194h44v-30h44v60h-88Z" fill="#1f63c4" opacity="0.4"/>
<path d="M60 194h44v-30h44v60h-88Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<rect x="60" y="250" width="44" height="40" fill="#e8590c" opacity="0.5"/><rect x="60" y="250" width="44" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="104" y="250" width="44" height="40" fill="#e8590c" opacity="0.5"/><rect x="104" y="250" width="44" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="190" y="164" width="40" height="60" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="190" y1="194" x2="230" y2="194" stroke="currentColor" stroke-width="2" />
<line x1="60" y1="224" x2="60" y2="250" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/>
<line x1="148" y1="224" x2="148" y2="250" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/>
<line x1="148" y1="164" x2="190" y2="164" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/>
<line x1="148" y1="224" x2="190" y2="224" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/>
<text x="52" y="198" font-size="13" text-anchor="end">Frontal</text>
<text x="104" y="310" text-anchor="middle" font-weight="700">Superior, embaixo</text>
<text x="240" y="186" font-weight="700">Lateral</text>
<text x="240" y="204" font-weight="700">esquerda,</text>
<text x="240" y="222" font-weight="700">à direita</text>
</g></svg><figcaption>No 1º diedro, a vista de cima fica embaixo.</figcaption></figure>

```pratica
tipo: classificar
id: diedros
titulo: Que diedro é este?
pedido: Use a posição das vistas na folha.
grupos: 1º diedro | 3º diedro
item: A vista superior está abaixo da frontal | 1º diedro | A caixa tombou para baixo.
item: A vista esquerda está à esquerda da frontal | 3º diedro | Cada vista fica do lado de onde se olha.
item: Desenho feito pelo padrão mais comum no Brasil | 1º diedro | É o adotado pela ABNT.
item: A vista superior está acima da frontal | 3º diedro | É comum em desenhos dos Estados Unidos.
```

### Linhas

| Linha | Uso |
| --- | --- |
| Contínua larga | Arestas e contornos visíveis |
| Tracejada | Arestas e contornos não visíveis |
| Traço e ponto estreita | Linhas de centro e eixos de simetria |
| Contínua estreita | Cotas, linhas de chamada e hachuras |
| Traço e ponto, larga nas pontas | Indicação do plano de corte |
| Contínua estreita à mão livre ou em zigue-zague | Limite de vista parcial ou ruptura |

```pratica
tipo: classificar
id: linhas
titulo: Que linha usar?
pedido: Escolha a linha do desenho.
grupos: Contínua larga | Tracejada | Traço e ponto estreita | Contínua estreita
item: Contorno que se vê | Contínua larga | Marca o que é visível.
item: Aresta escondida atrás da peça | Tracejada | Mostra o que não se vê.
item: Centro de um furo | Traço e ponto estreita | Marca eixos e centros.
item: Linha de cota | Contínua estreita | Também serve para hachuras.
```

### Cortes e cotagem

- **Corte total** atravessa a peça inteira; **meio-corte** é usado em peças simétricas e mostra metade em vista e metade em corte; **corte parcial** mostra só um detalhe.
- Hachuras são os riscos que marcam a parte cortada, em geral a 45°. Eixos, parafusos, pinos, chavetas e **nervuras** não são hachurados quando cortados no sentido longitudinal.
- Cota é a medida escrita no desenho. Vem em milímetros, sem escrever a unidade. Símbolos: ⌀ diâmetro, R raio, □ quadrado, SR raio esférico.
- Não repita cotas e não cote em linha tracejada.
- Escala 1:2 reduz à metade; 2:1 amplia ao dobro. A cota sempre mostra a medida **real**.

```questao
Um desenho em escala 1:5 mostra uma peça com 40 mm medidos na folha. A cota escrita e a dimensão real são
*A) 200 mm
B) 8 mm
C) 40 mm
D) 400 mm
E) 45 mm
> Na escala 1:5, cada 1 mm no desenho vale 5 mm na peça: 40 × 5 = 200 mm. A cota sempre mostra a medida real.
```

```pratica
tipo: conta
id: escala
unidade: mm
titulo: Papel e peça
var: k = 5..10 passo 5
var: m = 15..60 passo 5
pedido: Um desenho em escala 1:{k} mostra um lado com {m} mm no papel. Outro lado tem {k*30} mm na peça.
dica: Em 1:{k}, a peça é {k} vezes maior que o desenho. A cota mostra a medida real.
pergunta: Cota do primeiro lado | m*k | {m} × {k} = {m*k} mm
pergunta: Tamanho do outro lado no papel | 30 | {k*30} ÷ {k} = 30 mm
```

```pratica
tipo: criar
id: escala-real
titulo: Do objeto para o papel
pedido: Meça um objeto retangular. Diga com que tamanho ele fica no papel na escala 1:2 e que número vai na cota.
campo: Meu objeto | Medida real, medida no papel e cota
modelo: Uma caixa de 120 mm por 80 mm fica com 60 mm por 40 mm no papel. A cota continua 120 e 80.
confira: No papel, ficou com a metade
confira: A cota mostra a medida real
```

### Perspectivas

| Perspectiva | Eixos | Uso |
| --- | --- | --- |
| Isométrica | Três eixos a 120° entre si (30° com a horizontal) e mesma escala | A mais comum; base dos isométricos de tubulação |
| Cavaleira | Frente em verdadeira grandeza e profundidade inclinada, em geral a 45° e reduzida | Esboços rápidos |
| Dimétrica | Dois eixos com a mesma redução | Pouco usada |

O **isométrico de tubulação** mostra o traçado em perspectiva, com cotas, acessórios, soldas e lista de materiais, sem escala.

```questao
Na perspectiva isométrica, os três eixos formam entre si ângulos de
A) 150°
B) 45°
C) 90°
D) 135°
*E) 120°
> Os eixos isométricos são separados por 120°. Cada eixo inclinado faz 30° com a horizontal.
```

### Rugosidade e tolerâncias no desenho

O símbolo de rugosidade é um "V" com o valor de Ra ou a classe N. Com um traço horizontal sobre o V, exige remoção de material; com um círculo, proíbe. O quadro de tolerância geométrica tem o símbolo da característica, o valor da tolerância e, quando há, a letra da referência (datum). Revise as características no módulo 1.

### Normas técnicas

| Sigla | Origem e uso |
| --- | --- |
| ABNT NBR | Normas brasileiras |
| ISO | Normas internacionais |
| ASME | Vasos de pressão (Seção VIII), caldeiras, tubulações (B31.3 para processo, B31.4 e B31.8 para dutos) |
| API | Indústria do petróleo: API 610 (bombas centrífugas), API 650 (tanques), API 510 e 570 (inspeção de vasos e tubulações) |
| ASTM | Especificação de materiais e métodos de ensaio |
| AWS | Soldagem |
| NR | Normas Regulamentadoras do Ministério do Trabalho; são obrigatórias por lei |

### Armadilhas de prova

- No 1º diedro, a vista de cima fica **embaixo** da frontal.
- Nervura cortada longitudinalmente não é hachurada.
- A cota é a medida real, qualquer que seja a escala.
- Isométrica: 120° entre os eixos, e não 90°.

### Agora é com você

```pratica
tipo: criar
id: desenho
titulo: Desenhe uma caneca
pedido: Desenhe no papel a vista frontal e a superior de uma caneca, no 1º diedro. Depois, descreva aqui.
campo: Vista frontal | O que aparece?
campo: Vista superior | O que aparece e onde fica?
campo: Cotas necessárias | Quais medidas?
modelo: Um retângulo com a alça ao lado. Linhas tracejadas mostram o interior, que não se vê.
modelo: Dois círculos, um dentro do outro, e a alça. Fica abaixo da frontal.
modelo: Altura, diâmetro externo, espessura da parede e do fundo e tamanho da alça.
confira: Fiz o desenho no papel
confira: No 1º diedro, a superior ficou embaixo
```

### Em dupla

Desenhe as vistas frontal e superior de um objeto escondido. O colega adivinha o que é. Se errar, vejam juntos que linha faltou.

Está sozinho? Desenhe as duas vistas, guarde o objeto e veja amanhã se o desenho basta para reconhecê-lo.
