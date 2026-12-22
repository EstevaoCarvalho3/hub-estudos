**Use a solução mais simples que resolve.** A orientação da Anthropic é [adicionar complexidade só quando melhora o resultado de forma demonstrável](https://www.anthropic.com/engineering/building-effective-agents).

### Cinco padrões para decorar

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
item: Separar mensagens em dúvida, erro ou pedido e mandar cada uma para um lugar | Roteamento | Primeiro classifica, depois escolhe o caminho.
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
