É a eletrônica que está no carregador do celular, na lâmpada de LED e no no-break.

Este módulo cobre os itens 2.1, 2.2, 2.3 e 2.5 do edital e valeu 5 questões em 2023. A prova pediu polarização de transistor, amplificador operacional e reconhecimento de esquemas.

### Diodos e retificadores

O diodo de silício conduz a partir de cerca de 0,7 V em polarização direta. O Zener trabalha reversamente e fixa a tensão em Vz. O LED tem queda maior, em geral de 1,8 V a 3,3 V.

<figure class="desenho compacto"><svg viewBox="0 0 340 222" role="img" aria-label="Ponte de quatro diodos com a fonte alternada no meio e a carga à direita. A corrente sai da fonte, passa por um diodo, pela carga e por um segundo diodo antes de voltar. Cada diodo tira 0,7 volt.">
<g fill="currentColor" font-size="14">
<g transform="translate(0 -24)">
<path d="M150 40L230 120M150 200L70 120" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M125 120H70L150 40H305V95M305 145V200H150L230 120H175" fill="none" stroke="#e8590c" stroke-width="3.5"/>
<circle cx="150" cy="120" r="24" fill="#1f63c4" fill-opacity=".35" stroke="currentColor" stroke-width="2.5"/>
<path d="M137 120q6.5 -14 13 0t13 0" fill="none" stroke="currentColor" stroke-width="2.5"/>
<g transform="translate(110 80) rotate(-45)"><path d="M-10 -10L9 0L-10 10Z" fill="#e8590c"/><path d="M9 -11V11" stroke="#e8590c" stroke-width="3.5"/></g>
<g transform="translate(190 160) rotate(-45)"><path d="M-10 -10L9 0L-10 10Z" fill="#e8590c"/><path d="M9 -11V11" stroke="#e8590c" stroke-width="3.5"/></g>
<g transform="translate(190 80) rotate(-135)"><path d="M-10 -10L9 0L-10 10Z" fill="currentColor"/><path d="M9 -11V11" stroke="currentColor" stroke-width="3.5"/></g>
<g transform="translate(110 160) rotate(-135)"><path d="M-10 -10L9 0L-10 10Z" fill="currentColor"/><path d="M9 -11V11" stroke="currentColor" stroke-width="3.5"/></g>
<rect x="294" y="96" width="22" height="48" fill="#1f63c4" fill-opacity=".35" stroke="currentColor" stroke-width="2.5"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(240 40) rotate(0)" fill="#e8590c"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(230 200) rotate(180)" fill="#e8590c"/>
<text x="94" y="68" text-anchor="end" font-weight="700">0,7 V</text>
<text x="208" y="182" font-weight="700">0,7 V</text>
<text x="286" y="125" text-anchor="end">Carga</text>
<text x="150" y="88" text-anchor="middle">Fonte</text>
<text x="170" y="234" text-anchor="middle" font-size="13">Na outra metade da onda, agem os outros 2.</text>
</g>
</g></svg><figcaption>A corrente sempre passa por 2 diodos: perde 1,4&nbsp;V.</figcaption></figure>

| Retificador | Tensão média ideal | Frequência de ondulação | Diodos conduzindo por vez |
| --- | --- | --- | --- |
| Meia onda | Vp / π | f | 1 |
| Onda completa com center tap | 2·Vp / π | 2f | 1 |
| Ponte | 2·Vp / π | 2f | 2 |

Com filtro capacitivo, a ondulação é aproximadamente ΔV = I / (fr·C), em que fr é a frequência de ondulação.

Exemplo de resistor de LED: fonte de 12 V, 3 LEDs de 2 V em série e 20 mA. R = (12 − 6) / 0,02 = 300 Ω.

Exemplo de regulador Zener: entrada de 15 V, Zener de 9 V e resistor de 300 Ω. A corrente no resistor é de 20 mA. Com carga de 10 mA, sobram 10 mA no Zener.

