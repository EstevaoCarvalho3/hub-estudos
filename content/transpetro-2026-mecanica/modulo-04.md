Serve para saber se um gancho, uma viga ou uma mola aguenta a carga antes de quebrar.

Cobre o item 7 do edital. Em 2023 foram 3 questões: deformação específica, ponto de maior tensão numa viga e rigidez de mola.

### Tensão e deformação

```latex
\sigma = \frac{F}{A} \qquad \tau = \frac{V}{A} \qquad \varepsilon = \frac{\Delta L}{L} \qquad \sigma = E\,\varepsilon \qquad \Delta L = \frac{F L}{E A}
```

**F** é a força, **A** a área da seção, **V** a força cortante, **L** o comprimento inicial e **ΔL** quanto a peça alongou.

| Grandeza | Unidade | Observação |
| --- | --- | --- |
| Tensão normal σ | Pa (N/m²); usa-se MPa = N/mm² | Força perpendicular à seção |
| Tensão de cisalhamento τ | MPa | Força paralela à seção (pinos, rebites, chavetas) |
| Deformação específica ε | Adimensional | Muitas vezes em µ (10⁻⁶) ou % |
| Módulo de elasticidade E | GPa | Aço ≈ 200 a 210 GPa; alumínio ≈ 70 GPa |

Exemplo: uma barra de 2 m alonga 0,01 mm. ε = 0,01 / 2.000 = 5 × 10⁻⁶ = 5 µ.

Coeficiente de segurança: n = tensão limite ÷ tensão admissível. Para materiais dúcteis, a tensão limite costuma ser o escoamento; para frágeis, a ruptura.

Escoamento é o ponto em que a peça começa a deformar e não volta mais. Tensão é força espalhada em uma área: o salto fino marca o piso, e o tênis não.

Exemplo: 12 kN em uma seção de 80 mm², com escoamento de 300 MPa.

1. 12 kN = 12.000 N.
2. Tensão: 12.000 ÷ 80 = 150 MPa.
3. Segurança: 300 ÷ 150 = 2. A peça aguenta o dobro antes de escoar.

```questao
Um tirante de aço com seção de 100 mm² suporta 20 kN. A tensão normal é de
A) 2.000 MPa
B) 20 MPa
C) 2 MPa
*D) 200 MPa
E) 0,2 MPa
> σ = 20.000 N / 100 mm² = 200 N/mm² = 200 MPa.
```

```pratica
tipo: conta
id: tensao
unidade: MPa
titulo: Tensão e segurança
var: a = 100..400 passo 100
var: t = 50..125 passo 25
pedido: Um tirante com seção de {a} mm² recebe {a*t} N. O escoamento do material é de 250 MPa.
dica: Newton dividido por mm² dá MPa. Segurança é o limite dividido pela tensão.
pergunta: Tensão normal | t | {a*t} ÷ {a} = {t} MPa
pergunta: Coeficiente de segurança | 250/t | 250 ÷ {t} = {250/t} | vezes
```

### Diagrama tensão-deformação

1. **Regime elástico:** a deformação desaparece quando a carga é retirada. Vale a Lei de Hooke (σ = E·ε) até o limite de proporcionalidade.
2. **Escoamento:** o material deforma sem aumento significativo de carga. Quando não há patamar visível, usa-se o limite convencional de 0,2%.
3. **Encruamento:** a tensão volta a subir até o limite de resistência (máximo do gráfico).
4. **Estricção e ruptura:** a seção afina localmente até romper.

Material dúctil (aço de baixo carbono, alumínio puro) deforma muito antes de romper. Material frágil (ferro fundido cinzento, aço temperado sem revenido) rompe quase sem deformar.

```pratica
tipo: classificar
id: material
titulo: Dúctil ou frágil?
pedido: Observe como o material se comporta.
grupos: Dúctil | Frágil
item: Estica bastante antes de romper | Dúctil | A deformação avisa antes da quebra.
item: Quebra quase sem deformar | Frágil | Rompe sem aviso.
item: Ferro fundido cinzento | Frágil | É um exemplo clássico.
item: Aço de baixo carbono | Dúctil | Escoa e afina antes de romper.
```

