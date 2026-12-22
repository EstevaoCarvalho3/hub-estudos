Escolher o instrumento errado pode queimar o aparelho ou machucar quem mede.

Este módulo cobre o item 7 do edital e valeu 4 questões em 2023. A banca pergunta qual instrumento serve para qual ensaio.

### Instrumentos

| Instrumento | Mede ou faz | Como ligar ou usar |
| --- | --- | --- |
| Voltímetro | Tensão | Em paralelo, com resistência interna alta |
| Amperímetro | Corrente | Em série, com resistência interna baixa |
| Alicate amperímetro | Corrente sem abrir o circuito | Abraça um só condutor |
| Wattímetro | Potência ativa | Bobina de corrente em série e de tensão em paralelo |
| Megôhmetro (megger) | Resistência de isolação, em MΩ | Aplica tensão CC alta, de 500 V a 5 kV, com o equipamento desenergizado |
| HIPOT | Tensão aplicada ao dielétrico e corrente de fuga | Fonte CA ou CC de alta tensão |
| Microhmímetro | Resistências muito baixas | Contatos de disjuntores e conexões |
| Terrômetro | Resistência de aterramento | Método da queda de potencial, com estaca a 62% da distância |
| Sequencímetro | Sequência de fases | Antes de ligar motores |
| Câmera termográfica | Pontos quentes | Manutenção preditiva |

Índice de polarização (IP) = resistência de isolação aos 10 minutos / resistência a 1 minuto. Um IP abaixo de 1 indica isolação comprometida; acima de 2 é considerado bom.

```questao
Para medir a corrente de um circuito, o amperímetro deve ser ligado
A) em paralelo com a carga
*B) em série com a carga
C) entre fase e terra
D) em paralelo com a fonte
> O amperímetro entra em série e tem resistência interna muito baixa. Em paralelo, ele vira um curto-circuito.
```

```pratica
tipo: classificar
id: instrumentos
titulo: Que instrumento usar?
pedido: Escolha o instrumento para cada medida.
grupos: Megôhmetro | Microhmímetro | Terrômetro | Alicate amperímetro
item: A isolação do enrolamento de um motor | Megôhmetro | Mede resistências muito altas, em MΩ.
item: O contato fechado de um disjuntor | Microhmímetro | Mede resistências muito baixas.
item: A resistência do aterramento | Terrômetro | Usa estacas e o método da queda de potencial.
item: A corrente de um cabo sem abrir o circuito | Alicate amperímetro | Abraça um só condutor.
```

### Transformadores de instrumento

- **TC (transformador de corrente):** reproduz a corrente do primário no secundário, isolado e em proporção conhecida, em geral 5 A ou 1 A. Nunca abra o secundário com o primário energizado: surge tensão perigosa.
- **TP (transformador de potencial):** reproduz a tensão, em geral 115 V no secundário. Nunca coloque o secundário em curto.

```pratica
tipo: criar
id: aviso-tc
titulo: Escreva o aviso do painel
pedido: Um painel tem um TC em funcionamento. Escreva o aviso que ficaria ao lado dele.
campo: O aviso | O que não fazer e por quê
modelo: Perigo: não abra o secundário deste TC com o circuito ligado. Surge tensão perigosa.
confira: Diz o que não fazer
confira: Diz o que acontece se fizer
```

### Grandezas e SI

Unidades de base: metro, quilograma, segundo, ampere, kelvin, mol e candela. Derivadas elétricas: volt, ohm, watt, joule, coulomb, farad, henry, tesla e weber. Símbolos não têm plural nem ponto.

### Retificadores

Retificador transforma corrente alternada em contínua. Inversor faz o contrário. **Vp** é a tensão de pico, **Vef** a eficaz e **VL** a de linha.

| Retificador | Tensão média ideal |
| --- | --- |
| Monofásico meia onda | Vp/π ≈ 0,45·Vef |
| Monofásico onda completa | 2Vp/π ≈ 0,9·Vef |
| Trifásico em ponte (6 pulsos) | ≈ 1,35·VL |

### Baterias

Baterias em série somam tensão; em paralelo, somam capacidade (Ah). Exemplo: dois conjuntos em paralelo, cada um com 4 baterias de 12 V e 100 Ah em série, formam um banco de 48 V e 200 Ah.

A célula de chumbo-ácido tem 2 V nominais. A autonomia aproximada é a energia do banco (V × Ah) dividida pela potência da carga, descontado o rendimento do inversor.

Exemplo: banco de 48 V e 200 Ah, carga de 1.000 W e rendimento de 0,9.

1. Energia do banco: 48 × 200 = 9.600 Wh.
2. Energia que chega à carga: 9.600 × 0,9 = 8.640 Wh.
3. Autonomia: 8.640 ÷ 1.000 ≈ 8,6 h.

```questao
Duas baterias de 12 V e 60 Ah ligadas em série formam um banco de
A) 12 V e 120 Ah
*B) 24 V e 60 Ah
C) 24 V e 120 Ah
D) 12 V e 60 Ah
> Em série as tensões se somam e a capacidade continua a mesma. Em paralelo seria o contrário: 12 V e 120 Ah.
```

```pratica
tipo: conta
id: baterias
unidade: V
titulo: Monte o banco
var: s = 2..4
var: p = 2..4
var: c = 50..150 passo 50
pedido: Um banco tem {p} conjuntos em paralelo. Cada conjunto tem {s} baterias de 12 V e {c} Ah em série.
dica: Série soma tensão. Paralelo soma capacidade.
pergunta: Tensão do banco | 12*s | {s} × 12 = {12*s} V
pergunta: Capacidade do banco | p*c | {p} × {c} = {p*c} Ah | Ah
```

### No-breaks (UPS)

| Tipo | Funcionamento normal | Na falta da rede |
| --- | --- | --- |
| Off-line (standby) | Carga alimentada direto pela rede, sem tratamento | Transfere para o inversor, com pequeno tempo de comutação |
| Line-interactive | Rede com regulação de tensão | Transfere para o inversor |
| On-line de dupla conversão | Retificador e inversor alimentam sempre a carga | Sem transferência: a bateria já está no caminho |

### Armadilhas de prova

- Trocar megôhmetro (isolação) por microhmímetro (contatos).
- Abrir o secundário de um TC energizado.
- Somar a capacidade em Ah de baterias ligadas em série.

### Agora é com você

```pratica
tipo: criar
id: nobreak
titulo: Escolha um no-break
pedido: Um computador não pode desligar nem por um instante. Escolha o tipo e estime a autonomia.
campo: Tipo e motivo | Off-line, interactive ou on-line?
campo: Banco de baterias | Tensão e Ah
campo: Autonomia aproximada | Mostre a conta
modelo: On-line de dupla conversão, porque não há transferência na falta da rede.
modelo: 24 V e 100 Ah, ou seja, 2.400 Wh.
modelo: Para 400 W e rendimento de 0,9: 2.400 × 0,9 ÷ 400 = 5,4 h.
confira: O motivo fala do tempo de transferência
confira: Descontei o rendimento do inversor
```

### Em dupla

Diga o que você quer medir. O colega escolhe o instrumento e conta que erro seria perigoso. Só na conversa: ninguém mede nada energizado.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
