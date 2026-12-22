Um eixo só entra no furo certo se alguém mediu bem os dois.

Cobre os itens 1, 2, 4 e 5 do edital. Em 2023 foram 3 questões: resolução do paquímetro, incerteza de medição e conversão de rpm para rad/s.

### Resolução dos instrumentos

Nônio é a escala pequena que desliza no paquímetro. A resolução é a menor variação que o instrumento consegue indicar. No paquímetro, divida a menor divisão da escala fixa pelo número de divisões do nônio.

```latex
\text{resolução} = \frac{\text{menor divisão da escala fixa}}{\text{número de divisões do nônio}}
```

| Instrumento | Resolução típica | Observação |
| --- | --- | --- |
| Paquímetro com nônio de 10 divisões | 1/10 = 0,1 mm | |
| Paquímetro com nônio de 20 divisões | 1/20 = 0,05 mm | |
| Paquímetro com nônio de 50 divisões | 1/50 = 0,02 mm | O mais comum em manutenção |
| Paquímetro em polegada | 1/128" ou 0,001" | |
| Micrômetro | 0,01 mm | Passo do fuso de 0,5 mm dividido por 50 divisões do tambor |
| Micrômetro com nônio | 0,001 mm | |
| Relógio comparador | 0,01 mm | Mede por comparação com uma referência |

Regra prática: a resolução deve ser de no máximo um décimo da tolerância que se quer verificar. Exemplo: ± 0,01 mm é uma tolerância de 0,02 mm. Um décimo disso é 0,002 mm. O paquímetro não serve; use micrômetro com nônio, de 0,001 mm.

```questao
Um paquímetro tem escala fixa em milímetros e nônio com 20 divisões. Sua resolução é
A) 0,02 mm
B) 0,2 mm
C) 0,5 mm
D) 0,1 mm
*E) 0,05 mm
> 1 mm dividido por 20 divisões dá 0,05 mm. Com 50 divisões seriam 0,02 mm.
```

### Erro, exatidão e incerteza

<figure class="desenho compacto"><svg viewBox="0 0 340 212" role="img" aria-label="Dois alvos. No primeiro, os quatro tiros estão juntos, mas longe do centro: repetibilidade boa e exatidão ruim. No segundo, os quatro estão juntos no centro: repetibilidade e exatidão boas.">
<g fill="currentColor" font-size="14">
<text x="85" y="20" text-anchor="middle" font-weight="700">Juntas, mas fora</text>
<text x="255" y="20" text-anchor="middle" font-weight="700">Juntas e no centro</text>
<circle cx="85" cy="92" r="62" fill="#1f63c4" stroke="none" stroke-width="0" opacity=".15"/>
<circle cx="85" cy="92" r="62" fill="none" stroke="currentColor" stroke-width="2" />
<circle cx="85" cy="92" r="40" fill="none" stroke="currentColor" stroke-width="1.5" />
<circle cx="85" cy="92" r="18" fill="none" stroke="currentColor" stroke-width="1.5" />
<circle cx="85" cy="92" r="2.5" fill="currentColor" stroke="none" stroke-width="0" />
<circle cx="115" cy="58" r="5" fill="#e8590c" stroke="none" stroke-width="0" />
<circle cx="127" cy="62" r="5" fill="#e8590c" stroke="none" stroke-width="0" />
<circle cx="117" cy="70" r="5" fill="#e8590c" stroke="none" stroke-width="0" />
<circle cx="128" cy="74" r="5" fill="#e8590c" stroke="none" stroke-width="0" />
<circle cx="255" cy="92" r="62" fill="#1f63c4" stroke="none" stroke-width="0" opacity=".15"/>
<circle cx="255" cy="92" r="62" fill="none" stroke="currentColor" stroke-width="2" />
<circle cx="255" cy="92" r="40" fill="none" stroke="currentColor" stroke-width="1.5" />
<circle cx="255" cy="92" r="18" fill="none" stroke="currentColor" stroke-width="1.5" />
<circle cx="255" cy="92" r="2.5" fill="currentColor" stroke="none" stroke-width="0" />
<circle cx="247" cy="85" r="5" fill="#e8590c" stroke="none" stroke-width="0" />
<circle cx="262" cy="83" r="5" fill="#e8590c" stroke="none" stroke-width="0" />
<circle cx="264" cy="98" r="5" fill="#e8590c" stroke="none" stroke-width="0" />
<circle cx="248" cy="100" r="5" fill="#e8590c" stroke="none" stroke-width="0" />
<text x="85" y="178" text-anchor="middle" font-size="13">Repetibilidade boa</text>
<text x="255" y="178" text-anchor="middle" font-size="13">Repetibilidade boa</text>
<text x="85" y="199" text-anchor="middle" font-size="13" font-weight="700">Exatidão ruim</text>
<text x="255" y="199" text-anchor="middle" font-size="13" font-weight="700">Exatidão boa</text>
</g></svg><figcaption>Medidas parecidas entre si podem estar todas erradas.</figcaption></figure>

