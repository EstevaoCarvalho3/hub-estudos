São 10 questões, e zerar elimina. Em 2023, a prova misturou proporção, sistema de equações, desvio padrão, juros compostos e geometria, com problemas curtos.

### Conjuntos e proporção

Os conjuntos se encaixam: naturais, inteiros, racionais e reais. Uma dízima periódica é racional; √2 e π são irracionais.

Compare potências com expoente comum. Exemplo: 2⁶ = (2³)² = 8² e 3⁴ = (3²)² = 9², então 3⁴ é maior.

Na regra de três composta, marque cada grandeza como direta ou inversa em relação à incógnita.

Exemplo: 3 torneiras enchem 180 m³ em 8 h, ou seja, 7,5 m³/h cada. Com 5 torneiras, 150 m³ levam 150 / 37,5 = 4 h.

Aumentos sucessivos multiplicam. Exemplo: +10% e depois +10% dão fator 1,21, ou +21%.

### Funções e equações

```latex
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} \qquad x_1 + x_2 = -\frac{b}{a} \qquad x_1 x_2 = \frac{c}{a}
```

```latex
a^x = b \iff x = \log_a b \qquad \log(ab) = \log a + \log b \qquad \log a^n = n \log a
```

Exemplo exponencial: 3ˣ = 81 dá x = 4. Exemplo logarítmico: log₂ 32 = 5.

Exemplo de sistema: x + y = 11 e 3x + 2y = 28. Da primeira, y = 11 − x. Substituindo, x = 6 e y = 5. Então 2x + y = 17.

Trigonometria essencial: sen 30° = 1/2, cos 60° = 1/2, cos 30° = √3/2, sen 45° = √2/2 e tan 45° = 1. Sempre, sen²x + cos²x = 1.

### Análise combinatória

```latex
P_n = n! \qquad A_{n,p} = \frac{n!}{(n-p)!} \qquad C_{n,p} = \frac{n!}{p!\,(n-p)!}
```

A ordem importa? Se sim, arranjo. Se não, combinação.

Exemplo: escolher presidente e vice entre 5 pessoas dá 5 × 4 = 20. Escolher 2 entre 5 para uma comissão dá 10.

### Probabilidade

Probabilidade = casos favoráveis / casos possíveis. Eventos independentes multiplicam; excludentes somam.

Exemplo: dois dados somam 8 em 5 de 36 casos.

### Estatística

| Medida | Como obter |
| --- | --- |
| Média | Soma dos valores / quantidade |
| Mediana | Valor central dos dados ordenados |
| Moda | Valor mais frequente |
| Amplitude | Maior − menor |
| Variância populacional | Média dos quadrados dos desvios |
| Desvio padrão | Raiz da variância |

Exemplo: 2, 4, 6. Média = 4. Desvios: −2, 0 e 2. Variância = 8/3. Desvio padrão ≈ 1,63.

Se todos os valores são iguais, o desvio padrão é zero.

### Matemática financeira

```latex
J = C\,i\,t \qquad M = C(1 + i\,t) \qquad M_{comp} = C(1 + i)^t
```

Exemplo: R$ 2.000 a 5% ao mês por 2 meses. Simples: M = 2.200. Compostos: M = 2.205.

Taxa mensal equivalente, com M/C conhecido e n meses: i = (M/C)^(1/n) − 1. Para achar k em porcentagem, multiplique i por 100.

### Geometria

```latex
a^2 = b^2 + c^2 \qquad b \cdot c = a \cdot h \qquad h^2 = m \cdot n
```

| Figura | Área | Perímetro |
| --- | --- | --- |
| Retângulo | b·h | 2(b + h) |
| Triângulo | b·h/2 | Soma dos lados |
| Círculo | πr² | 2πr |
| Trapézio | (B + b)·h/2 | Soma dos lados |

| Sólido | Volume | Área total |
| --- | --- | --- |
| Paralelepípedo | a·b·c | 2(ab + ac + bc) |
| Cilindro | πr²h | 2πr(r + h) |
| Cone | πr²h/3 | πr(r + g) |
| Esfera | 4πr³/3 | 4πr² |

Exemplo: triângulo retângulo com hipotenusa 13 e cateto 5. O outro cateto é 12 e a área é 30.

### Armadilhas de prova

- Somar porcentagens sucessivas em vez de multiplicar fatores.
- Calcular o tempo de ida com velocidades médias erradas: use d = v·t para as duas viagens.
- Em "x ≤ x²", lembrar que números entre 0 e 1 são maiores que seus quadrados.
- Esquecer de dividir por 2 a área do triângulo.

### Agora é com você

```pratica
tipo: conta
id: juros
titulo: Simples ou compostos?
var: c = 1000..5000 passo 1000
var: i = 2..10 passo 2
pedido: Você aplica R$ {c} a {i}% ao mês por 2 meses.
dica: Simples: o juro é sempre sobre o valor inicial. Compostos: multiplique pelo fator duas vezes.
pergunta: Total com juros simples | c*(1+2*i/100) | {c} × (1 + 2 × {i/100}) = R$ {c*(1+2*i/100)}
pergunta: Total com juros compostos | c*(1+i/100)*(1+i/100) | {c} × {1+i/100} × {1+i/100} = R$ {c*(1+i/100)*(1+i/100)}
```

```pratica
tipo: conta
id: contagem
unidade: formas
titulo: A ordem importa?
var: n = 5..10
pedido: Em um grupo de {n} pessoas, conte as formas de escolher duas.
dica: Se a ordem importa, multiplique n por n − 1. Se não importa, divida por 2.
pergunta: Presidente e vice | n*(n-1) | A ordem importa: {n} × {n-1} = {n*(n-1)}
pergunta: Dupla para uma comissão | n*(n-1)/2 | A ordem não importa: {n*(n-1)} ÷ 2 = {n*(n-1)/2}
```

```pratica
tipo: criar
id: problema
titulo: Crie um problema do seu dia
pedido: Invente um problema com porcentagem ou regra de três usando algo que você comprou ou fez.
campo: O problema | Com números
campo: A resolução | Passo a passo
campo: Como confiro | Outro caminho para o mesmo resultado
modelo: Um tênis de R$ 200 subiu 10% e depois teve 10% de desconto. Quanto custa agora?
modelo: 200 × 1,10 = 220. 220 × 0,90 = 198.
modelo: 1,10 × 0,90 = 0,99. E 200 × 0,99 = 198.
confira: Resolvi por dois caminhos
confira: Multipliquei os fatores em vez de somar porcentagens
```
