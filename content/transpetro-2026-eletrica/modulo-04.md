Transformador e motor estão no poste da rua, no portão e na bomba-d'água.

Este módulo cobre os itens 5.1 a 5.5 do edital e valeu 5 questões em 2023. Motores são o termo mais frequente nas provas antigas de Elétrica.

### Eletromagnetismo aplicado

```latex
F = B I L \,\text{sen}\,\theta \qquad e = -N\frac{d\Phi}{dt} \qquad \Phi = B A
```

**F** é a força, **B** o campo magnético, **I** a corrente, **L** o comprimento do fio e **θ** o ângulo entre o fio e o campo. Na segunda fórmula, **e** é a tensão induzida, **N** o número de espiras e **Φ** o fluxo magnético, que é campo vezes área.

- **Força em condutor:** F = I·L × B. Use a regra da mão esquerda (motor) ou o produto vetorial.
- **Faraday:** variação de fluxo induz tensão.
- **Lenz:** a corrente induzida se opõe à variação que a criou; daí o sinal negativo.

Exemplo: um fio de 0,5 m leva 20 A para cima na página. O campo de 0,8 T entra na página.

1. Tamanho da força: F = 0,8 × 20 × 0,5 = 8 N.
2. Direção: abra polegar, indicador e médio da mão esquerda, em ângulo reto entre si. O indicador aponta o campo. O médio aponta a corrente. O polegar mostra a força: para a esquerda.

```pratica
tipo: conta
id: forca-fio
titulo: Que força o fio sente?
var: i = 10..50 passo 10
var: l = 1..4
pedido: Um fio reto de {l} m leva {i} A. Ele cruza em ângulo reto um campo de 0,5 T. Calcule a força no fio e o que acontece com o dobro da corrente.
dica: Em ângulo reto, o seno vale 1. Então F = B × I × L.
pergunta: Força | 0.5*i*l | 0,5 × {i} × {l} = {0.5*i*l} N | N
pergunta: Força com o dobro da corrente | i*l | A força também dobra: {i*l} N | N
```

### Transformadores

```latex
\frac{V_1}{V_2} = \frac{N_1}{N_2} = \frac{I_2}{I_1} \qquad \eta = \frac{P_{saída}}{P_{saída} + P_{ferro} + P_{cobre}}
```

O número 1 indica o primário (entrada) e o 2, o secundário (saída). **N** é o número de espiras e **η**, o rendimento.

<figure class="desenho compacto"><svg viewBox="0 0 340 240" role="img" aria-label="Transformador: um núcleo em forma de moldura. No lado esquerdo, 10 espiras ligadas a 220 volts. No direito, 5 espiras entregam 110 volts. O fluxo magnético circula pelo núcleo e atravessa as duas bobinas.">
<g fill="currentColor" font-size="14">
<path d="M95 40H245V220H95ZM131 76V184H209V76Z" fill-rule="evenodd" fill="#1f63c4" fill-opacity=".3" stroke="currentColor" stroke-width="2"/>
<path d="M113 58H227V202H113Z" fill="none" stroke="#e8590c" stroke-width="3" stroke-linejoin="round" stroke-dasharray="8 5"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(172 58) rotate(0)" fill="#e8590c"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(168 202) rotate(180)" fill="#e8590c"/>
<path d="M90 88L136 83M90 98L136 93M90 108L136 103M90 118L136 113M90 128L136 123M90 138L136 133M90 148L136 143M90 158L136 153M90 168L136 163M90 178L136 173" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M204 113L250 108M204 123L250 118M204 133L250 128M204 143L250 138M204 153L250 148" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M90 88H20M90 178H20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M250 108H320M250 148H320" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="20" cy="88" r="3.5" fill="currentColor"/>
<circle cx="20" cy="178" r="3.5" fill="currentColor"/>
<circle cx="320" cy="108" r="3.5" fill="currentColor"/>
<circle cx="320" cy="148" r="3.5" fill="currentColor"/>
<text x="170" y="28" text-anchor="middle">núcleo</text>
<text x="170" y="135" text-anchor="middle" font-weight="700">fluxo</text>
<text x="45" y="68" text-anchor="middle">Primário</text>
<text x="50" y="138" text-anchor="middle" font-weight="700">220 V</text>
<text x="45" y="210" text-anchor="middle">10 espiras</text>
<text x="295" y="68" text-anchor="middle">Secundário</text>
<text x="290" y="133" text-anchor="middle" font-weight="700">110 V</text>
<text x="295" y="210" text-anchor="middle">5 espiras</text>
</g></svg><figcaption>O fluxo liga os dois: metade das espiras, metade da tensão.</figcaption></figure>

