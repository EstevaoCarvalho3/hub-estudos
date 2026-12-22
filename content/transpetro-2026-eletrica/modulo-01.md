Com estas contas você descobre se um fio, um resistor ou uma bateria aguenta o que vai ser ligado nele.

Este módulo cobre o item 2 do edital e valeu 7 questões em 2023. Domine Ohm, Kirchhoff, Thévenin, fasores e os valores médio, eficaz e de pico.

### Corrente contínua

```latex
V = R I \qquad P = V I = R I^2 = \frac{V^2}{R} \qquad R = \frac{\rho L}{A}
```

**V** é a tensão (volts), **I** a corrente (ampères), **R** a resistência (ohms) e **P** a potência (watts). Na última fórmula, **ρ** é a resistividade do material, **L** o comprimento e **A** a área do fio.

- **Série:** resistências somam e a corrente é a mesma.
- **Paralelo:** a tensão é a mesma e 1/Req = Σ 1/R. Dois resistores: R1·R2/(R1 + R2).
- **Lei dos Nós:** a soma das correntes que entram em um nó é igual à soma das que saem.
- **Lei das Malhas:** a soma das tensões em um laço fechado é zero.

Série é uma fila com um caixa depois do outro: a dificuldade soma. Paralelo é abrir outro caixa ao lado: a fila anda mais fácil.

Exemplo: dois resistores de 20 Ω em paralelo, em série com um de 5 Ω, sob 30 V.

1. Paralelo de dois iguais: 20 ÷ 2 = 10 Ω.
2. Soma com o que está em série: 10 + 5 = 15 Ω.
3. Corrente: 30 ÷ 15 = 2 A.

```pratica
tipo: conta
id: misto
titulo: Paralelo primeiro, série depois
var: k = 1..4
pedido: Dois resistores de {4*k} Ω estão em paralelo. O conjunto está em série com um de {k} Ω, e a fonte tem 36 V.
dica: Dois resistores iguais em paralelo valem a metade de um. Depois some o que está em série.
pergunta: Resistência do paralelo | 2*k | {4*k} ÷ 2 = {2*k} Ω | Ω
pergunta: Resistência total | 3*k | {2*k} + {k} = {3*k} Ω | Ω
pergunta: Corrente da fonte | 36/(3*k) | 36 ÷ {3*k} = {36/(3*k)} A | A
```

Exemplo nodal: fonte de 100 V ligada ao nó por 10 Ω, com dois resistores de 10 Ω do nó ao terra. **V** é a tensão do nó. Entra (100 − V)/10 e saem duas correntes de V/10. Então (100 − V)/10 = 2V/10, ou seja, 100 − V = 2V e V = 33,3 V.

```questao
Dois resistores de 6 Ω em paralelo estão em série com um de 2 Ω, sob 10 V CC. A corrente total é
A) 1 A
*B) 2 A
C) 5 A
D) 0,5 A
> O paralelo de dois resistores iguais vale R/2 = 3 Ω. Somando 2 Ω, o total é 5 Ω, e I = 10/5 = 2 A.
```

```pratica
tipo: conta
id: paralelo
unidade: A
titulo: Paralelo com série
var: r = 4..12 passo 4
var: s = 2..6 passo 2
var: i = 1..5
pedido: Dois resistores de {r} Ω em paralelo estão em série com um de {s} Ω. A fonte é de {(r/2+s)*i} V.
dica: Dois resistores iguais em paralelo valem a metade de um. Depois some o que está em série.
pergunta: Resistência equivalente | r/2+s | {r} ÷ 2 + {s} = {r/2+s} Ω | Ω
pergunta: Corrente da fonte | i | {(r/2+s)*i} ÷ {r/2+s} = {i} A
```

### Thévenin, Norton e fonte real

Thévenin troca um circuito inteiro por uma fonte (Vth) em série com um resistor (Rth). Assim fica fácil achar a corrente em qualquer carga RL.

