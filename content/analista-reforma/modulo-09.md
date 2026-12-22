**Quando escrever código fica barato, o difícil passa a ser especificar e verificar.** É o trabalho das duas pontas, o do analista.

<figure class="desenho"><svg viewBox="0 0 620 330" role="img" aria-label="Datas aproximadas de quando cada forma de trabalho ficou comum." font-family="Outfit,Inter,sans-serif">
<g fill="currentColor" font-size="13">
<path d="M20 300 H120 V250 H230 V200 H340 V150 H450 V100 H600" fill="none" stroke="currentColor" stroke-width="3"/>
<g font-weight="700" font-size="15"><text x="30" y="290">2021–22</text><text x="130" y="240">2023</text><text x="240" y="190">2024</text><text x="350" y="140">2025</text><text x="460" y="90">2026</text></g>
<text x="30" y="270" font-size="12">completa a linha</text>
<text x="130" y="222" font-size="12">chat escreve</text><text x="130" y="236" font-size="12" dy="0"></text>
<text x="240" y="172" font-size="12">agente no editor</text><text x="240" y="195" font-size="12" dy="22">+ MCP</text>
<text x="350" y="122" font-size="12">agente entrega</text><text x="350" y="169" font-size="12">+ spec-driven</text>
<rect x="455" y="20" width="155" height="56" rx="8" fill="#ff7a1a"/><text x="532" y="44" text-anchor="middle" fill="#10223a" font-weight="700">equipes de agentes</text><text x="532" y="62" text-anchor="middle" fill="#10223a" font-size="12">por horas ou dias</text>
<g opacity=".6" font-size="12"><text x="30" y="318">humano digita</text><text x="600" y="318" text-anchor="end" font-weight="700">humano especifica e verifica</text></g>
<line x1="120" y1="314" x2="418" y2="314" stroke="currentColor" stroke-dasharray="4 4" opacity=".5"/>
</g>
</svg><figcaption>Datas aproximadas de quando cada forma de trabalho ficou comum.</figcaption></figure>

### Três sinais

- **De um assistente para vários agentes.** Em pesquisa da JetBrains de 2026, 90% dos profissionais disseram usar agentes de código pelo menos toda semana.
- **A IA amplifica o que já existe.** É a conclusão do relatório DORA 2025, do Google, sobre equipes de software: ela aumenta as forças e também as fraquezas. Processo confuso com IA vira confusão mais rápida.
- **O texto do pedido ganha valor.** Já há ferramentas que começam pela especificação, o texto do que se quer, e só depois chegam ao código. Esse jeito de trabalhar se chama **spec-driven**.

JetBrains e Google vendem ferramentas da área. Leia os números como sinal, não como prova.

```questao
A Loja Aurora publica sem revisar e resolve usar IA para escrever mais rápido. O que deve acontecer?
A) A IA corrige o processo aos poucos
*B) Os erros chegam mais rápido ao cliente
C) A revisão deixa de ser necessária
> A IA amplifica o que já existe. Sem revisão, ela acelera também os erros.
```

```pratica
tipo: criar
id: amplificar
titulo: O que a IA aumentaria em você?
pedido: Pense em um hábito seu de trabalho ou de estudo. Se a IA deixasse isso dez vezes mais rápido, o resultado melhoraria ou pioraria?
campo: Meu hábito e o que mudaria | Seja sincero
modelo: Respondo mensagens sem reler. Com a IA, eu responderia mais gente, com mais erros. Primeiro preciso criar o hábito de conferir.
confira: Citei um hábito de verdade
confira: Disse o que preciso arrumar antes de acelerar
```

### Quatro jeitos de organizar o trabalho

