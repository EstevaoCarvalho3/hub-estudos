Aqui você aprende o que desliga a energia antes de o fio pegar fogo e como ligar um motor grande sem derrubar a rede.

Este módulo cobre os itens 1, 5.6 e 5.7 do edital. Em 2023 caiu 1 questão direta, de partida estrela-triângulo, mas o tema aparece em todas as provas antigas.

### Dispositivos de proteção de baixa tensão

**In** é a corrente nominal, a que o aparelho suporta em uso normal. Curva C, de 5 a 10 In, quer dizer que o disjuntor desarma na hora quando a corrente chega a uma faixa de 5 a 10 vezes a nominal.

| Dispositivo | Protege contra | Observação |
| --- | --- | --- |
| Fusível | Curto-circuito e sobrecarga | Tipo gG uso geral; aM para motores |
| Disjuntor termomagnético | Sobrecarga (térmico) e curto (magnético) | Curva B: 3 a 5 In; C: 5 a 10 In; D: 10 a 20 In |
| Relé térmico | Sobrecarga de motor | Ajustado pela corrente nominal; atua com contator |
| DR | Fuga à terra e choque | 30 mA para proteção de pessoas |
| DPS | Surtos de tensão | Desvia o surto para a terra |

Coordenação pela NBR 5410: Ib ≤ In ≤ Iz e I2 ≤ 1,45·Iz. Ib é a corrente de projeto, In a do disjuntor, Iz a capacidade do condutor e I2 a corrente de atuação garantida.

```questao
O dispositivo DR (diferencial residual) protege principalmente contra
A) aquecimento dos cabos por excesso de carga ligada
B) curto-circuito entre duas fases da instalação
*C) choque elétrico por fuga de corrente para a terra
D) queda de tensão quando um motor grande parte
> O DR compara a corrente que vai com a que volta. A diferença indica fuga para a terra, muitas vezes por uma pessoa.
```

```pratica
tipo: classificar
id: protecao
titulo: Quem protege?
pedido: Escolha o dispositivo principal para cada situação.
grupos: Disjuntor | DR | DPS | Relé térmico
item: Uma pessoa toca em uma parte energizada e há fuga para a terra | DR | Ele percebe a corrente que não voltou.
item: Um raio causa um surto na rede | DPS | Ele desvia o surto para a terra.
item: Um motor trabalha um pouco acima da corrente nominal por muito tempo | Relé térmico | É ajustado para o motor.
item: Dois fios se encostam e causam um curto na tomada | Disjuntor | A parte magnética atua rápido.
```

```pratica
tipo: criar
id: quem-protege-quem
titulo: Quem protege a pessoa e quem protege o fio?
pedido: Uma lavanderia tem tomadas perto da água. Escolha os dois dispositivos e diga por quê.
campo: Protege a pessoa | Dispositivo e motivo
campo: Protege o fio | Dispositivo e motivo
modelo: DR de 30 mA: ele percebe a corrente que foge para a terra e desliga.
modelo: Disjuntor termomagnético: ele desliga na sobrecarga e no curto-circuito.
confira: Não usei o mesmo dispositivo para os dois papéis
```

### Partida de motores

| Método | Tensão no motor | Corrente e torque de partida | Requisito |
| --- | --- | --- | --- |
| Direta | 100% | Corrente de 6 a 8 In | Motor pequeno ou rede forte |
| Estrela-triângulo | 1/√3 | Ambos caem a 1/3 | 6 terminais; motor em Δ na tensão da rede |
| Compensadora (autotransformador) | Tap k (50, 65 ou 80%) | Caem a k² | Partida com carga moderada |
| Soft-starter | Rampa por tiristores | Ajustáveis | Reduz golpes mecânicos |
| Inversor de frequência | Controle V/f | Partida suave e controle de velocidade | Gera harmônicos |

Na estrela-triângulo, o motor parte em estrela, com menos tensão em cada bobina. Já girando, ele passa para triângulo.

Exemplo: motor com In = 20 A e corrente de partida de 7,5 In. Em partida direta, a corrente é 150 A. Em estrela-triângulo, cai para 50 A.

```questao
Na partida estrela-triângulo, a corrente de partida fica reduzida a cerca de
A) metade da partida direta
*B) um terço da partida direta
C) √3 vezes a partida direta
D) um quarto da partida direta
> Em estrela cada bobina recebe Vlinha/√3, e a corrente de linha cai para 1/3. O conjugado de partida também cai para 1/3.
```

```pratica
tipo: conta
id: partida
unidade: A
titulo: Corrente de partida
var: n = 12..30 passo 6
var: k = 6..8
pedido: Um motor tem corrente nominal de {n} A e parte com {k} vezes esse valor.
dica: Em estrela-triângulo, a corrente de partida cai para um terço.
pergunta: Partida direta | n*k | {n} × {k} = {n*k} A
pergunta: Partida estrela-triângulo | n*k/3 | {n*k} ÷ 3 = {n*k/3} A
```