| Perda | Onde ocorre | Como reduzir | Ensaio que mede |
| --- | --- | --- | --- |
| Histerese | Núcleo | Aço-silício de grão orientado | A vazio |
| Correntes parasitas (Foucault) | Núcleo | Laminar o núcleo com chapas isoladas | A vazio |
| Cobre (Joule) | Enrolamentos | Condutor de maior seção | Em curto-circuito |

O índice horário indica a defasagem entre as tensões de linha do primário e do secundário, em múltiplos de 30°. Em Dyn1, o secundário fica 30° atrasado; em Dyn11, 330° atrasado, o que equivale a 30° adiantado. A questão de Dy5 da prova de 2023 foi anulada.

Para ligar transformadores em paralelo, exija a mesma relação de transformação, o mesmo índice horário, a mesma sequência de fases e impedâncias percentuais próximas. Potências iguais não são obrigatórias.

```questao
Um transformador ideal de 220 V para 22 V alimenta uma carga que puxa 5 A no secundário. A corrente no primário é
A) 50 A
B) 5 A
*C) 0,5 A
D) 0,05 A
> A potência se conserva: a tensão caiu 10 vezes, então a corrente do primário é 10 vezes menor, 5/10 = 0,5 A.
```

```pratica
tipo: classificar
id: perdas
titulo: Onde está a perda?
pedido: Ligue a frase à perda do transformador.
grupos: Histerese | Correntes parasitas | Cobre
item: Diminui quando o núcleo é feito de chapas isoladas | Correntes parasitas | Laminar corta o caminho dessas correntes.
item: Medida no ensaio em curto-circuito | Cobre | Nesse ensaio, a corrente nos enrolamentos é a nominal.
item: Vem de magnetizar e desmagnetizar o núcleo a cada ciclo | Histerese | O aço-silício de grão orientado reduz essa perda.
item: Cresce com o quadrado da corrente | Cobre | É o efeito Joule: R × I².
```

```pratica
tipo: criar
id: inventar-trafo
titulo: Projete um transformador no papel
pedido: Escolha a tensão de entrada e a de saída. Com 1.000 espiras na entrada, quantas precisa na saída?
campo: Meu transformador | Tensões e espiras
modelo: De 220 V para 11 V: 1.000 × 11 ÷ 220 = 50 espiras na saída.
confira: A proporção das espiras é igual à das tensões
confira: Se a tensão diminuiu, as espiras também diminuíram
```

### Motor de indução trifásico

```latex
n_s = \frac{120 f}{p} \qquad s = \frac{n_s - n}{n_s}
```

**ns** é a velocidade síncrona, a do campo que gira. **n** é a velocidade do rotor, **f** a frequência, **p** o número de polos e **s** o escorregamento: quanto o rotor fica para trás.

Exemplo: 6 polos em 60 Hz dão ns = 1.200 rpm. Girando a 1.164 rpm, s = 36/1.200 = 3%.

O rotor nunca alcança a velocidade síncrona com carga; se alcançasse, não haveria indução. A corrente de partida direta fica, em geral, entre 6 e 8 vezes a nominal.

```questao
A velocidade síncrona de um motor de 4 polos em 60 Hz é
A) 3.600 rpm
*B) 1.800 rpm
C) 1.200 rpm
D) 900 rpm
> ns = 120 × f / p = 120 × 60 / 4 = 1.800 rpm. O rotor do motor de indução gira um pouco abaixo disso.
```

