É a lógica de 0 e 1 que decide se a porta do elevador abre ou se um alarme toca.

Este módulo cobre os itens 2.4 e 2.6 do edital e valeu 3 questões em 2023: Karnaugh, circuito lógico a partir de uma especificação e sequência de flip-flops.

### Bases numéricas

Cada posição binária vale uma potência de 2. Cada dígito hexadecimal equivale a 4 bits. Depois do 9, ele usa letras: A = 10, B = 11, C = 12, D = 13, E = 14 e F = 15.

Exemplo: 1011₂ = 8 + 2 + 1 = 11. E 2F₁₆ = 0010 1111₂ = 47.

Complemento de 2: inverta os bits e some 1. Em 8 bits, −5 é 1111 1011.

```questao
O número decimal 13 escrito em binário é
A) 1011
*B) 1101
C) 1110
D) 0111
> 13 = 8 + 4 + 1, ou seja, 1101.
```

```pratica
tipo: conta
id: binario
unidade: (decimal)
titulo: De binário e hexadecimal para decimal
var: a = 0..1
var: b = 0..1
var: c = 0..1
var: h = 1..9
pedido: Converta para decimal o binário 1{a}{b}{c} e o hexadecimal {h}F.
dica: No binário, as posições valem 8, 4, 2 e 1. No hexadecimal, a primeira vale 16 e F vale 15.
pergunta: Binário 1{a}{b}{c} | 8+4*a+2*b+c | 8 + {4*a} + {2*b} + {c} = {8+4*a+2*b+c}
pergunta: Hexadecimal {h}F | 16*h+15 | {h} × 16 + 15 = {16*h+15}
```

### Portas lógicas

Aqui, · é E, + é OU e ' é NÃO.

| Porta | Expressão | Saída 1 quando |
| --- | --- | --- |
| AND | A·B | Todas as entradas são 1 |
| OR | A + B | Ao menos uma é 1 |
| NOT | A' | Entrada é 0 |
| NAND | (A·B)' | Ao menos uma é 0 |
| NOR | (A + B)' | Todas são 0 |
| XOR | A⊕B | Entradas diferentes |
| XNOR | (A⊕B)' | Entradas iguais |

NAND e NOR são universais: sozinhas, implementam qualquer função.

```pratica
tipo: classificar
id: portas
titulo: Que porta resolve?
pedido: Escolha a porta para cada regra.
grupos: AND | OR | XOR | NOR
item: A máquina liga só se a porta estiver fechada e o botão, apertado | AND | Todas as condições precisam ser 1.
item: O alarme toca se qualquer sensor disparar | OR | Basta uma entrada em 1.
item: A luz acende quando os dois interruptores estão em posições diferentes | XOR | Saída 1 com entradas diferentes.
item: O sinal "livre" acende só quando nenhum sensor está ativo | NOR | Saída 1 quando todas são 0.
```

### Álgebra booleana

```latex
A + A'B = A + B \qquad A + AB = A \qquad (A \cdot B)' = A' + B' \qquad (A + B)' = A' \cdot B'
```

### Mapa de Karnaugh

O mapa serve para jogar fora o que não muda o resultado. "Tomo café com açúcar" ou "tomo café sem açúcar" é só "tomo café". Em lógica: A·B + A·B' = A.

Mintermo é uma combinação das entradas em que a saída vale 1. Σm(0, 2) quer dizer: a saída é 1 nas combinações 0 e 2. O número é o binário das entradas: 2 é 0010.

Use sempre a ordem 00, 01, 11, 10 nas linhas e colunas. Assim, células vizinhas mudam um só bit.

1. Marque 1 nos mintermos da função.
2. Agrupe em blocos de 2, 4, 8 ou 16 células, os maiores possíveis.
3. Lembre que as bordas opostas são vizinhas, inclusive os quatro cantos.
4. Em cada grupo, mantenha só as variáveis que não mudam.

Exemplo: F(A,B,C,D) = Σm(0, 2, 5, 7, 8, 10, 13, 15).

| AB \\ CD | 00 | 01 | 11 | 10 |
| --- | --- | --- | --- | --- |
| 00 | 1 | 0 | 0 | 1 |
| 01 | 0 | 1 | 1 | 0 |
| 11 | 0 | 1 | 1 | 0 |
| 10 | 1 | 0 | 0 | 1 |

Os quatro cantos dão B'D'. O bloco central dá BD. Resultado: F = B'D' + BD, que é a XNOR entre B e D.

```pratica
tipo: classificar
id: karnaugh
titulo: Dá para agrupar?
pedido: Pense nas regras do mapa.
grupos: Pode | Não pode
item: Os quatro cantos do mapa | Pode | As bordas opostas são vizinhas.
item: Três células seguidas em um só grupo | Não pode | Os grupos têm 1, 2, 4, 8 ou 16 células.
item: Duas células que se tocam só na diagonal | Não pode | Na diagonal, mudam dois bits.
item: Na mesma linha, as colunas 00 e 10 | Pode | São bordas opostas e mudam um só bit.
```

