O radiador do carro, o motor e a usina a vapor funcionam com as ideias desta aula.

Cobre o item 15 do edital, exceto bombas, que estão no módulo anterior. Em 2023 caíram 4 questões: área de trocador de calor, caldeira no ciclo Rankine, tempos do motor e ciclos Otto e Diesel.

### Calor e transferência de calor

```latex
Q = m\,c\,\Delta T \qquad Q_{latente} = m\,L
```

**Q** é o calor, **m** a massa, **c** o calor específico e **ΔT** a variação de temperatura. Calor latente é o que muda o estado, como ferver, sem mudar a temperatura. **L** é o calor latente por quilo.

| Mecanismo | Como acontece | Exemplo |
| --- | --- | --- |
| Condução | Através do material, sem movimento de massa | Parede de tubo |
| Convecção | Por fluido em movimento | Ar soprado num radiador |
| Radiação | Por ondas eletromagnéticas, sem meio | Chama da caldeira aquecendo os tubos |

```pratica
tipo: criar
id: calor-na-cozinha
titulo: Ache os três na cozinha
pedido: Dê um exemplo de cozinha para cada jeito de o calor passar.
campo: Condução | Pelo material
campo: Convecção | Pelo fluido em movimento
campo: Radiação | Por ondas
modelo: A ponta da colher de metal está na panela quente, e o cabo, do lado de fora, também esquenta.
modelo: A água quente sobe e a fria desce na panela.
modelo: Sinto o calor da brasa sem encostar nela.
confira: Os três exemplos são diferentes
confira: Na convecção, algo se move
```

### Trocadores de calor

```latex
Q = U \cdot A \cdot F \cdot \Delta T_{ml} \qquad \Delta T_{ml} = \frac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1 / \Delta T_2)}
```

**U** é o coeficiente global de troca, **A** a área, **F** o fator de correção para arranjos que não são contracorrente pura e ΔT_ml a diferença de temperatura média logarítmica. ΔT₁ e ΔT₂ são as diferenças entre os dois fluidos em cada ponta do trocador, e ln é o logaritmo natural. Aqui, **Q** é o calor trocado por segundo, em watts.

Pense no radiador do carro: a água quente passa por dentro e o ar passa por fora. Mais área troca mais calor.

Exemplo: trocar 240 kW com U = 400 W/(m²·°C), F = 1 e ΔT_ml = 30 °C.

1. Passe para watts: 240 × 1.000 = 240.000 W.
2. Multiplique U × F × ΔT_ml: 400 × 1 × 30 = 12.000.
3. Divida: A = 240.000 ÷ 12.000 = 20 m².

| Tipo | Destaque |
| --- | --- |
| Casco e tubos | O mais comum na indústria do petróleo; um fluido nos tubos e outro no casco, com chicanas |
| Placas | Compacto, alta eficiência, fácil de abrir e limpar |
| Duplo tubo | Simples, pequenas cargas |
| Resfriador a ar (air cooler) | Ventiladores sopram ar sobre tubos aletados |

O arranjo em **contracorrente** é mais eficiente que o paralelo. Incrustação (fouling) reduz U e é a principal causa de limpeza de trocadores.

```questao
Um trocador troca 300 kW com U = 500 W/(m²·°C), F = 1 e ΔT_ml = 60 °C. A área necessária é de
A) 15 m²
B) 30 m²
C) 5 m²
*D) 10 m²
E) 20 m²
> A = Q / (U × F × ΔT_ml) = 300.000 / (500 × 1 × 60) = 300.000 / 30.000 = 10 m².
```

```pratica
tipo: conta
id: trocador
unidade: m²
titulo: Área do trocador
var: a = 5..25 passo 5
var: u = 400..800 passo 200
pedido: Um trocador precisa trocar {a*u*50/1000} kW. U = {u} W/(m²·°C), F = 1 e ΔTml = 50 °C.
dica: Passe kW para W: multiplique por 1.000. Depois divida por U × F × ΔTml.
pergunta: Área necessária | a | {a*u*50} ÷ ({u} × 1 × 50) = {a} m²
```

### Ciclos térmicos

