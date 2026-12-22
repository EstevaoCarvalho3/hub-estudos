É a diferença entre trocar uma peça na hora marcada e parar a fábrica de surpresa.

Cobre os itens 12, 19 e 23 do edital. Em 2023 caíram 3 questões: disponibilidade de um equipamento, manutenção definida pela análise de vibração e uma função lógica.

### Tipos de manutenção

| Tipo | Quando age | Exemplo |
| --- | --- | --- |
| Corretiva não planejada | Depois da falha, sem preparação | Bomba quebra e para a produção |
| Corretiva planejada | Por decisão, deixa operar até falhar ou corrige um desempenho já acompanhado | Lâmpada trocada quando queima |
| Preventiva | Em intervalos fixos de tempo ou uso | Troca de óleo a cada 2.000 horas |
| Preditiva | Pela **condição** medida do equipamento | Troca de rolamento indicada pela análise de vibração |
| Detectiva | Busca falhas ocultas em sistemas de proteção | Teste de alarme e de válvula de segurança |
| Engenharia de manutenção | Elimina causas de falhas repetitivas | Mudança de projeto após análise de causa raiz |

Técnicas preditivas: análise de vibração, termografia, análise de óleo, ultrassom e medição de espessura.

**TPM** (manutenção produtiva total) envolve a operação na manutenção, com manutenção autônoma, limpeza e inspeção. **RCM** (manutenção centrada em confiabilidade) define a estratégia de cada componente pelas consequências da falha.

**Comissionamento** é o conjunto de verificações e testes que confirma que a instalação foi montada conforme o projeto e está pronta para operar.

```questao
Um acelerômetro num mancal mostrou vibração crescente, e a equipe programou a troca do rolamento na próxima parada. Esse é um exemplo de manutenção
A) autônoma
B) preventiva
C) detectiva
D) corretiva não planejada
*E) preditiva
> A decisão veio do acompanhamento da condição do equipamento, e não de um intervalo fixo nem de uma falha.
```

```pratica
tipo: classificar
id: tipos
titulo: Que manutenção é esta?
pedido: Veja o que decidiu a ação.
grupos: Corretiva | Preventiva | Preditiva | Detectiva
item: Trocar o óleo a cada 2.000 horas | Preventiva | O intervalo decide.
item: Trocar o rolamento porque a vibração subiu | Preditiva | A condição medida decide.
item: Testar se o alarme ainda funciona | Detectiva | Procura uma falha oculta.
item: Consertar a bomba que quebrou | Corretiva | Age depois da falha.
```

### Indicadores

```latex
MTBF = \frac{\text{tempo de operação}}{\text{número de falhas}} \qquad MTTR = \frac{\text{tempo de reparo}}{\text{número de reparos}} \qquad D = \frac{MTBF}{MTBF + MTTR}
```

**MTBF** é o tempo médio entre falhas. **MTTR** é o tempo médio de reparo. **D** é a disponibilidade: a parte do tempo em que a máquina está pronta para usar.