<figure class="desenho"><svg viewBox="0 0 620 380" role="img" aria-label="Os quatro se combinam: uma empresa pode usar todos ao mesmo tempo." font-family="Outfit,Inter,sans-serif">
<g fill="currentColor" font-size="13">
<rect x="10" y="10" width="295" height="175" rx="12" opacity=".1"/><rect x="315" y="10" width="295" height="175" rx="12" opacity=".1"/>
<rect x="10" y="195" width="295" height="175" rx="12" opacity=".1"/><rect x="315" y="195" width="295" height="175" rx="12" opacity=".1"/>
<text x="26" y="36" font-weight="700" font-size="15">1 · Orquestração</text>
<circle cx="80" cy="100" r="18" fill="#ff7a1a"/><path d="M62 160 C62 125 98 125 98 160Z" fill="#ff7a1a"/><line x1="96" y1="96" x2="130" y2="76" stroke="currentColor" stroke-width="3"/>
<g opacity=".55"><circle cx="190" cy="70" r="11"/><circle cx="230" cy="100" r="11"/><circle cx="190" cy="130" r="11"/><circle cx="250" cy="150" r="11"/></g>
<text x="26" y="176" font-size="12">um regente distribui e reúne o trabalho</text>
<text x="331" y="36" font-weight="700" font-size="15">2 · Plataforma interna</text>
<rect x="340" y="120" width="250" height="18" rx="9" fill="#ff7a1a"/>
<g opacity=".55"><rect x="350" y="70" width="40" height="34" rx="4"/><rect x="420" y="70" width="40" height="34" rx="4"/><rect x="490" y="70" width="40" height="34" rx="4"/></g>
<g stroke="currentColor" stroke-width="2"><line x1="370" y1="106" x2="370" y2="118"/><line x1="440" y1="106" x2="440" y2="118"/><line x1="510" y1="106" x2="510" y2="118"/></g>
<text x="331" y="176" font-size="12">uma esteira comum para todos entregarem</text>
<text x="26" y="221" font-weight="700" font-size="15">3 · Ownership</text>
<circle cx="90" cy="280" r="18" fill="#ff7a1a"/><path d="M72 340 C72 305 108 305 108 340Z" fill="#ff7a1a"/>
<rect x="140" y="262" width="50" height="32" rx="4" opacity=".5"/><text x="165" y="283" text-anchor="middle" font-size="11">código</text>
<rect x="200" y="262" width="60" height="32" rx="4" opacity=".5"/><text x="230" y="283" text-anchor="middle" font-size="11">produção</text>
<path d="M112 286 H136" stroke="currentColor" stroke-width="2"/><path d="M112 300 C150 330 220 330 230 298" stroke="currentColor" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
<text x="26" y="361" font-size="12">quem constrói, opera e responde</text>
<text x="331" y="221" font-weight="700" font-size="15">4 · Spec-driven</text>
<rect x="345" y="240" width="70" height="90" rx="4" fill="#ff7a1a"/><g stroke="#10223a" stroke-width="2"><line x1="355" y1="258" x2="405" y2="258"/><line x1="355" y1="272" x2="400" y2="272"/><line x1="355" y1="286" x2="405" y2="286"/><line x1="355" y1="300" x2="390" y2="300"/></g>
<g stroke="currentColor" stroke-width="2" fill="none"><path d="M418 260 H460"/><path d="M418 285 H460"/><path d="M418 310 H460"/></g>
<g font-size="12"><text x="466" y="264">plano</text><text x="466" y="289">tarefas</text><text x="466" y="314">código + testes</text></g>
<text x="331" y="361" font-size="12">a especificação manda; o código obedece</text>
</g>
</svg><figcaption>Os quatro se combinam: uma empresa pode usar todos ao mesmo tempo.</figcaption></figure>

| Ideia | Pergunta que responde | Na prática |
| --- | --- | --- |
| Orquestração | Quem faz o quê, e em que ordem? | Um coordenador distribui as tarefas entre os agentes |
| Plataforma interna | Por onde toda entrega passa? | Um caminho único de teste e publicação |
| Ownership (ser dono) | Quem responde quando quebra? | Quem constrói também cuida do que está no ar |
| Spec-driven | O que manda, o texto ou o código? | A especificação vem primeiro e guia o resto |

A frase famosa de ownership é "you build it, you run it" (você constrói, você opera), de Werner Vogels, da Amazon, em 2006.

```questao
"Quem constrói também responde pelo que está no ar" descreve
A) orquestração
B) spec-driven
*C) ownership
> Ser dono é responder pelo resultado até ele funcionar para o cliente, e depois também.
```

```pratica
tipo: classificar
id: ideias
titulo: Que ideia faltou?
pedido: Leia cada problema e escolha a ideia que ajudaria mais.
grupos: Orquestração | Plataforma interna | Ownership | Spec-driven
item: Dois agentes alteraram a mesma tela ao mesmo tempo | Orquestração | Faltou alguém definir quem faz o quê e em que ordem.
item: Cada pessoa publica de um jeito, e uma esqueceu os testes | Plataforma interna | Um caminho único não deixa pular etapa.
item: O sistema caiu no sábado, e ninguém sabia quem cuidava dele | Ownership | Faltou um dono que responda pelo que está no ar.
item: O código mudou, mas ninguém sabe mais qual era a regra | Spec-driven | O texto da regra precisava vir primeiro e continuar atualizado.
```

### Agora é com você

```pratica
tipo: criar
id: meu-processo
titulo: Um combinado para o seu dia a dia
pedido: Pense em algo que você faz com ajuda de IA. Escreva um combinado simples para o resultado sair confiável.
campo: Antes de pedir, eu escrevo | Ex.: a regra e dois exemplos
campo: Depois que a IA entrega, eu confiro | O quê, e com qual prova?
campo: Eu não deixo a IA decidir | Ex.: valores, prazos, o que publicar
modelo: O resultado que espero, um exemplo com números e o que não pode mudar.
modelo: Cada critério com uma imagem ou um teste. Nunca aprovo só porque o texto parece certo.
modelo: Valores, exceções da regra e o momento de publicar.
confira: Consigo usar isso já na próxima tarefa
confira: Minha conferência tem uma prova, não só leitura
```

### Em dupla

Escolham um lugar que vocês conhecem: trabalho, faculdade ou um projeto. Qual das quatro ideias mais faz falta ali? Deem um exemplo de problema que ela teria evitado.
