**A tendência mais útil para você é trocar instrução longa por contexto mínimo, verificação e controle real.** A área muda rápido e parte da evidência é preliminar, então trate os números como sinais.

Antes da tabela, três ajudas:

- **Eval:** um conjunto de casos de teste, repetido para ver se a IA melhorou.
- **Classificador:** um programa que avalia cada ação e decide se ela pode seguir.
- **Como ler um número:** de 68% para 88% em 25 tarefas são 17 acertos contra 22. É uma boa pista, mas são poucas tarefas.

<figure class="desenho compacto"><svg viewBox="0 0 340 240" role="img" aria-label="Dois quadros com 25 bolinhas. No primeiro, 17 estão cheias: 68 por cento. No segundo, 22 estão cheias: 88 por cento. As cinco a mais aparecem em laranja.">
<g fill="currentColor" font-size="14">
<text x="82" y="32" text-anchor="middle" font-weight="700">Antes: 68%</text>
<text x="258" y="32" text-anchor="middle" font-weight="700">Depois: 88%</text>
<circle cx="30" cy="66" r="9" fill="#1f63c4" opacity=".6"/><circle cx="56" cy="66" r="9" fill="#1f63c4" opacity=".6"/><circle cx="82" cy="66" r="9" fill="#1f63c4" opacity=".6"/><circle cx="108" cy="66" r="9" fill="#1f63c4" opacity=".6"/><circle cx="134" cy="66" r="9" fill="#1f63c4" opacity=".6"/><circle cx="30" cy="92" r="9" fill="#1f63c4" opacity=".6"/><circle cx="56" cy="92" r="9" fill="#1f63c4" opacity=".6"/><circle cx="82" cy="92" r="9" fill="#1f63c4" opacity=".6"/><circle cx="108" cy="92" r="9" fill="#1f63c4" opacity=".6"/><circle cx="134" cy="92" r="9" fill="#1f63c4" opacity=".6"/><circle cx="30" cy="118" r="9" fill="#1f63c4" opacity=".6"/><circle cx="56" cy="118" r="9" fill="#1f63c4" opacity=".6"/><circle cx="82" cy="118" r="9" fill="#1f63c4" opacity=".6"/><circle cx="108" cy="118" r="9" fill="#1f63c4" opacity=".6"/><circle cx="134" cy="118" r="9" fill="#1f63c4" opacity=".6"/><circle cx="30" cy="144" r="9" fill="#1f63c4" opacity=".6"/><circle cx="56" cy="144" r="9" fill="#1f63c4" opacity=".6"/><circle cx="82" cy="144" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="108" cy="144" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="134" cy="144" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="30" cy="170" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="56" cy="170" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="82" cy="170" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="108" cy="170" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="134" cy="170" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<circle cx="206" cy="66" r="9" fill="#1f63c4" opacity=".6"/><circle cx="232" cy="66" r="9" fill="#1f63c4" opacity=".6"/><circle cx="258" cy="66" r="9" fill="#1f63c4" opacity=".6"/><circle cx="284" cy="66" r="9" fill="#1f63c4" opacity=".6"/><circle cx="310" cy="66" r="9" fill="#1f63c4" opacity=".6"/><circle cx="206" cy="92" r="9" fill="#1f63c4" opacity=".6"/><circle cx="232" cy="92" r="9" fill="#1f63c4" opacity=".6"/><circle cx="258" cy="92" r="9" fill="#1f63c4" opacity=".6"/><circle cx="284" cy="92" r="9" fill="#1f63c4" opacity=".6"/><circle cx="310" cy="92" r="9" fill="#1f63c4" opacity=".6"/><circle cx="206" cy="118" r="9" fill="#1f63c4" opacity=".6"/><circle cx="232" cy="118" r="9" fill="#1f63c4" opacity=".6"/><circle cx="258" cy="118" r="9" fill="#1f63c4" opacity=".6"/><circle cx="284" cy="118" r="9" fill="#1f63c4" opacity=".6"/><circle cx="310" cy="118" r="9" fill="#1f63c4" opacity=".6"/><circle cx="206" cy="144" r="9" fill="#1f63c4" opacity=".6"/><circle cx="232" cy="144" r="9" fill="#1f63c4" opacity=".6"/><circle cx="258" cy="144" r="9" fill="#e8590c"/><circle cx="284" cy="144" r="9" fill="#e8590c"/><circle cx="310" cy="144" r="9" fill="#e8590c"/><circle cx="206" cy="170" r="9" fill="#e8590c"/><circle cx="232" cy="170" r="9" fill="#e8590c"/><circle cx="258" cy="170" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="284" cy="170" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="310" cy="170" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="82" y="204" text-anchor="middle">17 de 25</text>
<text x="258" y="204" text-anchor="middle">22 de 25</text>
<circle cx="110" cy="226" r="6" fill="#e8590c"/>
<text x="122" y="231" font-size="13">5 acertos a mais</text>
</g></svg><figcaption>São 5 acertos a mais em 25 tarefas.</figcaption></figure>

