**MCP conecta o agente a sistemas externos; Skill ensina o agente a executar um procedimento.** Os dois viraram padrões abertos sob a [Agentic AI Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation), da Linux Foundation, junto com `AGENTS.md`.


### Primitivas do MCP

| Primitiva | O que é | Exemplo |
| --- | --- | --- |
| Tool | Ação executada pelo agente | Buscar issues no Jira |
| Resource | Dado usado como contexto | Conteúdo de um documento |
| Prompt | Modelo de instrução do servidor | Fluxo padronizado de ticket |

### O que mudou em 28/07/2026

| Mudança | Significado prático |
| --- | --- |
| Núcleo sem sessão | Cada requisição se sustenta sozinha, o que facilita escala |
| Perguntas no meio da chamada sem conexão aberta | Confirmações funcionam em servidores sem estado |
| Listas com cache | Menos releitura de ferramentas e recursos |
| Autorização reforçada | Validação do emissor; registro dinâmico foi descontinuado |
| Extensões formais | Tasks e MCP Apps ficam fora do núcleo |
| Descontinuações | Roots, Sampling, Logging e HTTP+SSE com janela até cerca de julho de 2027 |

Fonte: [anúncio da especificação](https://blog.modelcontextprotocol.io/posts/2026-07-28/). Para você, que usa servidores prontos, o impacto direto é pequeno. Ele importa se você criar um servidor próprio.

### Como as ferramentas pesam no contexto

No Claude Code, as definições de MCP ficam [adiadas por padrão](https://code.claude.com/docs/en/costs.md). Somente nomes e instruções entram no início, e cada ferramenta é carregada ao ser usada. Isso explica as ferramentas “deferred” que aparecem nas sessões.

### Agent Skills

Uma skill é uma pasta com `SKILL.md`, seguindo um [formato aberto](https://agentskills.io/). O carregamento é progressivo:

1. **Descoberta:** o agente vê nome e descrição.
2. **Ativação:** lê o `SKILL.md` quando a tarefa combina.
3. **Execução:** segue as instruções e usa scripts ou referências.

### Qual escolher

| Necessidade | Escolha | Exemplo |
| --- | --- | --- |
| Já existe CLI confiável | CLI | `gh`, `git` |
| Acessar sistema sem CLI | MCP | Jira, Gmail, Sheets |
| Repetir um procedimento | Skill | Separar pedidos de clientes por assunto |
| Regra sem exceção | Hook ou `deny` | Bloquear `.env` |
| Empacotar para a equipe | Plugin | Conjunto de skills e hooks |

### Segurança

- Trate conteúdo de card, e-mail, chat e página como dado, nunca como ordem.
- Prefira credencial própria e mínima para cada serviço.
- Revise plugin ou skill de terceiros, porque eles podem executar código.
- Use conexão somente leitura em banco de produção.

```pratica
tipo: classificar
id: qual
titulo: O que você usaria?
pedido: Escolha a peça para cada necessidade.
grupos: MCP | Skill | Hook | CLI
item: Ler o calendário, que não tem comando de terminal | MCP | É a ponte para um sistema externo.
item: Sempre revisar um texto com o mesmo passo a passo | Skill | É um procedimento que se repete.
item: Impedir, sem exceção, a leitura de um arquivo de senhas | Hook | Regra sem exceção não pode depender de lembrança.
item: Criar uma versão do código com o git | CLI | Já existe um comando confiável.
```

```pratica
tipo: criar
id: skill
titulo: Escreva a sua primeira skill
pedido: Escolha algo que você explica sempre do mesmo jeito para uma IA. Escreva o começo do arquivo SKILL.md.
campo: Nome | Curto, com hífens
campo: Descrição | O que faz e quando usar
campo: Passos | De três a cinco
campo: Nunca fazer | Um limite claro
modelo: revisar-texto
modelo: Revisa textos curtos em português. Use quando eu pedir para revisar, corrigir ou simplificar um texto.
modelo: 1. Ler o texto inteiro. 2. Corrigir erros. 3. Cortar repetições. 4. Mostrar o que mudou e por quê.
modelo: Mudar números, nomes ou o sentido de uma frase.
confira: A descrição diz quando usar, não só o que é
confira: Outra pessoa conseguiria seguir os passos
confira: Escrevi um limite
```

```questao
Qual frase descreve a diferença entre MCP e Skill?
A) Os dois são a mesma coisa com nomes diferentes
*B) MCP conecta o agente a sistemas externos; Skill ensina o agente a executar um procedimento
C) Skill conecta sistemas e MCP guarda memória
D) MCP só funciona com um fornecedor de IA
> MCP é a ponte para sistemas como e-mail ou planilhas. Skill é um procedimento empacotado, carregado quando a tarefa pede.
```
