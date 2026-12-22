Quem mede errado decide errado: é a medida que avisa se um tanque vai transbordar.

Este módulo cobre os itens 3.1, 3.2, 3.3 e 6.1 do edital e valeu 4 questões em 2023. Saiba conversões de unidade, o princípio de cada medidor e o vocabulário da metrologia.

### Sistema Internacional

As sete unidades de base são metro (m), quilograma (kg), segundo (s), ampere (A), kelvin (K), mol (mol) e candela (cd). Símbolo não tem plural nem ponto: 5 kg, não 5 kgs.

| Grandeza derivada | Unidade | Equivalência |
| --- | --- | --- |
| Força | newton (N) | kg·m/s² |
| Pressão | pascal (Pa) | N/m² |
| Energia | joule (J) | N·m |
| Potência | watt (W) | J/s |
| Tensão | volt (V) | W/A |
| Resistência | ohm (Ω) | V/A |
| Capacitância | farad (F) | C/V |
| Indutância | henry (H) | Wb/A |

```pratica
tipo: classificar
id: unidades
titulo: De base ou derivada?
pedido: São só sete unidades de base.
grupos: De base | Derivada
item: kelvin | De base | Mede a temperatura.
item: newton | Derivada | É kg·m/s².
item: ampere | De base | Mede a corrente.
item: volt | Derivada | É W/A.
```

### Instrumentos de bancada

- **Voltímetro:** em paralelo, com resistência interna alta.
- **Amperímetro:** em série, com resistência interna baixa.
- **Ohmímetro:** com o circuito desenergizado.
- **True RMS:** mede o valor eficaz correto de ondas não senoidais.
- **Frequencímetro:** conta ciclos em uma janela de tempo.

No osciloscópio, a tela é dividida em divisões. Multiplique divisões pela escala.

Exemplo: uma onda senoidal ocupa 4 divisões por ciclo, a 5 ms cada. De pico a pico, são 6 divisões, a 2 V cada.

1. Período, o tempo de um ciclo: 4 × 5 = 20 ms, ou 0,020 s.
2. Frequência: 1 ÷ 0,020 = 50 Hz.
3. Pico a pico (Vpp): 6 × 2 = 12 V.
4. Pico (Vp): metade, 6 V.
5. Eficaz (Vef): 6 ÷ 1,414 ≈ 4,24 V.

Acoplamento CA bloqueia o nível CC. Ponta ×10 divide o sinal por 10 e carrega menos o circuito.

```pratica
tipo: conta
id: osciloscopio
titulo: Leia a tela do osciloscópio
var: d = 2..4 passo 2
var: p = 2..8 passo 2
pedido: Um ciclo ocupa {d} divisões, com 5 ms por divisão. De pico a pico, são {p} divisões, com 2 V por divisão.
dica: Multiplique as divisões pela escala. A frequência é 1 ÷ período, com o período em segundos.
pergunta: Período | d*5 | {d} × 5 = {d*5} ms | ms
pergunta: Frequência | 200/d | 1 ÷ {d*5/1000} s = {200/d} Hz | Hz
pergunta: Tensão de pico | p | Pico a pico: {p*2} V. Metade: {p} V | V
```

### Pressão

| Unidade | Em kPa |
| --- | --- |
| 1 bar | 100 |
| 1 atm | 101,325 |
| 1 kgf/cm² | 98,07 |
| 1 psi | 6,895 |
| 1 mmHg | 0,1333 |

Pressão absoluta = pressão manométrica + pressão atmosférica. Pressão diferencial é a diferença entre dois pontos. Medidores comuns: tubo de Bourdon, diafragma, célula capacitiva e extensômetro.

### Temperatura

```latex
T(K) = T(^{\circ}C) + 273{,}15 \qquad T(^{\circ}F) = 1{,}8\, T(^{\circ}C) + 32
```

| Sensor | Princípio | Ponto de atenção |
| --- | --- | --- |
| Pt100 | Resistência vale 100 Ω a 0 °C e sobe cerca de 0,385 Ω/°C | Ligação a 3 fios compensa os cabos |
| Termopar | Efeito Seebeck: duas ligas geram tensão | Exige compensação da junção fria e cabo apropriado |
| Termistor NTC | Resistência cai com a temperatura | Não linear |

Tipos de termopar frequentes: J (ferro-constantan), K (cromel-alumel), T (cobre-constantan) e S (platina-ródio, alta temperatura).

```pratica
tipo: conta
id: temperatura
titulo: Converta a temperatura
var: t = 10..100 passo 10
pedido: O termômetro marca {t} °C.
dica: Kelvin: some 273,15. Fahrenheit: multiplique por 1,8 e some 32.
pergunta: Em kelvin | t+273.15 | {t} + 273,15 = {t+273.15} K | K
pergunta: Em Fahrenheit | 1.8*t+32 | 1,8 × {t} + 32 = {1.8*t+32} °F | °F
```