<figure class="desenho compacto"><svg viewBox="0 0 340 242" role="img" aria-label="Linha do tempo de uma máquina: funciona 60 horas, falha, fica 10 em reparo, funciona 100, falha e fica 20 em reparo. A média de operação dá MTBF de 80 horas. A média de reparo dá MTTR de 15 horas.">
<g fill="currentColor" font-size="14">
<rect x="18" y="78" width="96" height="46" fill="#1f63c4" opacity="0.35"/>
<rect x="130" y="78" width="160" height="46" fill="#1f63c4" opacity="0.35"/>
<rect x="114" y="78" width="16" height="46" fill="#e8590c" opacity="1"/>
<rect x="290" y="78" width="32" height="46" fill="#e8590c" opacity="1"/>
<path d="M18 78H114V124H130V78H290V124H322" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
<path d="M114 64v10" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<path d="M290 64v10" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<text x="114" y="58" text-anchor="middle" font-size="13">falha</text>
<text x="290" y="58" text-anchor="middle" font-size="13">falha</text>
<text x="66" y="107" text-anchor="middle" >60 h</text>
<text x="210" y="107" text-anchor="middle" >100 h</text>
<text x="122" y="144" text-anchor="middle" >10 h</text>
<text x="306" y="144" text-anchor="middle" >20 h</text>
<text x="18" y="22" font-weight="700">Funcionando</text>
<rect x="120" y="10" width="16" height="14" fill="#1f63c4" opacity="0.35"/><rect x="120" y="10" width="16" height="14" fill="none" stroke="currentColor" stroke-width="1"/>
<text x="190" y="22" font-weight="700">Em reparo</text>
<rect x="272" y="10" width="16" height="14" fill="#e8590c" opacity="1"/><rect x="272" y="10" width="16" height="14" fill="none" stroke="currentColor" stroke-width="1"/>
<text x="170" y="190" text-anchor="middle" >MTBF = (60 + 100) ÷ 2 = 80 h</text>
<text x="170" y="220" text-anchor="middle" >MTTR = (10 + 20) ÷ 2 = 15 h</text>
</g></svg><figcaption>MTBF é a média funcionando; MTTR, a média em reparo.</figcaption></figure>

Exemplo: no mês, o equipamento ficou 150 h disponível e 50 h em manutenção. D = 150 / 200 = 0,75.

Outro exemplo: a máquina operou 300 h, falhou 3 vezes e ficou 15 h em reparo.

1. MTBF: 300 ÷ 3 = 100 h.
2. MTTR: 15 ÷ 3 = 5 h.
3. D = 100 ÷ 105 ≈ 0,95, ou 95%.

Na vibração, 1× é um pico por volta do eixo e 2×, dois picos por volta. Radial é na direção do raio; axial, ao longo do eixo.

| Na vibração | Sinal típico |
| --- | --- |
| Desbalanceamento | Pico em 1 × rotação, radial |
| Desalinhamento | Picos em 1× e 2× rotação, com vibração axial alta |
| Folga mecânica | Muitos harmônicos da rotação |
| Defeito de rolamento | Frequências altas, não múltiplas inteiras da rotação |

```pratica
tipo: conta
id: disponibilidade
unidade: h
titulo: Indicadores do mês
var: n = 2..3
var: r = 2..8 passo 2
pedido: Em um mês, a máquina operou {n*200-n*2*r} h, falhou {n} vezes e ficou {n*2*r} h em reparo.
dica: MTBF divide as horas de operação pelas falhas. Disponibilidade divide a operação pelo tempo total.
pergunta: MTBF | 200-2*r | {n*200-n*2*r} ÷ {n} = {200-2*r} h
pergunta: Disponibilidade | 100-r | {n*200-n*2*r} ÷ {n*200} = {100-r}% | %
```

```pratica
tipo: criar
id: inventar-indicadores
titulo: Invente um mês de máquina
pedido: Escolha as horas de operação, o número de falhas e as horas de reparo. Calcule MTBF, MTTR e disponibilidade.
campo: Meu mês | Os dados e os três resultados
modelo: Operou 190 h, falhou 2 vezes e ficou 10 h em reparo. MTBF = 95 h. MTTR = 5 h. Disponibilidade = 95 ÷ 100 = 95%.
confira: MTBF usa as horas de operação, e MTTR, as de reparo
confira: A disponibilidade ficou abaixo de 100%
```

### Segurança, meio ambiente e saúde

| NR | Tema |
| --- | --- |
| NR-6 | Equipamento de proteção individual (EPI) |
| NR-10 | Segurança em instalações e serviços em eletricidade |
| NR-11 | Transporte, movimentação, armazenagem e manuseio de materiais |
| NR-12 | Segurança em máquinas e equipamentos: proteções e parada de emergência |
| NR-13 | Caldeiras, vasos de pressão, tubulações e tanques metálicos |
| NR-15 | Atividades e operações insalubres |
| NR-26 | Sinalização de segurança |
| NR-33 | Espaços confinados |
| NR-35 | Trabalho em altura, acima de 2 m do nível inferior |

