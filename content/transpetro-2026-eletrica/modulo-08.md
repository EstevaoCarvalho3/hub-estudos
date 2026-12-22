É o que faz um forno manter a temperatura e uma máquina parar quando o sensor manda.

Este módulo cobre o item 9 do edital e valeu 6 questões em 2023: amplificador operacional, lógica, PID, entrada de CLP, ganho crítico e função de transferência.

### Eletrônica analógica básica

- **Diodo de silício:** conduz a partir de cerca de 0,7 V em polarização direta.
- **Transistor como chave:** em corte, não conduz; em saturação, VCE ≈ 0,2 V.
- **Amplificador operacional ideal com realimentação negativa:** as duas entradas têm a mesma tensão (curto virtual) e não recebem corrente. Realimentar é ligar a saída de volta à entrada.
- **Comparador (sem realimentação negativa):** V+ é a entrada não inversora e V−, a inversora. A saída satura positiva se V+ > V− e negativa se V+ < V−.

Exemplo de comparador: referência de 4 V na entrada inversora e sinal Vi na não inversora. A saída é negativa quando Vi for menor que 4 V.

Ganho é quantas vezes a saída é maior que a entrada. **Rf** é o resistor entre a saída e a entrada inversora. **Ri** é o outro resistor ligado à entrada inversora.

| Circuito com amp-op | Ganho |
| --- | --- |
| Inversor | −Rf/Ri |
| Não inversor | 1 + Rf/Ri |
| Seguidor | 1 |

```questao
A queda de tensão típica de um diodo de silício conduzindo diretamente é de cerca de
A) 0,2 V
*B) 0,7 V
C) 1,5 V
D) 5 V
> Diodos de silício caem cerca de 0,7 V. Os de germânio, cerca de 0,3 V, e LEDs, de 1,8 V a 3 V.
```

### Eletrônica digital

```latex
(A \cdot B)' = A' + B' \qquad (A + B)' = A' \cdot B' \qquad A + A'B = A + B
```

Aqui, · é E, + é OU e ' é NÃO. NAND é o E com a saída invertida, e NOR é o OU com a saída invertida. Só com NAND, ou só com NOR, dá para montar qualquer circuito.

Para ler um diagrama lógico, escreva a saída de cada porta, da entrada para a saída, e só então simplifique. NAND e NOR são portas universais.

```pratica
tipo: criar
id: inventar-logica
titulo: Escreva a lógica de uma máquina
pedido: Uma prensa só liga com a porta fechada (P) e o botão apertado (B), e nunca com a emergência acionada (M). É treino de lógica, não projeto de segurança.
campo: A regra em palavras | Use E, OU e NÃO
campo: A expressão | Use ·, + e '
modelo: Liga se a porta está fechada E o botão está apertado E a emergência NÃO está acionada.
modelo: L = P · B · M'
confira: As três condições precisam valer juntas
confira: A emergência aparece com NÃO
```

### Entrada digital de CLP com pull-up

CLP é o controlador lógico programável, o computador que comanda máquinas.

