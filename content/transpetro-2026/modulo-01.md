Com circuitos, você entende por que um disjuntor cai e quanto uma bateria aguenta.

Este módulo cobre os itens 1.1 a 1.8 do edital e valeu 14 questões em 2023. Domine resistência equivalente, análise nodal, Thévenin, fasores e potência.

### Grandezas e resistência

Tensão (V) é energia por carga. Corrente (A) é carga por tempo. Resistência (Ω) é oposição à corrente.

Pense em água no cano: a tensão é a pressão, a corrente é a vazão e a resistência é o aperto do cano.

Antes da conta, troque os prefixos: k é vezes 1.000 e m é dividido por 1.000. Exemplo com 2 kΩ e 3 mA:

1. 2 kΩ = 2.000 Ω e 3 mA = 0,003 A.
2. P = R × I² = 2.000 × 0,003 × 0,003.
3. P = 0,018 W = 18 mW.

```latex
V = R \cdot I \qquad P = V I = R I^2 = \frac{V^2}{R} \qquad E = P \cdot t
```

```latex
R = \frac{\rho L}{A}
```

**P** é a potência, **E** a energia e **t** o tempo. **ρ** é a resistividade do material, **L** o comprimento e **A** a área do fio.

Exemplo: um cabo de cobre tem ρ = 0,0172 Ω·mm²/m, 50 m e 2,5 mm². Então R = 0,0172 × 50 / 2,5 = 0,344 Ω. Com 10 A, a queda é de 3,44 V.

```questao
Um resistor de 1 kΩ percorrido por 5 mA dissipa
A) 5 mW
*B) 25 mW
C) 250 mW
D) 5 W
> P = I² × R = (0,005)² × 1.000 = 0,025 W = 25 mW.
```

### Componentes

<figure class="desenho compacto"><svg viewBox="0 0 340 312" role="img" aria-label="Dois circuitos com fonte de 12 volts e resistores de 2 e 4 ohms. Em série passam 2 ampères pelos dois, que ficam com 4 e 8 volts. Em paralelo, os 9 ampères da fonte se dividem em 6 e 3, e cada resistor recebe 12 volts.">
<g fill="currentColor" font-size="14">
<text x="20" y="20" font-weight="700">Em série</text>
<path d="M60 86V60H109M161 60H199M251 60H300V125H60V98" fill="none" stroke="#e8590c" stroke-width="2.5"/>
<path d="M44 86H76" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M51 98H69" fill="none" stroke="currentColor" stroke-width="5"/>
<text x="38" y="97" text-anchor="end">12 V</text>
<rect x="110" y="49" width="50" height="22" fill="#1f63c4" fill-opacity=".35" stroke="currentColor" stroke-width="2.5"/>
<text x="135" y="42" text-anchor="middle">2 Ω</text>
<text x="135" y="90" text-anchor="middle" font-weight="700">4 V</text>
<rect x="200" y="49" width="50" height="22" fill="#1f63c4" fill-opacity=".35" stroke="currentColor" stroke-width="2.5"/>
<text x="225" y="42" text-anchor="middle">4 Ω</text>
<text x="225" y="90" text-anchor="middle" font-weight="700">8 V</text>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(180 125) rotate(180)" fill="#e8590c"/>
<text x="180" y="146" text-anchor="middle" font-weight="700">2 A</text>
<text x="20" y="172" font-weight="700">Em paralelo</text>
<path d="M60 232V200H164.5" fill="none" stroke="#e8590c" stroke-width="9"/>
<path d="M60 244V282H164.5" fill="none" stroke="#e8590c" stroke-width="9"/>
<path d="M160 200V217M160 265V282" fill="none" stroke="#e8590c" stroke-width="6"/>
<path d="M160 200H255V217M255 265V282H160" fill="none" stroke="#e8590c" stroke-width="3"/>
<path d="M44 232H76" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M51 244H69" fill="none" stroke="currentColor" stroke-width="5"/>
<text x="38" y="243" text-anchor="end">12 V</text>
<rect x="149" y="218" width="22" height="46" fill="#1f63c4" fill-opacity=".35" stroke="currentColor" stroke-width="2.5"/>
<text x="178" y="237">2 Ω</text>
<text x="178" y="256" font-weight="700">6 A</text>
<rect x="244" y="218" width="22" height="46" fill="#1f63c4" fill-opacity=".35" stroke="currentColor" stroke-width="2.5"/>
<text x="273" y="237">4 Ω</text>
<text x="273" y="256" font-weight="700">3 A</text>
<text x="110" y="224" text-anchor="middle" font-weight="700">9 A</text>
<path d="M-11 -11L11 0L-11 11Z" transform="translate(112 200) rotate(0)" fill="#e8590c"/>
<text x="200" y="307" text-anchor="middle">12 V em cada resistor</text>
</g></svg><figcaption>Em série, a tensão se divide. Em paralelo, a corrente se divide.</figcaption></figure>