1. Retire a carga e calcule a tensão em aberto: é Vth.
2. Anule as fontes independentes: tensão vira curto e corrente vira aberto.
3. Calcule a resistência vista dos terminais: é Rth.
4. A corrente na carga é I = Vth/(Rth + RL).

Norton usa a mesma Rth em paralelo com In = Vth/Rth. Com fonte dependente, não anule a dependente; aplique uma fonte de teste.

Exemplo de resistência interna: uma bateria marca 11,2 V com 2 A e 10,8 V com 3 A. r = (11,2 − 10,8)/(3 − 2) = 0,4 Ω, e a f.e.m. é 11,2 + 0,4 × 2 = 12 V.

### Valores de uma onda senoidal

```latex
V_{ef} = \frac{V_p}{\sqrt{2}} \qquad V_{pp} = 2V_p \qquad V_{med,\,meia\ onda} = \frac{V_p}{\pi} \qquad V_{med,\,onda\ completa} = \frac{2V_p}{\pi}
```

**Vp** é o pico e Vpp vai de um pico ao outro. **Vef** é o valor eficaz: a tensão contínua que aqueceria igual. **Vmed** é a média da onda retificada.

Exemplo: pico de 212 V dá eficaz de 212/1,414 ≈ 150 V. A rede de 127 V eficazes tem pico de cerca de 180 V.

<figure class="desenho compacto"><svg viewBox="0 0 340 230" role="img" aria-label="Onda senoidal que sobe até o pico de 180 volts e desce até menos 180. Uma faixa constante em 127 volts marca o valor eficaz, a tensão contínua que aquece igual.">
<g fill="currentColor" font-size="14">
<rect x="58" y="65" width="270" height="60" fill="#1f63c4" opacity=".25"/>
<path d="M58 28V218" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
<path d="M58 125H330" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
<path d="M58 40H125.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-dasharray="4 4"/>
<path d="M58 210H260" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-dasharray="4 4"/>
<path d="M58 125L61.8 117.6L65.5 110.2L69.3 103L73 95.9L76.8 89.1L80.5 82.5L84.3 76.2L88 70.4L91.8 64.9L95.5 59.9L99.3 55.4L103 51.4L106.8 48L110.5 45.1L114.3 42.9L118 41.3L121.8 40.3L125.5 40L129.3 40.3L133 41.3L136.8 42.9L140.5 45.1L144.3 48L148 51.4L151.8 55.4L155.5 59.9L159.3 64.9L163 70.4L166.8 76.2L170.5 82.5L174.3 89.1L178 95.9L181.8 103L185.5 110.2L189.3 117.6L193 125L196.8 132.4L200.5 139.8L204.3 147L208 154.1L211.8 160.9L215.5 167.5L219.3 173.8L223 179.6L226.8 185.1L230.5 190.1L234.3 194.6L238 198.6L241.8 202L245.5 204.9L249.3 207.1L253 208.7L256.8 209.7L260.5 210L264.3 209.7L268 208.7L271.8 207.1L275.5 204.9L279.3 202L283 198.6L286.8 194.6L290.5 190.1L294.3 185.1L298 179.6L301.8 173.8L305.5 167.5L309.3 160.9L313 154.1L316.8 147L320.5 139.8L324.3 132.4L328 125" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<path d="M58 65H328" fill="none" stroke="#e8590c" stroke-width="3" stroke-linejoin="round"/>
<circle cx="125.5" cy="40" r="4" fill="currentColor"/>
<text x="52" y="45" text-anchor="end">180 V</text>
<text x="52" y="70" text-anchor="end" font-weight="700">127 V</text>
<text x="52" y="130" text-anchor="end">0</text>
<text x="52" y="215" text-anchor="end">−180 V</text>
<text x="125.5" y="28" text-anchor="middle">pico</text>
<text x="262" y="56" text-anchor="middle" font-weight="700">eficaz</text>
<text x="262" y="90" text-anchor="middle">contínua que</text>
<text x="262" y="108" text-anchor="middle">aquece igual</text>
<text x="125" y="145" text-anchor="middle">tempo</text>
</g></svg><figcaption>A onda chega a 180 V, mas aquece como 127 V contínuos.</figcaption></figure>

