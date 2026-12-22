**MCP conecta o agente a sistemas externos; Skill ensina o agente a executar um procedimento.** Os dois viraram padrões abertos sob a [Agentic AI Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation), da Linux Foundation, junto com `AGENTS.md`.

<figure class="desenho compacto"><svg viewBox="0 0 340 300" role="img" aria-label="Em cima, um robô com um cabo encaixado em uma tomada, chamada MCP, que leva a um calendário. Embaixo, o mesmo robô lê um cartão de receita com três passos, chamado skill.">
<g fill="currentColor" font-size="14">
<text x="160" y="24" text-anchor="middle" font-weight="700">MCP: a tomada</text>
<path d="M22 68h44v34h-44z" fill="#1f63c4" opacity="0.35"/><path d="M22 68h44v34h-44zM44 68v-9M36 94h16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="44" cy="56" r="3.5" fill="currentColor"/><circle cx="35" cy="82" r="3" fill="currentColor"/><circle cx="53" cy="82" r="3" fill="currentColor"/>
<text x="44" y="126" text-anchor="middle" font-size="13">agente</text>
<path d="M66 84C90 84 84 104 106 104S118 84 128 84" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="128" y="70" width="22" height="28" rx="4" fill="currentColor"/>
<path d="M150 78H166M150 90H166" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="172" y="56" width="36" height="56" rx="6" fill="none" stroke="#e8590c" stroke-width="4"/>
<circle cx="186" cy="78" r="3.5" fill="currentColor"/>
<circle cx="186" cy="90" r="3.5" fill="currentColor"/>
<path d="M210 84H250" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M254 58h56v16h-56z" fill="#1f63c4" opacity="0.6"/>
<path d="M254 58h56v52h-56zM254 74h56M268 50v14M296 50v14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="currentColor"><rect x="263" y="82" width="6" height="6"/><rect x="263" y="96" width="6" height="6"/><rect x="279" y="82" width="6" height="6"/><rect x="279" y="96" width="6" height="6"/><rect x="295" y="82" width="6" height="6"/><rect x="295" y="96" width="6" height="6"/></g>
<text x="282" y="130" text-anchor="middle" font-size="13">calendário</text>
<path d="M20 148H320" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/>
<text x="160" y="176" text-anchor="middle" font-weight="700">Skill: a receita</text>
<path d="M22 218h44v34h-44z" fill="#1f63c4" opacity="0.35"/><path d="M22 218h44v34h-44zM44 218v-9M36 244h16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="44" cy="206" r="3.5" fill="currentColor"/><circle cx="35" cy="232" r="3" fill="currentColor"/><circle cx="53" cy="232" r="3" fill="currentColor"/>
<text x="44" y="276" text-anchor="middle" font-size="13">agente</text>
<path d="M78 234H122" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 7"/>
<text x="100" y="222" text-anchor="middle" font-size="13">lê</text>
<path d="M138 190h166v98h-166z" fill="#1f63c4" opacity="0.15"/>
<rect x="138" y="190" width="166" height="98" rx="6" fill="none" stroke="#e8590c" stroke-width="4"/>
<text x="154" y="216">1. Ler o texto</text>
<text x="154" y="244">2. Corrigir erros</text>
<text x="154" y="272">3. Mostrar</text>
</g></svg><figcaption>MCP liga a outro sistema. Skill ensina o passo a passo.</figcaption></figure>

### Primitivas do MCP

MCP é como uma tomada padrão: o mesmo encaixe serve para vários aparelhos. O **servidor MCP** é o programa que liga o agente a um sistema, como o seu calendário.

**Primitiva** é um tipo de coisa que esse servidor oferece. São três.

| Primitiva | O que é | Exemplo |
| --- | --- | --- |
| Tool | Ação executada pelo agente | Buscar tarefas no Jira, um sistema de controle de tarefas |
| Resource | Dado usado como contexto | Conteúdo de um documento |
| Prompt | Modelo de instrução do servidor | Fluxo padronizado de ticket |

<details><summary>Para quem cria servidores MCP: o que mudou em 28/07/2026</summary>

| Mudança | Significado prático |
| --- | --- |
| Núcleo sem sessão | Cada requisição se sustenta sozinha, o que facilita escala |
| Perguntas no meio da chamada sem conexão aberta | Confirmações funcionam em servidores sem estado |
| Listas com cache | Menos releitura de ferramentas e recursos |
| Autorização reforçada | Validação do emissor; registro dinâmico foi descontinuado |
| Extensões formais | Tasks e MCP Apps ficam fora do núcleo |
| Descontinuações | Roots, Sampling, Logging e HTTP+SSE com janela até cerca de julho de 2027 |