### Do problema ao circuito

Exemplo: uma balança entrega X2X1X0 e Y deve ser 1 somente em 0, 2 e 4 kg, sem usar valores acima de 7.

Os mintermos são 000, 010 e 100. Em todos, X0 = 0. Falta excluir 6 (110), que também tem X0 = 0. Então Y = X0'·(X2·X1)'. Em portas: uma NAND de X2 e X1, cuja saída entra em uma AND com X0 invertido.

```pratica
tipo: criar
id: logica
titulo: Crie um circuito lógico
pedido: Invente uma regra do dia a dia com duas ou três entradas e transforme em expressão.
campo: A regra em português | Ex.: a bomba liga se...
campo: As entradas | O que significa 1 em cada uma?
campo: A expressão | Use ·, + e '
campo: Um teste | Entradas e saída esperada
modelo: A bomba liga se o tanque está baixo e a emergência não foi acionada.
modelo: N = 1: nível baixo. E = 1: emergência acionada.
modelo: B = N·E'
modelo: N = 1 e E = 1: B = 0. A bomba fica desligada.
confira: Expliquei o que significa 1 em cada entrada
confira: O teste usa o caso mais perigoso
```

### Circuitos combinacionais comuns

- **Multiplexador:** escolhe 1 entre 2ⁿ entradas com n seleções.
- **Decodificador:** ativa 1 entre 2ⁿ saídas a partir de n bits.
- **Somador completo:** S = A⊕B⊕Ce e Cs = AB + Ce·(A⊕B).
- **Comparador:** usa XNOR bit a bit para testar igualdade.

### Flip-flops e sequenciais

Circuito sequencial tem memória: a saída depende também do estado anterior. O flip-flop muda na borda do clock.

| Tipo | Regra | Observação |
| --- | --- | --- |
| D | Q(próximo) = D | Copia a entrada |
| T | T = 1 inverte Q | Divide o clock por 2 |
| JK | 00 mantém, 01 zera, 10 seta, 11 inverte | Não tem estado proibido |
| SR | S seta, R reseta | S = R = 1 é proibido |

N flip-flops formam contador de até 2ⁿ estados. Um contador de anel tem N estados; um Johnson tem 2N.

Exemplo Johnson de 2 flip-flops, com D1 = Q2' e D2 = Q1, partindo de 00. Tabela de estados:

| Clock | Q1 | Q2 |
| --- | --- | --- |
| 0 | 0 | 0 |
| 1 | 1 | 0 |
| 2 | 1 | 1 |
| 3 | 0 | 1 |
| 4 | 0 | 0 |

Método para questões de sequência: escreva a equação de cada entrada, monte a tabela clock a clock e só então relacione os estados aos LEDs.

```pratica
tipo: classificar
id: flipflops
titulo: Que flip-flop é este?
pedido: Use a regra de cada tipo.
grupos: D | T | JK | SR
item: Copia a entrada na borda do clock | D | Q passa a ser igual a D.
item: Com a entrada em 1, divide o clock por 2 | T | Ele inverte a cada borda.
item: Com 11 nas entradas, inverte a saída | JK | Por isso não tem estado proibido.
item: Tem uma combinação proibida: 1 e 1 | SR | Não dá para ligar e zerar ao mesmo tempo.
```

### Armadilhas de prova

- Ordenar o mapa como 00, 01, 10, 11.
- Esquecer de agrupar os quatro cantos.
- Em questão de marcação X', confundir variável negada com a função negada.
- Atualizar um flip-flop antes do outro: todos usam o estado anterior ao clock.

### Agora é com você

```pratica
tipo: criar
id: sequencia
titulo: Monte a tabela de um contador
pedido: São três flip-flops D: D1 = Q3, D2 = Q1 e D3 = Q2. O estado inicial é 100, na ordem Q1 Q2 Q3.
campo: Os estados, clock a clock | Do inicial até repetir
campo: Quantos estados diferentes | E que tipo de contador é?
campo: O erro que eu evitaria | Ao preencher a tabela
modelo: 100 → 010 → 001 → 100.
modelo: Três. É um contador em anel: com N flip-flops, tem N estados.
modelo: Usar um valor já atualizado. Todos leem o estado anterior ao clock.
confira: Cheguei de volta ao estado inicial
confira: Usei só o estado anterior em cada linha
```

### Em dupla

Escreva uma expressão com duas entradas, como A · B'. O colega monta a tabela-verdade: as quatro combinações de A e B e a saída de cada uma. Confiram linha por linha. Em A · B', só A = 1 e B = 0 dá saída 1.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
