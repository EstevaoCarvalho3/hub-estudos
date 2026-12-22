Com isto, você abre o desenho de uma planta industrial e sabe o que cada símbolo faz.

Este módulo cobre os itens 5.1 a 5.5 do edital e valeu 3 questões em 2023. A prova pediu pressão hidrostática, símbolos da ISA e tipo de diagrama.

### Mecânica dos fluidos

```latex
P = \frac{F}{A} \qquad P_{hid} = \rho g h \qquad A_1 v_1 = A_2 v_2
```

```latex
P_1 + \tfrac{1}{2}\rho v_1^2 + \rho g z_1 = P_2 + \tfrac{1}{2}\rho v_2^2 + \rho g z_2 \qquad Re = \frac{\rho v D}{\mu}
```

**P** é a pressão, **F** a força, **A** a área, **ρ** a massa específica, **g** a gravidade, h ou z a altura e **v** a velocidade. **Re** é o número de Reynolds, **D** o diâmetro do tubo e **μ** a viscosidade.

- **Stevin:** a pressão cresce com a profundidade e não depende da área da base.
- **Pascal:** pressão aplicada a um fluido em repouso transmite-se integralmente.
- **Continuidade:** se a área cai pela metade, a velocidade dobra.
- **Bernoulli:** onde a velocidade sobe, a pressão estática cai. É a base da placa de orifício.
- **Reynolds:** abaixo de cerca de 2.000 o escoamento é laminar; acima de cerca de 4.000, turbulento.
- **Perda de carga:** é a energia perdida por atrito, em trechos retos e acessórios.

Exemplo: fluido de 800 kg/m³ e coluna de 5 m, com g = 10 m/s². P = 800 × 10 × 5 = 40 kPa.

```pratica
tipo: conta
id: stevin
unidade: kPa
titulo: Pressão no fundo do tanque
var: h = 2..12
var: r = 700..1000 passo 100
pedido: Um tanque aberto tem {h} m de líquido com {r} kg/m³. Use g = 10 m/s².
dica: P = ρ × g × h dá em pascal. Divida por 1.000 para ter kPa.
pergunta: Pressão manométrica no fundo | r*10*h/1000 | {r} × 10 × {h} ÷ 1.000 = {r*10*h/1000} kPa
```

### Identificação ISA S5.1

A primeira letra diz a variável medida. As seguintes dizem a função. O número identifica a malha.

**Tag** é o nome do instrumento no desenho. **Malha** é o grupo de peças que cuida da mesma medida.

Leia um antes de ver a tabela: em **PT-101**, P é pressão, T é transmissor e 101 é o número da malha.

<figure class="desenho compacto"><svg viewBox="0 0 340 222" role="img" aria-label="Um tubo com um instrumento ligado a ele. O círculo traz P, T e 101. P é pressão, o que mede; T é transmissor, o que faz; 101 é o número da malha.">
<g fill="currentColor" font-size="14">
<g transform="translate(0 -24)">
<rect x="20" y="196" width="300" height="36" fill="#1f63c4" fill-opacity=".35"/>
<path d="M20 196H320M20 232H320" fill="none" stroke="currentColor" stroke-width="3"/>
<path d="M70 214H120" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(122 214) rotate(0)" fill="currentColor"/>
<text x="205" y="219" text-anchor="middle">Tubo</text>
<path d="M170 196V144" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="170" cy="92" r="52" fill="none" stroke="currentColor" stroke-width="3"/>
<text x="155" y="92" text-anchor="middle" font-weight="700" font-size="32">P</text>
<text x="186" y="92" text-anchor="middle" font-weight="700" font-size="32">T</text>
<text x="170" y="122" text-anchor="middle" font-size="22">101</text>
<path d="M84 80H141" fill="none" stroke="#e8590c" stroke-width="3"/>
<path d="M200 80H242" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M194 115H242" fill="none" stroke="currentColor" stroke-width="2.5"/>
<text x="76" y="78" text-anchor="end" font-weight="700">Pressão</text>
<text x="76" y="96" text-anchor="end" font-size="13">o que mede</text>
<text x="248" y="78" font-weight="700">Transmissor</text>
<text x="248" y="95" font-size="13">o que faz</text>
<text x="248" y="120">nº da malha</text>
</g>
</g></svg><figcaption>Primeira letra: o que mede. Segunda: o que faz.</figcaption></figure>

