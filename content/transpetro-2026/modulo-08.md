É o que evita acidente, atraso e parada de surpresa.

Este módulo cobre os itens 7.1 a 7.4 do edital e valeu 5 questões em 2023. São pontos rápidos: a maioria das questões pede definição, não conta. O edital escreve "PERT/COM", que tudo indica ser erro de digitação de PERT/CPM.

### Sistema Instrumentado de Segurança

O SIS leva o processo a um estado seguro quando as proteções normais falham. Ele tem sensores, lógica e elementos finais, separados do sistema de controle básico (BPCS). Cada ação de proteção é uma Função Instrumentada de Segurança (FIS). As normas de referência são IEC 61508 e IEC 61511.

O SIL é a classificação de redução de risco de uma FIS, de 1 a 4. Quanto maior, mais rigoroso. SIL não mede resistência física, complexidade nem frequência de manutenção.

PFD é a chance de a proteção falhar bem na hora em que é chamada, como um extintor que não funciona no incêndio. 10⁻² é 1 falha em 100 chamadas, e 10⁻³ é 1 em 1.000. O fator de redução é o inverso: PFD de 1 em 100 reduz o risco 100 vezes.

| SIL | PFD média | Fator de redução de risco |
| --- | --- | --- |
| 1 | 10⁻² a 10⁻¹ | 10 a 100 |
| 2 | 10⁻³ a 10⁻² | 100 a 1.000 |
| 3 | 10⁻⁴ a 10⁻³ | 1.000 a 10.000 |
| 4 | 10⁻⁵ a 10⁻⁴ | 10.000 a 100.000 |

```pratica
tipo: classificar
id: nivel-sil
titulo: Que SIL é este?
pedido: Cada proteção falha uma vez a cada tantas chamadas. Esse número é o fator de redução. Ache a linha da tabela.
grupos: SIL 1 | SIL 2 | SIL 3
item: Falha 1 vez em 50 chamadas | SIL 1 | 50 está entre 10 e 100.
item: Falha 1 vez em 500 chamadas | SIL 2 | 500 está entre 100 e 1.000.
item: Falha 1 vez em 5.000 chamadas | SIL 3 | 5.000 está entre 1.000 e 10.000.
item: Falha 1 vez em 20 chamadas | SIL 1 | 20 está entre 10 e 100.
item: Falha 1 vez em 800 chamadas | SIL 2 | 800 está entre 100 e 1.000.
```

Votação MooN significa que M de N canais precisam atuar. Em 2oo3, dois de três sensores precisam concordar, o que equilibra segurança e paradas falsas.

O ciclo de vida de segurança vai da análise de risco à especificação, projeto, instalação, operação, testes periódicos e descomissionamento.

```pratica
tipo: classificar
id: sis
titulo: Certo ou errado?
pedido: Pense no que o SIS e o SIL realmente dizem.
grupos: Certo | Errado
item: O SIL vai de 1 a 4 | Certo | E 4 é o mais rigoroso.
item: O SIL mede a resistência física da peça | Errado | Ele classifica a redução de risco.
item: Em 2oo3, dois de três sensores precisam concordar | Certo | Equilibra segurança e paradas falsas.
item: O SIS deve ficar dentro do controle básico | Errado | Ele é separado, para agir quando o outro falha.
```

### PERT/CPM

```latex
t_e = \frac{O + 4M + P}{6} \qquad \sigma = \frac{P - O}{6}
```

**O** é o prazo otimista, **M** o mais provável e **P** o pessimista. **t_e** é a duração esperada e σ, a incerteza.

Exemplo: O = 4, M = 6 e P = 14 dias. te = (4 + 24 + 14)/6 = 7 dias.

O caminho crítico é o caminho mais longo da rede. Suas atividades têm folga zero: atrasar uma delas atrasa o projeto.

Exemplo: A(3) precede B(5) e C(2). B precede E(4). C precede D(6). E e D precedem F(1).

| Caminho | Duração |
| --- | --- |
| A–B–E–F | 3 + 5 + 4 + 1 = 13 |
| A–C–D–F | 3 + 2 + 6 + 1 = 12 |

O caminho crítico é A–B–E–F, com 13 dias. A atividade D tem folga de 1 dia.