| Ciclo | Equipamentos em ordem | Onde se usa |
| --- | --- | --- |
| Rankine (vapor) | Bomba → caldeira (gera vapor) → turbina a vapor → condensador | Usinas térmicas, geração de vapor em refinarias |
| Brayton (turbina a gás) | Compressor → câmara de combustão → turbina | Turbogeradores, acionamento de compressores em dutos |
| Otto | Combustão por centelha | Motores a gasolina, etanol, GNV |
| Diesel | Combustão por compressão | Motores diesel |

Turbinas a vapor podem ser de **ação** (a expansão ocorre só nos bocais) ou de **reação** (parte da expansão nas palhetas móveis). Caldeiras são aquatubulares (água nos tubos, altas pressões) ou flamotubulares (gases quentes nos tubos, pressões menores). Caldeiras e vasos de pressão seguem a NR-13.

### Motores de combustão interna

Ordem dos quatro tempos: **admissão, compressão, expansão (combustão) e escape**. O motor de quatro tempos completa o ciclo em duas voltas do virabrequim; o de dois tempos, em uma.

| | Ciclo Otto | Ciclo Diesel |
| --- | --- | --- |
| Ignição | Centelha da vela | Compressão (autoignição) |
| Admissão | Mistura ar e combustível | Só ar; o combustível é injetado no fim da compressão |
| Taxa de compressão | Menor, cerca de 8 a 12:1 | Maior, cerca de 15 a 22:1 |

Cilindrada = área do pistão × curso × número de cilindros.

```questao
No motor de quatro tempos, a etapa em que a válvula de admissão e a de escape estão fechadas e o pistão sobe comprimindo a mistura é a
*A) compressão
B) lavagem
C) escape
D) admissão
E) expansão
> Na compressão as duas válvulas estão fechadas e o pistão sobe. Na expansão também estão fechadas, mas o pistão desce empurrado pelos gases.
```

```pratica
tipo: ordenar
id: tempos
titulo: Os quatro tempos do motor
pedido: Toque nos tempos na ordem certa.
passo: Admissão
passo: Compressão
passo: Expansão, com a combustão
passo: Escape
```

```pratica
tipo: classificar
id: otto-diesel
titulo: Otto ou Diesel?
pedido: Escolha o ciclo.
grupos: Otto | Diesel
item: A vela dá a centelha | Otto | A ignição vem da vela.
item: Na admissão, entra só ar | Diesel | O combustível entra no fim da compressão.
item: A taxa de compressão é maior | Diesel | Cerca de 15 a 22 para 1.
```

### Compressores

| Família | Tipos | Destaque |
| --- | --- | --- |
| Deslocamento positivo | Alternativo (pistão), parafuso, palhetas, lóbulos | Pressões altas; vazões menores |
| Dinâmicos | Centrífugo, axial | Grandes vazões; sujeitos a surge (instabilidade em baixa vazão) |

Em compressores de vários estágios, o **resfriamento intermediário** reduz o trabalho de compressão. Compressor alternativo não pode receber líquido na sucção: o líquido não se comprime e quebra peças.

### Armadilhas de prova

- No Rankine quem gera vapor é a caldeira; a turbina só expande.
- Diesel admite só ar.
- Na fórmula do trocador, converta kW para W antes de dividir.
- Surge é problema de compressor dinâmico, não de alternativo.

### Agora é com você

```pratica
tipo: criar
id: rankine
titulo: Conte a viagem da água
pedido: Explique o ciclo Rankine como uma viagem, na ordem dos equipamentos.
campo: A viagem | Bomba, caldeira, turbina e condensador
campo: Onde nasce o trabalho | E onde nasce o vapor?
modelo: A bomba empurra a água. A caldeira a transforma em vapor. O vapor gira a turbina. O condensador o faz voltar a ser água, que retorna à bomba.
modelo: O vapor nasce na caldeira. O trabalho sai da turbina.
confira: Não disse que a turbina gera vapor
confira: O ciclo termina onde começou
```

### Em dupla

Um conta os quatro tempos do motor, na ordem. O outro interrompe a cada tempo e pergunta: "e o que entra ou sai agora?". Dica: em dois tempos, as válvulas ficam fechadas.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
