É como os sensores e os computadores de uma fábrica conversam.

Este módulo cobre os itens 6.2 e 6.3 do edital e valeu 3 questões em 2023. A prova pediu identificar Profibus pelas variantes DP e PA, escolher topologia e contar enlaces de malha.

### Topologias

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
