Estas regras evitam choque no chuveiro e fio quente dentro da parede.

Este módulo cobre os itens 8 e 10.1 do edital e valeu 7 questões em 2023. A banca cobra esquemas de aterramento, queda de tensão e trechos da NBR 5410.

### NBR 5410 em pontos

Quatro palavras para começar:

- **DR:** compara a corrente que vai com a que volta, como quem confere o troco. Se falta corrente, ela está fugindo, e ele desliga.
- **Seccionamento:** desligar, separar o circuito da fonte.
- **Equipotencialização:** ligar as partes metálicas entre si, para não haver tensão perigosa entre elas.
- **Eletrodo de aterramento:** o metal enterrado que faz contato com o solo, como uma haste.

```pratica
tipo: classificar
id: quatro-palavras
titulo: Qual das quatro palavras?
pedido: Ligue cada situação à palavra certa, sem voltar ao texto.
grupos: DR | Seccionamento | Equipotencialização | Eletrodo
item: A corrente foi, mas não voltou inteira, e algo desligou sozinho | DR | Ele compara a ida com a volta.
item: Desligar o circuito da fonte antes de mexer nele | Seccionamento | É separar da fonte.
item: Ligar entre si o cano de metal e a estrutura metálica | Equipotencialização | Assim não aparece tensão perigosa entre os dois.
item: Uma haste de metal enterrada no quintal | Eletrodo | É quem faz contato com o solo.
```

Agora, as regras:

- Vale para instalações de baixa tensão: até 1.000 V em CA e 1.500 V em CC.
- Proteção contra choque tem duas frentes. Contato direto é tocar no fio energizado: evita-se com isolação, barreiras e invólucros. Contato indireto é tocar em uma carcaça que ficou energizada por defeito: evita-se com seccionamento automático e equipotencialização. As duas são obrigatórias.
- Condutores que escoam corrente de falta, como o de proteção, precisam suportá-la sem aquecimento excessivo.
- A instalação deve permitir seccionamento para manutenção, e reformas exigem nova inspeção.
- O DR de 30 mA é obrigatório em áreas molhadas, tomadas externas e cozinhas, lavanderias e garagens.
- Seções mínimas de cobre: 1,5 mm² para iluminação e 2,5 mm² para tomadas.
- Cores: neutro azul-claro; proteção (PE) verde-amarela ou verde.

```pratica
tipo: classificar
id: casa-segura
titulo: Direto ou indireto?
pedido: Decida que tipo de choque cada situação pode causar.
grupos: Contato direto | Contato indireto
item: Encostar no fio descascado de uma extensão | Contato direto | A pessoa toca na parte que já é energizada.
item: Tocar na geladeira que ficou energizada por um defeito | Contato indireto | A carcaça não deveria ter tensão.
item: Enfiar um arame na tomada | Contato direto | O arame encosta na parte energizada. Nunca faça isso: pode matar.
item: Encostar na carcaça de um motor com a isolação rompida | Contato indireto | O defeito levou a tensão até a carcaça.
```

### Esquemas de aterramento

Massa é a parte metálica que não deveria ter tensão, como a carcaça da geladeira. A primeira letra fala da fonte: **T** é aterrada, **I** é isolada. A segunda fala das massas: **T** é aterrada em eletrodo próprio, **N** é ligada ao aterramento da fonte. Depois, **S** é separado e **C** é combinado.

