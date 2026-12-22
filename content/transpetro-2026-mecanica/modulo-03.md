É o que explica por que uma chave mais longa solta um parafuso preso.

Cobre o item 6 do edital. Foi o tema mais cobrado em 2023, com 5 questões: alavancas, energia de um carrinho, torque, aceleração angular e equilíbrio de cabos.

### Estática

Um corpo está em equilíbrio quando a soma das forças e a soma dos momentos são zero.

```latex
\sum F_x = 0 \qquad \sum F_y = 0 \qquad \sum M = 0 \qquad M = F \cdot d
```

O braço d é a distância **perpendicular** entre a linha de ação da força e o ponto de giro.

| Alavanca | O que fica no meio | Exemplo | Vantagem |
| --- | --- | --- | --- |
| Interfixa | Apoio | Gangorra, alicate | Depende dos braços |
| Inter-resistente | Carga | Carrinho de mão, quebra-nozes | Sempre reduz a força |
| Interpotente | Força | Pinça, braço humano | Exige força maior que a carga, mas ganha deslocamento |

Na alavanca, F × braço da força = P × braço da carga. Quanto maior o braço da força, menor a força necessária.

<figure class="desenho compacto"><svg viewBox="0 0 340 320" role="img" aria-label="Três alavancas. Interfixa: o apoio fica entre a carga e a força. Inter-resistente: a carga fica entre o apoio e a força. Interpotente: a força fica entre o apoio e a carga.">
<g fill="currentColor" font-size="14">
<text x="12" y="18" font-weight="700">Interfixa</text>
<text x="328" y="18" font-size="13" text-anchor="end">apoio no meio</text>
<line x1="40" y1="76" x2="300" y2="76" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
<path d="M150 78l-13 22h26Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill-opacity=".25"/>
<circle cx="150" cy="76" r="5" fill="currentColor" stroke="none" stroke-width="0" />
<rect x="46" y="45" width="28" height="28" fill="#1f63c4" opacity="0.4"/><rect x="46" y="45" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="60" y="64" text-anchor="middle" font-weight="700">P</text>
<line x1="285" y1="40" x2="285" y2="61" stroke="#e8590c" stroke-width="3.5" /><path d="M285 72L278.9 61L291.1 61Z" fill="#e8590c"/>
<text x="295" y="54" font-weight="700">F</text>
<text x="12" y="124" font-weight="700">Inter-resistente</text>
<text x="328" y="124" font-size="13" text-anchor="end">carga no meio</text>
<line x1="40" y1="182" x2="300" y2="182" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
<path d="M50 184l-13 22h26Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill-opacity=".25"/>
<circle cx="50" cy="182" r="5" fill="currentColor" stroke="none" stroke-width="0" />
<rect x="116" y="151" width="28" height="28" fill="#1f63c4" opacity="0.4"/><rect x="116" y="151" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="130" y="170" text-anchor="middle" font-weight="700">P</text>
<line x1="285" y1="214" x2="285" y2="197" stroke="#e8590c" stroke-width="3.5" /><path d="M285 186L291.1 197L278.9 197Z" fill="#e8590c"/>
<text x="295" y="208" font-weight="700">F</text>
<text x="12" y="230" font-weight="700">Interpotente</text>
<text x="328" y="230" font-size="13" text-anchor="end">força no meio</text>
<line x1="40" y1="288" x2="300" y2="288" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
<path d="M50 290l-13 22h26Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill-opacity=".25"/>
<circle cx="50" cy="288" r="5" fill="currentColor" stroke="none" stroke-width="0" />
<rect x="271" y="257" width="28" height="28" fill="#1f63c4" opacity="0.4"/><rect x="271" y="257" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="285" y="276" text-anchor="middle" font-weight="700">P</text>
<line x1="130" y1="320" x2="130" y2="303" stroke="#e8590c" stroke-width="3.5" /><path d="M130 292L136.1 303L124 303Z" fill="#e8590c"/>
<text x="140" y="314" font-weight="700">F</text>
</g></svg><figcaption>Olhe o que está no meio: apoio, carga ou força.</figcaption></figure>

Aqui, **P** é o peso da carga. Exemplo: carga de 480 N a 0,2 m do apoio e força a 0,8 m do apoio.

1. Lado da carga: 480 × 0,2 = 96 N·m.
2. Lado da força: F × 0,8 = 96.
3. F = 96 ÷ 0,8 = 120 N.

Quando cada polia móvel fica presa ao cabo da anterior, cada uma divide a força por 2: com n polias móveis, F = P/2ⁿ. Se as n polias móveis ficam no mesmo bloco, F = P/(2n).

```pratica
tipo: conta
id: polias
unidade: N
titulo: Três polias, dois jeitos
var: p = 240..960 passo 240
pedido: Você quer erguer {p} N com três polias móveis. Compare os dois jeitos de montar, sem atrito.
dica: Uma presa ao cabo da outra: P ÷ 2³, e 2³ = 8. Todas no mesmo bloco: P ÷ (2 × 3).
pergunta: Cada polia presa ao cabo da anterior | p/8 | {p} ÷ 8 = {p/8} N
pergunta: As três no mesmo bloco | p/6 | {p} ÷ 6 = {p/6} N
```

```questao
Uma barra apoiada no meio tem uma carga de 600 N a 0,5 m do apoio. A força para equilibrá-la, aplicada do outro lado a 1,5 m do apoio, é de
A) 900 N
B) 400 N
*C) 200 N
D) 300 N
E) 1.800 N
> F × 1,5 = 600 × 0,5, então F = 300 / 1,5 = 200 N.
```