### Nível

Medição direta: visor, flutuador, radar e ultrassom. Medição indireta: pressão diferencial, empuxo (displacer), capacitivo e borbulhador.

Por pressão diferencial, h = ΔP / (ρ·g). Exemplo: 40 kPa com ρ = 800 kg/m³ e g = 10 m/s² dão h = 5 m.

### Vazão

```latex
Q = k\sqrt{\Delta P}
```

Exemplo: se o ΔP na placa de orifício quadruplica, a vazão dobra. A relação é com a raiz, não com o quadrado.

| Medidor | Princípio | Observação |
| --- | --- | --- |
| Placa de orifício, Venturi, Pitot | Pressão diferencial | Barato e muito usado; placa gera perda de carga |
| Turbina | Rotação proporcional à velocidade | Exige fluido limpo |
| Eletromagnético | Lei de Faraday | Só fluido condutivo |
| Ultrassônico | Tempo de trânsito | Pode ser não intrusivo |
| Vortex | Frequência de vórtices | Sem partes móveis |
| Coriolis | Força de Coriolis em tubos vibrando | Mede massa e densidade diretamente |
| Deslocamento positivo | Volumes fixos | Usado em custódia |

```pratica
tipo: classificar
id: vazao
titulo: Escolha o medidor de vazão
pedido: Ligue a situação ao medidor.
grupos: Eletromagnético | Turbina | Coriolis | Placa de orifício
item: O fluido precisa conduzir eletricidade | Eletromagnético | Ele usa a Lei de Faraday.
item: Preciso da massa e da densidade diretamente | Coriolis | Os tubos vibrando sentem a massa.
item: Uma peça gira, então o fluido deve ser limpo | Turbina | Sujeira trava ou desgasta a peça.
item: É barata, mas causa perda de carga | Placa de orifício | A vazão sai da raiz da diferença de pressão.
```

### Massa e densidade

Massa é medida por célula de carga, balança ou Coriolis. Densidade: ρ = m/V, em kg/m³. Densidade relativa compara com a água e não tem unidade.

### Sinal 4–20 mA

<figure class="desenho compacto"><svg viewBox="0 0 340 250" role="img" aria-label="Um tanque de 0 a 10 metros ao lado de uma régua de 4 a 20 miliampères. Vazio dá 4, metade dá 12 e cheio dá 20.">
<g fill="currentColor" font-size="14">
<rect x="50" y="125" width="100" height="85" fill="#1f63c4" opacity=".35"/>
<path d="M50 40V210H150V40" fill="none" stroke="currentColor" stroke-width="3"/>
<line x1="50" y1="125" x2="230" y2="125" stroke="#e8590c" stroke-width="2.5" stroke-dasharray="6 4"/>
<text x="42" y="46" text-anchor="end">10 m</text><text x="42" y="130" text-anchor="end">5 m</text><text x="42" y="214" text-anchor="end">0 m</text>
<line x1="240" y1="40" x2="240" y2="210" stroke="currentColor" stroke-width="3"/>
<g stroke="currentColor" stroke-width="3"><line x1="232" y1="40" x2="248" y2="40"/><line x1="232" y1="125" x2="248" y2="125"/><line x1="232" y1="210" x2="248" y2="210"/></g>
<text x="256" y="46">20 mA</text><text x="256" y="131" font-weight="700">12 mA</text><text x="256" y="215">4 mA</text>
<text x="100" y="24" text-anchor="middle" font-weight="700">Tanque</text><text x="244" y="24" text-anchor="middle" font-weight="700">Sinal</text>
<text x="170" y="240" text-anchor="middle" font-size="13">Vazio dá 4, não zero.</text>
</g></svg><figcaption>Meio tanque, meio caminho entre 4 e 20: 12 mA.</figcaption></figure>

O padrão de campo usa 4 mA em 0% e 20 mA em 100%. O zero vivo permite detectar fio rompido, porque 0 mA não é um valor válido. O equivalente pneumático é de 3 a 15 psi.

```latex
I = 4 + 16 \cdot \frac{PV - LRV}{URV - LRV}
```

**PV** é o valor medido. **LRV** é o começo da faixa e **URV**, o fim.

Exemplo: faixa de 0 a 10 bar e 7,5 bar medidos. I = 4 + 16 × 0,75 = 16 mA. Em um resistor de 250 Ω, o sinal vira 1 a 5 V.

Para voltar da corrente à medida, tire 4 e divida por 16.