```pratica
tipo: conta
id: led
titulo: Que resistor o LED pede?
var: n = 1..4
pedido: Uma fonte de 12 V alimenta {n} LED(s) de 2 V em série. A corrente deve ser de 20 mA.
dica: Tire da fonte a queda dos LEDs. O que sobra fica no resistor. 20 mA é 0,02 A.
pergunta: Tensão que sobra no resistor | 12-2*n | 12 − {n} × 2 = {12-2*n} V | V
pergunta: Resistor | (12-2*n)/0.02 | {12-2*n} ÷ 0,02 = {(12-2*n)/0.02} Ω | Ω
```

```pratica
tipo: conta
id: zener
unidade: mA
titulo: Quanto sobra no Zener?
var: e = 18..27 passo 3
pedido: Um regulador recebe {e} V. O Zener é de 9 V, o resistor é de 300 Ω e a carga consome 10 mA.
dica: O resistor fica com o que sobra da entrada: {e} − 9. A corrente dele se divide entre a carga e o Zener.
pergunta: Corrente no resistor | (e-9)*10/3 | ({e} − 9) ÷ 300 = {(e-9)/300} A = {(e-9)*10/3} mA
pergunta: Corrente no Zener | (e-9)*10/3-10 | {(e-9)*10/3} − 10 = {(e-9)*10/3-10} mA
```

### Transistor bipolar (TJB)

```latex
I_E = I_C + I_B \qquad I_C = \beta I_B \qquad V_{BE} \approx 0{,}7\ \text{V}
```

**B** é a base, **C** o coletor e **E** o emissor. **β** é o ganho: quantas vezes a corrente do coletor é maior que a da base.

| Região | Junção BE | Junção BC | Uso |
| --- | --- | --- | --- |
| Corte | Reversa | Reversa | Chave aberta |
| Ativa | Direta | Reversa | Amplificador |
| Saturação | Direta | Direta | Chave fechada, VCE ≈ 0,2 V |

Exemplo de polarização fixa: VCC = 15 V, RB = 1,43 MΩ, RC = 5 kΩ e β = 100.

1. IB = (15 − 0,7) / 1,43 MΩ = 10 µA.
2. IC = 100 × 10 µA = 1 mA.
3. VCE = 15 − 1 mA × 5 kΩ = 10 V.
4. Como VCE > 0,2 V, o transistor está na região ativa.

Polarização por divisor: calcule VB pelo divisor, faça VE = VB − 0,7 e IE = VE / RE.

Exemplo de fonte de corrente para LEDs: VCC = 12 V, base fixa em 2,7 V e RE = 200 Ω. VE = 2 V e IC ≈ 10 mA. Sobra 12 − 2 − 0,2 = 9,8 V para LEDs de 1,8 V. Cabem 5 LEDs, pois 6 pediriam 10,8 V.

| Configuração | Entrada | Saída | Ganho de tensão | Traço marcante |
| --- | --- | --- | --- | --- |
| Emissor comum | Base | Coletor | Alto, invertido | Mais usada como amplificador |
| Coletor comum | Base | Emissor | Cerca de 1 | Seguidor, boa impedância de entrada |
| Base comum | Emissor | Coletor | Alto, sem inversão | Baixa impedância de entrada |

```pratica
tipo: conta
id: tjb
titulo: Polarize o transistor
var: b = 10..20 passo 5
pedido: VCC = 15 V, RC = 5 kΩ e β = 100. A corrente de base é de {b} µA. Considere a região ativa.
dica: IC = β × IB. Depois, VCE = VCC − IC × RC. Miliampere vezes quilo-ohm dá volt.
pergunta: IC | b/10 | 100 × {b} µA = {b/10} mA | mA
pergunta: VCE | 15-b/2 | 15 − {b/10} × 5 = {15-b/2} V | V
```

### MOSFET

