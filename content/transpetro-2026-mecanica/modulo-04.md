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

```pratica
tipo: conta
id: alongou
titulo: A barra esticou. E agora?
var: k = 1..3
pedido: Uma barra de aço de 2 m alongou {k} mm. Use E = 200.000 MPa, que é o mesmo que 200 GPa.
dica: Primeiro ε = ΔL ÷ L, com os dois em milímetros. Para ter µ, multiplique por 1.000.000. Depois, σ = E × ε.
pergunta: Deformação específica | 500*k | {k} ÷ 2.000 × 1.000.000 = {500*k} µ | µ
pergunta: Tensão na barra | 100*k | 200.000 × {500*k} ÷ 1.000.000 = {100*k} MPa | MPa
```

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

<figure class="desenho compacto"><svg viewBox="0 0 340 310" role="img" aria-label="Curva de tensão por deformação de um aço dúctil. Sobe em reta no trecho elástico, fica plana no escoamento, sobe em curva no encruamento até o limite de resistência e cai na estricção até romper. Embaixo, a barra alonga e afina no fim.">
<g fill="currentColor" font-size="14">
<path d="M36 200L74 98V200Z" fill="#1f63c4" opacity="0.35"/>
<line x1="36" y1="200" x2="36" y2="31" stroke="currentColor" stroke-width="2.5" /><path d="M36 22L41 31L31.1 31Z" fill="currentColor"/>
<line x1="36" y1="200" x2="323" y2="200" stroke="currentColor" stroke-width="2.5" /><path d="M332 200L323 204.9L323 195.1Z" fill="currentColor"/>
<line x1="74" y1="98" x2="74" y2="200" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity=".6"/>
<line x1="142" y1="98" x2="142" y2="200" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity=".6"/>
<line x1="250" y1="58" x2="250" y2="200" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity=".6"/>
<path d="M36 200L74 98L82 102L142 98C170 76 205 58 250 58C278 58 298 70 314 92" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<circle cx="250" cy="58" r="6" fill="#e8590c" stroke="none" stroke-width="0" />
<line x1="307" y1="85" x2="321" y2="99" stroke="currentColor" stroke-width="3" />
<line x1="321" y1="85" x2="307" y2="99" stroke="currentColor" stroke-width="3" />
<text x="44" y="30" font-size="13">Tensão</text>
<text x="250" y="42" font-size="13" text-anchor="middle">Limite de resistência</text>
<text x="314" y="118" font-size="13" text-anchor="middle">rompe</text>
<text x="60" y="190" text-anchor="middle" font-weight="700">1</text>
<text x="108" y="190" text-anchor="middle" font-weight="700">2</text>
<text x="196" y="190" text-anchor="middle" font-weight="700">3</text>
<text x="286" y="190" text-anchor="middle" font-weight="700">4</text>
<path d="M41 228h28v12h-28Z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill-opacity=".2"/>
<path d="M89 228h38v12h-38Z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill-opacity=".2"/>
<path d="M171 228h50v12h-50Z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill-opacity=".2"/>
<path d="M256 228h23q7 5 14 0h23v12h-23q-7 -5 -14 0h-23Z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill-opacity=".2"/>
<text x="332" y="218" font-size="13" text-anchor="end">Deformação</text>
<text x="36" y="274" font-size="13">1 Elástico</text>
<text x="36" y="296" font-size="13">2 Escoamento</text>
<text x="190" y="274" font-size="13">3 Encruamento</text>
<text x="190" y="296" font-size="13">4 Estricção</text>
</g></svg><figcaption>Depois do pico, a barra afina em um ponto e rompe.</figcaption></figure>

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

```pratica
tipo: conta
id: viga
unidade: N·m
titulo: A mesma carga em duas vigas
var: p = 400..1200 passo 200
pedido: Uma carga de {p} N age em uma viga de 2 m. Primeiro, a viga tem dois apoios e a carga fica no meio. Depois, a viga fica em balanço e a carga vai para a ponta.
dica: Dois apoios: P × L ÷ 4. Em balanço: P × L.
pergunta: Momento máximo com dois apoios | p/2 | {p} × 2 ÷ 4 = {p/2} N·m
pergunta: Momento máximo em balanço | p*2 | {p} × 2 = {p*2} N·m: 4 vezes maior
```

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
