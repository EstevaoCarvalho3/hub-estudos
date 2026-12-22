É o que levanta a caçamba do caminhão e empurra óleo por quilômetros de duto.

Cobre o item 14 e a parte de bombas do item 15 do edital. Em 2023 caíram 2 questões: válvulas que regulam e bloqueiam, e escorva de bomba centrífuga. Na prova de Projeto, Construção e Montagem, hidráulica foi um dos temas mais frequentes.

### Hidráulica: força, velocidade e potência

```latex
F = p \cdot A \qquad v = \frac{Q}{A} \qquad P_{hidráulica} = p \cdot Q
```

Exemplo: 100 bar (10 MPa = 10 N/mm²) num cilindro de 2.000 mm² de área geram 20.000 N. Com mesma vazão, um cilindro de área menor anda mais rápido.

O cilindro de dupla ação avança mais devagar do que recua, porque no recuo a haste ocupa parte da área e o óleo enche um volume menor.

| Componente | Função |
| --- | --- |
| Reservatório | Armazena, resfria e decanta o óleo |
| Bomba (engrenagens, palhetas, pistões) | Gera vazão; todas são de deslocamento positivo |
| Válvula de alívio | Limita a pressão máxima do sistema; protege a bomba |
| Válvula direcional | Escolhe o caminho do óleo. 4/3 = 4 vias e 3 posições |
| Válvula de controle de vazão | Ajusta a velocidade do atuador |
| Válvula de retenção | Permite fluxo em um só sentido |
| Acumulador | Guarda energia, absorve picos e mantém pressão |
| Filtro | Protege componentes de partículas; a maioria das falhas hidráulicas vem de contaminação |

```questao
Uma bomba de deslocamento positivo alimenta um cilindro bloqueado no fim de curso. O que protege o sistema contra a pressão excessiva?
A) A válvula de retenção
B) A válvula direcional 4/3
C) O acumulador
D) O filtro de retorno
*E) A válvula de alívio
> Como a bomba de deslocamento positivo continua enviando óleo, a válvula de alívio abre e desvia a vazão para o tanque ao atingir a pressão ajustada.
```

### Pneumática

O ar comprimido passa por compressor, resfriador, secador, reservatório e, antes do uso, pela **unidade de conservação FRL**: filtro, regulador de pressão e lubrificador. A pressão de trabalho típica é de cerca de 6 bar. Por ser compressível, o ar dá velocidade e limpeza, mas pouca precisão de posição e força limitada.

```pratica
tipo: criar
id: ar-ou-oleo
titulo: Ar ou óleo?
pedido: Escolha o sistema para cada trabalho e diga por quê.
campo: Levantar um carro na oficina | Hidráulica ou pneumática?
campo: Soprar e empurrar embalagens leves | Hidráulica ou pneumática?
modelo: Hidráulica: o óleo quase não se comprime e trabalha com pressão alta, então dá muita força com controle.
modelo: Pneumática: o ar é rápido e limpo, e a força necessária é pequena.
confira: Um motivo fala de força
confira: O outro fala de velocidade ou limpeza
```

### Bombas