O capacitor é como uma caixa-d'água: enche, guarda e para de receber. O indutor é como uma roda pesada: demora a pegar velocidade e demora a parar.

CC é corrente contínua. Regime permanente é quando tudo já se acomodou. Circuito aberto é caminho cortado, sem corrente. Curto-circuito é caminho livre, sem resistência.

| Componente | Série | Paralelo | Em CC, regime permanente | Energia |
| --- | --- | --- | --- | --- |
| Resistor | R1 + R2 | R1·R2 / (R1 + R2) | Lei de Ohm | Dissipa E = R·I²·t |
| Capacitor | C1·C2 / (C1 + C2) | C1 + C2 | Circuito aberto | ½·C·V² |
| Indutor | L1 + L2 | L1·L2 / (L1 + L2) | Curto-circuito | ½·L·I² |

O transformador ideal conserva potência. A impedância do secundário aparece no primário multiplicada por a², em que a = N1/N2.

```latex
\frac{V_1}{V_2} = \frac{N_1}{N_2} = \frac{I_2}{I_1} \qquad Z' = a^2 Z_{carga}
```

Exemplo: 240 V no primário, relação 4:1 e carga de 6 Ω. O secundário tem 60 V e 10 A. O primário tem 2,5 A e enxerga 96 Ω.

```pratica
tipo: conta
id: trafo
titulo: O que a fonte enxerga?
var: a = 2..5
pedido: Um transformador ideal recebe 120 V no primário e tem relação {a}:1. No secundário há uma carga de 8 Ω.
dica: A tensão é dividida por a. A impedância vista no primário é multiplicada por a².
pergunta: Tensão no secundário | 120/a | 120 ÷ {a} = {120/a} V | V
pergunta: Impedância vista no primário | a*a*8 | {a}² × 8 = {a*a*8} Ω | Ω
```

```pratica
tipo: conta
id: ohm
unidade: V
titulo: Dois resistores em série
var: i = 2..5
var: a = 2..10 passo 2
var: b = 3..9 passo 3
pedido: Uma fonte alimenta um resistor de {a} Ω em série com outro de {b} Ω. A corrente é de {i} A.
dica: Em série, as resistências somam e a corrente é a mesma. V = R × I e P = R × I².
pergunta: Tensão da fonte | (a+b)*i | V = ({a} + {b}) × {i} = {(a+b)*i} V
pergunta: Potência só no resistor de {a} Ω | a*i*i | P = {a} × {i}² = {a*i*i} W | W
```

### Kirchhoff, Thévenin e Norton

A Lei dos Nós diz que a soma das correntes que saem de um nó é zero. A Lei das Malhas diz que a soma das tensões em um laço fechado é zero.

Exemplo nodal: uma fonte de 20 V liga-se ao nó por 4 Ω, um resistor de 4 Ω vai ao terra e uma fonte injeta 2 A no nó.

```latex
\frac{20 - V}{4} + 2 = \frac{V}{4} \;\Rightarrow\; 7 = \frac{V}{2} \;\Rightarrow\; V = 14\ \text{V}
```

```pratica
tipo: conta
id: nodal
titulo: Agora mude a fonte
var: k = 6..9
pedido: O circuito é o mesmo do exemplo: dois resistores de 4 Ω e 2 A injetados no nó. Só a fonte mudou, agora ela tem {4*k} V.
dica: Troque os 20 V do exemplo por {4*k} V e isole V. Depois, a corrente que desce ao terra é V ÷ 4.
pergunta: Tensão no nó | 2*k+4 | ({4*k} − V) ÷ 4 + 2 = V ÷ 4. Então {4*k} + 8 = 2V, e V = {2*k+4} V | V
pergunta: Corrente que desce ao terra | (2*k+4)/4 | {2*k+4} ÷ 4 = {(2*k+4)/4} A | A
```

Thévenin troca a rede por uma fonte Vth em série com Rth. Siga quatro passos:

1. Retire a carga e calcule a tensão entre os terminais: esse valor é Vth.
2. Anule as fontes: fonte de tensão vira curto e fonte de corrente vira aberto.
3. Calcule a resistência vista dos terminais: esse valor é Rth.
4. Recoloque a carga e aplique I = Vth / (Rth + RL).

