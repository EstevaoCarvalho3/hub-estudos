É como os sensores e os computadores de uma fábrica conversam.

Este módulo cobre os itens 6.2 e 6.3 do edital e valeu 3 questões em 2023. A prova pediu identificar Profibus pelas variantes DP e PA, escolher topologia e contar enlaces de malha.

### Topologias

<figure class="desenho compacto"><svg viewBox="0 0 340 266" role="img" aria-label="Cinco topologias. Em laranja, o ponto fraco: o cabo comum no barramento, o nó central na estrela, qualquer trecho no anel simples e o nó do topo na árvore. A malha não tem ponto fraco único.">
<g fill="currentColor" font-size="14">
<text x="57" y="22" text-anchor="middle" font-weight="700">Barramento</text>
<path d="M30 80V56M57 80V104M84 80V56" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M10 80H104" fill="none" stroke="#e8590c" stroke-width="4.5"/>
<circle cx="30" cy="52" r="7" fill="currentColor"/>
<circle cx="84" cy="52" r="7" fill="currentColor"/>
<circle cx="57" cy="108" r="7" fill="currentColor"/>
<text x="170" y="22" text-anchor="middle" font-weight="700">Estrela</text>
<path d="M170 80L170,42M170 80L206.1,68.3M170 80L192.3,110.7M170 80L147.7,110.7M170 80L133.9,68.3" fill="none" stroke="currentColor" stroke-width="2.5"/>
<circle cx="170" cy="42" r="7" fill="currentColor"/>
<circle cx="206.1" cy="68.3" r="7" fill="currentColor"/>
<circle cx="192.3" cy="110.7" r="7" fill="currentColor"/>
<circle cx="147.7" cy="110.7" r="7" fill="currentColor"/>
<circle cx="133.9" cy="68.3" r="7" fill="currentColor"/>
<circle cx="170" cy="80" r="10" fill="#e8590c"/>
<text x="283" y="22" text-anchor="middle" font-weight="700">Anel</text>
<path d="M319.1,68.3L305.3,110.7L260.7,110.7L246.9,68.3L283,42" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M283,42L319.1,68.3" fill="none" stroke="#e8590c" stroke-width="4.5"/>
<circle cx="283" cy="42" r="7" fill="currentColor"/>
<circle cx="319.1" cy="68.3" r="7" fill="currentColor"/>
<circle cx="305.3" cy="110.7" r="7" fill="currentColor"/>
<circle cx="260.7" cy="110.7" r="7" fill="currentColor"/>
<circle cx="246.9" cy="68.3" r="7" fill="currentColor"/>
<text x="90" y="154" text-anchor="middle" font-weight="700">Árvore</text>
<path d="M90 178L55 212M90 178L125 212M55 212L38 246M55 212L72 246M125 212L108 246M125 212L142 246" fill="none" stroke="currentColor" stroke-width="2.5"/>
<circle cx="55" cy="212" r="7" fill="currentColor"/>
<circle cx="125" cy="212" r="7" fill="currentColor"/>
<circle cx="38" cy="246" r="7" fill="currentColor"/>
<circle cx="72" cy="246" r="7" fill="currentColor"/>
<circle cx="108" cy="246" r="7" fill="currentColor"/>
<circle cx="142" cy="246" r="7" fill="currentColor"/>
<circle cx="90" cy="178" r="10" fill="#e8590c"/>
<text x="245" y="154" text-anchor="middle" font-weight="700">Malha</text>
<path d="M245,173L284.9,202M245,173L269.7,249M245,173L220.3,249M245,173L205.1,202M284.9,202L269.7,249M284.9,202L220.3,249M284.9,202L205.1,202M269.7,249L220.3,249M269.7,249L205.1,202M220.3,249L205.1,202" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="245" cy="173" r="7" fill="currentColor"/>
<circle cx="284.9" cy="202" r="7" fill="currentColor"/>
<circle cx="269.7" cy="249" r="7" fill="currentColor"/>
<circle cx="220.3" cy="249" r="7" fill="currentColor"/>
<circle cx="205.1" cy="202" r="7" fill="currentColor"/>
</g></svg><figcaption>Laranja: onde uma falha pesa mais (no anel, em qualquer trecho). A malha tem outros caminhos.</figcaption></figure>

| Topologia | Ligação | Vantagem | Fraqueza |
| --- | --- | --- | --- |
| Barramento | Todos em um cabo | Pouco cabo | Falha no tronco derruba a rede |
| Estrela | Todos em um nó central | Fácil de manter; um cabo ruim afeta um só nó | Depende do nó central |
| Anel | Cada nó liga-se a dois vizinhos | Previsível; pode ter redundância | Anel simples para com uma falha |
| Árvore | Estrelas hierarquizadas | Escala bem | Falha alta afeta o ramo |
| Malha | Nós com vários caminhos | Alta redundância: a rede segue operando | Muitos enlaces |

Na malha completa com n dispositivos, o número de enlaces é n(n − 1)/2. Com 8 dispositivos, são 28.

```questao
Na topologia em estrela, os dispositivos de rede se ligam
A) em um anel fechado
*B) a um nó central
C) a um barramento comum
D) todos a todos
> Na estrela tudo passa por um nó central, como um switch. Se ele falha, a rede para.
```