<figure class="desenho compacto"><svg viewBox="0 0 340 318" role="img" aria-label="Dois desenhos de uma geladeira com a fase encostada na carcaça. No TN-S, a corrente de falta volta à fonte pelo fio PE e é alta. No TT, a geladeira tem eletrodo próprio, a corrente volta pelo solo e é baixa.">
<g fill="currentColor" font-size="14">
<text x="8" y="15" font-weight="700">TN-S: volta pelo fio</text>
<rect x="8" y="122" width="324" height="30" fill="#1f63c4" opacity=".25"/>
<path d="M8 122H332" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M60 42H275" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M255 66H285V62" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="255" y="26" width="60" height="86" rx="5" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M261 112h8v10h-8zM301 112h8v10h-8z"/>
<path d="M305 72V92" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<circle cx="285" cy="50" r="12" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M60 66H255V92H24" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M24 92V42H60" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M24 92V140" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M60 42a6 6 0 0 1 0 8a6 6 0 0 1 0 8a6 6 0 0 1 0 8" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M17 140H31" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<path d="M0 -13L3.5 -4.5L12 -7L6.5 0L12 7L3.5 4.5L0 13L-3.5 4.5L-12 7L-6.5 0L-12 -7L-3.5 -4.5Z" transform="translate(255 66)" fill="#e8590c"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(170 66) rotate(0)" fill="#e8590c"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(130 92) rotate(180)" fill="#e8590c"/>
<text x="120" y="37" text-anchor="middle">neutro</text>
<text x="120" y="60" text-anchor="middle">fase</text>
<text x="195" y="87" text-anchor="middle">PE</text>
<text x="140" y="112" text-anchor="middle" font-weight="700">corrente alta</text>
<text x="140" y="142" text-anchor="middle">solo</text>
<text x="285" y="17" text-anchor="middle">geladeira</text>
<text x="8" y="177" font-weight="700">TT: volta pelo solo</text>
<rect x="8" y="284" width="324" height="30" fill="#1f63c4" opacity=".25"/>
<path d="M8 284H332" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M60 204H275" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M255 228H285V224" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="255" y="188" width="60" height="86" rx="5" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M261 274h8v10h-8zM301 274h8v10h-8z"/>
<path d="M305 234V254" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<circle cx="285" cy="212" r="12" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M60 228H255V274V302" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M24 302V204H60" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M255 302H24" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-linejoin="round" stroke-dasharray="7 5"/>
<path d="M60 204a6 6 0 0 1 0 8a6 6 0 0 1 0 8a6 6 0 0 1 0 8" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M17 302H31" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<path d="M248 302H262" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<path d="M0 -13L3.5 -4.5L12 -7L6.5 0L12 7L3.5 4.5L0 13L-3.5 4.5L-12 7L-6.5 0L-12 -7L-3.5 -4.5Z" transform="translate(255 228)" fill="#e8590c"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(170 228) rotate(0)" fill="#e8590c"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(125 302) rotate(180)" fill="#e8590c"/>
<text x="120" y="199" text-anchor="middle">neutro</text>
<text x="120" y="222" text-anchor="middle">fase</text>
<text x="140" y="265" text-anchor="middle" font-weight="700">corrente baixa</text>
<text x="300" y="304" text-anchor="middle">solo</text>
<text x="285" y="179" text-anchor="middle">geladeira</text>
</g></svg><figcaption>Pelo solo, a corrente é baixa: o TT exige DR.</figcaption></figure>

| Esquema | Como é | Corrente de falta | Proteção típica |
| --- | --- | --- | --- |
| TN-S | Neutro e PE separados desde a fonte | Alta, de curto-circuito | Disjuntor atua rápido; DR complementa |
| TN-C | Neutro e PE no mesmo condutor (PEN) | Alta | Não admite DR |
| TN-C-S | PEN no início, separado depois | Alta | Disjuntor e DR após a separação |
| TT | Massas em eletrodo próprio | Baixa, limitada pelo solo | DR indispensável |
| IT | Fonte isolada ou por alta impedância | Muito baixa na 1ª falta | Dispositivo supervisor de isolamento |

```questao
No esquema de aterramento TN-S, o neutro e o condutor de proteção
*A) são separados em toda a instalação
B) formam um único condutor PEN em toda a instalação
C) são combinados no início e separados depois
D) não existem
> TN-S: S de separado. TN-C usa um só condutor PEN, e TN-C-S começa combinado e depois separa.
```

```pratica
tipo: classificar
id: esquemas
titulo: Que esquema de aterramento é este?
pedido: Procure onde estão o neutro, o PE e a massa.
grupos: TN-S | TN-C | TT | IT
item: Neutro e PE em condutores separados desde a fonte | TN-S | O S indica separados.
item: Um só condutor faz neutro e proteção | TN-C | O C indica combinado (PEN). Não admite DR.
item: As massas têm eletrodo próprio e o DR é indispensável | TT | A corrente de falta é baixa demais para o disjuntor.
item: A fonte é isolada e a primeira falta quase não gera corrente | IT | Um supervisor de isolamento avisa.
```

### Equipotencialização

Toda edificação tem um barramento de equipotencialização principal (BEP). As canalizações metálicas de água, gás e outras utilidades devem ser ligadas a ele. Elas não podem ser usadas como eletrodo de aterramento.

### Queda de tensão

Com a queda unitária q, em V/(A·km): ΔV = q × I × L.

Exemplo: equipamento de 4.400 VA em 220 V puxa 20 A. Com limite de 4%, ΔV = 8,8 V. Com q = 11 V/(A·km), L = 8,8/(11 × 20) = 0,04 km = 40 m.

O limite para circuitos terminais é de 4%. Na instalação inteira, o total é de 5% a partir da entrega em baixa tensão, ou 7% com transformador ou gerador próprio.

