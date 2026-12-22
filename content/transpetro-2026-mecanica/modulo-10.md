Explica por que a faca corta, a panela não enferruja e a engrenagem não quebra.

Cobre os itens 16, 17 e 22 do edital. Em 2023 caíram 2 questões (diagramas tensão-deformação e nomenclatura AISI), mas materiais e tratamentos térmicos estão entre os temas mais citados nas provas de 2011 e 2018.

### Diagrama ferro-carbono

Aço é ferro com um pouco de carbono. Pense em um bolo: mudar a receita ou o forno muda o resultado. No aço, mudam o carbono e o jeito de esfriar.

Três nomes para começar: **ferrita** é a parte mole, **cementita** é a parte dura e quebradiça, e **perlita** são camadas finas das duas. Eutetoide é o aço com 0,77% de carbono. Hipo é abaixo disso, e hiper é acima.

| Faixa de carbono | Material |
| --- | --- |
| Até cerca de 2,11% | Aço |
| De 2,11% a 6,67% | Ferro fundido |
| 0,77% | Aço eutetoide: 100% perlita no resfriamento lento |
| Abaixo de 0,77% | Hipoeutetoide: ferrita e perlita |
| Acima de 0,77% | Hipereutetoide: perlita e cementita |

CCC e CFC são dois jeitos de os átomos se arrumarem: cúbica de corpo centrado e cúbica de face centrada.

| Constituinte | O que é | Propriedade |
| --- | --- | --- |
| Ferrita (α) | Ferro com pouquíssimo carbono, estrutura CCC | Mole e dúctil |
| Austenita (γ) | Ferro CFC, estável em alta temperatura | Não magnética |
| Cementita (Fe₃C) | Carboneto de ferro | Muito dura e frágil |
| Perlita | Lamelas de ferrita e cementita | Resistência intermediária |
| Martensita | Formada no resfriamento rápido da austenita | A mais dura; frágil sem revenimento |

```pratica
tipo: classificar
id: constituintes
titulo: Quem é quem dentro do aço?
pedido: Ligue a pista ao constituinte.
grupos: Ferrita | Cementita | Perlita | Martensita
item: Quase sem carbono, fácil de deformar | Ferrita | É a parte mole e dúctil.
item: Camadas alternadas, uma mole e uma dura | Perlita | São lamelas de ferrita e cementita.
item: Aparece quando o aço muito quente esfria de repente | Martensita | É a mais dura e fica frágil sem revenimento.
item: Um carboneto, duro e quebradiço | Cementita | É o Fe₃C.
```

A transformação eutetoide ocorre a 727 °C: no resfriamento lento, a austenita vira perlita.

```pratica
tipo: classificar
id: carbono
titulo: Leia o carbono
pedido: Olhe a porcentagem de carbono e diga o que é o material.
grupos: Aço hipoeutetoide | Aço hipereutetoide | Ferro fundido
item: 0,20% de carbono | Aço hipoeutetoide | Fica abaixo de 0,77%: ferrita e perlita.
item: 1,0% de carbono | Aço hipereutetoide | Fica entre 0,77% e 2,11%: perlita e cementita.
item: 3,5% de carbono | Ferro fundido | Passa de 2,11%.
item: 0,45% de carbono | Aço hipoeutetoide | Também fica abaixo de 0,77%.
```

### Tratamentos térmicos

Tenacidade é a capacidade de absorver energia antes de quebrar. É o contrário de fragilidade.

