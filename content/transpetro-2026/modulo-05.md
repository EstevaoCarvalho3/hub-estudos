É o que mantém o ar-condicionado na temperatura certa e uma fábrica funcionando sozinha.

Este módulo cobre os itens 4.1 a 4.4 do edital e valeu 3 questões em 2023: tempo de varredura, diagnóstico de PID e razão de amortecimento.

### Malha aberta e malha fechada

Malha aberta age sem medir o resultado. Malha fechada mede a saída, compara com o valor desejado e corrige o erro.

| Sigla | Significado | Exemplo em temperatura |
| --- | --- | --- |
| SP | Set point, valor desejado | 80 °C |
| PV | Variável de processo, valor medido | 76 °C |
| Erro | SP − PV, em ação reversa | +4 °C |
| MV | Variável manipulada, saída do controlador | Abertura da válvula de vapor |

Cadeia da malha: sensor e transmissor, controlador, elemento final e processo.

<figure class="desenho compacto"><svg viewBox="0 0 340 290" role="img" aria-label="Um forno em malha fechada. O sensor mede 170 graus e avisa o controlador. Ele compara com os 180 desejados, acha um erro de 10 graus e manda a resistência aquecer mais.">
<g fill="currentColor" font-size="14">
<text x="170" y="20" text-anchor="middle" font-weight="700">Controlador</text>
<rect x="100" y="30" width="140" height="58" rx="6" fill="#1f63c4" fill-opacity=".35" stroke="currentColor" stroke-width="2.5"/>
<text x="170" y="54" text-anchor="middle">SP: 180 °C</text>
<text x="170" y="76" text-anchor="middle" font-weight="700">Erro: +10 °C</text>
<rect x="85" y="138" width="170" height="112" rx="6" fill="none" stroke="currentColor" stroke-width="3"/>
<rect x="97" y="150" width="146" height="88" rx="4" fill="#1f63c4" fill-opacity=".25"/>
<path d="M118 205H182M124 205L128 190H172L176 205" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M128 190q22 -22 44 0" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M108 226l8 -9l8 9l8 -9l8 9l8 -9l8 9l8 -9l8 9l8 -9l8 9l8 -9l8 9l8 -9" fill="none" stroke="#e8590c" stroke-width="3"/>
<path d="M216 170H290V59H252" fill="none" stroke="currentColor" stroke-width="2.5"/>
<circle cx="213" cy="170" r="6"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(249 59) rotate(180)" fill="currentColor"/>
<path d="M100 59H45V222H98" fill="none" stroke="#e8590c" stroke-width="3"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(101 222) rotate(0)" fill="#e8590c"/>
<text x="298" y="112">PV:</text>
<text x="298" y="130">170</text>
<text x="298" y="148">°C</text>
<text x="37" y="132" text-anchor="end">MV</text>
<text x="262" y="190">Sensor</text>
<text x="170" y="274" text-anchor="middle">Resistência: aquece mais</text>
</g></svg><figcaption>Mede, compara, corrige e mede de novo: a malha se fecha.</figcaption></figure>

Ação reversa: se a PV sobe, a saída desce. Ação direta: se a PV sobe, a saída sobe.

```pratica
tipo: criar
id: malha-casa
titulo: Ache uma malha na sua casa
pedido: Geladeira, ferro de passar, ar-condicionado: escolha um aparelho que se corrige sozinho.
campo: O aparelho e o valor desejado | O set point
campo: Quem mede e quem age | As duas peças
campo: E se quem mede quebrar? | O que acontece?
modelo: Geladeira. O valor desejado é cerca de 4 °C.
modelo: O sensor de temperatura mede. O compressor age, tirando calor.
modelo: O controle fica cego: pode gelar sem parar ou deixar esquentar.
confira: O aparelho mede o resultado e corrige
confira: Separei quem mede de quem age
```

### Controle PID

Pense em você ajustando a água do chuveiro.

- **P, proporcional:** a água está muito fria, então você gira bastante.
- **I, integral:** ela continua um pouco fria há um tempo, então você gira mais um pouco.
- **D, derivativa:** ela está esquentando rápido, então você alivia antes de passar do ponto.

A fórmula abaixo só soma essas três ações. Não é preciso resolvê-la para entender a aula.

```latex
u(t) = K_p e(t) + K_i \int e(t)\,dt + K_d \frac{de(t)}{dt}
```

**u** é a saída do controlador e **e** é o erro. Kp, Ki e Kd são os pesos de cada ação.

| Ação | Olha para | Efeito | Risco se exagerada |
| --- | --- | --- | --- |
| P | Erro presente | Resposta mais rápida | Oscilação; sozinha deixa erro residual |
| I | Erro acumulado | Elimina erro em regime | Sobressinal e lentidão |
| D | Tendência do erro | Antecipa e amortece | Amplifica ruído |