<figure class="desenho compacto"><svg viewBox="0 0 340 234" role="img" aria-label="Atividades em escala de dias. A dura 3. Em cima, B com 5 e E com 4. Embaixo, C com 2, D com 6 e 1 dia de folga. No fim, F com 1. O caminho de cima é o crítico e soma 13 dias.">
<g fill="currentColor" font-size="14">
<text x="170" y="22" text-anchor="middle" font-weight="700">Caminho crítico: A–B–E–F</text>
<rect x="22" y="38" width="65" height="112" rx="3" fill="#1f63c4" fill-opacity=".3" stroke="#e8590c" stroke-width="3.5"/>
<text x="54.5" y="91" text-anchor="middle" font-weight="700">A</text>
<text x="54.5" y="109" text-anchor="middle">3</text>
<rect x="91" y="38" width="111" height="50" rx="3" fill="#1f63c4" fill-opacity=".3" stroke="#e8590c" stroke-width="3.5"/>
<text x="146.5" y="60" text-anchor="middle" font-weight="700">B</text>
<text x="146.5" y="78" text-anchor="middle">5</text>
<rect x="206" y="38" width="88" height="50" rx="3" fill="#1f63c4" fill-opacity=".3" stroke="#e8590c" stroke-width="3.5"/>
<text x="250" y="60" text-anchor="middle" font-weight="700">E</text>
<text x="250" y="78" text-anchor="middle">4</text>
<rect x="298" y="38" width="19" height="112" rx="3" fill="#1f63c4" fill-opacity=".3" stroke="#e8590c" stroke-width="3.5"/>
<text x="307.5" y="91" text-anchor="middle" font-weight="700">F</text>
<text x="307.5" y="109" text-anchor="middle">1</text>
<rect x="91" y="100" width="42" height="50" rx="3" fill="#1f63c4" fill-opacity=".3" stroke="currentColor" stroke-width="2"/>
<text x="112" y="122" text-anchor="middle" font-weight="700">C</text>
<text x="112" y="140" text-anchor="middle">2</text>
<rect x="137" y="100" width="134" height="50" rx="3" fill="#1f63c4" fill-opacity=".3" stroke="currentColor" stroke-width="2"/>
<text x="204" y="122" text-anchor="middle" font-weight="700">D</text>
<text x="204" y="140" text-anchor="middle">6</text>
<rect x="275" y="100" width="19" height="50" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>
<path d="M284.5 153V160" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="284.5" y="174" text-anchor="middle">folga: 1</text>
<path d="M20 190H319" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M20 185V195M89 185V195M204 185V195M296 185V195M319 185V195" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="20" y="212" text-anchor="middle">0</text>
<text x="89" y="212" text-anchor="middle">3</text>
<text x="204" y="212" text-anchor="middle">8</text>
<text x="296" y="212" text-anchor="middle">12</text>
<text x="319" y="212" text-anchor="middle">13</text>
<text x="146.5" y="226" text-anchor="middle">dias</text>
</g></svg><figcaption>O caminho mais longo manda no prazo: 13 dias.</figcaption></figure>

```questao
No PERT, uma atividade tem estimativas otimista de 3, mais provável de 5 e pessimista de 13 dias. A duração esperada é
A) 5 dias
*B) 6 dias
C) 7 dias
D) 8 dias
> te = (o + 4m + p) / 6 = (3 + 20 + 13) / 6 = 6 dias.
```

```pratica
tipo: criar
id: projeto
titulo: Crie a sua rede PERT
pedido: Escolha algo simples, como preparar um churrasco. Liste atividades, tempos e o que depende do quê.
campo: Atividades e durações | Quatro ou cinco
campo: O que depende do quê | Quem vem antes?
campo: Caminho crítico | Some os caminhos
modelo: A: comprar (60 min). B: acender o fogo (20). C: fazer a salada (30). D: assar (50).
modelo: B e C dependem de A. D depende de B.
modelo: A–B–D = 130 min. A–C = 90 min. O crítico é A–B–D.
confira: Somei todos os caminhos
confira: Escolhi o mais longo, não o mais curto
```

### Saúde e segurança do trabalho

| Norma | Assunto |
| --- | --- |
| NR-1 | Disposições gerais, GRO e PGR |
| NR-5 | CIPA |
| NR-6 | EPI |
| NR-7 | PCMSO: exames admissional, periódico, de retorno, de mudança de função e demissional |
| NR-9 | Avaliação de agentes físicos, químicos e biológicos |
| NR-10 | Segurança em eletricidade |
| NR-12 | Máquinas e equipamentos |
| NR-20 | Inflamáveis e combustíveis |
| NR-33 | Espaços confinados |
| NR-35 | Trabalho em altura |

Prioridade de proteção: eliminar o risco, depois medidas coletivas (EPC), medidas administrativas e, por último, EPI.