<figure class="desenho compacto"><svg viewBox="0 0 340 290" role="img" aria-label="Gráfico de temperatura no tempo. Na têmpera, a peça passa de 727 graus, fica quente e esfria de uma vez. No revenimento, ela é reaquecida abaixo de 727 graus e esfria.">
<g fill="currentColor" font-size="14">
<line x1="34" y1="220" x2="34" y2="39" stroke="currentColor" stroke-width="2.5" /><path d="M34 30L39 39L29.1 39Z" fill="currentColor"/>
<line x1="34" y1="220" x2="325" y2="220" stroke="currentColor" stroke-width="2.5" /><path d="M334 220L325 224.9L325 215.1Z" fill="currentColor"/>
<text x="42" y="34" font-size="13">Temperatura</text>
<text x="332" y="238" font-size="13" text-anchor="end">tempo</text>
<line x1="34" y1="102" x2="330" y2="102" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="330" y="94" font-size="13" text-anchor="end">727 °C</text>
<path d="M40 212L84 66H128L140 212Z" fill="#1f63c4" opacity="0.2"/>
<path d="M196 212L224 146H272L312 212Z" fill="#1f63c4" opacity="0.2"/>
<path d="M40 212L84 66H128" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<path d="M140 212H196L224 146H272L312 212" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<line x1="128" y1="66" x2="138.9" y2="199" stroke="#e8590c" stroke-width="4" /><path d="M140 212L131.8 199.6L146.1 198.5Z" fill="#e8590c"/>
<text x="106" y="56" text-anchor="middle" font-size="13">aquece</text>
<text x="147" y="130" font-size="13">esfria</text>
<text x="145" y="147" font-size="13">rápido</text>
<text x="248" y="136" text-anchor="middle" font-size="13">reaquece menos</text>
<text x="90" y="260" text-anchor="middle" font-weight="700">Têmpera</text>
<text x="250" y="260" text-anchor="middle" font-weight="700">Revenimento</text>
<text x="90" y="280" text-anchor="middle" font-size="13">dura e frágil</text>
<text x="250" y="280" text-anchor="middle" font-size="13">menos frágil</text>
</g></svg><figcaption>A têmpera endurece; o revenimento devolve tenacidade.</figcaption></figure>

| Tratamento | Como | Para quê |
| --- | --- | --- |
| Recozimento | Aquece e resfria lentamente no forno | Amolecer, melhorar usinabilidade, aliviar tensões |
| Normalização | Aquece e resfria ao ar | Refinar e uniformizar o grão |
| Têmpera | Aquece até austenitizar e resfria rápido (água, óleo) | Obter martensita e alta dureza |
| Revenimento | Reaquece abaixo de 727 °C após a têmpera | Reduzir fragilidade e tensões, ganhando tenacidade |
| Cementação | Enriquece a superfície com carbono, depois têmpera | Superfície dura e núcleo tenaz em aços de baixo carbono |
| Nitretação | Difunde nitrogênio na superfície | Dureza superficial alta sem precisar de têmpera |
| Têmpera superficial (chama, indução) | Aquece só a superfície e resfria | Endurecer dentes de engrenagens e pistas |

```questao
Uma peça foi temperada e ficou dura demais e frágil. O tratamento que deve vir em seguida é o
*A) revenimento
B) cementação
C) recozimento pleno
D) nitretação
E) normalização
> O revenimento sempre segue a têmpera: reduz a fragilidade da martensita mantendo boa parte da dureza.
```

```pratica
tipo: classificar
id: tratamentos
titulo: Que tratamento usar?
pedido: Escolha pelo objetivo.
grupos: Têmpera | Revenimento | Recozimento | Cementação
item: Obter alta dureza com martensita | Têmpera | Aquece e resfria rápido.
item: Reduzir a fragilidade depois da têmpera | Revenimento | Reaquece abaixo de 727 °C.
item: Amolecer a peça para usinar melhor | Recozimento | Resfria devagar no forno.
item: Superfície dura e núcleo tenaz em aço de baixo carbono | Cementação | Enriquece a superfície com carbono.
```

### Nomenclatura SAE e AISI

Nos aços com quatro dígitos, os dois primeiros indicam a família e os dois últimos, o teor de carbono em centésimos de por cento.

| Código | Família |
| --- | --- |
| 10XX | Aço carbono comum |
| 11XX | Ressulfurado, de fácil usinagem |
| 13XX | Manganês |
| 41XX | Cromo e molibdênio |
| 43XX | Níquel, cromo e molibdênio |
| 52XX | Cromo (aço de rolamentos, como o 52100) |
| 86XX | Níquel, cromo e molibdênio |

O 1045 é carbono comum com 0,45% de C. O 4140 é cromo-molibdênio com 0,40% de C.

```questao
Sobre os aços SAE 1020 e 4320, é correto afirmar que
A) ambos são ferros fundidos, e o segundo tem mais carbono que o primeiro
B) o primeiro é aço ligado, o segundo é carbono comum, e ambos têm cerca de 0,20% de carbono
C) o primeiro é aço carbono comum, o segundo é ligado, e ambos têm cerca de 2% de carbono
*D) o primeiro é aço carbono comum, o segundo é ligado, e ambos têm cerca de 0,20% de carbono
E) o primeiro tem 0,10% de carbono, e o segundo, cerca de 0,43%
> Os dois últimos dígitos dão o carbono: 20 = 0,20%. O 10 indica carbono comum; o 43, aço ligado com Ni, Cr e Mo.
```