Fonte: [anúncio da especificação](https://blog.modelcontextprotocol.io/posts/2026-07-28/). Para quem usa servidores prontos, o impacto direto é pequeno. Ele importa se você criar um servidor próprio.

</details>

```pratica
tipo: classificar
id: primitivas
titulo: Tool, resource ou prompt?
pedido: Decida o que cada item é para o agente.
grupos: Tool | Resource | Prompt
item: Criar um evento no calendário | Tool | O agente executa uma ação.
item: O texto do manual do produto | Resource | É um dado que serve de contexto.
item: Um roteiro pronto para resumir reuniões | Prompt | O servidor oferece o modelo da instrução.
item: Buscar as vendas de ontem | Tool | Buscar também é uma ação.
```

### Como as ferramentas pesam no contexto

No Claude Code, as definições de MCP ficam [adiadas por padrão](https://code.claude.com/docs/en/costs.md). Somente nomes e instruções entram no início, e cada ferramenta é carregada ao ser usada. Isso explica as ferramentas “deferred” que aparecem nas sessões.

### Agent Skills

Uma skill é uma pasta com `SKILL.md`, seguindo um [formato aberto](https://agentskills.io/). O carregamento é progressivo:

1. **Descoberta:** o agente vê nome e descrição.
2. **Ativação:** lê o `SKILL.md` quando a tarefa combina.
3. **Execução:** segue as instruções e usa scripts ou referências.

```pratica
tipo: ordenar
id: skill-acorda
titulo: A skill acorda
pedido: Existe uma skill que transforma receita em lista de compras. Ponha em ordem o que acontece.
passo: O agente conhece só o nome e a descrição da skill
passo: Você envia uma receita de bolo
passo: Ele percebe que a descrição combina com o pedido
passo: Lê o arquivo SKILL.md inteiro
passo: Segue os passos e mostra a lista
```

```questao
Você quer que o agente leia seus e-mails e escreva o resumo sempre no mesmo formato. O que usar?
*A) MCP para chegar aos e-mails e Skill para o formato do resumo
B) Skill para chegar aos e-mails e MCP para o formato do resumo
C) Só MCP, porque ele também ensina o formato do resumo
D) Só Skill, porque ela também abre a conexão com o e-mail
> MCP é a ponte para o sistema de e-mail. Skill é o procedimento, carregado quando a tarefa pede.
```

```pratica
tipo: criar
id: descricao-skill
titulo: A descrição que acorda a skill
pedido: O agente só vê o nome e a descrição antes de decidir se usa a skill. Escreva a descrição de uma skill que transforma receitas em lista de compras.
campo: Descrição | O que faz. Use quando...
modelo: Transforma receitas em uma lista de compras, separada por setor do mercado. Use quando eu enviar uma receita ou pedir a lista da semana.
confira: Disse o que ela faz
confira: Disse em que situação usar
```

### Qual escolher

- **CLI:** programa que se usa digitando comandos, sem botões. O `git`, que guarda versões de arquivos, é um exemplo.
- **MCP:** ponte para um sistema de fora, como calendário ou e-mail.
- **Skill:** passo a passo escrito, que o agente lê quando precisa.
- **Hook:** comando que roda sozinho em certo momento. Não depende de o agente lembrar.
- **`deny`:** regra que proíbe uma ação.
- **Plugin:** pacote que junta skills, hooks e conexões para instalar de uma vez.

| Necessidade | Escolha | Exemplo |
| --- | --- | --- |
| Já existe CLI confiável | CLI | `gh`, `git` |
| Acessar sistema sem CLI | MCP | Jira, Gmail, Sheets |
| Repetir um procedimento | Skill | Separar pedidos de clientes por assunto |
| Regra sem exceção | Hook ou `deny` | Bloquear `.env` |
| Empacotar para a equipe | Plugin | Conjunto de skills e hooks |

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

### Segurança

- Trate conteúdo de card, e-mail, chat e página como dado, nunca como ordem.
- Prefira credencial própria e mínima para cada serviço.
- Revise plugin ou skill de terceiros, porque eles podem executar código.
- Use conexão somente leitura em banco de produção.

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

### Em dupla

Diga uma necessidade, sem dizer a solução. O colega escolhe entre CLI, MCP, Skill, hook ou plugin e explica. Façam três cada um e confiram na tabela.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