<figure class="desenho compacto"><svg viewBox="0 0 340 232" role="img" aria-label="O mesmo circuito duas vezes. Com a chave aberta, o resistor de pull-up leva o positivo de 12 volts até a entrada do CLP: nível alto. Com a chave fechada, a corrente passa pelo resistor e desce pela chave até 0 volt: nível baixo.">
<g fill="currentColor" font-size="14">
<text x="84" y="18" text-anchor="middle" font-weight="700">Chave aberta</text>
<text x="54" y="42" text-anchor="middle">+12 V</text>
<path d="M54 125H102" fill="none" stroke="#e8590c" stroke-width="4" stroke-linejoin="round"/>
<path d="M54 48V62M54 100V125" fill="none" stroke="#e8590c" stroke-width="4" stroke-linejoin="round"/>
<rect x="45" y="62" width="18" height="38" fill="#1f63c4" fill-opacity=".3" stroke="#e8590c" stroke-width="3"/>
<path d="M54 125V150" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M54 185L32 153" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<path d="M54 185V205" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M38 205H70" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<circle cx="54" cy="125" r="4.5" fill="currentColor"/>
<circle cx="54" cy="150" r="4" fill="currentColor"/>
<circle cx="54" cy="185" r="4" fill="currentColor"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(84 125) rotate(0)" fill="#e8590c"/>
<rect x="102" y="105" width="56" height="40" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/>
<text x="130" y="130" text-anchor="middle">CLP</text>
<text x="122" y="168" text-anchor="middle" font-weight="700">nível alto</text>
<text x="54" y="225" text-anchor="middle">0 V</text>
<text x="72" y="86">pull-up</text>
<text x="258" y="18" text-anchor="middle" font-weight="700">Chave fechada</text>
<text x="228" y="42" text-anchor="middle">+12 V</text>
<path d="M228 125H276" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M228 48V62M228 100V125" fill="none" stroke="#e8590c" stroke-width="4" stroke-linejoin="round"/>
<rect x="219" y="62" width="18" height="38" fill="#1f63c4" fill-opacity=".3" stroke="#e8590c" stroke-width="3"/>
<path d="M228 125V150" fill="none" stroke="#e8590c" stroke-width="4" stroke-linejoin="round"/>
<path d="M228 150V185" fill="none" stroke="#e8590c" stroke-width="4" stroke-linejoin="round"/>
<path d="M228 185V205" fill="none" stroke="#e8590c" stroke-width="4" stroke-linejoin="round"/>
<path d="M212 205H244" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<circle cx="228" cy="125" r="4.5" fill="currentColor"/>
<circle cx="228" cy="150" r="4" fill="currentColor"/>
<circle cx="228" cy="185" r="4" fill="currentColor"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(228 170) rotate(90)" fill="#e8590c"/>
<rect x="276" y="105" width="56" height="40" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/>
<text x="304" y="130" text-anchor="middle">CLP</text>
<text x="296" y="168" text-anchor="middle" font-weight="700">nível baixo</text>
<text x="228" y="225" text-anchor="middle">0 V</text>
</g></svg><figcaption>Chave aberta, nível alto. Chave fechada, nível baixo.</figcaption></figure>

O resistor de pull-up é como a mola de uma porta: sem ninguém mexer, a entrada volta sempre para o nível alto. Ele liga a entrada ao positivo da fonte. A chave liga a entrada ao 0 V.

- **Chave aberta:** a entrada fica em nível alto. A tensão se divide entre o resistor e a resistência interna da entrada. Se o resistor for grande demais, sobra pouca tensão na entrada.
- **Chave fechada:** a entrada vai a 0 V e toda a tensão da fonte cai no resistor. Se ele for pequeno demais, esquenta.

Exemplo: 12 V, entrada com 4 kΩ, nível alto a partir de 9 V e no máximo 0,2 W no resistor.

1. Nível alto, com R em kΩ: 12 × 4/(4 + R) ≥ 9. Então 4 + R ≤ 48/9 = 5,33 e R ≤ 1,33 kΩ.
2. Potência com a chave fechada: 12²/R ≤ 0,2, então R ≥ 720 Ω.
3. Um resistor de 1 kΩ atende às duas condições.

```pratica
tipo: conta
id: pullup-conta
titulo: Chave aberta, chave fechada
var: e = 2..5
pedido: A fonte tem 12 V, o resistor de pull-up tem 1 kΩ e a entrada do CLP tem {e} kΩ.
dica: Com a chave aberta, os 12 V se dividem entre o resistor e a entrada. Com ela fechada, o resistor fica com tudo.
pergunta: Tensão na entrada, chave aberta | 12*e/(1+e) | 12 × {e} ÷ (1 + {e}) = {12*e/(1+e)} V | V
pergunta: Tensão no resistor, chave fechada | 12 | A entrada vai a 0 V e os 12 V caem no resistor | V
pergunta: Potência no resistor, chave fechada | 144 | 12² ÷ 1.000 = 0,144 W, ou 144 mW | mW
```

### CLP e automação

O CLP repete o ciclo: lê as entradas, executa o programa e atualiza as saídas. As linguagens da IEC 61131-3 são Ladder, Diagrama de Blocos, Texto Estruturado, Lista de Instruções e SFC. No Ladder, contatos em série fazem E; em paralelo, OU.

