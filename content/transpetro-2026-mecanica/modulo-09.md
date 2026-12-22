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

<figure class="desenho compacto"><svg viewBox="0 0 340 246" role="img" aria-label="Quatro cilindros em ordem. Admissão: válvula de admissão aberta, pistão desce. Compressão: válvulas fechadas, pistão sobe. Expansão: válvulas fechadas, pistão desce. Escape: válvula de escape aberta, pistão sobe.">
<g fill="currentColor" font-size="14">
<text x="44" y="18" text-anchor="middle" font-weight="700">1</text>
<rect x="16" y="62" width="56" height="50" fill="#1f63c4" opacity="0.25"/>
<path d="M16 170V62H20M40 62H48M68 62H72V170" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<line x1="30" y1="42" x2="30" y2="74" stroke="currentColor" stroke-width="2.5" />
<line x1="21" y1="74" x2="39" y2="74" stroke="currentColor" stroke-width="4" />
<line x1="58" y1="42" x2="58" y2="63" stroke="currentColor" stroke-width="2.5" />
<line x1="49" y1="63" x2="67" y2="63" stroke="currentColor" stroke-width="4" />
<rect x="18" y="112" width="52" height="22" fill="currentColor" opacity="0.25"/><rect x="18" y="112" width="52" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="44" y1="134" x2="44" y2="142" stroke="currentColor" stroke-width="0" />
<line x1="44" y1="140" x2="44" y2="159" stroke="#e8590c" stroke-width="3.5" /><path d="M44 170L38 159L50 159Z" fill="#e8590c"/>
<text x="44" y="214" text-anchor="middle" font-size="13">Admissão</text>
<text x="44" y="234" text-anchor="middle" font-size="13" font-weight="700">desce</text>
<text x="128" y="18" text-anchor="middle" font-weight="700">2</text>
<rect x="100" y="62" width="56" height="26" fill="#1f63c4" opacity="0.6"/>
<path d="M100 170V62H104M124 62H132M152 62H156V170" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<line x1="114" y1="42" x2="114" y2="63" stroke="currentColor" stroke-width="2.5" />
<line x1="105" y1="63" x2="123" y2="63" stroke="currentColor" stroke-width="4" />
<line x1="142" y1="42" x2="142" y2="63" stroke="currentColor" stroke-width="2.5" />
<line x1="133" y1="63" x2="151" y2="63" stroke="currentColor" stroke-width="4" />
<rect x="102" y="88" width="52" height="22" fill="currentColor" opacity="0.25"/><rect x="102" y="88" width="52" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="128" y1="110" x2="128" y2="118" stroke="currentColor" stroke-width="0" />
<line x1="128" y1="146" x2="128" y2="127" stroke="#e8590c" stroke-width="3.5" /><path d="M128 116L134.1 127L122 127Z" fill="#e8590c"/>
<text x="128" y="214" text-anchor="middle" font-size="13">Compressão</text>
<text x="128" y="234" text-anchor="middle" font-size="13" font-weight="700">sobe</text>
<text x="212" y="18" text-anchor="middle" font-weight="700">3</text>
<rect x="184" y="62" width="56" height="46" fill="#1f63c4" opacity="0.35"/>
<path d="M184 170V62H188M208 62H216M236 62H240V170" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<line x1="198" y1="42" x2="198" y2="63" stroke="currentColor" stroke-width="2.5" />
<line x1="189" y1="63" x2="207" y2="63" stroke="currentColor" stroke-width="4" />
<line x1="226" y1="42" x2="226" y2="63" stroke="currentColor" stroke-width="2.5" />
<line x1="217" y1="63" x2="235" y2="63" stroke="currentColor" stroke-width="4" />
<rect x="186" y="108" width="52" height="22" fill="currentColor" opacity="0.25"/><rect x="186" y="108" width="52" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="212" y1="130" x2="212" y2="138" stroke="currentColor" stroke-width="0" />
<line x1="212" y1="136" x2="212" y2="155" stroke="#e8590c" stroke-width="3.5" /><path d="M212 166L205.9 155L218.1 155Z" fill="#e8590c"/>
<text x="212" y="214" text-anchor="middle" font-size="13">Expansão</text>
<text x="212" y="234" text-anchor="middle" font-size="13" font-weight="700">desce</text>
<text x="296" y="18" text-anchor="middle" font-weight="700">4</text>
<rect x="268" y="62" width="56" height="42" fill="#1f63c4" opacity="0.25"/>
<path d="M268 170V62H272M292 62H300M320 62H324V170" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<line x1="282" y1="42" x2="282" y2="63" stroke="currentColor" stroke-width="2.5" />
<line x1="273" y1="63" x2="291" y2="63" stroke="currentColor" stroke-width="4" />
<line x1="310" y1="42" x2="310" y2="74" stroke="currentColor" stroke-width="2.5" />
<line x1="301" y1="74" x2="319" y2="74" stroke="currentColor" stroke-width="4" />
<rect x="270" y="104" width="52" height="22" fill="currentColor" opacity="0.25"/><rect x="270" y="104" width="52" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="296" y1="126" x2="296" y2="134" stroke="currentColor" stroke-width="0" />
<line x1="296" y1="162" x2="296" y2="143" stroke="#e8590c" stroke-width="3.5" /><path d="M296 132L302.1 143L289.9 143Z" fill="#e8590c"/>
<text x="296" y="214" text-anchor="middle" font-size="13">Escape</text>
<text x="296" y="234" text-anchor="middle" font-size="13" font-weight="700">sobe</text>
<line x1="9" y1="36" x2="17.6" y2="51.2" stroke="currentColor" stroke-width="3" /><path d="M22 59L13.3 53.6L21.9 48.7Z" fill="currentColor"/>
<line x1="322" y1="56" x2="329.7" y2="41.9" stroke="currentColor" stroke-width="3" /><path d="M334 34L334 44.3L325.3 39.5Z" fill="currentColor"/>
<path d="M212 70l4 9 10 -2 -6 8 6 8 -10 -2 -4 9 -4 -9 -10 2 6 -8 -6 -8 10 2Z" fill="#e8590c"/>
</g></svg><figcaption>As duas válvulas ficam fechadas só na compressão e na expansão.</figcaption></figure>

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