```questao
Um circuito de 220 V tem queda de tensão de 6,6 V até a carga. A queda percentual é
A) 6,6%
*B) 3%
C) 0,3%
D) 33%
> ΔV% = 6,6 / 220 × 100 = 3%.
```

```pratica
tipo: conta
id: queda
unidade: V
titulo: A queda de tensão passou do limite?
var: i = 10..30 passo 5
var: l = 20..60 passo 10
pedido: Um circuito de 220 V alimenta {i} A a {l} m de distância. A queda unitária é de 10 V/(A·km). Dê a porcentagem com duas casas depois da vírgula.
dica: Troque metros por quilômetros: divida por 1.000. O limite usual do circuito terminal é 4%.
pergunta: Queda em volts | 10*i*l/1000 | 10 × {i} × {l/1000} = {10*i*l/1000} V
pergunta: Queda em porcentagem | 10*i*l/1000/220*100 | {10*i*l/1000} ÷ 220 × 100 = {10*i*l/1000/220*100}%. Compare com 4%. | %
```

```pratica
tipo: criar
id: inventar-queda
titulo: Invente um circuito e dê o veredito
pedido: Escolha uma tensão e uma queda em volts. Calcule a porcentagem e diga se passa de 4%.
campo: Meu circuito | Tensão, queda, porcentagem e veredito
modelo: Circuito de 127 V com queda de 6 V: 6 ÷ 127 ≈ 4,7%. Passou de 4%. Um fio mais grosso diminui a queda.
confira: Dividi a queda pela tensão da rede
confira: Dei o veredito
```

### Neutro rompido

Com o neutro do alimentador rompido e cargas mal distribuídas entre as fases, o ponto neutro se desloca. A fase com menos carga sofre sobretensão, que pode queimar equipamentos.

### Condutores e isolação

| Isolação | Temperatura em serviço | Uso |
| --- | --- | --- |
| PVC | 70 °C | Uso geral |
| EPR | 90 °C | Flexível, para média tensão e ambientes úmidos |
| XLPE | 90 °C | Boa resistência mecânica e térmica |

Na prova de 2023, para um condutor danificado por impactos mecânicos, o gabarito foi XLPE.

### Redes aéreas de 1 kV a 17,5 kV

As redes de distribuição primária de 13,8 kV usam a classe de 15 kV. Os componentes principais são postes, cruzetas, isoladores, chaves fusíveis, para-raios e transformadores de distribuição.

### SPDA (NBR 5419)

| Parte da norma | Assunto |
| --- | --- |
| 1 | Princípios gerais |
| 2 | Gerenciamento de risco |
| 3 | Danos físicos e risco à vida: SPDA externo |
| 4 | Sistemas elétricos e eletrônicos: medidas de proteção contra surtos (MPS) |

SPDA é o sistema de proteção contra descargas atmosféricas, o para-raios do prédio. O SPDA externo tem captação, descidas e aterramento. Os métodos de captação são ângulo de proteção (Franklin), esfera rolante e malha (gaiola de Faraday). Os níveis de proteção vão de I (mais rigoroso) a IV.

```pratica
tipo: classificar
id: spda
titulo: As três partes do para-raios
pedido: O raio cai no prédio. Diga a que parte do SPDA externo cada peça pertence.
grupos: Captação | Descida | Aterramento
item: Haste no ponto mais alto do prédio | Captação | Recebe o raio.
item: Condutor que corre pela fachada até o chão | Descida | Leva a corrente para baixo.
item: Eletrodos enterrados em volta do prédio | Aterramento | Espalham a corrente no solo.
item: Malha de condutores sobre o telhado | Captação | É o método da gaiola de Faraday.
```

### Armadilhas de prova

- Achar que o esquema TN-S dispensa o DR.
- Usar a tubulação de água como eletrodo de aterramento.
- Calcular a queda de tensão com a potência em vez da corrente.

### Agora é com você

```pratica
tipo: criar
id: inspecao
titulo: Crie uma lista de inspeção
pedido: Monte uma lista de itens para conferir em um projeto de cozinha. É treino no papel: não abra nem mexa em instalações.
campo: Proteção contra choque | O que procurar?
campo: Condutores | Seção e cores
campo: Queda de tensão | Que conta fazer?
modelo: Há DR de 30 mA nas tomadas da cozinha.
modelo: Tomadas com pelo menos 2,5 mm². Neutro azul-claro e PE verde-amarelo ou verde.
modelo: A queda em volts ÷ tensão do circuito (127 ou 220 V) × 100 fica em até 4%?
confira: Cada item pode ser respondido com sim ou não
confira: Usei um número da aula
```

### Em dupla

Invente um circuito com a tensão e a queda em volts. O colega calcula a porcentagem e diz se passa de 4%. Façam dois cada um.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
