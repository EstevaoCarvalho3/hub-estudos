Explica por que a água do chuveiro sai fraca no andar de cima.

Cobre o item 9 do edital. Em 2023 caíram 3 questões, todas com conta: mistura de fluidos, continuidade num Venturi e Bernoulli.

### Propriedades dos fluidos

| Grandeza | Fórmula | Unidade |
| --- | --- | --- |
| Massa específica | ρ = m/V | kg/m³ (água ≈ 1.000) |
| Peso específico | γ = ρ g | N/m³ |
| Densidade relativa | d = ρ/ρ_água | Adimensional |
| Viscosidade dinâmica | μ | Pa·s |
| Viscosidade cinemática | ν = μ/ρ | m²/s; 1 cSt = 1 mm²/s |

Viscosidade é a resistência do fluido a escoar: o mel é mais viscoso que a água. A de líquidos **cai** com a temperatura; a de gases **sobe**.

### Hidrostática

```latex
p = p_0 + \rho\, g\, h \qquad \frac{F_1}{A_1} = \frac{F_2}{A_2} \qquad E = \rho_{fluido}\, g\, V_{submerso}
```

- **Stevin:** a pressão cresce com a profundidade e não depende do formato do recipiente.
- **Pascal:** a pressão aplicada a um fluido confinado se transmite igualmente a todos os pontos. É a base da prensa hidráulica.
- **Arquimedes:** o empuxo é igual ao peso do fluido deslocado.

Exemplo: 10 m de água geram cerca de 100 kPa (1 bar). Com óleo de 900 kg/m³, a mesma coluna gera 90 kPa.

```questao
Qual a pressão manométrica no fundo de um tanque com 5 m de óleo de massa específica 800 kg/m³? Use g = 10 m/s².
*A) 40 kPa
B) 400 kPa
C) 4 kPa
D) 50 kPa
E) 8 kPa
> p = ρ g h = 800 × 10 × 5 = 40.000 Pa = 40 kPa.
```

```pratica
tipo: criar
id: inventar-tanque
titulo: Invente um tanque
pedido: Escolha um líquido e uma altura. Calcule a pressão manométrica no fundo, com g = 10 m/s². A água tem 1.000 kg/m³.
campo: Meu tanque | Líquido, altura e pressão
modelo: 3 m de água: 1.000 × 10 × 3 = 30.000 Pa, ou 30 kPa.
confira: Usei a altura em metros
confira: Não precisei da largura do tanque
```

### Continuidade

```latex
Q = A\,v \qquad A_1 v_1 = A_2 v_2 \qquad \dot m = \rho\, Q
```

Se a área cai pela metade, a velocidade dobra. Em mistura de correntes, some as **vazões mássicas**: ρ_mistura = (ρ₁Q₁ + ρ₂Q₂)/(Q₁ + Q₂) para fluidos incompressíveis.

Exemplo: 3 L/s de água (1.000 kg/m³) se juntam a 1 L/s de óleo (800 kg/m³).

1. Em cima: 1.000 × 3 + 800 × 1 = 3.800.
2. Embaixo: 3 + 1 = 4.
3. Mistura: 3.800 ÷ 4 = 950 kg/m³. Fica mais perto da água, porque há mais água.

Lembre: área do círculo = π d²/4. Se o diâmetro cai pela metade, a área cai a um quarto e a velocidade quadruplica.

```pratica
tipo: classificar
id: principios
titulo: Que princípio explica?
pedido: Ligue o fato ao princípio.
grupos: Stevin | Pascal | Arquimedes | Continuidade
item: O ouvido dói mais no fundo da piscina | Stevin | A pressão cresce com a profundidade.
item: A prensa hidráulica levanta um carro | Pascal | A pressão se transmite por igual.
item: O navio flutua | Arquimedes | O empuxo equilibra o peso.
item: A água acelera quando você aperta a ponta da mangueira | Continuidade | Área menor, velocidade maior.
```

### Bernoulli

```latex
\frac{p_1}{\rho g} + \frac{v_1^2}{2g} + z_1 = \frac{p_2}{\rho g} + \frac{v_2^2}{2g} + z_2 \;(+\,h_{perdas})
```

**p** é a pressão, **v** a velocidade, **z** a altura do tubo, **ρ** a massa específica e **g** a gravidade. Cada parcela é uma altura em metros. Sem perdas, a soma é a mesma nos dois pontos.