Norton usa a mesma Rth em paralelo com uma fonte In = Vth / Rth.

Exemplo: fonte de 12 V, 6 Ω em série e 3 Ω em derivação, seguidos de 2 Ω em série até a saída. Vth = 12 × 3 / 9 = 4 V. Rth = (6 ∥ 3) + 2 = 4 Ω. In = 1 A.

A máxima transferência de potência ocorre com RL = Rth. Neste exemplo, RL = 4 Ω recebe P = Vth² / (4·Rth) = 1 W.

O sinal ∥ quer dizer "em paralelo". Exemplo passo a passo: fonte de 20 V, 5 Ω em série e 20 Ω entre os terminais.

1. Os 20 V se dividem entre os dois resistores. Vth = 20 × 20 ÷ (5 + 20) = 16 V.
2. A fonte vira curto. Rth = 5 × 20 ÷ (5 + 20) = 4 Ω.
3. Potência máxima: 16² ÷ (4 × 4) = 256 ÷ 16 = 16 W.

```pratica
tipo: criar
id: thevenin
titulo: Ensine Thévenin em quatro passos
pedido: Explique o método para um amigo que nunca ouviu esse nome. Tente sem olhar a aula e confira depois.
campo: Para que serve | Uma frase
campo: Os quatro passos | Do seu jeito
campo: O erro que eu cometeria | E como evitar
modelo: Troca um circuito grande por uma fonte e um resistor, para calcular a carga com facilidade.
modelo: 1. Tiro a carga e acho a tensão entre os terminais. 2. Anulo as fontes. 3. Acho a resistência vista dos terminais. 4. Devolvo a carga e aplico a Lei de Ohm.
modelo: Trocar a regra ao anular: fonte de tensão vira curto e fonte de corrente vira aberto.
confira: Escrevi os passos antes de olhar a aula
confira: Um amigo conseguiria seguir a ordem
```

```pratica
tipo: conta
id: thevenin-conta
titulo: Thévenin com números
var: v = 12..36 passo 12
pedido: Uma fonte de {v} V tem 6 Ω em série e 3 Ω entre os terminais de saída. Ache o equivalente visto da saída.
dica: Vth é a tensão no resistor de 3 Ω sem carga. Para Rth, a fonte vira curto e os dois ficam em paralelo.
pergunta: Vth | v/3 | Vth = {v} × 3 ÷ 9 = {v/3} V | V
pergunta: Rth | 2 | Rth = 6 × 3 ÷ 9 = 2 Ω | Ω
pergunta: Potência máxima na carga | v*v/72 | P = Vth² ÷ (4 × Rth) = {v/3}² ÷ 8 = {v*v/72} W | W
```

### Corrente alternada e fasores

```latex
v(t) = V_p \,\text{sen}(\omega t + \phi) \qquad \omega = 2\pi f \qquad V_{ef} = \frac{V_p}{\sqrt{2}}
```

```latex
X_L = \omega L \qquad X_C = \frac{1}{\omega C} \qquad Z = R + j(X_L - X_C)
```

**V_p** é o valor de pico e V_ef, o eficaz: a tensão contínua que aqueceria igual. **f** é a frequência. **X_L** é a oposição do indutor, **X_C** a do capacitor e **Z**, a impedância, junta tudo. O j marca um giro de 90°.

No paralelo, some admitâncias: Y = 1/R + jωC − j/(ωL).

Exemplo: R = 5 Ω, L = 10 mH e C = 300 µF em paralelo, com ω = 1000 rad/s. Y = 0,2 + j0,3 − j0,1 = 0,2 + j0,2 S.

Admitância (Y) é o inverso da impedância: Z = 1/Y. Para inverter:

1. Troque o sinal da parte com j: 0,2 − j0,2.
2. Some os quadrados: 0,2² + 0,2² = 0,08.
3. Divida: Z = (0,2 − j0,2) ÷ 0,08 = 2,5 − j2,5 Ω.

Exemplo de corrente: v(t) = 100 sen(ωt) sobre Z = 10 + j10 Ω. |Z| = 10√2 e o ângulo é +45°. Então i(t) = 5√2 sen(ωt − 45°). A corrente atrasa porque a carga é indutiva.

```pratica
tipo: classificar
id: carga
titulo: Que carga é esta?
pedido: Use o ângulo entre tensão e corrente.
grupos: Indutiva | Capacitiva | Resistiva
item: A corrente atrasa em relação à tensão | Indutiva | O indutor resiste à mudança da corrente.
item: A corrente adianta em relação à tensão | Capacitiva | No capacitor, a tensão é que demora.
item: Tensão e corrente sobem e descem juntas | Resistiva | O ângulo é zero.
item: Z = 10 + j10 Ω | Indutiva | A parte imaginária positiva vem do indutor.
```