```pratica
tipo: classificar
id: tipos
titulo: Que alavanca é esta?
pedido: Veja o que fica no meio.
grupos: Interfixa | Inter-resistente | Interpotente
item: Gangorra | Interfixa | O apoio fica no meio.
item: Carrinho de mão | Inter-resistente | A carga fica no meio.
item: Pinça | Interpotente | A força fica no meio.
item: Quebra-nozes | Inter-resistente | A noz, que é a carga, fica no meio.
```

### Cinemática

```latex
v = v_0 + a\,t \qquad s = s_0 + v_0 t + \frac{a t^2}{2} \qquad v^2 = v_0^2 + 2\,a\,\Delta s
```

No movimento circular:

```latex
\omega = \frac{2\pi n}{60} \qquad v = \omega\, r \qquad a_t = \alpha\, r \qquad a_c = \frac{v^2}{r} = \omega^2 r
```

**v** é a velocidade, **a** a aceleração, **t** o tempo e **s** a posição. O zero indica o começo. No giro, **n** é a rotação em rpm, **ω** a velocidade angular em rad/s, **α** a aceleração angular e **r** o raio. **a_t** é a aceleração ao longo da curva e a_c, a que aponta para o centro.

Exemplo: um carro acelera a 0,5 m/s² e a roda tem raio de 0,25 m. A aceleração angular da roda é α = a/r = 0,5/0,25 = 2 rad/s². Atenção: a prova pode dar o **diâmetro**; divida por 2 antes.

```pratica
tipo: criar
id: inventar-movimento
titulo: Invente um movimento
pedido: Escolha a velocidade inicial, a aceleração e o tempo. Calcule a velocidade final.
campo: Minha conta | Com unidades
modelo: Uma moto a 5 m/s acelera a 2 m/s² por 4 s: 5 + 2 × 4 = 13 m/s.
confira: Escrevi as unidades
confira: A aceleração multiplica o tempo
```

### Dinâmica, trabalho e energia

```latex
F = m\,a \qquad P = m\,g \qquad F_{at} = \mu N \qquad W = F\,d\cos\theta
```

```latex
E_c = \frac{m v^2}{2} \qquad E_p = m\,g\,h \qquad \text{Potência} = \frac{W}{t} = F\,v = T\,\omega
```

**m** é a massa, **g** a gravidade e **h** a altura. **μ** é o coeficiente de atrito e **N**, a força que aperta as superfícies. **W** é o trabalho, **d** a distância e **θ** o ângulo entre a força e o movimento. **T** é o torque: força vezes braço, em N·m.

O trabalho da força resultante é igual à variação da energia cinética. Exemplo: um carrinho de 100 kg parte do repouso puxado por 50 N, sem atrito, por 4 m. W = 50 × 4 = 200 J = 100 × v²/2, então v = 2 m/s = 7,2 km/h. Para passar de m/s para km/h, multiplique por 3,6.

Exemplo de motor: torque de 20 N·m a 600 rpm, com π = 3.

1. Voltas por segundo: 600 ÷ 60 = 10.
2. ω = 2 × 3 × 10 = 60 rad/s.
3. Potência: 20 × 60 = 1.200 W.

```questao
Um motor entrega torque de 100 N·m a 300 rpm. Usando π = 3, a potência é de
A) 300 W
*B) 3 kW
C) 30 kW
D) 1,5 kW
E) 900 W
> ω = 2π × 300/60 = 10π = 30 rad/s. P = T × ω = 100 × 30 = 3.000 W.
```

### Torque

Torque é força vezes braço: T = F · r. Uma chave de 0,4 m com força de 50 N na ponta aplica 20 N·m. Com um tubo que dobra o braço, a mesma força aplica o dobro do torque, e é por isso que torquímetro não pode ser estendido.

```pratica
tipo: conta
id: alavanca
unidade: N
titulo: Alavanca e torque
var: k = 2..5
var: f = 100..400 passo 50
pedido: Uma alavanca tem braço da força {k} vezes maior que o da carga. A carga é de {k*f} N. Depois, uma chave de 0,4 m recebe {f} N na ponta.
dica: Força × braço da força = carga × braço da carga. Torque é força × braço.
pergunta: Força na alavanca | f | {k*f} ÷ {k} = {f} N
pergunta: Torque na chave | f*0.4 | {f} × 0,4 = {f*0.4} N·m | N·m
```

### Armadilhas de prova

- O peso é uma força: 200 kg pesam cerca de 2.000 N com g = 10 m/s².
- Em cabos inclinados, decomponha as trações em x e y antes de somar.
- Rotação em rpm, raio em metros e velocidade em m/s: confira as unidades antes da conta.
- Na alavanca interpotente a força aplicada é sempre **maior** que a carga.

### Agora é com você

```pratica
tipo: criar
id: casa
titulo: Ache a física na sua casa
pedido: Encontre uma alavanca em casa e explique com números aproximados.
campo: O objeto e o tipo | O que fica no meio?
campo: Os braços | Distâncias aproximadas
campo: Quanto ela ajuda | Faça a conta
modelo: Abridor de garrafa em que a tampa fica entre o apoio e a mão: inter-resistente.
modelo: Do apoio à carga, 2 cm. Do apoio à mão, 10 cm.
modelo: 10 ÷ 2 = 5. A mão faz cerca de um quinto da força.
confira: Medi os braços a partir do apoio
confira: O número combina com o tipo de alavanca
```

### Em dupla

Deixe uma porta meio aberta. O colega diz onde vai ser mais fácil empurrar: perto da maçaneta ou no meio. Depois, empurre de leve nos dois pontos, com a mão aberta. Expliquem com a palavra torque. Ninguém põe a mão perto da dobradiça nem do batente.

Está sozinho? Escreva o seu palpite, empurre nos dois pontos e explique em voz alta.