| Termo | Significado |
| --- | --- |
| Exatidão | Proximidade entre o valor medido e o valor verdadeiro |
| Repetibilidade | Concordância entre medições sucessivas nas mesmas condições |
| Reprodutibilidade | Concordância quando mudam operador, local ou instrumento |
| Erro sistemático | Sempre no mesmo sentido; corrigível por calibração |
| Erro aleatório | Varia de forma imprevisível; reduz-se com média de várias medições |
| Incerteza de medição | Faixa de dúvida sobre o resultado |
| Rastreabilidade | Cadeia ininterrupta de calibrações até o padrão nacional (no Brasil, o Inmetro) |

A incerteza declarada no certificado de calibração é definida por dois parâmetros: o **intervalo de incerteza** (por exemplo, ± 0,02 mm) e a **probabilidade de abrangência** (normalmente 95%, com fator k ≈ 2).

```pratica
tipo: criar
id: medidas-enganosas
titulo: Invente medidas que enganam
pedido: Uma peça tem 10,00 mm. Invente três medições repetidas que sejam parecidas entre si, mas erradas.
campo: Minhas três medidas | E o que elas mostram
modelo: 10,21 mm, 10,20 mm e 10,21 mm. A repetibilidade é boa, mas a exatidão é ruim. Parece erro sistemático: vale calibrar o instrumento e, se preciso, ajustar.
confira: As três são parecidas entre si
confira: Todas estão longe de 10,00 mm
```

### Sistema Internacional de Unidades

As sete unidades de base são metro, quilograma, segundo, ampere, kelvin, mol e candela. As derivadas que mais caem: newton (N = kg·m/s²), pascal (Pa = N/m²), joule (J = N·m), watt (W = J/s), hertz (Hz = 1/s) e radiano.

| Conversão | Valor |
| --- | --- |
| 1 polegada | 25,4 mm |
| 1 bar | 100 kPa = 10⁵ Pa |
| 1 kgf | ≈ 9,81 N |
| 1 psi | ≈ 6,9 kPa |
| 1 cv | ≈ 735,5 W |
| rpm para rad/s | multiplicar por 2π/60 |

Exemplo: 1.200 rpm × 2π/60 = 40π rad/s ≈ 125,7 rad/s. Se a questão mandar usar π = 3, fica 120 rad/s. Em hertz, 1.200 rpm são 20 Hz.

```pratica
tipo: conta
id: converter
titulo: Converta duas medidas
var: r = 600..3600 passo 600
var: p = 2..9
pedido: A placa de uma bomba informa {r} rpm e pressão de {p} bar. Converta as duas medidas.
dica: Um minuto tem 60 segundos. Um bar vale 100 kPa.
pergunta: Rotação em hertz | r/60 | {r} ÷ 60 = {r/60} voltas por segundo | Hz
pergunta: Pressão em quilopascal | p*100 | {p} × 100 = {p*100} kPa | kPa
```

### Ajustes e tolerâncias

A tolerância é a diferença entre a dimensão máxima e a mínima permitidas. Pelo sistema ISO (no Brasil, NBR 6158), uma letra indica a posição da tolerância e um número indica a qualidade (IT): letra maiúscula para furo, minúscula para eixo.

| Ajuste | O que acontece | Exemplo no sistema furo-base |
| --- | --- | --- |
| Com folga | O eixo é sempre menor que o furo | H7/g6, H7/f7 |
| Incerto | Pode haver folga ou interferência | H7/k6, H7/j6 |
| Com interferência | O eixo é sempre maior que o furo | H7/p6, H7/s6 |