### Ressonância

```latex
\omega_0 = \frac{1}{\sqrt{LC}} \qquad f_0 = \frac{1}{2\pi\sqrt{LC}} \qquad Q_{série} = \frac{\omega_0 L}{R}
```

ω₀ e f₀ são a frequência em que indutor e capacitor se anulam. Q diz quão estreito é o pico em volta dela.

Em ressonância, X\_L = X\_C. O circuito série tem impedância mínima, igual a R. O paralelo ideal tem impedância máxima.

Exemplo: 1 mH em série com dois capacitores de 2 mF em série (C = 1 mF). LC = 10⁻⁶, então ω0 = 1000 rad/s.

```pratica
tipo: conta
id: ressonancia
titulo: O que sobra na ressonância?
var: k = 2..8
pedido: Um circuito RLC série está em ressonância, com ω₀ = 1.000 rad/s. O indutor tem {k} mH e o resistor tem 2 Ω.
dica: Reatância do indutor = ω₀ × L, com L em henrys. Na ressonância, indutor e capacitor se anulam.
pergunta: Reatância do indutor | k | 1.000 × {k} ÷ 1.000 = {k} Ω | Ω
pergunta: Reatância do capacitor | k | Na ressonância ela é igual à do indutor: {k} Ω | Ω
pergunta: Impedância do circuito | 2 | As duas se anulam e sobra só o resistor: 2 Ω | Ω
```

### Potência em CA

**φ** é o ângulo entre a tensão e a corrente. O fator de potência diz quanto da potência aparente vira trabalho.

| Grandeza | Fórmula com valores eficazes | Unidade |
| --- | --- | --- |
| Ativa | P = V·I·cos φ | W |
| Reativa | Q = V·I·sen φ | var |
| Aparente | S = V·I = √(P² + Q²) | VA |
| Fator de potência | FP = P / S = R / \|Z\| | adimensional |

Correção do fator de potência: Qc = P·(tan φ1 − tan φ2).

**Qc** é o reativo que o capacitor precisa fornecer. **φ1** é o ângulo antes, e **φ2**, o depois.

Exemplo do triângulo com P = 1.200 W e Q = 500 var:

1. Quadrados: 1.440.000 + 250.000 = 1.690.000.
2. Raiz: S = 1.300 VA.
3. FP = 1.200 ÷ 1.300 ≈ 0,92.

Exemplo: v = 100 cos(200t) V e i = 4 cos(200t − 60°) A. Como os valores são de pico, P = ½ × 100 × 4 × cos 60° = 100 W. Já S = 200 VA.

Exemplo com carga fora da fonte: em um filtro com L e C ideais, toda a potência ativa da fonte chega ao resistor. L e C ideais não dissipam.

```pratica
tipo: conta
id: potencia
titulo: O triângulo das potências
var: k = 1..5
pedido: Um motor consome {300*k} W de potência ativa e {400*k} var de reativa.
dica: S = √(P² + Q²). Lembre do triângulo 3, 4 e 5.
pergunta: Potência aparente | 500*k | S = √({300*k}² + {400*k}²) = {500*k} VA | VA
pergunta: Fator de potência | 0.6 | FP = {300*k} ÷ {500*k} = 0,6 | (sem unidade)
```

### Bateria com resistência interna

Exemplo: bateria de 12 V com r = 2 Ω e carga de 4 Ω. I = 12 / 6 = 2 A. Na carga, P = 4 × 2² = 16 W. A tensão nos terminais cai para 8 V.

```pratica
tipo: conta
id: bateria
titulo: Quanto chega à carga?
var: i = 3..6
pedido: Uma bateria de {6*i} V tem resistência interna de 2 Ω e alimenta uma carga de 4 Ω.
dica: As duas resistências ficam em série: 2 + 4 = 6 Ω. A corrente é a mesma nas duas.
pergunta: Corrente | i | {6*i} ÷ 6 = {i} A | A
pergunta: Tensão que chega à carga | 4*i | 4 × {i} = {4*i} V. Os outros {2*i} V ficam dentro da bateria. | V
```

### Resposta no tempo

```latex
x(t) = x(\infty) + [x(0^+) - x(\infty)]\, e^{-t/\tau} \qquad \tau_{RC} = RC \qquad \tau_{RL} = \frac{L}{R}
```