No Venturi horizontal, a velocidade aumenta na garganta e a pressão cai:

```latex
p_1 - p_2 = \frac{\rho}{2}\,(v_2^2 - v_1^2)
```

Roteiro de prova: use a continuidade para escrever v₂ em função de v₁; substitua em Bernoulli; isole v₁.

Exemplo: a água entra a 1 m/s, e a garganta tem área 3 vezes menor.

1. Continuidade: v₂ = 3 × 1 = 3 m/s.
2. Quadrados: 3² − 1² = 9 − 1 = 8.
3. Queda de pressão: 1.000 ÷ 2 × 8 = 4.000 Pa = 4 kPa.

```questao
Água (1.000 kg/m³) escoa num Venturi horizontal em que a área da entrada é o dobro da garganta. A velocidade na entrada é 2 m/s. A queda de pressão entre a entrada e a garganta é de
A) 2 kPa
B) 8 kPa
C) 12 kPa
*D) 6 kPa
E) 4 kPa
> Pela continuidade, v₂ = 2 × 2 = 4 m/s. Δp = 1.000/2 × (16 − 4) = 500 × 12 = 6.000 Pa = 6 kPa.
```

```pratica
tipo: conta
id: continuidade
unidade: m/s
titulo: O tubo afinou
var: v = 1..5
var: k = 2..4
pedido: Água entra em um tubo a {v} m/s. Depois, a área fica {k} vezes menor.
dica: A vazão é a mesma: área × velocidade. Em Bernoulli horizontal, Δp = 500 × (v₂² − v₁²), em Pa, para água.
pergunta: Velocidade no trecho estreito | v*k | {v} × {k} = {v*k} m/s
pergunta: Queda de pressão ideal | 0.5*(v*k*v*k-v*v) | 500 × ({v*k}² − {v}²) ÷ 1.000 = {0.5*(v*k*v*k-v*v)} kPa | kPa
```

### Regime de escoamento e perda de carga

```latex
Re = \frac{\rho\, v\, D}{\mu} = \frac{v\,D}{\nu} \qquad h_f = f\,\frac{L}{D}\,\frac{v^2}{2g} \qquad h_s = K\,\frac{v^2}{2g}
```

**D** é o diâmetro e **L** o comprimento do tubo. **h_f** é a perda ao longo do tubo e **f**, o fator de atrito. **h_s** é a perda em uma peça, como uma curva, e K depende da peça.

| Reynolds em tubo | Regime |
| --- | --- |
| Abaixo de cerca de 2.000 a 2.300 | Laminar |
| Entre 2.300 e 4.000 | Transição |
| Acima de 4.000 | Turbulento |

Perda **distribuída** acontece ao longo do tubo e cresce com o comprimento, a rugosidade e a velocidade. Perda **localizada** acontece em curvas, válvulas, reduções e entradas.

Potência fornecida ao fluido por uma bomba: P = ρ g Q H, em que Q é a vazão e H, a altura que a bomba vence; a potência no eixo é essa dividida pelo rendimento.

### Armadilhas de prova

- Converta cm² para m² (÷ 10.000) e L/s para m³/s (÷ 1.000).
- Na mistura, a massa específica é a média ponderada **pelas vazões**, não a média simples.
- Bernoulli ideal não tem perdas; se a questão citar perda de carga, some h_perdas.
- A pressão menor fica onde a velocidade é maior.

### Agora é com você

```pratica
tipo: criar
id: mangueira
titulo: Explique um fato do dia a dia
pedido: Escolha um fato com água ou ar e explique usando um princípio da aula.
campo: O fato | O que acontece?
campo: O princípio | Qual e por quê?
campo: Uma previsão | O que muda se...?
modelo: A água da caixa-d'água sai mais forte no térreo que no andar de cima.
modelo: Stevin: a coluna de água é maior no térreo, então a pressão é maior.
modelo: Se a caixa subir 1 m, a pressão aumenta cerca de 10 kPa em todos os pontos.
confira: A previsão poderia ser testada
confira: Usei o nome do princípio e o motivo
```

### Em dupla

Segure duas folhas de papel, uma de frente para a outra, com um espaço de três dedos. Cada um diz o que vai acontecer. Depois, sopre entre elas. Confiram: elas se aproximam. Expliquem com a pressão.

Está sozinho? Escreva o seu palpite, faça o teste e explique em voz alta.