### Comando e simbologia

O diagrama de força mostra o caminho da energia até o motor. O diagrama de comando mostra a lógica de bobinas, contatos e botoeiras. O unifilar representa o circuito com um traço por circuito; o trifilar mostra cada condutor.

| Letra (IEC) | Componente |
| --- | --- |
| K | Contator ou relé |
| F | Fusível ou relé térmico |
| Q | Disjuntor ou seccionadora |
| S | Botoeira ou chave |
| M | Motor |
| H | Sinaleiro |

**Contator** é uma chave acionada por uma bobina. Contato **NA** é aberto em repouso. Contato **NF** é fechado em repouso.

Partida direta com selo, passo a passo:

<figure class="desenho compacto"><svg viewBox="0 0 340 182" role="img" aria-label="Circuito de comando com o motor ligado e o botão LIGA solto. A corrente sai da fase, passa pelo botão DESLIGA fechado, desvia pelo contato de selo K1 fechado, que está em paralelo com LIGA, atravessa a bobina K1 e volta pelo neutro.">
<g fill="currentColor" font-size="14">
<g transform="translate(0 -22)">
<path d="M120 90H152M188 90H220" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M12 90H52M88 90H120V155H152M188 155H220V90H242M292 90H328" fill="none" stroke="#e8590c" stroke-width="4" stroke-linejoin="round"/>
<path d="M46 95H94" fill="none" stroke="#e8590c" stroke-width="4" stroke-linejoin="round"/>
<path d="M146 150H194" fill="none" stroke="#e8590c" stroke-width="4" stroke-linejoin="round"/>
<path d="M70 95V68M58 68H82" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<path d="M146 76H194M170 76V60M158 60H182" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
<circle cx="52" cy="90" r="4" fill="currentColor"/>
<circle cx="88" cy="90" r="4" fill="currentColor"/>
<circle cx="152" cy="90" r="4" fill="currentColor"/><circle cx="152" cy="155" r="4" fill="currentColor"/>
<circle cx="188" cy="90" r="4" fill="currentColor"/><circle cx="188" cy="155" r="4" fill="currentColor"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(120 126) rotate(90)" fill="#e8590c"/>
<path d="M-7 -7L7 0L-7 7Z" transform="translate(220 120) rotate(270)" fill="#e8590c"/>
<rect x="242" y="74" width="50" height="32" fill="#1f63c4" fill-opacity=".3" stroke="currentColor" stroke-width="2.5"/>
<text x="267" y="95" text-anchor="middle" font-weight="700">K1</text>
<text x="267" y="64" text-anchor="middle">bobina</text>
<text x="70" y="46" text-anchor="middle">DESLIGA</text>
<text x="170" y="46" text-anchor="middle">LIGA (solto)</text>
<text x="170" y="182" text-anchor="middle" font-weight="700">contato K1 = selo</text>
<text x="12" y="114">fase</text>
<text x="328" y="126" text-anchor="end">neutro</text>
</g>
</g></svg><figcaption>Soltou o LIGA? A corrente continua pelo selo.</figcaption></figure>

1. Alguém aperta LIGA. A bobina do contator K1 recebe energia, e o motor gira.
2. Um contato NA de K1 se fecha, em paralelo com o botão LIGA. É o **selo**.
3. O botão é solto. A energia continua passando pelo selo.
4. Alguém aperta DESLIGA, um contato NF em série. O caminho se abre, e o motor para.

Reversão de sentido: dois contatores trocam duas fases. Use intertravamento elétrico (contato NF de cada contator em série com a bobina do outro) e, de preferência, mecânico.

### Armadilhas de prova

- Dizer que a estrela-triângulo reduz a corrente pela metade; ela reduz a um terço.
- Usar estrela-triângulo em motor que só tem 3 terminais.
- Confundir relé térmico, que protege o motor, com disjuntor, que protege o circuito.

### Agora é com você

```pratica
tipo: criar
id: reversao
titulo: Escreva uma reversão segura
pedido: Descreva como inverter o giro de um motor trifásico sem causar um curto. É treino no papel: não abra nem mexa em painel. Na vida real, só profissional autorizado faz esse teste.
campo: O que troca | Como o sentido muda?
campo: O que impede o acidente | Elétrico e mecânico
campo: Como eu testaria | Um teste e o resultado
modelo: Dois contatores. O segundo troca duas fases.
modelo: O contato NF de um fica em série com a bobina do outro, mais uma trava mecânica.
modelo: Com o circuito de força desligado e só o comando energizado, ligo K1 e aperto o botão de K2. K2 não pode ligar.
confira: Expliquei o intertravamento
confira: O teste mostra que os dois não ligam juntos
```

### Em dupla

Diga um perigo, como choque, sobrecarga ou curto. O colega escolhe a proteção e explica por quê. Só no papel: ninguém abre quadro nem painel.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
