É como se descobre uma trinca antes de a peça quebrar em uso.

Cobre o item 21 do edital. Em 2023 caíram 4 questões: fluência, estricção, correlação da dureza Brinell com a resistência e penetrador Vickers.

### Ensaio de tração

O corpo de prova padronizado é puxado até romper. Dele saem:

```latex
\text{alongamento} = \frac{L_f - L_0}{L_0} \times 100\% \qquad \text{estricção} = \frac{A_0 - A_f}{A_0} \times 100\%
```

**L** é o comprimento e **A**, a área da seção. O zero indica o valor inicial e o f, o final.

Puxe um chiclete: ele fica mais comprido (alongamento) e mais fino no meio (estricção).

Exemplo: o comprimento vai de 50 para 60 mm e a área, de 80 para 60 mm².

1. Alongamento: (60 − 50) ÷ 50 = 0,20 = 20%.
2. Estricção: (80 − 60) ÷ 80 = 0,25 = 25%.
3. Nas duas contas, divida pelo valor inicial.

| Propriedade | O que mede |
| --- | --- |
| Limite de escoamento | Tensão em que começa a deformação permanente |
| Limite de resistência | Maior tensão suportada |
| Alongamento | Ductilidade pelo comprimento |
| Estricção | Ductilidade pela redução de área no ponto da ruptura |
| Módulo de elasticidade | Inclinação do trecho elástico; rigidez |

```questao
Um corpo de prova com área inicial de 50 mm² rompe com área final de 30 mm². A estricção é de
*A) 40%
B) 30%
C) 67%
D) 20%
E) 60%
> (50 − 30) / 50 = 20/50 = 0,40, ou seja, 40%.
```

```pratica
tipo: conta
id: tracao
unidade: %
titulo: Alongamento e estricção
var: l = 10..30 passo 5
var: a = 30..60 passo 10
pedido: Um corpo de prova foi de 100 mm para {100+l} mm de comprimento. A área foi de 100 mm² para {100-a} mm².
dica: Alongamento usa comprimento. Estricção usa área. Divida pelo valor inicial.
pergunta: Alongamento | l | ({100+l} − 100) ÷ 100 = {l}%
pergunta: Estricção | a | (100 − {100-a}) ÷ 100 = {a}%
```

### Ensaios de dureza

Dureza é a resistência do material a ser marcado ou riscado. O ensaio aperta um penetrador contra a peça e mede a marca.

<figure class="desenho compacto"><svg viewBox="0 0 340 292" role="img" aria-label="Três penetradores na peça e a marca vista de cima. Brinell: esfera, marca redonda, mede-se a largura. Vickers: pirâmide, marca quadrada, mede-se a diagonal. Rockwell C: cone, mede-se a profundidade.">
<g fill="currentColor" font-size="14">
<text x="58" y="18" text-anchor="middle" font-weight="700">Brinell</text>
<text x="170" y="18" text-anchor="middle" font-weight="700">Vickers</text>
<text x="282" y="18" text-anchor="middle" font-weight="700">Rockwell C</text>
<text x="58" y="38" text-anchor="middle" font-size="13">esfera</text>
<text x="170" y="38" text-anchor="middle" font-size="13">pirâmide</text>
<text x="282" y="38" text-anchor="middle" font-size="13">cone</text>
<path d="M12 100H31.5A32 32 0 0 0 84.5 100H104V130H12Z" fill="#1f63c4" opacity="0.3"/>
<path d="M12 100H31.5M84.5 100H104" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<circle cx="58" cy="82" r="32" fill="currentColor" stroke="currentColor" stroke-width="2" fill-opacity=".15"/>
<path d="M124 100H136L170 109.75L204 100H216V130H124Z" fill="#1f63c4" opacity="0.3"/>
<path d="M124 100H136M204 100H216" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<path d="M170 109.75L130 98.3V62H210V98.3Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill-opacity=".15"/>
<line x1="170" y1="62" x2="170" y2="109.8" stroke="currentColor" stroke-width="2" />
<path d="M236 100H259.5L282 113L304.5 100H328V130H236Z" fill="#1f63c4" opacity="0.3"/>
<path d="M236 100H259.5M304.5 100H328" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<path d="M282 113L248 93.4V62H316V93.4Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill-opacity=".15"/>
<line x1="306" y1="100" x2="322" y2="100" stroke="#e8590c" stroke-width="3" />
<line x1="306" y1="113" x2="322" y2="113" stroke="#e8590c" stroke-width="3" />
<line x1="314" y1="100" x2="314" y2="113" stroke="#e8590c" stroke-width="3" />
<line x1="282" y1="113" x2="306" y2="113" stroke="#e8590c" stroke-width="1.5" stroke-dasharray="3 3"/>
<text x="170" y="158" text-anchor="middle" font-size="13">A marca vista de cima</text>
<circle cx="58" cy="204" r="26.5" fill="#1f63c4" stroke="none" stroke-width="0" opacity=".25"/>
<circle cx="58" cy="204" r="26.5" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="31.5" y1="204" x2="84.5" y2="204" stroke="#e8590c" stroke-width="3.5" />
<path d="M170 170L204 204L170 238L136 204Z" fill="#1f63c4" opacity="0.25"/>
<path d="M170 170L204 204L170 238L136 204ZM170 170V238" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<line x1="136" y1="204" x2="204" y2="204" stroke="#e8590c" stroke-width="3.5" />
<circle cx="282" cy="204" r="22.5" fill="#1f63c4" stroke="none" stroke-width="0" opacity=".25"/>
<circle cx="282" cy="204" r="22.5" fill="none" stroke="currentColor" stroke-width="2" />
<circle cx="282" cy="204" r="3" fill="currentColor" stroke="none" stroke-width="0" />
<text x="58" y="280" text-anchor="middle" font-size="13" font-weight="700">largura</text>
<text x="170" y="280" text-anchor="middle" font-size="13" font-weight="700">diagonal</text>
<text x="282" y="280" text-anchor="middle" font-size="13" font-weight="700">profundidade</text>
<text x="170" y="260" text-anchor="middle" font-size="13">O que se mede:</text>
</g></svg><figcaption>Cada método tem sua ponta e mede algo diferente.</figcaption></figure>

