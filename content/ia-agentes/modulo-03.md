**Agente é um modelo em ciclo com ferramentas, e o harness é tudo em volta que o torna confiável.** A fórmula que se popularizou é [Agente = Modelo + Harness](https://marmelab.com/blog/2026/09/24/the-state-of-ai-harness-engineering-2026.html).


A qualidade depende desse ciclo terminar com uma checagem real. Sem verificação, o agente para quando o trabalho [parece pronto](https://code.claude.com/docs/en/best-practices.md).

### Partes do harness

| Parte | Função | No Claude | No Devin |
| --- | --- | --- | --- |
| Instruções | Contexto permanente | `CLAUDE.md`, rules | `AGENTS.md`, rules |
| Procedimentos | Conhecimento sob demanda | Skills | Skills |
| Memória | Aprendizado entre sessões | Auto memory | Memory e Dreaming |
| Controles | Limitar ações | Permissões, hooks, sandbox | Permissões, hooks, sandbox |
| Isolamento | Separar tarefas | Subagentes, worktrees | Subagentes, sessões, worktrees |
| Ambiente | Rodar e testar | Sua máquina | Sua máquina ou VM |
| Verificação | Provar resultado | Testes, `/code-review`, `/goal` | Testes, Devin Review |

### Comandos para decorar

| Quero | Claude Code | Devin CLI |
| --- | --- | --- |
| Limpar a conversa | `/clear` | `/clear` ou `/new` |
| Resumir o contexto | `/compact` | `/compact` |
| Trocar modelo | `/model` | `/model` |
| Mudar esforço | `/effort` | Depende do modelo escolhido |
| Planejar antes | Modo Plan, `Ctrl+Shift+M` no app | `/plan` |
| Perguntar sem editar | `/btw` para conversa lateral | `/ask` |
| Ver contexto | `/context` | Não encontrei equivalente documentado |
| Ver consumo | `/usage` | **Usage & limits** na web |
| Retomar | `/resume` | `/resume` ou `devin -c` |
| Trabalhar até uma condição | [`/goal`](https://code.claude.com/docs/en/goal.md) | Critério no pedido |
| Revisar | `/code-review` | `/devin review` no PR |
| Mandar para a nuvem | Sessão na nuvem | `/handoff` |
| Rever como você trabalha | `/insights` | Session Insights |

Confira no menu `/` do app, porque nem todo comando do terminal aparece no Desktop. Fontes: [Claude Code](https://code.claude.com/docs/en/costs.md), [app Desktop](https://code.claude.com/docs/en/desktop.md) e [Devin CLI](https://docs.devin.ai/cli/essential-commands.md).

### Três ritmos de autonomia

1. **Acompanhada:** esforço baixo, você revisa cada passo.
2. **Delimitada:** plano aprovado, permissão Auto ou Smart, verificação no fim.
3. **Em segundo plano:** worktree ou nuvem, critério forte e PR como entrega.

```pratica
tipo: classificar
id: harness
titulo: Que parte do harness faltou?
pedido: Escolha a parte que teria evitado cada problema.
grupos: Instruções | Controles | Isolamento | Verificação
item: O agente apagou uma pasta sem perguntar | Controles | Uma permissão ou bloqueio limitaria a ação.
item: Ele disse "pronto", mas o programa nem abria | Verificação | Faltou um teste que provasse o resultado.
item: Duas tarefas mexeram no mesmo arquivo e se atrapalharam | Isolamento | Cada uma precisava da própria cópia.
item: Em toda sessão, ele esquece como rodar o projeto | Instruções | Isso cabe no arquivo de instruções permanente.
```

```pratica
tipo: criar
id: plano
titulo: Um plano antes de executar
pedido: Escolha uma tarefa pequena e escreva o que você aprovaria antes de um agente começar.
campo: O que vai mudar | Um resultado só
campo: O que ele pode mexer | Lista fechada
campo: O que precisa de autorização | O que não tem volta?
campo: Como provo no fim | Teste, imagem ou consulta
modelo: O botão Salvar passa a mostrar "Salvo" depois de gravar.
modelo: Só a tela de cadastro e o teste dela.
modelo: Apagar arquivos, enviar mensagens e publicar.
modelo: Uma imagem da tela com "Salvo" e o teste do cadastro passando.
confira: Dá para saber se ele saiu do combinado
confira: A prova não depende da palavra do agente
```

```questao
Pela fórmula Agente = Modelo + Harness, o harness é
A) o modelo de linguagem em si
*B) tudo em volta do modelo que o torna confiável, como instruções, ferramentas, controles e verificação
C) apenas a interface de chat
D) o conjunto de dados de treinamento
> O modelo raciocina; o harness dá contexto, ferramentas, limites e um jeito de checar o resultado.
```