```pratica
tipo: conta
id: ler-numero
titulo: O que esse número quer dizer?
var: a = 9..13
pedido: Você testou um pedido em 20 casos. Antes, a IA acertava {a}. Depois da mudança, ela acertou {a+3}.
dica: Divida os acertos por 20 e multiplique por 100.
pergunta: Acertos antes | a*5 | {a} ÷ 20 × 100 = {a*5}% | %
pergunta: Acertos depois | (a+3)*5 | {a+3} ÷ 20 × 100 = {(a+3)*5}% | %
pergunta: Quantos casos a mais ela acertou | 3 | {a+3} − {a} = 3. Parece muito em porcentagem, mas são só 3 casos | casos
```

Leia uma linha por vez. Escolha só uma tendência para testar.

| Tendência | O que observar | Evidência | O que fazer |
| --- | --- | --- | --- |
| Harness engineering | O ambiente em volta do modelo muda muito o resultado | Levantamento cita [68% para 88% de sucesso com o mesmo modelo em 25 tarefas](https://marmelab.com/blog/2026/09/24/the-state-of-ai-harness-engineering-2026.html). Fonte secundária de quem também vende harness | Medir uma mudança por vez |
| Instruções enxutas | Arquivo longo ou gerado pode atrapalhar | [Estudo da ETH Zurich](https://arxiv.org/pdf/2602.11988): arquivos de contexto, em geral, não melhoraram o sucesso e aumentaram o custo em mais de 20%. Vale para o cenário testado | Manter só o que o agente não descobre sozinho |
| Verificação primeiro | O agente precisa de um sinal de passou ou falhou | [Boas práticas do Claude Code](https://code.claude.com/docs/en/best-practices.md) | Terminar todo pedido com um teste ou evidência |
| Evals | Medir se a skill ou o agente melhoraram | [Guia da Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | Criar 5 a 10 casos reais para suas skills |
| Permissão por classificador | Aprovação manual cansa | Usuários [aceitam cerca de 93% dos pedidos](https://www.anthropic.com/engineering/claude-code-auto-mode) | Usar Auto com `deny` e revisão de PR |
| Skills como padrão | Procedimentos portáveis entre agentes | [Agent Skills](https://agentskills.io/) entrou na [AAIF](https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox) | Manter skills em `.agents/skills` |
| Agentes em segundo plano | Várias tarefas em paralelo | [Worktrees](https://code.claude.com/docs/en/worktrees.md), [agent view](https://code.claude.com/docs/en/agent-view.md) e [Devin na nuvem](https://docs.devin.ai/essential-guidelines/when-to-use-devin.md) | Paralelizar só o que sua revisão consegue absorver |

```questao
Segundo este módulo, a tendência mais útil no uso de agentes é
A) escrever instruções mais completas, cobrindo todos os casos possíveis
B) usar vários agentes em paralelo, para comparar as respostas deles
*C) dar só o contexto necessário, com verificação e controle de verdade
D) aprovar cada ação à mão, para que nada passe sem ser conferido
> No estudo citado na aula, os arquivos de contexto, em geral, não melhoraram o sucesso e custaram mais. A verificação é o que mostra se funcionou.
```

```pratica
tipo: criar
id: desconfiar
titulo: Uma boa pergunta antes de acreditar
pedido: Escolha uma tendência da tabela. Escreva a pergunta que você faria antes de mudar o seu jeito de trabalhar por causa dela.
campo: Minha pergunta | Pense em quem mediu, quanto e como
modelo: O salto de 68% para 88% veio de 25 tarefas. Ele se repete com outras tarefas e com outro modelo?
confira: A pergunta pode ser respondida com um teste ou um dado
```

### Faça um eval na ponta do lápis

Um eval é uma contagem: os mesmos casos, antes e depois da mudança.

```pratica
tipo: conta
id: meu-eval
titulo: A regra nova ajudou?
var: a = 8..12
var: d = 2..5
pedido: Você testou 20 pedidos. Sem a regra nova, a IA acertou {a}. Com a regra, acertou {a+d}.
dica: Porcentagem é acertos divididos por 20, vezes 100.
pergunta: Acertos sem a regra | a*5 | {a} ÷ 20 × 100 = {a*5}% | %
pergunta: Acertos com a regra | (a+d)*5 | {a+d} ÷ 20 × 100 = {(a+d)*5}% | %
pergunta: Quantos pedidos a mais deram certo | d | {a+d} − {a} = {d}. Em 20 pedidos, cada um vale 5 pontos: teste mais casos antes de comemorar. | pedidos
```

### Quanto a IA aumenta a produtividade?

**Ninguém tem uma resposta limpa para desenvolvedores experientes.** Os dados do METR ajudam a evitar conclusões fáceis:

- No [início de 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), tarefas levaram 19% mais tempo com IA.
- No [fim de 2025](https://metr.org/blog/2026-02-24-uplift-update/), desenvolvedores do estudo original tiveram estimativa de 18% menos tempo, com intervalo de −38% a +9%.
- O METR alerta que esse dado é fraco, porque muitos se recusaram a trabalhar sem IA.
- Em [pesquisa de 2026](https://metr.org/blog/2026-05-11-ai-usage-survey/), a mediana relatou 1,4 a 2 vezes mais valor no trabalho. O dado é autodeclarado, e o METR pede cautela.

```pratica
tipo: classificar
id: evidencia
titulo: Dá para confiar?
pedido: Avalie a força de cada evidência.
grupos: Evidência mais forte | Só um sinal
item: Testei 10 casos com e sem a regra e contei os acertos | Evidência mais forte | Há comparação e contagem.
item: Quem vende a ferramenta diz que ela dobra a produtividade | Só um sinal | A fonte tem interesse no resultado.
item: As pessoas acham que ficaram mais rápidas | Só um sinal | É autodeclarado. Sensação e medida podem divergir.
item: Tarefas sorteadas entre fazer com IA e sem IA, com o tempo medido | Evidência mais forte | O sorteio torna a comparação mais justa.
```

**Lição prática:** meça o seu ganho. Compare tempo até o PR, retrabalho e cards concluídos antes e depois de cada ajuste.

### Como acompanhar sem perder tempo

- Toda semana: leia a página de novidades da ferramenta que você usa, como a do [Claude Code](https://code.claude.com/docs/en/whats-new/index.md) ou a do [Devin](https://docs.devin.ai/cli/changelog/stable.md).
- Todo mês: releia suas instruções salvas e apague as que não servem mais.
- A cada novo modelo: repita dois ou três pedidos que você já fez e compare as respostas.

```pratica
tipo: criar
id: experimento
titulo: Seu experimento
pedido: Escolha uma mudança no seu jeito de usar IA e planeje um teste pequeno para esta semana.
campo: O que vou mudar | Uma coisa só
campo: Como vou comparar | Com e sem a mudança
campo: O que vou medir | Um número
campo: O que decido depois | Se melhorar... Se não...
modelo: Escrever a verificação antes de cada pedido.
modelo: Cinco pedidos com verificação e cinco sem, de tamanho parecido.
modelo: Quantas correções precisei pedir em cada um.
modelo: Se cair pela metade, vira regra. Se cair menos, não mudar ou subir, paro de fazer.
confira: Mudei uma coisa só
confira: Vou medir um número, não uma sensação
confira: Já sei o que faço com cada resultado
```

### Em dupla

Um defende uma tendência da aula por um minuto. O outro só pergunta: "qual é a evidência?" e "o que faria você mudar de ideia?".

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