```pratica
tipo: conta
id: enlaces
unidade: enlaces
titulo: Quantos enlaces tem a malha?
var: n = 4..12
pedido: Uma rede em malha completa liga {n} dispositivos, cada um a todos os outros.
dica: Cada enlace serve a dois dispositivos. Por isso, n × (n − 1) precisa ser dividido por 2.
pergunta: Total de enlaces | n*(n-1)/2 | {n} × {n-1} ÷ 2 = {n*(n-1)/2}
```

```pratica
tipo: criar
id: rede-de-casa
titulo: A rede perto de você
pedido: Pense na rede da sua casa, escola ou trabalho. Diga a topologia e o que acontece se uma peça parar.
campo: Minha rede | Topologia, ligação e ponto fraco
modelo: Estrela: celular, TV e computador se ligam ao roteador. Se o roteador parar, ninguém navega. Se a TV parar, o resto continua.
confira: Disse quem se liga a quem
confira: Disse qual falha derruba tudo
```

### Modelo OSI

As camadas são Física, Enlace, Rede, Transporte, Sessão, Apresentação e Aplicação. Redes de campo costumam usar só Física, Enlace e Aplicação.

### Meios físicos

| Meio | Uso | Observação |
| --- | --- | --- |
| Par trançado | Ethernet e RS-485 | Trança e blindagem reduzem ruído |
| Coaxial | Instalações antigas e sinais de RF | Bom contra interferência |
| Fibra óptica | Longas distâncias e áreas com ruído | Imune a interferência eletromagnética |
| RS-485 | Campo, multiponto | Diferencial; exige terminação nas pontas |

```pratica
tipo: classificar
id: meios
titulo: Que meio físico?
pedido: Escolha o que melhor atende.
grupos: Fibra óptica | RS-485 | Par trançado Ethernet
item: Trecho longo ao lado de motores grandes | Fibra óptica | É imune à interferência eletromagnética.
item: Vários instrumentos no mesmo par de fios, com terminação nas pontas | RS-485 | É diferencial e multiponto.
item: Computadores da mesma sala, até 100 m | Par trançado Ethernet | É a rede local comum.
```

### Protocolos do edital

**Protocolo** é a língua combinada entre os aparelhos. Cinco termos ajudam a ler a tabela:

- **Mestre-escravo:** um aparelho pergunta, e os outros só respondem.
- **kbit/s e Mbit/s:** a velocidade. 1 Mbit/s é igual a 1.000 kbit/s.
- **Periferia descentralizada:** entradas e saídas do controlador instaladas longe dele, perto das máquinas.
- **Área classificada:** local com risco de explosão.
- **FSK:** cada bit vira um tom, um para o 0 e outro para o 1.

| Protocolo | Traço que identifica |
| --- | --- |
| Ethernet | Rede local; par trançado com até 100 m por segmento, em geral com TCP/IP |
| Profibus DP | Periferia descentralizada; RS-485, até 12 Mbit/s |
| Profibus PA | Automação de processo; 31,25 kbit/s, energia pelo barramento, áreas classificadas |
| Modbus RTU | Mestre-escravo em serial; endereços de 1 a 247; aberto e simples |
| Modbus TCP | Modbus sobre Ethernet |
| HART | Digital FSK sobre o 4–20 mA: 1200 Hz = bit 1, 2200 Hz = bit 0 |
| Foundation Fieldbus H1 | Digital de processo; 31,25 kbit/s; controle pode rodar nos instrumentos |
| Foundation Fieldbus HSE | Rede de alta velocidade sobre Ethernet |

HART é o único da lista que mantém o sinal analógico junto do digital. Por isso entrou fácil em instalações de 4–20 mA.

```pratica
tipo: classificar
id: protocolos
titulo: Que protocolo é este?
pedido: Procure o traço que identifica cada um.
grupos: HART | Profibus PA | Profibus DP | Modbus RTU
item: Sinal digital que viaja junto com o 4–20 mA | HART | Mantém o analógico e acrescenta o digital.
item: Automação de processo, com energia pelo próprio barramento | Profibus PA | PA é de processo, a 31,25 kbit/s.
item: Periferia descentralizada em RS-485, até 12 Mbit/s | Profibus DP | DP é a versão rápida.
item: Mestre-escravo em serial, com endereços de 1 a 247 | Modbus RTU | É aberto e simples.
```

### Armadilhas de prova

- Confundir DP (manufatura e periferia) com PA (processo).
- Dizer que a malha tem n(n − 1) enlaces. Esse número conta cada enlace duas vezes.
- Associar Foundation Fieldbus H1 a alta velocidade.
- Esquecer que barramento precisa de terminadores.

### Agora é com você

```pratica
tipo: criar
id: rede
titulo: Desenhe uma rede em palavras
pedido: Uma área tem 10 instrumentos e muito ruído elétrico. Proponha a rede.
campo: Topologia e motivo | Qual e por quê?
campo: Meio físico e motivo | Pense no ruído
campo: O que acontece se um cabo romper | Seja específico
modelo: Estrela. É fácil achar o defeito e tirar um ponto sem parar os outros.
modelo: Par trançado blindado de cada instrumento até o nó central, porque a trança e a blindagem reduzem o ruído. Fibra óptica do nó central até a sala de controle, porque é imune à interferência eletromagnética.
modelo: Se romper o cabo de um instrumento, só ele sai da rede. Se romper a fibra ou o nó central falhar, todos perdem a comunicação com o controle.
confira: Cada escolha tem um motivo
confira: Falei do ponto fraco da minha rede
```

### Em dupla

Desenhe quatro pontos e ligue-os em uma topologia. O colega apaga uma ligação e diz quem ficou sem comunicação. No anel simples, uma falha para a rede toda.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
