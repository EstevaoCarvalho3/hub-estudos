Aqui você entende como uma barra de aço vira parafuso, eixo ou tubo soldado.

Cobre os itens 13 e 20 do edital. Em 2023 caíram 4 questões: velocidade de corte no torno, processo para engrenagens helicoidais, defeito de perfil de solda e simbologia de solda.

### Conformação mecânica

<figure class="desenho compacto"><svg viewBox="0 0 340 312" role="img" aria-label="Duas barras passando por um furo menor. Na trefilação, a força puxa a ponta fina que já saiu. Na extrusão, um êmbolo empurra o bloco por trás.">
<g fill="currentColor" font-size="14">
<text x="12" y="20" font-weight="700">Trefilação: puxa</text>
<path d="M30 54H150L186 69H262V95H186L150 110H30Z" fill="#1f63c4" opacity="0.35"/>
<path d="M30 54H150L186 69H262V95H186L150 110H30Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<path d="M150 40H200V69H186L150 54Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill-opacity=".45"/>
<path d="M150 124H200V95H186L150 110Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill-opacity=".45"/>
<line x1="266" y1="82" x2="311" y2="82" stroke="#e8590c" stroke-width="5" /><path d="M326 82L311 90.3L311 73.8Z" fill="#e8590c"/>
<text x="175" y="144" text-anchor="middle" font-size="13">fieira</text>
<line x1="12" y1="158" x2="328" y2="158" stroke="currentColor" stroke-width="1" opacity=".25"/>
<text x="12" y="182" font-weight="700">Extrusão: empurra</text>
<path d="M92 216H150L186 231H290V257H186L150 272H92Z" fill="#1f63c4" opacity="0.35"/>
<path d="M92 216H150L186 231H290V257H186L150 272H92Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<path d="M150 202H200V231H186L150 216Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill-opacity=".45"/>
<path d="M150 286H200V257H186L150 272Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill-opacity=".45"/>
<path d="M66 202H150M66 286H150" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<path d="M66 202H150V216H66ZM66 286H150V272H66Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill-opacity=".15"/>
<rect x="78" y="216" width="14" height="56" fill="currentColor" opacity="0.55"/><rect x="78" y="216" width="14" height="56" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="14" y1="244" x2="61" y2="244" stroke="#e8590c" stroke-width="5" /><path d="M76 244L61 252.3L61 235.8Z" fill="#e8590c"/>
<text x="175" y="306" text-anchor="middle" font-size="13">matriz</text>
<text x="36" y="228" font-size="13" text-anchor="middle">êmbolo</text>
</g></svg><figcaption>Trefilar puxa pela saída; extrudar empurra pela entrada.</figcaption></figure>

| Processo | Como | Produto típico |
| --- | --- | --- |
| Laminação | Passa entre cilindros que giram | Chapas, barras, perfis, trilhos |
| Forjamento | Golpes de martelo ou prensa | Virabrequins, ganchos, flanges; orienta as fibras e aumenta a resistência |
| Trefilação | O material é **puxado** através de uma fieira | Arames e barras finas |
| Extrusão | O material é **empurrado** através de uma matriz | Perfis de alumínio, tubos |
| Estampagem | Corte, dobra e embutimento de chapas | Carcaças, painéis |

A quente (acima da temperatura de recristalização) exige menos força. A frio encrua o material: aumenta a dureza e a resistência e reduz a ductilidade.

```pratica
tipo: classificar
id: como-foi-feito
titulo: Como isto foi feito?
pedido: Olhe para o objeto e descubra o processo.
grupos: Laminação | Forjamento | Trefilação | Extrusão | Estampagem
item: Fio de cobre, puxado por um furo | Trefilação | O material é puxado pela fieira.
item: Perfil de alumínio da janela, empurrado por uma matriz | Extrusão | O material é empurrado pela matriz.
item: Gancho de guindaste, moldado a golpes | Forjamento | Os golpes orientam as fibras e aumentam a resistência.
item: Porta do carro, feita de chapa | Estampagem | A chapa é cortada, dobrada e embutida.
item: Trilho de trem, passado entre cilindros | Laminação | Os cilindros dão a forma ao longo do comprimento.
```

### Usinagem

```latex
V_c = \frac{\pi\, D\, n}{1000} \quad (V_c \text{ em m/min, } D \text{ em mm, } n \text{ em rpm})
```

Exemplo: peça de 40 mm a 800 rpm. Vc = 3,14 × 40 × 800 / 1000 ≈ 100 m/min.

Para achar a rotação, use a fórmula ao contrário: n = 1.000 × Vc ÷ (π × D). Exemplo: barra de 25 mm a 60 m/min, com π = 3.

1. Em cima: 1.000 × 60 = 60.000.
2. Embaixo: 3 × 25 = 75.
3. n = 60.000 ÷ 75 = 800 rpm.

| Processo | Movimento principal | Usos |
| --- | --- | --- |
| Torneamento | A peça gira | Superfícies cilíndricas, cônicas, roscas, faceamento |
| Fresamento | A ferramenta gira | Planos, rasgos, canais de chaveta, engrenagens |
| Furação | A broca gira e avança | Furos; ângulo de ponta de 118° para aço |
| Retificação | Rebolo abrasivo | Acabamento fino e tolerâncias apertadas, inclusive em peças temperadas |
| Mandrilamento | Ferramenta ajusta furos | Furos precisos e grandes |
| Aplainamento | Movimento alternativo | Superfícies planas e rasgos longos |

Ferramentas, da menos para a mais dura: aço rápido (HSS), metal duro, cerâmica, CBN e diamante. O fluido de corte refrigera, lubrifica e retira cavaco.