O MOSFET é controlado por tensão e sua porta quase não drena corrente. O canal N de enriquecimento conduz quando VGS passa da tensão de limiar Vt.

```latex
I_D = \tfrac{1}{2} k (V_{GS} - V_t)^2 \quad (\text{saturação}) \qquad P_{cond} = R_{DS(on)} I_D^2
```

Exemplo: k = 2 mA/V², Vt = 2 V e VGS = 4 V. ID = ½ × 2 × 2² = 4 mA.

```pratica
tipo: conta
id: mosfet
unidade: mA
titulo: Quanto o MOSFET conduz?
var: g = 5..7
pedido: Um MOSFET canal N tem k = 2 mA/V² e Vt = 2 V. Quando ele conduz, está na saturação.
dica: Primeiro veja se VGS passa de Vt. Se passar, faça VGS − Vt, eleve ao quadrado e multiplique por ½ × k, que aqui é 1.
pergunta: Corrente com VGS = {g} V | (g-2)*(g-2) | ½ × 2 × ({g} − 2)² = {(g-2)*(g-2)} mA
pergunta: Corrente com VGS = 1 V | 0 | VGS está abaixo de Vt: o MOSFET não conduz.
```

Comparação rápida: o TJB é controlado por corrente e o MOSFET por tensão. Em eletrônica de potência, o MOSFET chaveia mais rápido em baixas e médias tensões.

### Amplificador operacional ideal

O amplificador operacional (amp-op) aumenta sinais. Realimentação negativa é levar parte da saída de volta à entrada inversora (−), para o circuito se corrigir. É como regular o chuveiro: você sente a água e ajusta a torneira.

Com ela, use duas regras: tensão igual nas duas entradas e corrente zero nas entradas.

**Ve** é a entrada e **Vs**, a saída. **Rf** é o resistor que traz a saída de volta. **Ri** é o resistor por onde o sinal entra.

| Circuito | Saída | Observação |
| --- | --- | --- |
| Inversor | Vs = −(Rf/Ri)·Ve | Resistência de entrada = Ri |
| Não inversor | Vs = (1 + Rf/Ri)·Ve | Entrada muito alta |
| Seguidor | Vs = Ve | Isola estágios |
| Somador inversor | Vs = −Rf·(V1/R1 + V2/R2) | Soma ponderada |
| Diferencial | Vs = (R2/R1)·(V+ − V−) | Exige R4/R3 = R2/R1 |
| Integrador | Vs = −(1/RC)·∫Ve dt | Capacitor na realimentação |
| Comparador | Satura em ±Vsat | Sem realimentação negativa |

Exemplo: inversor com Ri = 10 kΩ, Rf = 47 kΩ e Ve = 0,2 V dá Vs = −0,94 V.

Exemplo de não inversor com Ri = 10 kΩ, Rf = 25 kΩ e Ve = 2 V:

1. Rf ÷ Ri = 25 ÷ 10 = 2,5.
2. Ganho: 1 + 2,5 = 3,5.
3. Vs = 3,5 × 2 = 7 V.

```pratica
tipo: conta
id: ganhos
titulo: Os mesmos resistores, dois circuitos
var: a = 2..6
pedido: Você tem Ri = 10 kΩ e Rf = {10*a} kΩ. Monte primeiro um inversor e depois um não inversor, com Ve = 2 V.
dica: No inversor, o ganho é Rf ÷ Ri com sinal de menos. No não inversor, some 1 a Rf ÷ Ri.
pergunta: Ganho do inversor, sem o sinal de menos | a | {10*a} ÷ 10 = {a}. Com o sinal, o ganho é −{a} | vezes
pergunta: Ganho do não inversor | 1+a | 1 + {a} = {1+a} | vezes
pergunta: Saída do não inversor | (1+a)*2 | {1+a} × 2 = {(1+a)*2} V | V
```

