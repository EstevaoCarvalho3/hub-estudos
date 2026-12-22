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

<figure class="desenho compacto"><svg viewBox="0 0 340 302" role="img" aria-label="Duas ligações com as mesmas chaves: A fechada, valendo 1, e B aberta, valendo 0. Na porta E, em série, a lâmpada fica apagada. Na porta OU, em paralelo, a corrente passa por A e a lâmpada acende.">
<g fill="currentColor" font-size="14">
<text x="20" y="20" font-weight="700">Porta E: chaves em série</text>
<path d="M45 86V66H175M210 66H295V79M295 107V126H45V98" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M175 66L206 48" fill="none" stroke="currentColor" stroke-width="3"/>
<circle cx="95" cy="66" r="4" fill="currentColor"/>
<circle cx="130" cy="66" r="4" fill="currentColor"/>
<circle cx="175" cy="66" r="4" fill="currentColor"/>
<circle cx="210" cy="66" r="4" fill="currentColor"/>
<path d="M29 86H61" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M36 98H54" fill="none" stroke="currentColor" stroke-width="5"/>
<circle cx="295" cy="93" r="14" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M285 83L305 103M305 83L285 103" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="112" y="52" text-anchor="middle">A = 1</text>
<text x="190" y="40" text-anchor="middle">B = 0</text>
<text x="272" y="98" text-anchor="end">Apagada</text>
<text x="20" y="158" font-weight="700">Porta OU: chaves em paralelo</text>
<path d="M95 198V244H140M175 244H220V198" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M140 244L171 226" fill="none" stroke="currentColor" stroke-width="3"/>
<circle cx="140" cy="244" r="4" fill="currentColor"/>
<circle cx="175" cy="244" r="4" fill="currentColor"/>
<path d="M45 230V198H295V225M295 253V286H45V242" fill="none" stroke="#e8590c" stroke-width="3.5"/>
<circle cx="140" cy="198" r="4" fill="#e8590c"/>
<circle cx="175" cy="198" r="4" fill="#e8590c"/>
<path d="M29 230H61" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M36 242H54" fill="none" stroke="currentColor" stroke-width="5"/>
<circle cx="295" cy="239" r="14" fill="#e8590c" fill-opacity=".35" stroke="#e8590c" stroke-width="2.5"/>
<path d="M285 229L305 249M305 229L285 249" fill="none" stroke="#e8590c" stroke-width="2"/>
<path d="M278.5 229.5L271.6 225.5M276.0 239.0L268.0 239.0M278.5 248.5L271.6 252.5M311.5 248.5L318.4 252.5M314.0 239.0L322.0 239.0M311.5 229.5L318.4 225.5" fill="none" stroke="#e8590c" stroke-width="2.5"/>
<text x="157" y="186" text-anchor="middle">A = 1</text>
<text x="157" y="219" text-anchor="middle">B = 0</text>
<text x="266" y="274" text-anchor="end" font-weight="700">Acesa</text>
</g></svg><figcaption>Mesmas chaves: na E a lâmpada apaga, na OU ela acende.</figcaption></figure>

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