<figure class="desenho compacto"><svg viewBox="0 0 340 242" role="img" aria-label="Duas bombas em corte. Na centrífuga, o líquido entra no centro do rotor que gira e é lançado para fora, saindo por cima. Na de engrenagens, o líquido vai preso entre os dentes e a carcaça, da esquerda para a direita.">
<g fill="currentColor" font-size="14">
<text x="84" y="20" text-anchor="middle" font-weight="700">Centrífuga</text>
<text x="254" y="20" text-anchor="middle" font-weight="700">Deslocamento positivo</text>
<path d="M111.6 48V89.1L111.6 89.1L105.8 84.3L99.1 80.6L91.8 78L84 76.8L76.1 77L68.2 78.5L60.6 81.4L53.5 85.7L47.3 91.2L42 97.8L37.9 105.2L35.2 113.4L33.9 122L34.1 130.8L35.9 139.5L39.2 147.9L43.9 155.6L50 162.5L57.3 168.3L65.5 172.7L74.5 175.7L84 177.1L93.7 176.8L103.2 174.8L112.4 171.1L120.8 165.9L128.3 159.2L134.5 151.2L139.4 142.1L142.5 132.3L144 122V48Z" fill="#1f63c4" opacity="0.35"/>
<path d="M111.6 48V89.1L111.6 89.1L105.8 84.3L99.1 80.6L91.8 78L84 76.8L76.1 77L68.2 78.5L60.6 81.4L53.5 85.7L47.3 91.2L42 97.8L37.9 105.2L35.2 113.4L33.9 122L34.1 130.8L35.9 139.5L39.2 147.9L43.9 155.6L50 162.5L57.3 168.3L65.5 172.7L74.5 175.7L84 177.1L93.7 176.8L103.2 174.8L112.4 171.1L120.8 165.9L128.3 159.2L134.5 151.2L139.4 142.1L142.5 132.3L144 122V48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" />
<path d="M97,122Q108.7,125.7 111.1,147.2" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<path d="M90.5,133.3Q93.1,145.3 75.7,158.1" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<path d="M77.5,133.3Q68.4,141.5 48.6,132.8" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<path d="M71,122Q59.3,118.3 56.9,96.8" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<path d="M77.5,110.7Q74.9,98.7 92.3,85.9" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<path d="M90.5,110.7Q99.6,102.5 119.4,111.2" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<circle cx="84" cy="122" r="9" fill="#e8590c" stroke="none" stroke-width="0" />
<line x1="127.8" y1="78" x2="127.8" y2="51" stroke="#e8590c" stroke-width="3.5" /><path d="M127.8 40L133.8 51L121.8 51Z" fill="#e8590c"/>
<path d="M196 108H221.5A36 36 0 1 1 286.5 108H312V136H286.5A36 36 0 1 1 221.5 136H196Z" fill="#1f63c4" opacity="0.35"/>
<path d="M196 108H221.5A36 36 0 1 1 286.5 108H312M196 136H221.5A36 36 0 1 0 286.5 136H312" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" />
<path d="M258.3 115.6L257.3 125.8L250.7 125.8L249.7 115.6L244.2 113.8L237.4 121.5L232 117.6L237.2 108.7L233.8 104.1L223.8 106.3L221.8 100L231.2 95.9L231.2 90.1L221.8 86L223.8 79.7L233.8 81.9L237.2 77.3L232 68.4L237.4 64.5L244.2 72.2L249.7 70.4L250.7 60.2L257.3 60.2L258.3 70.4L263.8 72.2L270.6 64.5L276 68.4L270.8 77.3L274.2 81.9L284.2 79.7L286.2 86L276.8 90.1L276.8 95.9L286.2 100L284.2 106.3L274.2 104.1L270.8 108.7L276 117.6L270.6 121.5L263.8 113.8Z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill-opacity=".25"/>
<path d="M251.1 173.8L247 183.2L240.7 181.2L242.9 171.2L238.3 167.8L229.4 173L225.5 167.6L233.2 160.8L231.4 155.3L221.2 154.3L221.2 147.7L231.4 146.7L233.2 141.2L225.5 134.4L229.4 129L238.3 134.2L242.9 130.8L240.7 120.8L247 118.8L251.1 128.2L256.9 128.2L261 118.8L267.3 120.8L265.1 130.8L269.7 134.2L278.6 129L282.5 134.4L274.8 141.2L276.6 146.7L286.8 147.7L286.8 154.3L276.6 155.3L274.8 160.8L282.5 167.6L278.6 173L269.7 167.8L265.1 171.2L267.3 181.2L261 183.2L256.9 173.8Z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill-opacity=".25"/>
<path d="M233 81.4L222.1 78.7A35 35 0 0 1 230.5 67L236.5 76.6Z" fill="#e8590c"/>
<path d="M243.8 71.3L236.6 62.7A35 35 0 0 1 250.3 58.2L249.5 69.4Z" fill="#e8590c"/>
<path d="M258.5 69.4L257.7 58.2A35 35 0 0 1 271.4 62.7L264.2 71.3Z" fill="#e8590c"/>
<path d="M271.5 76.6L277.5 67A35 35 0 0 1 285.9 78.7L275 81.4Z" fill="#e8590c"/>
<path d="M270.4 168.5L280 174.5A35 35 0 0 1 268.3 182.9L265.6 172Z" fill="#e8590c"/>
<path d="M257 174.8L261.2 185.3A35 35 0 0 1 246.8 185.3L251 174.8Z" fill="#e8590c"/>
<path d="M242.4 172L239.7 182.9A35 35 0 0 1 228 174.5L237.6 168.5Z" fill="#e8590c"/>
<circle cx="254" cy="93" r="4" fill="currentColor" stroke="none" stroke-width="0" />
<circle cx="254" cy="151" r="4" fill="currentColor" stroke="none" stroke-width="0" />
<line x1="180" y1="122" x2="201" y2="122" stroke="currentColor" stroke-width="3" /><path d="M210 122L201 127L201 117Z" fill="currentColor"/>
<line x1="298" y1="122" x2="319" y2="122" stroke="currentColor" stroke-width="3" /><path d="M328 122L319 127L319 117Z" fill="currentColor"/>
<text x="84" y="212" text-anchor="middle" font-size="13">entra no centro,</text>
<text x="84" y="230" text-anchor="middle" font-size="13">sai pela borda</text>
<text x="254" y="212" text-anchor="middle" font-size="13">vai preso entre os</text>
<text x="254" y="230" text-anchor="middle" font-size="13">dentes e a carcaça</text>
</g></svg><figcaption>Uma lança o líquido; a outra carrega porções fixas.</figcaption></figure>

| Tipo | Como funciona | Cuidados |
| --- | --- | --- |
| Centrífuga | O rotor transfere energia cinética ao líquido | Precisa estar cheia de líquido para partir (escorva). Parte com a válvula de descarga fechada para reduzir a potência de partida |
| Deslocamento positivo (engrenagens, parafusos, pistão, diafragma) | Desloca um volume fixo por ciclo | Nunca operar com a descarga fechada; precisa de válvula de alívio |