No diferencial, R1 liga a entrada inversora, R2 realimenta, R3 liga a entrada não inversora e R4 vai ao terra. Com a outra fonte zerada, a fonte da entrada inversora vê R1. A fonte da não inversora vê R3 + R4.

Produto ganho-banda: se GBW = 1 MHz e o ganho é 20, a banda é 50 kHz.

```questao
Um amplificador inversor com amp-op tem Rf = 100 kΩ e Rin = 10 kΩ. O ganho é
A) +10
*B) −10
C) +11
D) −0,1
> No inversor, G = −Rf/Rin = −100/10 = −10. O não inversor teria 1 + Rf/Rin = 11.
```

```pratica
tipo: conta
id: ampop
unidade: V
titulo: Dois amplificadores, mesmos resistores
var: k = 2..9
var: v = 1..3
pedido: Ri = 10 kΩ e Rf = {k*10} kΩ. A entrada é de {v} V. Considere amplificadores ideais, sem saturação.
dica: Inversor: −(Rf/Ri) × Ve. Não inversor: (1 + Rf/Ri) × Ve. O sinal conta.
pergunta: Saída do inversor | 0-k*v | −{k} × {v} = {0-k*v} V
pergunta: Saída do não inversor | (1+k)*v | (1 + {k}) × {v} = {(1+k)*v} V
```

```pratica
tipo: criar
id: cola
titulo: Sua cola de amp-op
pedido: Monte uma cola curta, de memória. Depois confira na aula.
campo: As duas regras do amp-op ideal | Com realimentação negativa
campo: Como reconheço o inversor | Onde entra o sinal?
campo: Quando as regras não valem | Dê um exemplo
modelo: As duas entradas têm a mesma tensão e não recebem corrente.
modelo: O sinal chega pela entrada negativa, passando por Ri.
modelo: Sem realimentação negativa, como no comparador: a saída satura.
confira: Fiz de memória antes de conferir
confira: Cabe em um cartão
```

### Transdutores

Transdutor converte uma grandeza física em outra, em geral elétrica. Exemplos: extensômetro (deformação em resistência), termopar (temperatura em tensão), Pt100 (temperatura em resistência), LVDT (deslocamento em tensão) e piezoelétrico (força em carga).

A ponte de Wheatstone equilibra quando R1·R4 = R2·R3. Ela é o circuito típico de leitura de sensores resistivos.

### Tiristores

| Dispositivo | Conduz em | Dispara por | Corta quando |
| --- | --- | --- | --- |
| SCR | Um sentido | Pulso de gatilho | Corrente cai abaixo da de manutenção |
| TRIAC | Dois sentidos | Pulso de gatilho | Corrente passa por zero |
| DIAC | Dois sentidos | Tensão de ruptura | Tensão cai; usado para disparar TRIAC |

Um retificador de meia onda com SCR e ângulo de disparo α entrega Vméd = Vp·(1 + cos α) / (2π).

```pratica
tipo: classificar
id: tiristores
titulo: SCR, TRIAC ou DIAC?
pedido: Veja o sentido da corrente e o que dispara a peça.
grupos: SCR | TRIAC | DIAC
item: Conduz em um só sentido e dispara por pulso no gatilho | SCR | É como um diodo com hora para ligar.
item: Conduz nos dois sentidos e dispara por pulso no gatilho | TRIAC | Serve para controlar carga em corrente alternada.
item: Não tem gatilho e conduz quando a tensão passa da ruptura | DIAC | Por isso serve para disparar outra peça.
item: Costuma ser usado para disparar o TRIAC | DIAC | Dá um disparo firme no gatilho do outro.
```

### Conversores e nobreaks

A razão cíclica (D) é a parte do tempo em que a chave fica ligada. D = 0,75 quer dizer ligada em 75% do tempo.

