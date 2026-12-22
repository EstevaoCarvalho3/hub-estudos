**Agente é um modelo em ciclo com ferramentas, e o harness é tudo em volta que o torna confiável.** A fórmula que se popularizou é [Agente = Modelo + Harness](https://marmelab.com/blog/2026/09/24/the-state-of-ai-harness-engineering-2026.html).

A qualidade depende desse ciclo terminar com uma checagem real. Sem verificação, o agente para quando o trabalho [parece pronto](https://code.claude.com/docs/en/best-practices.md).

<figure class="desenho compacto"><svg viewBox="0 0 340 300" role="img" aria-label="Um robô, o modelo, fica no centro de um ciclo: faz, olha, decide. Uma cerca, o harness, envolve tudo com instruções, ferramentas e limites. A saída da cerca é um portão chamado teste, que leva a pronto.">
<g fill="currentColor" font-size="14">
<text x="148" y="24" text-anchor="middle" font-weight="700">Harness: a cerca</text>
<path d="M272 126V51H16V261H272V186" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M34 44v14M34 254v14M72 44v14M72 254v14M110 44v14M110 254v14M148 44v14M148 254v14M186 44v14M186 254v14M224 44v14M224 254v14M262 44v14M262 254v14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<text x="28" y="82">instruções</text>
<text x="260" y="82" text-anchor="end">ferramentas</text>
<text x="28" y="244">limites</text>
<path d="M114 140h44v34h-44z" fill="#1f63c4" opacity="0.35"/><path d="M114 140h44v34h-44zM136 140v-9M128 166h16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="136" cy="128" r="3.5" fill="currentColor"/><circle cx="127" cy="154" r="3" fill="currentColor"/><circle cx="145" cy="154" r="3" fill="currentColor"/>
<text x="136" y="193" text-anchor="middle" font-size="13">modelo</text>
<path d="M116 104A58 58 0 0 0 82 178" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M106 102L117 104L113 115" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M160 104A58 58 0 0 1 189 134" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M190 122L190 136L177 132" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M184 188A58 58 0 0 1 100 201" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M100 214L99 200L112 201" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="138" y="106" text-anchor="middle" font-weight="700">faz</text>
<text x="204" y="163" text-anchor="middle" font-weight="700">olha</text>
<text x="70" y="205" text-anchor="middle" font-weight="700">decide</text>
<path d="M228 158H318" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M313 151L320 158L313 165" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M272 126L298 112" fill="none" stroke="#e8590c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="306" y="100" text-anchor="middle" font-weight="700">teste</text>
<text x="309" y="184" text-anchor="middle" font-weight="700">pronto</text>
</g></svg><figcaption>O agente repete o ciclo e só sai quando passa no teste.</figcaption></figure>

```pratica
tipo: ordenar
id: ciclo
titulo: O ciclo em ação
pedido: Um agente vai consertar a soma errada de uma planilha. Ponha os passos em ordem.
passo: Lê o pedido e a planilha
passo: Corrige a fórmula que parece errada
passo: Compara o novo total com o extrato
passo: Vê que ainda não bate e acha uma linha repetida
passo: Tira a repetição, e o total bate
passo: Mostra a prova e para
```

### Palavras que você vai encontrar

| Palavra | Em português simples |
| --- | --- |
| Ciclo | O agente faz algo, olha o resultado e decide o próximo passo, até terminar |
| Harness | Tudo que cerca o modelo: instruções, ferramentas, limites e testes |
| Subagente | Um ajudante que faz uma parte da tarefa e devolve só o resumo |
| Hook | Um comando que roda sozinho quando algo acontece, como um alarme |
| Sandbox | Uma área cercada, onde um erro não atinge o resto do computador |
| VM | Um computador simulado, que roda dentro de outro |
| Worktree | Uma segunda cópia da pasta do projeto, para duas tarefas não se misturarem |
| PR | Um pedido para alguém revisar uma mudança antes de ela valer |
| Claude Code e Devin | Dois agentes que escrevem e testam programas |

```questao
Pela fórmula Agente = Modelo + Harness, o harness é
A) o modelo de linguagem treinado para prever a continuação do texto
B) a tela de conversa em que a pessoa digita os pedidos ao agente
*C) o que envolve o modelo: instruções, ferramentas, limites e checagem
D) o conjunto de textos que o modelo leu durante o treinamento
> O modelo raciocina; o harness dá contexto, ferramentas, limites e um jeito de checar o resultado.
```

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

<details><summary>Para quem já usa Claude Code ou Devin: tabela de comandos</summary>

| Quero | Claude Code | Devin CLI |
| --- | --- | --- |
| Limpar a conversa | `/clear` | `/clear` ou `/new` |
| Resumir o contexto | `/compact` | `/compact` |
| Trocar modelo | `/model` | `/model` |
| Mudar esforço | `/effort` | Depende do modelo escolhido |
| Planejar antes | Modo Plan, `Ctrl+Shift+M` no app | `/plan` |
| Perguntar sem editar | `/btw` para conversa lateral | `/ask` |
| Ver contexto | `/context` | Sem equivalente na documentação consultada |
| Ver consumo | `/usage` | **Usage & limits** na web |
| Retomar | `/resume` | `/resume` ou `devin -c` |
| Trabalhar até uma condição | [`/goal`](https://code.claude.com/docs/en/goal.md) | Critério no pedido |
| Revisar | `/code-review` | `/devin review` no PR |
| Mandar para a nuvem | Sessão na nuvem | `/handoff` |
| Rever como você trabalha | `/insights` | Session Insights |

Confira no menu `/` do app, porque nem todo comando do terminal aparece no Desktop. Fontes: [Claude Code](https://code.claude.com/docs/en/costs.md), [app Desktop](https://code.claude.com/docs/en/desktop.md) e [Devin CLI](https://docs.devin.ai/cli/essential-commands.md).

</details>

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
id: instrucao-controle
titulo: Uma instrução e um controle
pedido: Um agente vai organizar as fotos do seu computador. Escreva o que ele deve fazer sempre e o que ele nunca pode fazer.
campo: Instrução | O jeito de trabalhar
campo: Controle | O limite que não depende da vontade dele
modelo: Separar as fotos em pastas por ano e mês.
modelo: Sem permissão para apagar arquivos, nem mesmo as fotos repetidas.
confira: O controle evita um estrago sem volta
```

```questao
Um agente vai preparar respostas para os seus e-mails. Você quer ter certeza de que ele não envia nada sozinho. O que protege mais?
A) Escrever "NUNCA envie" em letras maiúsculas nas instruções
*B) Tirar dele a permissão de enviar e-mails
C) Pedir que ele confirme que entendeu a regra
D) Repetir a regra no começo de cada conversa
> Instrução é um pedido, e o modelo pode falhar. Sem a permissão, ele não consegue enviar, mesmo que erre.
```

### Três ritmos de autonomia

1. **Acompanhada:** esforço baixo, você revisa cada passo.
2. **Delimitada:** você aprova o plano, ele trabalha com menos pedidos de permissão, e você confere a prova no fim. Esse modo se chama Auto no Claude Code e Smart no Devin.
3. **Em segundo plano:** ele trabalha em uma cópia separada ou na nuvem, enquanto você faz outra coisa. O teste de "pronto" é definido antes, e você revisa a entrega antes de ela valer.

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

### Em dupla

O colega faz o papel de um agente que cumpre as ordens ao pé da letra. Você dá uma tarefa pequena, como "limpe a mesa". Ele procura um jeito de obedecer e dar errado, como jogar tudo no lixo. Que limite faltou?

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