Não decore tudo de uma vez. Comece por P, T, L e F: pressão, temperatura, nível e vazão.

| Letra | Como primeira letra | Como letra seguinte |
| --- | --- | --- |
| A | Análise | Alarme |
| C | Livre (condutividade em uso comum) | Controlador |
| D | Densidade | Diferencial, como modificador |
| E | Tensão | Elemento primário |
| F | Vazão | Fração ou razão, como modificador |
| H | Manual | Alto |
| I | Corrente | Indicação |
| L | Nível | Lâmpada, ou baixo |
| P | Pressão | Ponto de teste |
| Q | Quantidade | Totalização, como modificador |
| R | Radiação | Registro |
| S | Velocidade ou frequência | Chave ou segurança |
| T | Temperatura | Transmissor |
| V | Vibração | Válvula |
| Y | Evento ou estado | Relé ou conversão |
| Z | Posição | Atuador ou elemento final |

Decifre sempre pela primeira letra:

| Tag | Leitura |
| --- | --- |
| PT-101 | Transmissor de pressão |
| TIC-204 | Controlador indicador de temperatura |
| FE-10 | Elemento de vazão, como a placa de orifício |
| FCV-10 | Válvula de controle de vazão autooperada. A comandada por um controlador é FV |
| PDT-5 | Transmissor de pressão diferencial |
| LAH-30 | Alarme de nível alto |
| PSV-7 | Válvula de segurança de pressão |

```questao
Pela ISA S5.1, a primeira letra P em um tag como PT indica
A) potência
B) posição
*C) pressão
D) programa
> A primeira letra é a variável medida. PT é um transmissor de pressão.
```

```pratica
tipo: classificar
id: tags
titulo: O que mede cada tag?
pedido: Leia pela primeira letra.
grupos: Pressão | Temperatura | Vazão | Nível
item: FT-101 | Vazão | F é vazão. T, depois, é transmissor.
item: LAH-30 | Nível | L é nível. AH é alarme de alto.
item: PIC-7 | Pressão | P é pressão. IC é controlador indicador.
item: TE-12 | Temperatura | T, na primeira posição, é temperatura. E é elemento primário.
```

```pratica
tipo: criar
id: malha
titulo: Crie uma malha com tags
pedido: Imagine uma malha que controla a temperatura de um tanque. Dê nome às peças pela ISA.
campo: Quem mede | Tag e função
campo: Quem decide | Tag e função
campo: Quem age | Tag e função
modelo: TT-10: transmissor de temperatura.
modelo: TIC-10: controlador indicador de temperatura.
modelo: TV-10: válvula da malha de temperatura.
confira: Todas as tags começam com a letra da variável medida
confira: O número é o mesmo na malha inteira
```

### Símbolos de linha e de instrumento

