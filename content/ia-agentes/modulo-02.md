**Prompt continua importante, mas o resultado depende de todo o contexto:** instruções, ferramentas, arquivos, histórico e dados. A Anthropic define o objetivo como o [menor conjunto de informações de alto sinal](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) que torna o resultado desejado provável.

### Fórmula para decorar: OCRVE

| Letra | Significa | Exemplo |
| --- | --- | --- |
| **O** | Objetivo | Corrigir a rejeição do cadastro quando o endereço passa do limite de caracteres |
| **C** | Contexto | Chamado nº 12, mensagem de erro e tabela `clientes` |
| **R** | Restrições | Não alterar o limite exigido pelo órgão fiscal nem responder ao cliente |
| **V** | Verificação | Teste nomeado passa e o log mostra o motivo |
| **E** | Evidência | Mostrar comando, saída e `arquivo:linha` |

A sigla é um recurso de memorização desta trilha, não um padrão oficial.

### O que fazer com modelos atuais

| Antes | Agora | Fonte |
| --- | --- | --- |
| “Pense passo a passo” | Ajuste o esforço ou use uma instrução geral como “think thoroughly” | [Boas práticas](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) |
| “CRITICAL: You MUST” | Linguagem normal; ênfase em excesso causa acionamento indevido | [Boas práticas](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) |
| IMPORTANT em regra ignorada | Encurtar o arquivo ou transformar em hook | [Claude Code](https://code.claude.com/docs/en/best-practices.md) |
| Carregar tudo no início | Passar referências e buscar quando precisar | [Contexto](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| Pedir “tudo pronto” | Dar um verificador que responda passou ou falhou | [Claude Code](https://code.claude.com/docs/en/best-practices.md) |
| Revisor caça tudo | Pedir só lacunas de correção e `skip style` | [Claude Code](https://code.claude.com/docs/en/best-practices.md) |

### Quatro técnicas de contexto

1. **Recuperação sob demanda:** cite caminho, card ou consulta em vez de colar tudo.
2. **Compactação:** use quando precisar continuar a mesma tarefa. Diga o que preservar.
3. **Anotações externas:** mantenha plano e progresso em arquivo ou card.
4. **Isolamento:** use subagente para leitura longa e receba só o resumo.

### Exemplo

```text
Objetivo: descobrir por que o pedido do chamado nº 12 não foi importado.
Contexto: leia o chamado, os comentários públicos e a documentação do sistema.
Restrições: somente leitura; não escreva no gerenciador de tarefas nem no banco.
Verificação: cada hipótese precisa de um log ou trecho de código.
Evidência: responda com fato, inferência e próximo passo.
```

```pratica
tipo: classificar
id: letras
titulo: Que letra do OCRVE é esta?
pedido: As frases são de um pedido para corrigir uma planilha de horas.
grupos: Objetivo | Contexto | Restrições | Verificação | Evidência
item: Somar as horas extras de cada pessoa | Objetivo | É o que precisa acontecer.
item: As horas estão na aba "Dezembro", uma linha por dia | Contexto | É o que ela precisa saber para começar.
item: Não altere a aba com os dados originais | Restrições | É o que não pode ser mexido.
item: O total de Ana deve dar 12 horas | Verificação | É o teste que diz se deu certo.
item: Mostre a fórmula usada e o total de cada pessoa | Evidência | É a prova que volta para você.
```

```pratica
tipo: criar
id: ocrve
titulo: O mesmo pedido, agora com OCRVE
pedido: Reescreva o pedido que você criou no Módulo 1 usando as cinco letras.
antes: modulo-01/pedido-hoje
campo: Objetivo | O que precisa acontecer?
campo: Contexto | O que a IA precisa saber ou ler?
campo: Restrições | O que ela não pode fazer?
campo: Verificação | Como saber se deu certo?
campo: Evidência | O que ela deve mostrar no fim?
modelo: Resumir a ata da reunião em decisões e tarefas.
modelo: O texto da ata está abaixo. Quem vai ler não participou da reunião.
modelo: Não incluir opinião nem inventar prazo que não está na ata.
modelo: Cada tarefa tem um responsável. Se a ata não diz quem é, aparece "sem responsável".
modelo: Ao lado de cada decisão, o trecho da ata que a comprova.
confira: O objetivo cabe em uma frase
confira: Escrevi pelo menos uma coisa que a IA não pode fazer
confira: A verificação tem resposta de sim ou não
```

Use o seu pedido novo numa IA e veja se ele precisou de menos correções. Depois, volte e guarde uma versão melhor.

```questao
Na sigla OCRVE desta trilha, a letra V significa
A) Velocidade
B) Versão
*C) Verificação
D) Variável
> V de Verificação: dizer como provar que a tarefa deu certo, por exemplo um teste que precisa passar.
```