```pratica
tipo: conta
id: codigo
unidade: %
titulo: Quanto carbono tem?
var: c = 10..60 passo 5
var: d = 30..50 passo 5
pedido: Leia os aços SAE 10{c} e 41{d}.
dica: Os dois últimos dígitos são centésimos de por cento.
pergunta: Carbono do SAE 10{c} | c/100 | {c} ÷ 100 = {c/100}%
pergunta: Carbono do SAE 41{d} | d/100 | {d} ÷ 100 = {d/100}%
```

```pratica
tipo: criar
id: inventar-codigo
titulo: Traduza um aço
pedido: Escolha um código da tabela, complete com o carbono e explique para quem nunca viu.
campo: Meu aço | Código, família e carbono
modelo: SAE 4130: aço com cromo e molibdênio e 0,30% de carbono.
confira: Os dois primeiros números viraram a família
confira: Os dois últimos viraram o carbono
```

### Aços inoxidáveis e ferros fundidos

O aço é inoxidável a partir de cerca de 10,5% de cromo, que forma uma camada passiva.

| Inox | Exemplos | Característica |
| --- | --- | --- |
| Austenítico | 304, 316 | O mais comum; não magnético; não endurece por têmpera. O 316 tem molibdênio e resiste melhor a cloretos |
| Ferrítico | 430 | Magnético, mais barato |
| Martensítico | 410, 420 | Temperável; facas, eixos de bombas |

| Ferro fundido | Grafita | Uso |
| --- | --- | --- |
| Cinzento | Em lamelas | Amortece vibração; bases de máquinas e carcaças. Frágil |
| Nodular | Em nódulos (esferas) | Dúctil; peças sujeitas a esforço |
| Branco | Sem grafita, carbono como cementita | Muito duro; resistência à abrasão |
| Maleável | Em aglomerados, por tratamento do branco | Tenacidade intermediária |

```pratica
tipo: classificar
id: escolher-metal
titulo: Que metal você escolheria?
pedido: Pense no que cada peça precisa aguentar.
grupos: Inox 304 | Inox 420 | Ferro fundido cinzento
item: Pia de cozinha | Inox 304 | Resiste à corrosão e não precisa de têmpera.
item: Lâmina de faca | Inox 420 | É temperável, então segura o corte.
item: Base de uma máquina que vibra | Ferro fundido cinzento | A grafita em lamelas amortece a vibração.
item: Peça inox que precisa endurecer por têmpera | Inox 420 | O 304 não endurece por têmpera.
```

### Não ferrosos e não metálicos

- **Alumínio:** leve (2,7 g/cm³), bom condutor. Séries: 1xxx puro, 2xxx com cobre (2024, alta resistência), 6xxx com magnésio e silício (perfis), 7xxx com zinco (o mais resistente).
- **Cobre e ligas:** latão é cobre com zinco; bronze é cobre com estanho.
- **Polímeros:** termoplásticos amolecem com o calor e podem ser reprocessados (PE, PVC, náilon, PTFE); termofixos não (epóxi, baquelite). Elastômeros para vedação: nitrílica (NBR) resiste a óleo; fluorelastômero (Viton) a altas temperaturas e químicos.
- **Compósitos:** matriz e reforço, como fibra de vidro com resina.

### Metalografia

Etapas: corte, embutimento, lixamento, polimento e ataque químico (Nital para aços). A macrografia é vista a olho nu ou com pouca ampliação; a micrografia, no microscópio, mostra grãos e constituintes.

### Armadilhas de prova

- Os dois últimos dígitos do SAE são centésimos de por cento: 1030 tem 0,30% de C, não 30% nem 3%.
- Têmpera sem revenimento deixa a peça frágil.
- Inox austenítico não é magnético e não endurece por têmpera.
- Ferro fundido cinzento é frágil, mas ótimo para amortecer vibração.

### Agora é com você

```pratica
tipo: criar
id: peca
titulo: Escolha material e tratamento
pedido: Pense em uma peça, como um dente de engrenagem ou uma base de máquina.
campo: A peça e o que ela sofre | Impacto, desgaste, vibração?
campo: Material | Qual e por quê?
campo: Tratamento | Qual, ou por que nenhum?
modelo: Dente de engrenagem: desgaste na superfície e choques.
modelo: Aço de baixo carbono, porque o núcleo continua tenaz.
modelo: Cementação e têmpera, para endurecer a superfície. Depois, revenimento, para reduzir a fragilidade.
confira: O material combina com o esforço
confira: O tratamento serve para esse material
```

### Em dupla

Diga um objeto de metal, como uma faca, uma panela ou uma engrenagem. O colega diz que qualidade ele precisa ter e que material ou tratamento usaria.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
