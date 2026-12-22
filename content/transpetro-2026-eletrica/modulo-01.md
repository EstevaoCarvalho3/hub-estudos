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

```questao
Uma tomada de 127 V eficazes tem tensão de pico de cerca de
A) 90 V
*B) 180 V
C) 127 V
D) 254 V
> Vp = Vef × √2 = 127 × 1,414 ≈ 180 V. Dividir por √2 é o caminho inverso, do pico para o eficaz.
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