Desenergização pela NR-10, nesta ordem (a [nova NR-10](https://www.guiatrabalhista.com.br/legislacao/nr/nr10.htm) muda a ordem a partir de 01/06/2027):

1. Seccionamento.
2. Impedimento de reenergização.
3. Constatação da ausência de tensão.
4. Instalação de aterramento temporário com equipotencialização.
5. Proteção dos elementos energizados na zona controlada.
6. Instalação da sinalização de impedimento de reenergização.

```pratica
tipo: ordenar
id: desenergizar
titulo: Desenergização pela NR-10
pedido: Toque nos passos na ordem da NR-10 válida até 31/05/2027.
passo: Seccionamento
passo: Impedimento de reenergização
passo: Constatação da ausência de tensão
passo: Aterramento temporário com equipotencialização
passo: Proteção dos elementos energizados na zona controlada
passo: Sinalização de impedimento de reenergização
```

```pratica
tipo: classificar
id: normas
titulo: Que NR vale aqui?
pedido: Uma situação, uma norma principal.
grupos: NR-10 | NR-12 | NR-33 | NR-35
item: Entrar em um tanque para limpar | NR-33 | É espaço confinado.
item: Trocar um disjuntor no painel | NR-10 | É serviço em eletricidade.
item: Pintar uma torre a 12 metros | NR-35 | É trabalho em altura.
item: Instalar a proteção de uma prensa | NR-12 | É segurança em máquinas.
```

### Manutenção e comissionamento

| Tipo | Quando atua | Exemplo |
| --- | --- | --- |
| Corretiva | Depois da falha | Trocar transmissor queimado |
| Preventiva | Em intervalos ou critérios predefinidos | Limpeza e troca programadas |
| Preditiva | Conforme a condição monitorada | Análise de vibração e termografia |

Comissionamento verifica se a instalação foi montada e funciona como projetado, antes da partida. Inclui testes de malha (loop check), teste de lógicas e testes funcionais.

```latex
D = \frac{MTBF}{MTBF + MTTR}
```

**D** é a disponibilidade: a parte do tempo em que a máquina está pronta. **MTBF** é o tempo médio entre falhas e **MTTR**, o tempo médio de reparo.

Exemplo: MTBF = 95 h e MTTR = 5 h dão disponibilidade de 95%.

```pratica
tipo: classificar
id: manutencao
titulo: Que manutenção é esta?
pedido: Veja o que disparou o serviço.
grupos: Corretiva | Preventiva | Preditiva
item: A vibração da bomba subiu, e a troca foi marcada | Preditiva | A condição medida mandou agir.
item: Todo mês de junho, o filtro é trocado | Preventiva | O intervalo mandou agir.
item: O transmissor queimou e foi trocado | Corretiva | A falha veio antes.
item: A termografia mostrou um borne quente | Preditiva | O defeito foi visto antes da falha.
```

```pratica
tipo: conta
id: pert
unidade: dias
titulo: PERT e disponibilidade
var: o = 2..5
var: m = 6..9
var: x = 10..19
var: r = 5..20 passo 5
pedido: Uma atividade tem estimativas de {o} dias (otimista), {m} (mais provável) e {x} (pessimista). Um equipamento tem MTBF de {100-r} h e MTTR de {r} h. Arredonde a duração para duas casas.
dica: No PERT, o valor mais provável pesa 4 e a soma é dividida por 6. Disponibilidade é MTBF ÷ (MTBF + MTTR).
pergunta: Duração esperada | (o+4*m+x)/6 | ({o} + 4 × {m} + {x}) ÷ 6 = {(o+4*m+x)/6} dias
pergunta: Disponibilidade | 100-r | {100-r} ÷ 100 = {100-r}% | %
```

### Armadilhas de prova

- Dizer que SIL vai de 0 a 5. Vai de 1 a 4.
- Confundir preditiva (condição) com preventiva (intervalo).
- Escolher o caminho mais curto como crítico.
- Trocar PCMSO (NR-7) por PGR (NR-1).

### Agora é com você

```pratica
tipo: criar
id: armadilha
titulo: Crie uma questão com armadilha
pedido: Escolha uma das armadilhas acima. Monte uma questão em que a resposta errada é a de quem cai nela. Depois, mande para o seu colega resolver.
campo: A questão | Com números ou uma situação
campo: A resposta certa | E como chegar nela
campo: A resposta da armadilha | Que erro leva até ela?
modelo: A–B–D dura 12 dias e A–C–D dura 9. Em quantos dias, no mínimo, o projeto termina?
modelo: 12 dias. O caminho crítico é o mais longo: tudo precisa terminar.
modelo: 9 dias: quem escolhe o caminho mais curto.
confira: A resposta errada vem de um erro comum, não de um chute
confira: Resolvi a minha própria questão
```

### Em dupla

Conte um caso de manutenção em uma frase, como "troquei porque deu seis meses". O colega diz se foi corretiva, preventiva ou preditiva. Nesse exemplo, foi preventiva.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