Exemplo: chegaram 8 mA de um transmissor de 0 a 10 bar.

1. 8 − 4 = 4.
2. 4 ÷ 16 = 0,25, ou 25% da faixa.
3. 25% de 10 bar = 2,5 bar.

```questao
Um transmissor de 0 a 100 °C com saída de 4 a 20 mA indica 10 mA. A temperatura é
A) 25 °C
*B) 37,5 °C
C) 50 °C
D) 62,5 °C
> (10 − 4) / 16 = 0,375, ou seja, 37,5% da faixa: 37,5 °C. Esquecer o zero vivo de 4 mA leva a 50 °C.
```

```pratica
tipo: conta
id: sinal
unidade: mA
titulo: De pressão para corrente
var: p = 0..10
pedido: Um transmissor mede de 0 a 10 bar e envia de 4 a 20 mA. Agora ele mede {p} bar.
dica: O zero já vale 4 mA. Os outros 16 mA se dividem pelos 10 bar.
pergunta: Corrente enviada | 4+1.6*p | 4 + 16 × {p}/10 = {4+1.6*p} mA
pergunta: Quanto da faixa já foi usado | p*10 | {p} ÷ 10 = {p*10}% | %
```

```pratica
tipo: criar
id: inventar-transmissor
titulo: Invente um transmissor
pedido: Escolha a faixa de um tanque e o nível medido. Calcule a corrente que o transmissor de 4 a 20 mA envia.
campo: Meu transmissor | Faixa, medida e corrente
modelo: Tanque de 0 a 8 m, com 2 m de nível: 4 + 16 × 2 ÷ 8 = 8 mA. Vazio, ele envia 4 mA.
confira: A corrente ficou entre 4 e 20 mA
confira: Tanque vazio dá 4 mA, não zero
```

### Metrologia

| Termo | Definição curta |
| --- | --- |
| Exatidão | Proximidade do valor verdadeiro |
| Precisão | Proximidade entre medições repetidas |
| Repetibilidade | Precisão nas mesmas condições |
| Reprodutibilidade | Precisão em condições diferentes |
| Resolução | Menor variação perceptível na indicação |
| Sensibilidade | Variação da saída por variação da entrada |
| Histerese | Leitura muda com o sentido da variação |
| Deriva | Mudança lenta da indicação com o tempo |
| Incerteza | Faixa de dúvida atribuída ao resultado |
| Calibração | Compara com padrão e registra; não é ajuste |
| Ajuste | Intervenção para corrigir o instrumento |
| Rastreabilidade | Cadeia documentada até um padrão de referência |

Os três ramos: científica (padrões de mais alto nível), industrial (produção e calibração) e legal (comércio, saúde, segurança e ambiente, com exigência regulamentar).

Erro = indicação − valor verdadeiro. Correção = −erro. Exemplo: leitura de 102 kPa com padrão de 100 kPa tem erro de +2 kPa e correção de −2 kPa.

```pratica
tipo: classificar
id: metrologia
titulo: Que termo é este?
pedido: Escolha o termo da metrologia.
grupos: Exatidão | Repetibilidade | Calibração | Ajuste
item: Cinco leituras quase iguais, nas mesmas condições | Repetibilidade | As leituras concordam entre si.
item: A leitura ficou muito perto do valor verdadeiro | Exatidão | Compara com o valor verdadeiro.
item: Comparar com um padrão e registrar a diferença | Calibração | Compara e registra, mas não corrige.
item: Mexer no instrumento para corrigir a indicação | Ajuste | É a intervenção.
```

### Armadilhas de prova

- Usar g/cm³ em ρ·g·h sem converter. Lembre: 0,8 g/cm³ = 800 kg/m³.
- Aplicar proporção direta de vazão com ΔP.
- Confundir precisão com exatidão.
- Dizer que calibrar é ajustar.

### Agora é com você

```pratica
tipo: criar
id: sensor
titulo: Escolha um sensor e defenda
pedido: Um tanque de água, aberto, precisa enviar o nível para a sala de controle. Escolha como medir.
campo: Minha escolha | Um medidor da aula
campo: Por que serve | Ligue à situação
campo: O que pode dar errado | Um cuidado
modelo: Transmissor de pressão no fundo do tanque.
modelo: A pressão cresce com a altura da água, e o sinal de 4–20 mA chega à sala.
modelo: Se a densidade do líquido mudar, a conta do nível muda. Preciso conferir.
confira: Usei uma característica da situação
confira: Escrevi um limite da minha escolha
```

### Em dupla

Diga um valor de 4 a 20 mA e uma faixa, como 12 mA em um tanque de 0 a 10 m. O colega diz o nível. Nesse exemplo são 5 m, a metade da faixa.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
