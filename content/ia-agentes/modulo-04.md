**Use a solução mais simples que resolve.** A orientação da Anthropic é [adicionar complexidade só quando melhora o resultado de forma demonstrável](https://www.anthropic.com/engineering/building-effective-agents).

### Cinco padrões para decorar

<figure class="desenho compacto"><svg viewBox="0 0 340 318" role="img" aria-label="Três caminhos. No encadeamento, três etapas em fila. No roteamento, a carta segue só um de três caminhos. Na paralelização, três caminhos são percorridos ao mesmo tempo e se juntam.">
<g fill="currentColor" font-size="14">
<text x="14" y="22" font-weight="700">Encadeamento</text>
<rect x="14" y="46" width="28" height="20" rx="2" fill="#1f63c4" opacity=".35"/><path d="M14 46h28v20h-28zL28 59L42 46" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M50 56H93M127 56H163M197 56H233M267 56H316" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M311 49L318 56L311 63" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="110" cy="56" r="15" fill="none" stroke="#e8590c" stroke-width="3"/>
<circle cx="180" cy="56" r="15" fill="none" stroke="#e8590c" stroke-width="3"/>
<circle cx="250" cy="56" r="15" fill="none" stroke="#e8590c" stroke-width="3"/>
<text x="14" y="116" font-weight="700">Roteamento</text>
<rect x="14" y="150" width="28" height="20" rx="2" fill="#1f63c4" opacity=".35"/><path d="M14 150h28v20h-28zL28 163L42 150" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M130 160C160 160 150 136 184 136H232M130 160C160 160 150 184 184 184H232" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 6"/>
<path d="M50 160H232" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M229 153L236 160L229 167" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<text x="246" y="141">dúvida</text>
<text x="246" y="165" font-weight="700">erro</text>
<text x="246" y="189">pedido</text>
<text x="14" y="226" font-weight="700">Paralelização</text>
<rect x="14" y="262" width="28" height="20" rx="2" fill="#1f63c4" opacity=".35"/><path d="M14 262h28v20h-28zL28 275L42 262" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M50 272H92M92 272C122 272 112 246 142 246H208C238 246 228 272 258 272M92 272H258M92 272C122 272 112 298 142 298H208C238 298 228 272 258 272H310" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M311 265L318 272L311 279" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<text x="110" y="61" text-anchor="middle">1</text>
<text x="180" y="61" text-anchor="middle">2</text>
<text x="250" y="61" text-anchor="middle">3</text>
</g></svg><figcaption>Três dos cinco: em fila, por um caminho só, todos juntos.</figcaption></figure>

| Padrão | Como funciona | Exemplo no seu trabalho |
| --- | --- | --- |
| Encadeamento | A saída de um passo alimenta o próximo | Card → diagnóstico → rascunho de resposta |
| Roteamento | Classifica e envia para o caminho certo | Chamado de dados, bug ou melhoria |
| Paralelização | Várias partes ao mesmo tempo | Revisar três partes de um site ao mesmo tempo |
| Orquestrador e trabalhadores | Um coordenador divide tarefas imprevisíveis | Mudança que cruza três repositórios |
| Avaliador e otimizador | Um cria e outro avalia em ciclo | Ajustar uma skill com casos de teste |

```pratica
tipo: classificar
id: padroes
titulo: Que padrão é este?
pedido: Escolha o padrão de cada situação.
grupos: Encadeamento | Roteamento | Paralelização | Avaliador
item: Ler cada currículo e mandar para a área certa: vendas, finanças ou suporte | Roteamento | Primeiro classifica, depois escolhe o caminho.
item: Resumir um texto e usar o resumo para escrever um e-mail | Encadeamento | A saída de um passo alimenta o próximo.
item: Revisar três capítulos independentes ao mesmo tempo | Paralelização | As partes não dependem uma da outra.
item: Um escreve, outro dá nota e o texto volta até passar | Avaliador | Um cria, outro avalia, em ciclo.
```

```pratica
tipo: criar
id: meu-roteamento
titulo: Invente um roteamento
pedido: Pense nas mensagens que você recebe. Separe em três tipos e diga para onde vai cada um.
campo: Os três caminhos | Tipo: o que acontece
modelo: Dúvida: respondo na hora. Convite: vai para a agenda. Propaganda: arquivo sem ler.
confira: Cada mensagem cabe em um tipo só
confira: Cada tipo tem um destino
```

### Agente, subagente, sessão ou nuvem

| Situação | Use |
| --- | --- |
| Passos dependem uns dos outros | Mesma sessão |
| Leitura longa que polui o contexto | Subagente |
| Tarefa independente com entrega própria | Nova sessão em worktree |
| Precisa continuar sem sua máquina | Sessão na nuvem ou Devin |
| Repete em horário fixo | Tarefa agendada |
| Muitos itens iguais | [Workflow dinâmico](https://code.claude.com/docs/en/workflows.md) ou várias sessões Devin |

```questao
A orientação da Anthropic para montar workflows de agentes é
A) dividir a tarefa entre vários agentes e juntar as respostas no fim
B) colocar um agente coordenador antes de definir os passos
C) montar o fluxo completo e cortar etapas quando o custo subir
*D) começar pelo mais simples e só crescer quando o ganho for medido
> Mais agentes e mais passos custam mais e erram de formas novas. Só vale quando o ganho é medido.
```

```questao
Para planejar uma viagem, um agente pesquisa hotéis, outro pesquisa passagens e outro, passeios. No fim, um passo junta tudo em um roteiro. Que combinação é esta?
A) Roteamento e depois avaliador
B) Avaliador e depois paralelização
*C) Paralelização e depois encadeamento
D) Só roteamento, porque são três assuntos
> As três buscas não dependem uma da outra, então correm em paralelo. O roteiro usa a saída delas, o que é encadeamento.
```

### Por que menos passos

Cada passo pode errar, e a chance de tudo dar certo diminui a cada passo. Exemplo: com 50% de acerto em cada passo, dois passos seguidos dão certo em 0,5 × 0,5 = 0,25, ou 25% das vezes.

```pratica
tipo: conta
id: passos-seguidos
titulo: A corrente e os elos
var: p = 70..90 passo 10
pedido: Cada passo de um fluxo acerta {p}% das vezes. Um passo não conserta o erro do outro.
dica: Comece com a porcentagem do 1º passo. Multiplique por ela, em decimal, uma vez para cada passo seguinte.
pergunta: Chance de 2 passos darem certo | p*p/100 | {p} × {p/100} = {p*p/100}% | %
pergunta: Chance de 3 passos darem certo | p*p*p/10000 | {p*p/100} × {p/100} = {p*p*p/10000}% | %
```

Uma conferência no meio do caminho muda essa conta: ela pode achar o erro antes de seguir.

### Limites que evitam desperdício

- Não paralelize partes que tocam os mesmos arquivos.
- [Subagente não é mais inteligente](https://code.claude.com/docs/en/best-practices.md): ele traz paralelismo ou olhar independente, ao custo de tokens.
- [Equipes de agentes são caras](https://code.claude.com/docs/en/costs.md): cerca de 7 vezes mais tokens em modo Plan.
- Prefira poucas passagens de bastão. Um levantamento cita [falhas frequentes acima de quatro passagens (handoffs)](https://marmelab.com/blog/2026/09/24/the-state-of-ai-harness-engineering-2026.html), mas essa é uma fonte secundária.

```pratica
tipo: criar
id: fluxo
titulo: Desenhe o seu fluxo
pedido: Pense numa tarefa que você repete toda semana e descreva o fluxo mais simples que resolve.
campo: A tarefa | O que se repete?
campo: Os passos | No máximo quatro
campo: Onde uma pessoa confere | Em qual passo e por quê?
campo: O que não vou automatizar | E o motivo
modelo: Transformar anotações de reunião em tarefas.
modelo: 1. Juntar as anotações. 2. A IA separa decisões e tarefas. 3. Eu confiro. 4. As tarefas vão para o quadro.
modelo: No passo 3, antes de as tarefas chegarem a outras pessoas.
modelo: Definir prazo e responsável, porque isso é combinado entre pessoas.
confira: Nenhum passo existe só porque parece moderno
confira: Uma pessoa confere antes de algo sair do meu controle
```

### Em dupla

Descreva uma tarefa sua em uma frase. O colega diz qual dos cinco padrões usaria e por quê. Depois, troquem. Vale responder "nenhum, basta um pedido só".

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