```questao
Uma rede de 380 V eficazes tem tensão de pico de cerca de
A) 269 V
*B) 537 V
C) 380 V
D) 760 V
> Vp = Vef × √2 = 380 × 1,414 ≈ 537 V. Dividir por √2 é o caminho inverso, do pico para o eficaz.
```

```pratica
tipo: criar
id: explicar-pico
titulo: 127 ou 180?
pedido: Um amigo leu que a tomada de 127 V chega a 180 V. Ele achou que era defeito. Explique em até duas frases.
campo: Minha explicação | Use pico e valor eficaz
modelo: Não é defeito: 180 V é o pico, o ponto mais alto da onda. 127 V é o valor eficaz, a tensão contínua que aqueceria igual: 180 ÷ 1,414 dá cerca de 127.
confira: Usei as palavras pico e eficaz
confira: Deixei claro que não é defeito
```

### Fasores e impedância

```latex
X_L = \omega L \qquad X_C = \frac{1}{\omega C} \qquad Z = R + j(X_L - X_C) \qquad \omega = 2\pi f
```

**Z** é a impedância, a oposição total à corrente. **XL** é a parte do indutor L e **XC**, a do capacitor C. **f** é a frequência, e j marca um giro de 90°. Fasor é uma seta que representa a onda: o tamanho é o pico e a direção é o ângulo.

Some senoides de mesma frequência somando fasores. Exemplo: 30 sen(ωt) + 40 sen(ωt + 90°) tem pico de √(30² + 40²) = 50 V.

No divisor RC, a saída no capacitor é Vo = Vi·XC/√(R² + XC²). Exemplo: R = 1 kΩ, XC = 1 kΩ e Vi = 10 V de pico dão Vo ≈ 7,07 V.

No indutor, a corrente atrasa 90° da tensão. No capacitor, adianta 90°. Em ressonância, XL = XC e ω0 = 1/√(LC).

### Resposta no tempo e função de transferência

```latex
\tau_{RC} = RC \qquad \tau_{RL} = \frac{L}{R} \qquad x(t) = x(\infty) + [x(0^+) - x(\infty)]\,e^{-t/\tau}
```

**τ** é a constante de tempo: depois de 1 τ, a mudança já fez cerca de 63% do caminho. **x(0⁺)** é o valor inicial e **x(∞)**, o final.

No domínio de Laplace, R vira R, L vira sL e C vira 1/(sC). Para um RLC série com saída na corrente:

```latex
G(s) = \frac{I(s)}{V(s)} = \frac{1}{R + sL + \frac{1}{sC}} = \frac{\frac{s}{L}}{s^2 + \frac{R}{L}s + \frac{1}{LC}}
```

### Armadilhas de prova

- Usar valor de pico na potência sem dividir por 2.
- Somar amplitudes de senoides defasadas em vez de somar fasores.
- Anular a fonte dependente no cálculo de Rth.
- Confundir resistência interna com resistência de carga no ensaio de bateria.

### Agora é com você

```pratica
tipo: criar
id: bateria
titulo: Crie uma questão de bateria
pedido: Invente uma questão sobre uma bateria com resistência interna e resolva. Criar a pergunta mostra se você entendeu.
campo: O enunciado | Tensão, resistência interna e carga
campo: A resolução | Passo a passo
campo: Uma alternativa errada que engana | E por que engana
modelo: Uma bateria de 12 V tem resistência interna de 1 Ω e alimenta 5 Ω. Qual a tensão na carga?
modelo: I = 12 ÷ (1 + 5) = 2 A. Na carga, V = 5 × 2 = 10 V.
modelo: 12 V. Engana quem esquece a queda na resistência interna.
confira: Refiz a conta e bateu
confira: A alternativa errada nasce de um erro comum
```

### Em dupla

Explique sem olhar por que uma tomada de 127 V chega a 180 V. O colega faz o papel de quem nunca ouviu falar em valor eficaz e pergunta tudo que não entender.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