**x** é a tensão ou a corrente que muda: **x(0⁺)** é o valor inicial e **x(∞)**, o final. **τ** é a constante de tempo: depois de 1 τ, a mudança já fez cerca de 63% do caminho.

A tensão do capacitor e a corrente do indutor não saltam. Logo após fechar a chave, capacitor descarregado age como curto e indutor sem corrente age como aberto. Depois de cerca de 5τ, vale o regime permanente: capacitor aberto e indutor em curto.

Exemplo: 10 V, 1 kΩ e 100 µF. τ = 0,1 s. Em t = τ, o capacitor tem 6,32 V. Em t = 5τ, está praticamente em 10 V.

```pratica
tipo: classificar
id: chave
titulo: Curto ou aberto?
pedido: A fonte é contínua. Diga como a peça se comporta em cada momento.
grupos: Age como curto | Age como aberto
item: Capacitor descarregado, logo ao fechar a chave | Age como curto | A tensão dele não salta: começa em zero.
item: Capacitor depois de muito tempo | Age como aberto | Já carregou, e a corrente parou.
item: Indutor sem corrente, logo ao fechar a chave | Age como aberto | A corrente dele não salta: começa em zero.
item: Indutor depois de muito tempo | Age como curto | A corrente ficou constante.
```

### Resposta em frequência

Um filtro RC tem corte em ωc = 1/(RC). Nesse ponto o ganho é 0,707, ou −3 dB. Saída no capacitor dá passa-baixas; saída no resistor dá passa-altas.

Exemplo: 1 kΩ e 1 µF dão ωc = 1000 rad/s e fc ≈ 159 Hz. Ganho em decibéis: G = 20·log(Vs/Ve).

### Instalações e motores

- **Trifásico:** em estrela, VL = √3·Vf e IL = If. Em triângulo, VL = Vf e IL = √3·If. Em ambos, P = √3·VL·IL·cos φ.
- **Proteção:** disjuntor protege contra sobrecarga e curto. DR protege contra choque e fuga; o de 30 mA é o de proteção de pessoas.
- **Diagramas:** o multifilar mostra todos os condutores, o unifilar simplifica e o funcional mostra a lógica.
- **Motor CC:** a força contraeletromotriz vale E = Ke·ω. Portanto Ke se expressa em V/(rad/s).

```pratica
tipo: classificar
id: protecao
titulo: Disjuntor ou DR?
pedido: Diga qual proteção foi feita para cada situação.
grupos: Disjuntor | DR
item: Muitos aparelhos ligados juntos passam do limite do cabo | Disjuntor | É sobrecarga.
item: Uma pessoa toca em uma carcaça energizada, e a corrente vai para o terra por ela | DR | Parte da corrente que saiu não volta pelos condutores do circuito.
item: Fase e neutro se encostam | Disjuntor | É curto-circuito.
item: A isolação gasta deixa uma corrente pequena escapar para o terra | DR | É fuga. Para o disjuntor, essa corrente é pequena demais.
```

### Armadilhas de prova

- Trocar valor de pico por eficaz na potência.
- Esquecer que capacitor em série soma como resistor em paralelo.
- Usar mH e µF sem converter para H e F.
- Dar a resposta do equivalente quando a pergunta pede a potência em um só resistor.
- Esquecer que, no paralelo de duas cargas iguais, a corrente da fonte muda por causa da resistência interna.

### Agora é com você

```pratica
tipo: criar
id: armadilha
titulo: Crie uma questão com armadilha
pedido: Escolha uma das armadilhas acima. Monte uma questão em que a resposta errada é a de quem cai nela. Depois, mande para o seu colega resolver.
campo: A questão | Com números ou uma situação
campo: A resposta certa | E como chegar nela
campo: A resposta da armadilha | Que erro leva até ela?
modelo: Uma tensão de 100 V de pico alimenta um resistor de 10 Ω. Qual é a potência média?
modelo: Vef = 100 ÷ √2. P = Vef² ÷ R = 5.000 ÷ 10 = 500 W.
modelo: 1.000 W: quem usa o valor de pico no lugar do eficaz.
confira: A resposta errada vem de um erro comum, não de um chute
confira: Resolvi a minha própria questão
```

### Em dupla

Desenhe um circuito com uma fonte e dois resistores. Escreva os valores, como 12 V, 2 Ω e 4 Ω. O colega diz se estão em série ou em paralelo e calcula a corrente da fonte. Nesse exemplo, são 2 A em série e 9 A em paralelo. Depois, troquem os papéis.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