Na pirâmide da automação, o nível de campo tem sensores e atuadores; acima vêm controle (CLP), supervisão (SCADA), gestão da produção e gestão corporativa.

```questao
A ordem do ciclo de varredura de um CLP é
A) executar o programa, ler entradas e atualizar saídas
*B) ler entradas, executar o programa e atualizar saídas
C) atualizar saídas, ler entradas e executar o programa
D) ler entradas e atualizar saídas, sem executar o programa
> O CLP congela uma imagem das entradas, executa a lógica sobre ela e só então escreve nas saídas.
```

### Controle em malha fechada

O controle compara o valor medido com o desejado, o setpoint. A diferença é o erro. O PID soma três correções: proporcional (P), integral (I) e derivativa (D). Sobressinal é passar do valor desejado antes de voltar.

| Ação do PID | Efeito | Sintoma quando falta |
| --- | --- | --- |
| Proporcional | Resposta à diferença atual | Resposta lenta |
| Integral | Elimina o erro em regime | Variável nunca chega ao setpoint |
| Derivativa | Antecipa pela tendência | Sobressinal maior e mais oscilação |

Na prova de 2023, um forno que nunca chegava ao setpoint e se recuperava devagar teve gabarito "proporcional e integral".

```pratica
tipo: classificar
id: sintomas
titulo: Que ação faltou?
pedido: Leia o sintoma e escolha a ação do PID ligada a ele.
grupos: Integral | Derivativa
item: A temperatura para em 78 °C e nunca chega a 80 °C | Integral | Ela elimina o erro que fica.
item: O sistema passa muito do valor antes de voltar | Derivativa | Ela antecipa e amortece.
item: O nível fica sempre um pouco abaixo do desejado | Integral | É erro em regime.
```

### Ganho crítico (Routh-Hurwitz)

Ganho é a força com que o controle reage. Quem gira demais a torneira do chuveiro faz a água ir de quente a fria sem parar. O ganho crítico, K, é o ponto em que esse vaivém não diminui nem aumenta.

Na prova, basta olhar os números que acompanham s² e s.

Para uma malha fechada com polinômio s³ + a·s² + b·s + K, o sistema fica no limite de estabilidade quando K = a·b. Nesse ponto surgem polos imaginários puros em ±j√b, e a saída oscila com amplitude constante.

Exemplo: em s³ + 8s² + 25s + K, a = 8 e b = 25. Então K = 8 × 25 = 200, e a saída oscila na frequência de √25 = 5 rad/s.

```pratica
tipo: conta
id: critico
unidade: (valor de K)
titulo: Ganho no limite
var: a = 5..15 passo 5
var: b = 10..40 passo 10
pedido: Uma malha tem o polinômio s³ + {a}s² + {b}s + K.
dica: No limite de estabilidade, K é o produto dos coeficientes de s² e s.
pergunta: K no limite | a*b | {a} × {b} = {a*b}
```

### Armadilhas de prova

- Calcular só uma das duas condições do pull-up.
- Esquecer que comparador não tem curto virtual.
- Atribuir à ação derivativa a eliminação do erro em regime.

### Agora é com você

```pratica
tipo: criar
id: pullup
titulo: Dimensione e explique
pedido: Explique como escolher um resistor de pull-up para a entrada de um CLP.
campo: Se for grande demais | O que acontece?
campo: Se for pequeno demais | O que acontece?
campo: Minha regra | Como escolher?
modelo: A tensão na entrada cai e o CLP pode não reconhecer nível alto.
modelo: Passa muita corrente com a chave fechada e o resistor esquenta.
modelo: Calculo o maior valor que garante nível alto e o menor que respeita a potência. Escolho um valor no meio.
confira: Expliquei os dois lados
confira: A regra tem limite máximo e mínimo
```

### Em dupla

Invente uma regra para uma máquina, como "só liga com a porta fechada". Combinem o que vale 1 em cada entrada. O colega escreve a expressão lógica. Depois, você testa um caso em que a máquina não pode ligar.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