| Método | Penetrador | Destaque |
| --- | --- | --- |
| Brinell (HB) | Esfera de aço temperado ou de metal duro | Marca grande; bom para materiais heterogêneos, como ferro fundido. Em aços, o limite de resistência é aproximadamente 3,45 × HB, em MPa |
| Rockwell (HRC, HRB) | Cone de diamante (escala C) ou esfera (escala B) | Mede a profundidade; leitura direta e rápida. HRC para aços temperados |
| Vickers (HV) | Pirâmide de diamante de base quadrada, ângulo de 136° | Serve para todos os materiais; também em microdureza |
| Shore | Rebote ou durômetro | Borrachas e polímeros (Shore A e D) |

Dureza é considerada ensaio não destrutivo em muitas peças acabadas, porque deixa só uma pequena marca.

```questao
Qual método de dureza usa um penetrador de diamante em forma de pirâmide de base quadrada?
A) Rockwell C
*B) Vickers
C) Rockwell B
D) Shore A
E) Brinell
> Vickers usa pirâmide de diamante com 136° entre faces. O Rockwell C usa cone de diamante, e o Brinell, esfera.
```

```pratica
tipo: criar
id: escolher-dureza
titulo: Que ensaio de dureza você pediria?
pedido: Escolha o método para cada peça e diga por quê.
campo: Bloco de ferro fundido | Método e motivo
campo: Sola de borracha | Método e motivo
modelo: Brinell: a marca é grande e pega uma área maior de um material heterogêneo.
modelo: Shore A: é o método feito para borrachas.
confira: O motivo combina com o material
```

### Outros ensaios destrutivos

| Ensaio | O que avalia |
| --- | --- |
| Impacto (Charpy, Izod) | Tenacidade: energia absorvida para romper um corpo entalhado. Mostra a temperatura de transição dúctil-frágil |
| Fluência | Deformação lenta sob carga constante em alta temperatura ao longo do tempo |
| Fadiga | Resistência a cargas cíclicas; curva S-N (Wöhler) e limite de fadiga |
| Dobramento | Ductilidade e qualidade de soldas, sem medir valores de tensão |
| Compressão e torção | Comportamento sob esses esforços |

A temperatura afeta as propriedades mecânicas: por isso, ensaios como o de fluência e o Charpy em várias temperaturas avaliam esse efeito.

### Ensaios não destrutivos

| Ensaio | Detecta | Limitação |
| --- | --- | --- |
| Visual | Defeitos visíveis | É sempre o primeiro |
| Líquido penetrante | Descontinuidades abertas à superfície | Não detecta defeitos internos; material não poroso |
| Partículas magnéticas | Defeitos superficiais e logo abaixo da superfície | Só materiais ferromagnéticos |
| Ultrassom | Defeitos internos e medição de espessura | Precisa de acoplante e operador qualificado |
| Radiografia (raios X ou gama) | Defeitos internos volumétricos, como porosidade | Exige proteção radiológica; gera registro permanente |
| Correntes parasitas | Trincas superficiais em materiais condutores | Profundidade pequena |
| Estanqueidade | Vazamentos | Teste hidrostático, bolha, gás traçador |

```pratica
tipo: classificar
id: end
titulo: Que ensaio não destrutivo?
pedido: Veja onde está o defeito e o material.
grupos: Líquido penetrante | Partículas magnéticas | Ultrassom | Radiografia
item: Trinca aberta à superfície em alumínio | Líquido penetrante | Alumínio não é ferromagnético.
item: Trinca logo abaixo da superfície em aço carbono | Partículas magnéticas | Detecta em material ferromagnético.
item: Medir a espessura da parede de um tubo por um lado só | Ultrassom | O eco dá a espessura.
item: Porosidade interna, com imagem como registro permanente | Radiografia | Exige proteção radiológica.
```

### Armadilhas de prova

- Partículas magnéticas não funcionam em inox austenítico nem em alumínio.
- Líquido penetrante só vê o que está aberto à superfície.
- Estricção usa área; alongamento usa comprimento.
- Fluência é efeito do tempo em alta temperatura; fadiga é efeito de carga repetida.

### Agora é com você

```pratica
tipo: criar
id: inspecao
titulo: Monte um plano de inspeção
pedido: Uma solda de aço carbono precisa ser inspecionada sem ser destruída. Monte a sequência.
campo: Primeiro ensaio | E o que procuro
campo: Segundo ensaio | E o que ele acrescenta
campo: O que esse plano não vê | Seja honesto
modelo: Visual: trincas, furos e irregularidades que dá para ver na solda.
modelo: Ultrassom: trincas e outros defeitos internos, que o olho não vê.
modelo: Não mede a tenacidade. Para isso, seria preciso um ensaio destrutivo.
confira: Comecei pelo visual
confira: Cada ensaio procura algo diferente
```

### Em dupla

Descreva um defeito, como "trinca interna em uma solda". O colega escolhe o ensaio e diz um que não acharia esse defeito. Líquido penetrante, por exemplo, só vê o que está aberto na superfície.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
