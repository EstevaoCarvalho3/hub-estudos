É com isto que você entende a conta de luz e por que uma fábrica paga multa por reativo.

Este módulo cobre o item 3 do edital e valeu 5 questões em 2023. Quase todas pedem montar o triângulo de potências.

### Triângulo de potências

```latex
P = V I \cos\varphi \qquad Q = V I \,\text{sen}\,\varphi \qquad S = V I = \sqrt{P^2 + Q^2} \qquad FP = \frac{P}{S}
```

**φ** é o ângulo entre a tensão e a corrente. **FP** é o fator de potência: a parte da potência aparente que vira trabalho útil.

| Grandeza | Unidade | O que representa |
| --- | --- | --- |
| Ativa (P) | W | Trabalho útil: calor, movimento, luz |
| Reativa (Q) | var | Energia que vai e volta nos campos de L e C |
| Aparente (S) | VA | O que a rede precisa fornecer |

Carga indutiva absorve reativo (Q positivo); capacitor fornece reativo (Q negativo). Por isso, um banco de capacitores reduz o Q visto pela rede.

Exemplo: S = 100 kVA e P = 60 kW. Q = √(100² − 60²) = 80 kvar e FP = 0,6.

<figure class="desenho compacto"><svg viewBox="0 0 340 240" role="img" aria-label="Triângulo retângulo de potências. A base é P, 60 quilowatts. O lado em pé é Q, 80 quilovar. O lado inclinado é S, 100 quilovolt-ampères. O ângulo entre P e S é fi.">
<g fill="currentColor" font-size="14">
<g transform="translate(0 -32)">
<path d="M90 215H210V55Z" fill="#1f63c4" opacity=".25"/>
<path d="M90 215H210V55" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<path d="M198 215V203H210" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M90 215L210 55" fill="none" stroke="#e8590c" stroke-width="4" stroke-linejoin="round"/>
<path d="M120 215A30 30 0 0 0 108 191" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
<text x="130" y="204" text-anchor="middle">φ</text>
<text x="150" y="238" text-anchor="middle" font-weight="700">P = 60 kW</text>
<text x="150" y="256" text-anchor="middle">trabalho útil</text>
<text x="222" y="132" font-weight="700">Q = 80 kvar</text>
<text x="222" y="150">vai e volta</text>
<text x="130" y="100" text-anchor="end" font-weight="700">S = 100 kVA</text>
<text x="130" y="118" text-anchor="end">a rede fornece</text>
</g>
</g></svg><figcaption>S é o lado inclinado: 100, e não 60 + 80.</figcaption></figure>

```questao
Uma carga tem P = 8 kW e Q = 6 kvar. A potência aparente e o fator de potência são
*A) 10 kVA e 0,8
B) 14 kVA e 0,57
C) 10 kVA e 0,6
D) 2 kVA e 0,8
> S = √(8² + 6²) = 10 kVA e FP = P/S = 8/10 = 0,8. Somar P e Q direto é a pegadinha.
```

### Correção do fator de potência

Some as potências de cada carga separadamente: P com P e Q com Q. Nunca some S diretamente.

Exemplo: motor 1 com 50 kVA e FP 0,8 tem P = 40 kW e Q = 30 kvar. Motor 2 com 20 kVA e FP 0,6 tem P = 12 kW e Q = 16 kvar. Com banco de 20 kvar, a rede vê Q = 30 + 16 − 20 = 26 kvar.

```latex
Q_C = P\,(\tan\varphi_1 - \tan\varphi_2)
```

**Q_C** é o tamanho do banco de capacitores. **φ₁** é o ângulo antes da correção e **φ₂**, o depois.

No Brasil, o fator de potência de referência para cobrança de excedente reativo é 0,92.

```pratica
tipo: conta
id: triangulo
unidade: kVA
titulo: Triângulo de potências
var: k = 1..9
pedido: Uma carga tem P = {4*k} kW e Q = {3*k} kvar. Um banco de capacitores fornece {k} kvar.
dica: S = √(P² + Q²). O banco subtrai reativo.
pergunta: Potência aparente antes do banco | 5*k | √({4*k}² + {3*k}²) = {5*k} kVA
pergunta: Reativo visto pela rede com o banco | 2*k | {3*k} − {k} = {2*k} kvar | kvar
```

```pratica
tipo: criar
id: comparar-potencias
titulo: Invente uma comparação
pedido: Explique potência ativa, reativa e aparente com algo do dia a dia.
campo: Minha comparação | É como...
modelo: É como um copo de chope: o líquido é a potência ativa, a parte que faz o trabalho; a espuma é a reativa e o copo cheio é a aparente. É só uma ideia: na conta, elas formam um triângulo.
confira: Cada potência virou uma coisa
confira: A ativa é a parte que faz o trabalho
```

### Energia

1 kWh = 1.000 W × 3.600 s = 3,6 × 10⁶ J.

Exemplo de medidor com disco: a constante é 2,5 Wh por volta. Uma carga de 100 W por 30 minutos consome 50 Wh, e uma de 60 W por 60 minutos, 60 Wh. O disco dá 110/2,5 = 44 voltas.

```questao
Um chuveiro de 5.000 W fica ligado 30 minutos por dia, durante 30 dias. O consumo no mês é
A) 150 kWh
*B) 75 kWh
C) 2,5 kWh
D) 7,5 kWh
> E = 5 kW × 0,5 h × 30 dias = 75 kWh.
```

```pratica
tipo: conta
id: energia
unidade: kWh
titulo: Quanto gasta no mês?
var: p = 1000..5000 passo 1000
var: h = 1..4
pedido: Um aparelho de {p} W fica ligado {h} h por dia, durante 30 dias.
dica: Troque watts por quilowatts antes: divida por 1.000.
pergunta: Consumo no mês | p/1000*h*30 | {p/1000} × {h} × 30 = {p/1000*h*30} kWh
```

### Medição de potência

O wattímetro tem bobina de corrente em série e bobina de tensão em paralelo. Em sistema trifásico a três fios, o método dos dois wattímetros dá a potência total pela soma algébrica das leituras. Uma das leituras pode ser negativa quando o FP é menor que 0,5.

```latex
P = W_1 + W_2 \qquad Q = \sqrt{3}\,(W_1 - W_2)
```

### Rendimento e máxima transferência

Rendimento é η = P saída / P entrada. Uma fonte entrega potência máxima à carga quando RL = Rth; nesse caso, o rendimento é de 50%.

### Armadilhas de prova

- Somar kVA de cargas com fatores de potência diferentes.
- Esquecer que o banco de capacitores subtrai reativo.
- Converter kWh para J usando 60 em vez de 3.600.

### Agora é com você

```pratica
tipo: criar
id: conta-casa
titulo: Faça a conta da sua casa
pedido: Escolha um aparelho, veja a potência na etiqueta e estime o consumo do mês.
campo: Aparelho e potência | Em watts
campo: Uso por dia | Em horas
campo: Consumo no mês | Mostre a conta
campo: Uma mudança que reduz | E quanto reduz
modelo: Ferro de passar, 1.200 W.
modelo: Meia hora.
modelo: 1,2 × 0,5 × 30 = 18 kWh.
modelo: Usar 20 minutos por dia: 1,2 × 0,33 × 30 ≈ 12 kWh, uns 6 kWh a menos.
confira: Converti watts em quilowatts
confira: A economia tem um número
```

### Em dupla

Um explica o que é kWh. O outro calcula o consumo de um chuveiro de 5.500 W ligado por meia hora. Confiram: 5,5 × 0,5 = 2,75 kWh.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
