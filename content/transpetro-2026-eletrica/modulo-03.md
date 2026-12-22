É a energia que chega às fábricas e move quase todo motor grande.

Este módulo cobre o item 4 do edital e valeu 2 questões em 2023. As outras provas trazem trifásico em quase toda edição, então vale estudar com folga.

### Estrela e triângulo

Linha é o que se mede nos fios da rede: **VL** é a tensão entre dois fios de fase e **IL**, a corrente em um fio. Fase é o que cada ramo da carga recebe: tensão Vf e corrente If.

| Ligação | Tensões | Correntes |
| --- | --- | --- |
| Estrela (Y) | VL = √3·Vf | IL = If |
| Triângulo (Δ) | VL = Vf | IL = √3·If |

```latex
P_{3\varphi} = \sqrt{3}\, V_L I_L \cos\varphi \qquad S_{3\varphi} = \sqrt{3}\, V_L I_L \qquad Z_Y = \frac{Z_\Delta}{3}
```

**P** é a potência ativa e **S**, a aparente. A última fórmula troca uma carga em triângulo (ZΔ) por uma equivalente em estrela (ZY).

Exemplo: motor em 380 V, com 20 A de linha e fator de potência 0,85.

1. P = 1,73 × 380 × 20 × 0,85 ≈ 11.180 W.
2. Divida por 1.000: cerca de 11,2 kW.

No Brasil, as redes de baixa tensão mais comuns são 220/127 V e 380/220 V. O primeiro número é a tensão de linha; o segundo, a de fase.

```questao
Em uma ligação estrela equilibrada com tensão de linha de 380 V, a tensão de fase é de cerca de
A) 380 V
B) 127 V
*C) 220 V
D) 660 V
> Na estrela, Vfase = Vlinha/√3 = 380/1,732 ≈ 220 V.
```

### Exemplo com duas cargas

Rede com VL = 100√3 V alimenta uma carga em Δ com j10 Ω por ramo e outra em Y com j5 Ω por ramo.

1. Em Δ, cada ramo recebe 100√3 V. If = 100√3/10 = 10√3 A e IL = √3 × 10√3 = 30 A.
2. Em Y, cada ramo recebe 100 V. IL = 100/5 = 20 A.
3. As duas cargas são puramente indutivas, então as correntes estão em fase e somam: 50 A.

Se as cargas tivessem ângulos diferentes, seria preciso somar fasores.

```pratica
tipo: conta
id: potencia-3f
unidade: kW
titulo: Potência trifásica
var: i = 10..50 passo 10
pedido: Um motor trifásico recebe 380 V de linha e {i} A de linha, com fator de potência 0,80. Use √3 = 1,73.
dica: P = √3 × VL × IL × FP. Divida por 1.000 para ter kW.
pergunta: Potência ativa | 1.73*380*i*0.8/1000 | 1,73 × 380 × {i} × 0,80 ÷ 1.000 = {1.73*380*i*0.8/1000} kW
```

```pratica
tipo: criar
id: inventar-carga
titulo: Invente uma carga trifásica
pedido: A rede é de 380 V. Escolha uma corrente de linha e um fator de potência e calcule a potência ativa. Use √3 ≈ 1,73.
campo: Minha conta | Corrente, fator de potência e P
modelo: 10 A e fator de potência 0,8: P = 1,73 × 380 × 10 × 0,8 ≈ 5.259 W.
confira: Usei a tensão e a corrente de linha
confira: O fator de potência ficou entre 0 e 1
```

### Relações que caem como pegadinha

- Duas cargas, uma em Δ e outra em Y, puxando a mesma corrente de linha: a corrente de fase do Δ é IL/√3 e a do Y é IL. A razão Δ/Y é √3/3.
- Em carga equilibrada em Y, a corrente de neutro é zero.
- A mesma carga ligada em Δ consome 3 vezes a potência que consumiria em Y na mesma rede.


```pratica
tipo: classificar
id: ligacao
titulo: Estrela ou triângulo?
pedido: Escolha a ligação de cada frase.
grupos: Estrela | Triângulo
item: A corrente de linha é igual à de fase | Estrela | A corrente da linha passa direto pelo ramo.
item: A tensão de linha é igual à de fase | Triângulo | Cada ramo fica entre duas linhas.
item: A corrente de linha é √3 vezes a de fase | Triângulo | No nó, duas correntes de fase se combinam.
item: Com linha de 380 V, cada ramo recebe 220 V | Estrela | 380 ÷ √3 ≈ 220.
```

### Sequência de fases

A sequência ABC ou ACB define o sentido de giro de motores trifásicos. Trocar duas fases quaisquer inverte o sentido. O sequencímetro confirma a sequência antes de ligar um motor.

```questao
Em uma carga ligada em triângulo equilibrado, a corrente de linha é
*A) √3 vezes a corrente de fase
B) igual à corrente de fase
C) a corrente de fase dividida por √3
D) 3 vezes a corrente de fase
> No triângulo a tensão de linha é igual à de fase, e a corrente de linha é √3 vezes a de fase. Na estrela acontece o contrário.
```

### Armadilhas de prova

- Usar a tensão de linha no ramo de uma carga em Y.
- Esquecer o √3 na corrente de linha do triângulo.
- Somar módulos de correntes com ângulos diferentes.

### Agora é com você

```pratica
tipo: criar
id: explicar
titulo: Explique quando usar o √3
pedido: Ensine a um amigo quando usar √3 na tensão e quando usar na corrente.
campo: Na estrela | O que muda e o que fica igual?
campo: No triângulo | O que muda e o que fica igual?
campo: Meu truque para lembrar | Uma frase ou desenho em palavras
modelo: A corrente é a mesma. A tensão de linha é √3 vezes a de fase.
modelo: A tensão é a mesma. A corrente de linha é √3 vezes a de fase.
modelo: Estrela tem um ponto no meio, que divide a tensão. Triângulo tem cantos, que juntam corrente.
confira: Escrevi sem olhar a tabela
confira: O truque ajuda a não trocar os dois
```

### Em dupla

Desenhe uma carga trifásica sem dizer o nome. Na estrela, os três ramos se juntam em um ponto. No triângulo, os três ramos fecham uma volta. O colega diz qual é e onde entra o √3: na tensão ou na corrente.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