| Conversor | Ganho ideal, com razão cíclica D | Como reconhecer o esquema |
| --- | --- | --- |
| Buck (abaixador) | Vs = D·Ve | Chave em série, diodo ao terra, indutor em série com a saída |
| Boost (elevador) | Vs = Ve / (1 − D) | Indutor na entrada, chave ao terra, diodo em série até a saída |
| Buck-boost | Vs = −Ve·D / (1 − D) | Chave em série, indutor ao terra, saída invertida |

Exemplo: boost com 24 V e D = 0,6 entrega 24 / 0,4 = 60 V.

A fonte chaveada retifica a rede, chaveia em alta frequência, usa transformador pequeno, retifica de novo e realimenta por PWM. Ela rende mais e pesa menos que a fonte linear, mas gera mais ruído.

O nobreak online tem dupla conversão: retificador, banco de baterias, inversor e chave de bypass. O inversor alimenta a carga o tempo todo, sem tempo de transferência. No offline, a carga só passa ao inversor quando a rede falha.

Conversores CA/CA variam tensão por controle de fase (gradador com TRIAC) ou também frequência (cicloconversor). O inversor de frequência usa estágio CC: CA → CC → CA, com PWM.

```pratica
tipo: classificar
id: conversores
titulo: Que conversor é este?
pedido: Use a posição das peças e o efeito na tensão.
grupos: Buck | Boost | Buck-boost
item: Chave em série e indutor em série com a saída | Buck | Abaixa a tensão: Vs = D × Ve.
item: Indutor na entrada e diodo em série até a saída | Boost | Eleva a tensão: Vs = Ve ÷ (1 − D).
item: Indutor ao terra e saída com polaridade invertida | Buck-boost | O sinal negativo é a marca dele.
item: 24 V na entrada e 60 V na saída, com a mesma polaridade | Boost | A saída subiu sem inverter.
```

```pratica
tipo: conta
id: razao-ciclica
unidade: V
titulo: Mesma chave, duas saídas
var: v = 8..24 passo 8
pedido: A entrada é de {v} V e a razão cíclica é D = 0,75. Calcule a saída ideal nos dois conversores.
dica: Buck: D × Ve. Boost: Ve ÷ (1 − D). Aqui, 1 − D = 0,25.
pergunta: Saída do buck | v*0.75 | 0,75 × {v} = {v*0.75} V: abaixou
pergunta: Saída do boost | v*4 | {v} ÷ 0,25 = {v*4} V: elevou
```

### Leitura de esquemas

1. Ache as alimentações e o terra.
2. Marque entrada e saída do sinal.
3. Separe polarização (CC) de sinal (CA): capacitores de acoplamento bloqueiam CC.
4. Para cada transistor, identifique por qual terminal o sinal entra e sai.

### Armadilhas de prova

- Aplicar IC = β·IB em saturação.
- Esquecer as duas quedas de diodo na ponte.
- Tratar frequência de ondulação da onda completa como f, em vez de 2f.
- Confundir o ganho do boost com o do buck: D no numerador é buck.

### Agora é com você

```pratica
tipo: criar
id: esquema
titulo: Dite um circuito
pedido: Escolha um circuito da aula e descreva só com palavras. Se puder, leia para um colega e peça que desenhe.
campo: O circuito | Nome e função
campo: As ligações | O que liga em quê?
campo: O que acontece na saída | Compare com a entrada
modelo: Amplificador inversor. Aumenta o sinal e troca a polaridade.
modelo: Ri vai do sinal à entrada negativa. Rf vai da saída à entrada negativa. A entrada positiva vai ao terra.
modelo: A saída é a entrada vezes −Rf/Ri. Com 10 kΩ e 47 kΩ, 0,2 V vira −0,94 V.
confira: Dá para desenhar só com o meu texto
confira: Falei do terra
```

### Em dupla

Explique sem olhar por que a ponte de diodos perde duas quedas de tensão, e não uma. O colega pergunta: "quantos diodos conduzem por vez?" e "quantos volts se perdem?". Confiram: são 2 diodos de 0,7 V, ou seja, 1,4 V.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