```questao
Uma barra de 50 mm de diâmetro deve ser torneada com velocidade de corte de 150 m/min. Usando π = 3, a rotação é de
A) 500 rpm
B) 9.000 rpm
C) 3.000 rpm
*D) 1.000 rpm
E) 1.500 rpm
> n = 1000 × Vc / (π D) = 1000 × 150 / (3 × 50) = 150.000 / 150 = 1.000 rpm.
```

```pratica
tipo: conta
id: corte
unidade: rpm
titulo: Que rotação usar?
var: d = 20..100 passo 20
var: v = 60..180 passo 30
pedido: Uma barra de {d} mm de diâmetro será torneada a {v} m/min. Use π = 3.
dica: n = 1.000 × Vc ÷ (π × D).
pergunta: Rotação | 1000*v/(3*d) | 1.000 × {v} ÷ (3 × {d}) = {1000*v/(3*d)} rpm
```

### Processos de soldagem

| Processo | Sigla | Destaque |
| --- | --- | --- |
| Eletrodo revestido | SMAW | Versátil e barato; o revestimento estabiliza o arco, protege e forma escória |
| TIG | GTAW | Eletrodo de tungstênio **não consumível** e gás inerte (argônio). Alta qualidade; passe de raiz em tubulação |
| MIG/MAG | GMAW | Arame contínuo. MIG com gás inerte; MAG com gás ativo (CO₂ ou misturas) |
| Arame tubular | FCAW | Fluxo dentro do arame; alta produtividade |
| Arco submerso | SAW | Arco coberto por fluxo granulado; alta deposição, posição plana |
| Oxiacetilênica | OFW | Chama de oxigênio e acetileno; também usada para corte |

**Zona termicamente afetada (ZTA):** região do metal base que não fundiu, mas mudou de estrutura com o calor. Pré-aquecimento reduz o risco de trinca em aços temperáveis; o tratamento de alívio de tensões vem depois da soldagem.

```pratica
tipo: classificar
id: solda
titulo: Que processo é este?
pedido: Procure a marca de cada processo.
grupos: TIG | MIG/MAG | Eletrodo revestido | Arco submerso
item: Tungstênio que não se consome e argônio | TIG | É usado no passe de raiz.
item: Arame contínuo com proteção de gás | MIG/MAG | MIG com gás inerte, MAG com ativo.
item: Vareta com revestimento que forma escória | Eletrodo revestido | É versátil e barato.
item: Arco coberto por fluxo granulado | Arco submerso | Tem alta deposição.
```

```pratica
tipo: criar
id: escolher-solda
titulo: Escolha o processo de solda
pedido: Diga que processo você usaria em cada trabalho e por quê. É treino no papel.
campo: Conserto simples em um portão de aço | Processo e motivo
campo: Passe de raiz em uma tubulação | Processo e motivo
modelo: Eletrodo revestido: é barato e versátil, e o próprio revestimento protege a solda.
modelo: TIG: dá alta qualidade, com eletrodo que não se consome e argônio.
confira: Cada motivo usa uma marca do processo
```

### Juntas, chanfros e símbolos

Juntas: de topo, em ângulo (T), sobreposta, de canto e de aresta. Chanfros: em V, meio-V, X, U, J e K, conforme a espessura e o acesso.

Na simbologia AWS: o símbolo **abaixo** da linha de referência indica solda do **lado da seta**; **acima**, do outro lado. Uma bandeira indica solda de campo; um círculo, solda em todo o contorno; o triângulo é a solda de filete.

| Defeito | O que é |
| --- | --- |
| Porosidade | Bolhas de gás presas no cordão |
| Inclusão de escória | Escória presa entre passes |
| Falta de fusão | O metal depositado não fundiu com o metal base ou com o passe anterior |
| Falta de penetração | A solda não atingiu a raiz da junta |
| Mordedura | Sulco no metal base, na margem do cordão |
| Convexidade excessiva | Reforço exagerado no filete |
| Perna ou garganta insuficiente | Filete menor que o especificado |
| Trinca | O mais grave; não é aceitável |

```questao
Qual processo usa eletrodo de tungstênio não consumível e proteção por gás inerte?
A) Arco submerso
*B) TIG
C) Arame tubular
D) MAG
E) Eletrodo revestido
> No TIG o tungstênio só mantém o arco; o metal de adição, quando existe, entra por uma vareta separada.
```

### Armadilhas de prova

- Trefilar é puxar; extrudar é empurrar.
- Na fórmula de Vc, o diâmetro está em mm e a divisão por 1000 converte para metros.
- Engrenagens helicoidais são produzidas por fresamento, não por torneamento.
- No símbolo de solda, abaixo da linha é o lado da seta.

### Agora é com você

```pratica
tipo: criar
id: fabricar
titulo: Como você fabricaria?
pedido: Escolha um objeto de metal perto de você e proponha como ele foi feito.
campo: O objeto | Forma e material
campo: Os processos | Em ordem
campo: A pista | O que na peça mostra isso?
modelo: Um parafuso de aço.
modelo: Trefilação do arame, forjamento da cabeça e laminação da rosca, que é formada por pressão, sem corte.
modelo: A cabeça não tem emenda e a rosca não tem marca de corte.
confira: Os processos estão em ordem
confira: Dei uma pista visível, mesmo que não tenha certeza
```

### Em dupla

Peguem um objeto de metal sem ponta nem corte. Cada um escreve em segredo como acha que ele foi feito. Comparem e defendam as respostas com pistas do objeto.

Está sozinho? Escreva o seu palpite e duas pistas do objeto. Depois, confira na tabela de processos.