```pratica
tipo: conta
id: motor
unidade: rpm
titulo: Velocidade do motor
var: p = 2..8 passo 2
var: s = 2..5
pedido: Um motor de indução de {p} polos está em 60 Hz, com escorregamento de {s}%.
dica: ns = 120 × f ÷ polos. O rotor gira um pouco abaixo: tire o escorregamento.
pergunta: Velocidade síncrona | 7200/p | 120 × 60 ÷ {p} = {7200/p} rpm
pergunta: Velocidade do rotor | 7200/p*(1-s/100) | {7200/p} × (1 − {s/100}) = {7200/p*(1-s/100)} rpm
```

### Máquinas síncronas

Giram exatamente na velocidade síncrona. Como gerador, a potência aparente é S = √3·VL·IL; em ligação Δ, a corrente de fase é IL/√3. Como motor, ajustando a excitação, pode operar com FP capacitivo e corrigir o fator de potência da instalação.

Exemplo: gerador de 60√3 kVA, 400 V, em Δ. IL = 60.000√3/(√3 × 400) = 150 A e If = 150/√3 = 50√3 ≈ 86,6 A.

### Máquinas de corrente contínua

```latex
E = V - I_a R_a \qquad P_{desenv} = E\, I_a \qquad P_{saída} = P_{desenv} - P_{rotacionais}
```

**V** é a tensão da rede. **E** é a tensão gerada dentro da armadura, a parte que gira. Ia e Ra são a corrente e a resistência da armadura. Aqui, **If** é a corrente de campo, não a de fase.

No motor shunt, a corrente da rede divide-se em corrente de campo (If = V/Rf) e corrente de armadura (Ia = IL − If).

Exemplo: 220 V, 30 A da rede, Rf = 110 Ω, Ra = 0,5 Ω e perdas rotacionais de 368 W.

1. Corrente de campo: If = 220 ÷ 110 = 2 A.
2. Corrente de armadura: Ia = 30 − 2 = 28 A.
3. Tensão gerada: E = 220 − 28 × 0,5 = 206 V.
4. Potência desenvolvida: 206 × 28 = 5.768 W.
5. Potência na saída: 5.768 − 368 = 5.400 W.

```pratica
tipo: conta
id: shunt
titulo: Motor shunt passo a passo
var: i = 22..42 passo 10
pedido: Um motor shunt de 220 V puxa {i} A da rede. Rf = 110 Ω e Ra = 0,5 Ω.
dica: Primeiro tire a corrente de campo: 220 ÷ 110 = 2 A. Depois, E = V − Ia × Ra.
pergunta: Corrente de armadura | i-2 | {i} − 2 = {i-2} A | A
pergunta: Tensão gerada | 220-(i-2)/2 | 220 − {i-2} × 0,5 = {220-(i-2)/2} V | V
```

| Excitação | Traço marcante |
| --- | --- |
| Shunt | Velocidade quase constante |
| Série | Alto torque de partida; não pode partir a vazio, pois dispara |
| Composta | Combina as duas |
| Independente | Controle fino de velocidade |

### Armadilhas de prova

- Dizer que laminar o núcleo reduz histerese; ela reduz correntes parasitas.
- Esquecer de subtrair a corrente de campo no motor shunt.
- Usar p como pares de polos em 120f/p; aqui p é o número de polos.

### Agora é com você

```pratica
tipo: criar
id: diagnostico
titulo: Escolha o motor
pedido: Escolha entre motor CC shunt, CC série e indução trifásico para uma máquina que você imaginar.
campo: A máquina | O que ela precisa fazer?
campo: O motor | Qual e por quê?
campo: O cuidado | O que não pode acontecer?
modelo: Um guindaste que parte com carga pesada.
modelo: CC série, porque tem alto torque de partida.
modelo: Não pode partir a vazio, porque dispara.
confira: O motivo usa uma característica do motor
confira: Escrevi um risco real
```

### Em dupla

Um explica como o transformador muda a tensão. O outro pergunta: "e por que ele não funciona com corrente contínua?". Pensem juntos e confiram na Lei de Faraday, no começo da aula. Dica: o fluxo precisa variar.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