| Representação | Significado |
| --- | --- |
| Linha cheia e fina | Conexão ao processo |
| Linha cortada por pares de traços inclinados (//) | Sinal pneumático |
| Linha tracejada | Sinal elétrico |
| Linha com a letra L | Sinal hidráulico |
| Linha com X | Tubo capilar |
| Linha com círculos | Ligação por software ou dados |
| Círculo sem traço | Instrumento de campo |
| Círculo com traço cheio | Painel de sala de controle, acessível ao operador |
| Círculo com traço duplo ou tracejado | Local auxiliar ou atrás do painel |
| Círculo no quadrado | Função de SDCD, compartilhada |
| Hexágono | Função de computador |
| Losango no quadrado | Função de CLP |
| Válvula com letra M ou semicírculo com M | Atuador elétrico motorizado |

A notação varia entre edições e empresas. Confira esses símbolos em uma tabela ilustrada da norma, porque aqui eles estão só descritos, e a prova de 2023 os cobrou como figura.

```pratica
tipo: classificar
id: linhas
titulo: Que sinal passa na linha?
pedido: Lembre do desenho de cada linha.
grupos: Elétrico | Pneumático | Hidráulico | Software
item: Linha tracejada | Elétrico | É o caminho do 4–20 mA.
item: Linha cortada por pares de traços inclinados (//) | Pneumático | O sinal é ar comprimido.
item: Linha com a letra L | Hidráulico | O sinal é um líquido.
item: Linha com círculos | Software | É ligação por dados.
```

### Documentos de instrumentação

| Documento | Responde a |
| --- | --- |
| Fluxograma de engenharia (P&ID) | O que existe no processo e como se liga? |
| Lista de instrumentos | Quais são todos os tags? |
| Folha de dados | Qual a especificação de cada instrumento? |
| Típico de instalação | Como montar fisicamente? |
| Diagrama de interligação | Qual cabo e borne liga o quê? |
| Diagrama de malha | Qual o caminho completo do sinal de uma malha? |
| Diagrama lógico | Como funciona o intertravamento? |
| Matriz de causa e efeito | Qual evento dispara qual ação? |
| Planta de instrumentação | Onde cada instrumento fica? |

```pratica
tipo: classificar
id: documentos
titulo: Que documento eu abro?
pedido: Cada pergunta tem um documento que responde melhor.
grupos: Fluxograma (P&ID) | Folha de dados | Diagrama de malha | Causa e efeito
item: Qual a faixa e o material deste transmissor? | Folha de dados | Ela traz a especificação da peça.
item: Por onde passa o sinal, do sensor à válvula? | Diagrama de malha | Mostra o caminho completo de uma malha.
item: Que equipamentos existem e como se ligam? | Fluxograma (P&ID) | É a visão do processo.
item: Se a pressão passar do limite, o que desliga? | Causa e efeito | Liga cada evento à sua ação.
```

### Tubulação e diagramas elétricos

- **Planta de tubulação:** vista de cima, com a posição das linhas.
- **Isométrico:** vista em perspectiva de uma linha, com cotas e materiais.
- **Lista de linhas:** tabela com diâmetro, fluido, classe, pressão e temperatura.
- **Diagrama unifilar:** desenhado sobre a planta baixa, mostra dispositivos e trajeto.
- **Diagrama multifilar ou trifilar:** mostra todos os condutores.
- **Diagrama funcional:** mostra o funcionamento, sem a posição física.

### CAD

Ferramentas CAD organizam o desenho em camadas (layers), blocos reutilizáveis e escalas de plotagem. Os formatos usuais são DWG e DXF. O desenho é feito em escala real e ajustado na folha de impressão.

### Armadilhas de prova

- Ler o tag pela última letra. FT é transmissor de vazão, não o contrário.
- Incluir a área da base em ρ·g·h: é um dado distrator.
- Confundir diagrama de malha (uma malha) com diagrama de interligação (cabos e bornes).
- Trocar sinal pneumático por elétrico.

### Agora é com você

```pratica
tipo: criar
id: ditar
titulo: Dite um P&ID
pedido: Descreva uma malha que mede a pressão de um tubo e mostra o valor na sala de controle. Um colega vai desenhar, usando os símbolos da aula.
campo: No campo | O instrumento e o símbolo
campo: Na sala de controle | O instrumento e o símbolo
campo: As linhas | Que tipo liga cada parte?
modelo: PT-20, transmissor de pressão: círculo sem traço.
modelo: PI-20, indicador de pressão: círculo com traço cheio.
modelo: Linha cheia e fina do tubo ao PT-20. Linha tracejada, de sinal elétrico, do PT-20 ao PI-20.
confira: Dá para desenhar só com o meu texto
confira: O número da malha se repete
```

### Em dupla

Diga um tag, como FT ou PIC. O colega explica cada letra sem olhar a tabela. Façam cinco cada um e anotem os que deram dúvida.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