- **Escorva:** encher a carcaça e a sucção com o líquido para retirar o ar antes da partida.
- **Cavitação:** a pressão na sucção cai abaixo da pressão de vapor, o ponto em que o líquido ferve mesmo sem esquentar. Formam-se bolhas, que implodem no rotor. Causa ruído de "cascalho", vibração e erosão. NPSH é a folga de pressão na sucção, em metros de líquido. O disponível vem da instalação; o requerido, da bomba. Para evitar a cavitação, o disponível deve ser maior.
- **Leis de afinidade** (mesma bomba, mudando a rotação): Q ∝ n, H ∝ n², P ∝ n³. O sinal ∝ quer dizer "proporcional a". Q é a vazão, H a altura, P a potência e n a rotação. Exemplo: com a rotação 3 vezes maior, a vazão fica 3 vezes maior, a altura 3² = 9 vezes e a potência 3³ = 27 vezes.
- **Associação:** em série, somam-se as alturas; em paralelo, as vazões.
- **Vedação do eixo:** gaxeta precisa gotejar um pouco para se refrigerar; selo mecânico não deve vazar.

```questao
Uma bomba centrífuga passa de 1.750 para 3.500 rpm. Pelas leis de afinidade, a potência consumida fica multiplicada por
A) 4
*B) 8
C) 1,5
D) 2
E) 16
> P ∝ n³. Dobrar a rotação multiplica a potência por 2³ = 8. A vazão dobra e a altura quadruplica.
```

```pratica
tipo: conta
id: cilindro
unidade: N
titulo: Força do cilindro e rotação da bomba
var: p = 5..20 passo 5
var: a = 1000..4000 passo 1000
var: q = 20..80 passo 20
pedido: Um cilindro de {a} mm² recebe {p} MPa. Em outra máquina, uma bomba centrífuga dá {q} m³/h e a rotação dobra.
dica: 1 MPa é 1 N/mm². Na bomba, a vazão acompanha a rotação.
pergunta: Força do cilindro | p*a | {p} × {a} = {p*a} N
pergunta: Nova vazão da bomba | 2*q | {q} × 2 = {2*q} m³/h | m³/h
```

### Válvulas industriais

| Válvula | Função principal | Observação |
| --- | --- | --- |
| Gaveta | Bloqueio | Totalmente aberta ou fechada; regular causa erosão |
| Globo | Regulagem | Boa vedação e controle; maior perda de carga |
| Esfera | Bloqueio rápido | Um quarto de volta |
| Borboleta | Bloqueio e regulagem | Compacta, grandes diâmetros |
| Diafragma | Bloqueio e regulagem | Fluidos corrosivos, sujos ou com sólidos |
| Retenção | Impedir o retorno | Portinhola, pistão ou esfera |
| Segurança | Proteger contra sobrepressão em gases e vapor | Abertura total e rápida ("pop") |
| Alívio | Proteger contra sobrepressão em líquidos | Abertura proporcional |

**Golpe de aríete:** pico de pressão quando uma válvula fecha bruscamente e a coluna de líquido para de repente.

```pratica
tipo: classificar
id: valvulas
titulo: Que válvula usar?
pedido: Escolha pela função.
grupos: Globo | Esfera | Retenção | Alívio
item: Regular a vazão com bom controle | Globo | Aceita a regulagem, com mais perda de carga.
item: Bloquear rápido, com um quarto de volta | Esfera | Abre e fecha em 90°.
item: Impedir que o líquido volte | Retenção | Só permite um sentido.
item: Proteger um sistema de líquido contra sobrepressão | Alívio | Abre em proporção à pressão.
```

### Armadilhas de prova

- Bombas hidráulicas de engrenagens, palhetas e pistões são todas de deslocamento positivo.
- Centrífuga parte com descarga fechada; deslocamento positivo, nunca.
- Cavitação é na **sucção**; golpe de aríete é no fechamento rápido.
- Gaveta não serve para regular vazão.

### Agora é com você

```pratica
tipo: criar
id: bomba
titulo: Escreva um roteiro de partida
pedido: Escreva o roteiro de partida de uma bomba centrífuga para alguém novo. Tente de memória. É treino no papel: na planta, vale o procedimento da empresa e o manual.
campo: Antes de ligar | O que preparar?
campo: Ao ligar | Em que ordem?
campo: Sinal para parar | O que observar?
modelo: Abrir totalmente a válvula de sucção, encher a carcaça e a sucção de líquido (escorva) e deixar a descarga fechada.
modelo: Ligar, esperar a rotação e logo abrir a descarga aos poucos. Com ela fechada por muito tempo, a bomba esquenta.
modelo: Barulho de cascalho e vibração podem indicar cavitação.
confira: A escorva vem antes de ligar
confira: Não usei esse roteiro para bomba de deslocamento positivo
```

### Em dupla

Explique a diferença entre bomba centrífuga e de deslocamento positivo. O colega pergunta: "e qual delas pode partir com a descarga fechada?". Só a centrífuga.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