Ordem de prioridade das medidas de controle: eliminar o risco, substituir, proteção coletiva (EPC), medidas administrativas e, por último, EPI. Antes de intervir num equipamento: **permissão de trabalho**, bloqueio e etiquetagem das fontes de energia e teste de energia zero.

```pratica
tipo: ordenar
id: controle-risco
titulo: O barulho da máquina
pedido: Uma máquina faz barulho demais. Ponha as medidas na ordem de prioridade, da melhor para a última opção.
passo: Eliminar: tirar a máquina do processo
passo: Substituir: trocar por um modelo silencioso
passo: Proteção coletiva: fechar a máquina em uma cabine
passo: Medida administrativa: limitar o tempo de cada pessoa perto dela
passo: EPI: entregar protetor auricular
```

### Noções de eletrotécnica

```latex
V = R\,I \qquad P = V\,I = R\,I^2 \qquad P_{3\phi} = \sqrt{3}\,V_L\,I_L\cos\varphi \qquad n_s = \frac{120 f}{p}
```

**V** é a tensão, **I** a corrente, **R** a resistência e **P** a potência. V_L e I_L são a tensão e a corrente de linha, e cos φ é o fator de potência. **n_s** é a velocidade síncrona, a do campo que gira, **f** a frequência e **p** o número de polos.

- Motor de indução trifásico de 4 polos em 60 Hz tem rotação síncrona de 1.800 rpm; o rotor gira um pouco abaixo (escorregamento).
- Para inverter o sentido de giro, troque duas fases entre si.
- Partida estrela-triângulo reduz a corrente de partida a cerca de um terço; o inversor de frequência controla a velocidade.

| Porta lógica | Saída 1 quando |
| --- | --- |
| E (AND) | Todas as entradas são 1 |
| OU (OR) | Pelo menos uma entrada é 1 |
| NÃO (NOT) | A entrada é 0 |
| NE (NAND) | Nem todas as entradas são 1 |
| NOU (NOR) | Todas as entradas são 0 |

```pratica
tipo: classificar
id: portas
titulo: E, OU ou NÃO?
pedido: Ache a porta lógica escondida em cada situação.
grupos: E | OU | NÃO
item: O cofre só abre com a chave e a senha | E | As duas entradas precisam ser 1.
item: A luz interna do carro acende com qualquer porta aberta | OU | Basta uma entrada em 1.
item: A luz de emergência acende quando a energia falta | NÃO | A saída é o contrário da entrada.
item: A prensa só desce com os dois botões apertados | E | Isso mantém as duas mãos longe do perigo.
```

```questao
Um motor de indução trifásico de 6 polos é alimentado em 60 Hz. A velocidade síncrona é de
A) 1.800 rpm
B) 600 rpm
*C) 1.200 rpm
D) 900 rpm
E) 3.600 rpm
> ns = 120 × 60 / 6 = 1.200 rpm.
```

### Armadilhas de prova

- Preditiva depende de **medir a condição**; preventiva segue o calendário.
- Disponibilidade usa o tempo total no denominador: disponível ÷ (disponível + parado).
- NR-13 trata de vasos de pressão e caldeiras; NR-12, de máquinas.
- EPI é a última opção na hierarquia de controle, não a primeira.

### Agora é com você

```pratica
tipo: criar
id: plano
titulo: Crie um plano de manutenção
pedido: Escolha algo que você usa, como uma bicicleta, e monte um plano simples.
campo: Preventiva | O que fazer e quando?
campo: Preditiva | Que sinal observar?
campo: Se falhar | O que fazer primeiro?
modelo: Limpar e lubrificar a corrente a cada duas semanas.
modelo: Medir o desgaste da pastilha e trocar quando chegar ao limite.
modelo: Parar de usar se o freio falhar. Segurança vem antes do conserto.
confira: A preventiva tem um intervalo
confira: A preditiva depende de um sinal, não do calendário
```

### Em dupla

Diga as horas de operação, as falhas e as horas de reparo de uma máquina inventada. O colega calcula MTBF, MTTR e disponibilidade. Confiram juntos.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