Diagnóstico rápido: erro permanente pede mais I. Sobressinal e reação lenta a distúrbios pedem ajuste de D. Em vazão, com sinal ruidoso, costuma-se evitar D.

```questao
No controlador PID, a ação que responde à taxa de variação do erro é a
A) proporcional
B) integral
*C) derivativa
D) liga-desliga
> A derivativa olha a tendência do erro e antecipa a correção. A integral elimina o erro permanente.
```

```pratica
tipo: classificar
id: pid
titulo: Que ação do PID é esta?
pedido: Escolha a ação ligada a cada frase.
grupos: Proporcional | Integral | Derivativa
item: Olha para o erro deste instante | Proporcional | A resposta acompanha o erro presente.
item: Tira a diferença que insiste em ficar | Integral | Soma o erro ao longo do tempo.
item: Reage à velocidade com que o erro muda | Derivativa | Antecipa pela tendência.
item: Piora quando o sinal tem muito ruído | Derivativa | Ela amplifica as variações rápidas.
```

### Dinâmica dos sistemas

Dinâmica é o jeito como a saída muda com o tempo.

**Primeira ordem:** muda rápido no começo e devagar no fim, como o café que esfria. **τ** (tau) é a constante de tempo. Depois de 1τ, a saída já fez 63,2% da mudança. Depois de cerca de 5τ, ela estabiliza.

Exemplo: com τ = 2 min, a saída faz 63,2% da mudança em 2 min e estabiliza em cerca de 10 min.

```pratica
tipo: conta
id: tanque
titulo: O tanque que esquenta
var: t = 3..7
pedido: Um tanque sai de 20 °C e vai estabilizar em 120 °C. A resposta é de primeira ordem, com τ = {t} min.
dica: A mudança total é de 100 °C. Em 1τ, ele fez 63,2% dela. Some aos 20 °C do começo.
pergunta: Temperatura depois de 1τ | 83.2 | 20 + 0,632 × 100 = 83,2 °C | °C
pergunta: Tempo para estabilizar, em cerca de 5τ | 5*t | 5 × {t} = {5*t} min | min
```

Na prova, a fórmula é G(s) = K/(τs + 1). **G(s)** liga a entrada à saída. **K** é o ganho: quanto a saída muda para cada unidade de entrada.

**Segunda ordem:** pode passar do ponto e balançar, como um carro com amortecedor gasto depois da lombada.

```latex
G(s) = \frac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2} \qquad s = -\zeta\omega_n \pm j\omega_n\sqrt{1-\zeta^2}
```

**ωn** é a frequência natural e **ζ**, o amortecimento: quanto maior, menos o sistema balança. Os valores de s são os polos: eles dizem como o sistema responde.

Para polos complexos s = −σ ± jωd, valem ωn = √(σ² + ωd²) e ζ = σ/ωn.

Exemplo: polos em −3 ± j4. O **j** só marca a parte imaginária.

1. σ é o 3 e ωd é o 4.
2. ωn = √(3² + 4²) = √25 = 5 rad/s.
3. ζ = 3 ÷ 5 = 0,6. O sistema é subamortecido.

| ζ | Comportamento |
| --- | --- |
| 0 | Não amortecido, oscila sem parar |
| Entre 0 e 1 | Subamortecido, com sobressinal |
| 1 | Criticamente amortecido |
| Maior que 1 | Superamortecido, sem oscilação |

O sistema é estável quando todos os polos têm parte real negativa.

```pratica
tipo: conta
id: polos
titulo: Dos polos ao amortecimento
var: k = 1..4
pedido: Os polos de um sistema são −{3*k} ± j{4*k}.
dica: ωn = √(σ² + ωd²). Depois, ζ = σ ÷ ωn.
pergunta: Frequência natural | 5*k | √({3*k}² + {4*k}²) = {5*k} rad/s | rad/s
pergunta: Razão de amortecimento | 0.6 | {3*k} ÷ {5*k} = 0,6: subamortecido | (sem unidade)
```

### CLP

O CLP tem fonte, CPU, módulos de entrada e saída e comunicação. Seu ciclo de varredura repete três etapas:

1. Lê as entradas e guarda a imagem delas.
2. Executa o programa com essa imagem.
3. Atualiza as saídas.

Um evento curto pode cair entre duas leituras. Para garantir a detecção, mantenha cada estado por pelo menos dois tempos de varredura. Na prova de 2023, com 300 ms, o gabarito foi 600 ms.

As linguagens da IEC 61131-3 são Ladder (LD), Diagrama de Blocos (FBD), Texto Estruturado (ST), Lista de Instruções (IL) e Sequenciamento Gráfico (SFC). O edital cita Ladder e diagrama de blocos.

```pratica
tipo: ordenar
id: varredura
titulo: O ciclo do CLP
pedido: Toque nos passos na ordem em que o CLP repete.
passo: Lê as entradas
passo: Guarda a imagem delas
passo: Executa o programa com essa imagem
passo: Atualiza as saídas
```