No **furo-base**, o furo é sempre H (afastamento inferior zero) e o eixo varia. No **eixo-base**, o eixo é sempre h e o furo varia. O furo-base é o mais usado porque é mais fácil variar o diâmetro de um eixo do que o de um furo.

Folga máxima = furo máximo − eixo mínimo. Interferência máxima = eixo máximo − furo mínimo. Essas medidas costumam vir em micrômetros: 1 µm = 0,001 mm.

Exemplo: furo de 30,000 a 30,025 mm e eixo de 29,960 a 29,980 mm.

1. Folga máxima, maior furo e menor eixo: 30,025 − 29,960 = 0,065 mm.
2. Folga mínima, menor furo e maior eixo: 30,000 − 29,980 = 0,020 mm.
3. Em micrômetros: 65 µm e 20 µm.

```questao
Um furo mede 20,000 a 20,021 mm e o eixo, 19,980 a 19,993 mm. A folga máxima é de
A) 0,007 mm
B) 0,020 mm
C) 0,021 mm
D) 0,013 mm
*E) 0,041 mm
> Folga máxima = furo máximo − eixo mínimo = 20,021 − 19,980 = 0,041 mm. A folga mínima seria 20,000 − 19,993 = 0,007 mm.
```

```pratica
tipo: conta
id: folga
unidade: µm
titulo: Folga em milésimos
var: a = 10..30 passo 5
var: b = 5..15 passo 5
var: c = 20..40 passo 5
pedido: O furo máximo passa {a} µm da medida nominal. O eixo vai de {c} µm abaixo da nominal até {b} µm abaixo. O furo mínimo é igual à nominal.
dica: Folga máxima: maior furo e menor eixo. Folga mínima: menor furo e maior eixo.
pergunta: Folga máxima | a+c | {a} + {c} = {a+c} µm
pergunta: Folga mínima | b | 0 + {b} = {b} µm
```

```pratica
tipo: classificar
id: ajustes
titulo: Que ajuste é este?
pedido: Compare o eixo com o furo.
grupos: Com folga | Incerto | Com interferência
item: O eixo é sempre menor que o furo | Com folga | Sobra espaço em qualquer combinação.
item: O eixo é sempre maior que o furo | Com interferência | Entra sob pressão ou com temperatura.
item: Pode sobrar ou faltar espaço | Incerto | Depende das medidas reais das peças.
```

### Tolerâncias geométricas e rugosidade

| Grupo | Características |
| --- | --- |
| Forma | Retitude, planeza, circularidade, cilindricidade |
| Orientação | Paralelismo, perpendicularidade, inclinação |
| Posição | Posição, concentricidade, simetria |
| Batimento | Circular (radial ou axial) e total |

A rugosidade média Ra é indicada em classes de N1 a N12. As que mais aparecem: N6 = 0,8 µm, N7 = 1,6 µm, N8 = 3,2 µm e N9 = 6,3 µm. Cada classe acima dobra o Ra.

### Armadilhas de prova

- Resolução não é exatidão: um instrumento pode ter boa resolução e estar descalibrado.
- Incerteza se declara com intervalo e probabilidade de abrangência, não com "exatidão e precisão".
- No furo-base, a letra do furo é H; no eixo-base, a letra do eixo é h.
- Ao converter rpm, não esqueça a divisão por 60.

### Agora é com você

```pratica
tipo: criar
id: medir
titulo: Planeje uma medição
pedido: Escolha um objeto da casa e planeje como medir com cuidado.
campo: O que medir e a tolerância | Quanto pode variar?
campo: Instrumento e motivo | Compare com a tolerância
campo: Como reduzir a dúvida | Um cuidado
modelo: O diâmetro de um pino, com tolerância de ± 0,5 mm.
modelo: Paquímetro de 0,05 mm. A tolerância total é 1 mm e um décimo dela é 0,1 mm, então 0,05 mm serve.
modelo: Medir três vezes em posições diferentes e tirar a média.
confira: A resolução é no máximo um décimo da tolerância
confira: Pensei em repetir a medida
```

### Em dupla

Cada um mede o mesmo objeto três vezes com uma régua, sem mostrar. Comparem. As suas três medidas ficaram parecidas? Isso é repetibilidade. As do colega combinam com as suas? Isso é reprodutibilidade. Por que ainda não dá para falar de exatidão?

Está sozinho? Meça três vezes hoje e três amanhã, sem olhar as primeiras. Depois, compare.