```pratica
tipo: criar
id: ductil-em-casa
titulo: Dúctil e frágil perto de você
pedido: Olhe em volta. Ache um objeto que entorta antes de quebrar e outro que quebra sem avisar. Não precisa quebrar nada.
campo: Dúctil | Objeto e motivo
campo: Frágil | Objeto e motivo
modelo: Clipe de metal: entorta bastante antes de quebrar.
modelo: Copo de vidro: quebra quase sem se deformar.
confira: O motivo fala de deformação, não de força
```

### Flexão

```latex
\sigma = \frac{M\,c}{I} \qquad I_{retângulo} = \frac{b\,h^3}{12} \qquad I_{círculo} = \frac{\pi d^4}{64}
```

**M** é o momento fletor, o esforço que dobra a viga. **c** é a distância até a linha neutra, a linha no meio que não estica nem encolhe. **I** é o momento de inércia da seção, **b** a base, **h** a altura e **d** o diâmetro.

A maior tensão de flexão ocorre na seção de **maior momento fletor**, nas **fibras mais afastadas** da linha neutra. Na linha neutra a tensão normal é zero. De um lado a fibra é tracionada; do outro, comprimida.

| Viga | Momento máximo |
| --- | --- |
| Biapoiada com carga P no meio | P L / 4, no meio |
| Biapoiada com carga distribuída q | q L² / 8, no meio |
| Em balanço com carga P na ponta | P L, no engaste |

Como I depende de h³, uma viga retangular é muito mais rígida "em pé" do que deitada.

### Torção

```latex
\tau_{máx} = \frac{T\,r}{J} = \frac{16\,T}{\pi d^3} \qquad J_{eixo\ maciço} = \frac{\pi d^4}{32}
```

**T** é o torque, **r** o raio, **d** o diâmetro e **J** o momento polar de inércia, que mede a resistência da seção a torcer.

Dobrar o diâmetro de um eixo maciço reduz a tensão de torção 8 vezes.

### Molas helicoidais

```latex
k = \frac{G\,d^4}{8\,D^3\,N}
```

G é o módulo de elasticidade transversal, d o diâmetro do arame, D o diâmetro médio da mola e N o número de espiras ativas. **Cortar a mola** reduz N e, portanto, **aumenta a rigidez**.

| Associação | Rigidez equivalente |
| --- | --- |
| Série | 1/k = 1/k₁ + 1/k₂ |
| Paralelo | k = k₁ + k₂ |

```questao
Duas molas iguais, de 200 N/mm cada, são associadas em série. A rigidez equivalente é de
A) 400 N/mm
B) 300 N/mm
*C) 100 N/mm
D) 50 N/mm
E) 200 N/mm
> Em série, 1/k = 1/200 + 1/200 = 2/200, então k = 100 N/mm. Em paralelo seria 400 N/mm.
```

### Armadilhas de prova

- 1 MPa = 1 N/mm². Use mm² e a conta fica direta.
- A tensão máxima de flexão nunca está na linha neutra.
- Molas: série funciona como resistores em paralelo, e vice-versa.
- Flambagem afeta peças longas e esbeltas sob **compressão**, mesmo abaixo do escoamento.

### Agora é com você

```pratica
tipo: criar
id: regua
titulo: Faça a experiência da régua
pedido: Entorte de leve uma régua flexível, deitada e depois em pé. Explique o que sentiu.
campo: O que observei | Qual posição resiste mais?
campo: Por que acontece | Use a altura h
campo: Onde isso é usado | Um exemplo
modelo: Em pé, ela quase não dobra.
modelo: O momento de inércia depende de h³. Em pé, h é muito maior.
modelo: Vigas de madeira do telhado ficam em pé, não deitadas.
confira: Expliquei com a altura, não só com "é mais forte"
confira: Dei um exemplo real
```

### Em dupla

Diga um objeto, como um elástico, uma sacola plástica ou um giz. O colega diz o que acontece se ele for puxado com força: volta ao tamanho, estica e não volta, ou quebra sem esticar. É só na conversa: não quebrem nada.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