### Ladder

Ladder é um programa desenhado como uma escada. Cada degrau é uma regra: se o caminho de contatos se fecha, a bobina liga.

- **Bit:** um valor que só pode ser 0 ou 1.
- **NA:** contato normalmente aberto. **NF:** contato normalmente fechado.
- **Bobina:** o resultado da linha, como ligar o motor.
- **Selo:** um contato da própria saída que a mantém ligada depois que você solta o botão.

Campainha não tem selo: soltou, parou. O motor com selo continua ligado até alguém apertar DESL.

| Elemento | Função |
| --- | --- |
| Contato NA | Passa quando o bit é 1 |
| Contato NF | Passa quando o bit é 0 |
| Contatos em série | AND |
| Contatos em paralelo | OR |
| Bobina | Escreve o resultado da linha |
| TON | Liga a saída após atraso |
| TOF | Desliga a saída após atraso |
| CTU | Conta bordas para cima |

Exemplo de partida e parada com selo: K = (LIGA + K)·DESL'. Na linha, LIGA fica em paralelo com o contato de K, e ambos em série com DESL NF. Esse exemplo supõe uma botoeira de parada NA. Por segurança, a botoeira física costuma ser NF. Nesse caso, a entrada vale 1 em repouso, e o contato de DESL no programa passa a ser NA.

Módulo analógico: resolução = faixa / 2ⁿ. Com 12 bits em 4–20 mA, cada passo vale 16 mA / 4096 ≈ 3,9 µA.

```pratica
tipo: criar
id: selo
titulo: Escreva a partida de um motor
pedido: Descreva uma partida com botão de ligar, botão de desligar e selo.
campo: O que acontece ao apertar LIGA | E ao soltar?
campo: A expressão lógica | Use K, LIGA e DESL
campo: O teste de segurança | O que não pode acontecer?
modelo: O motor liga. Ao soltar, continua ligado, porque o contato de K mantém o caminho.
modelo: K = (LIGA + K)·DESL'
modelo: Com LIGA e DESL apertados juntos, o motor deve ficar desligado.
confira: Expliquei o papel do selo
confira: O desligar vence o ligar
```

### SDCD e supervisório

| Sistema | Uso típico | Ideia central |
| --- | --- | --- |
| CLP | Lógica discreta e máquinas | Robusto e veloz em intertravamento |
| SDCD | Processos contínuos grandes | Controle distribuído com banco de dados único e redundância |
| SCADA | Supervisão de sistemas extensos | Coleta, mostra e comanda; a lógica fica nos CLPs e RTUs |
| IHM | Operação local | Interface junto à máquina |

Um supervisório trabalha com tags, telas, alarmes, tendências e histórico.

O SIS não deve depender do controle regular. Isso está no Módulo 8.

```pratica
tipo: classificar
id: sistemas
titulo: Quem faz isso na planta?
pedido: Escolha o sistema típico de cada situação.
grupos: CLP | SDCD | SCADA | IHM
item: Intertravamento rápido de uma máquina | CLP | É lógica discreta e veloz.
item: Controle contínuo e redundante de uma refinaria | SDCD | É feito para processos contínuos grandes.
item: Supervisão de um duto com centenas de quilômetros | SCADA | Coleta dados e comanda a distância.
item: Tela ao lado da máquina, para o operador | IHM | É a interface local.
```

### Armadilhas de prova

- Dizer que a ação P elimina o erro permanente.
- Usar D em sinal com muito ruído.
- Pegar ζ = 3/4 em vez de ζ = 3/5: divida por ωn, não pela parte imaginária.
- Confundir SCADA, que supervisiona, com CLP, que executa a lógica.

### Agora é com você

```pratica
tipo: criar
id: armadilha
titulo: Crie uma questão com armadilha
pedido: Escolha uma das armadilhas acima. Monte uma questão em que a resposta errada é a de quem cai nela. Depois, mande para o seu colega resolver.
campo: A questão | Com números ou uma situação
campo: A resposta certa | E como chegar nela
campo: A resposta da armadilha | Que erro leva até ela?
modelo: Os polos de um sistema são −6 ± j8. Qual é a razão de amortecimento?
modelo: ωn = √(36 + 64) = 10. ζ = 6 ÷ 10 = 0,6.
modelo: 0,75: quem divide pela parte imaginária, 6 ÷ 8, em vez de dividir por ωn.
confira: A resposta errada vem de um erro comum, não de um chute
confira: Resolvi a minha própria questão
```

### Em dupla

Combinem a temperatura desejada, como 180 °C. Um é o forno e diz a temperatura de agora. O outro é o controlador e diz se aquece mais ou menos. Depois, respondam: em um forno de verdade, que peça mede e que peça esquenta?

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
