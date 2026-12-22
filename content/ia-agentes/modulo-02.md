**Prompt continua importante, mas o resultado depende de todo o contexto:** instruções, ferramentas, arquivos, histórico e dados. A Anthropic define o objetivo como o [menor conjunto de informações de alto sinal](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) que torna o resultado desejado provável.

### Fórmula para decorar: OCRVE

| Letra | Significa | Exemplo |
| --- | --- | --- |
| **O** | Objetivo | Montar um cardápio de jantar para cinco dias |
| **C** | Contexto | Somos quatro pessoas, e a lista do que há na despensa está abaixo |
| **R** | Restrições | Não usar amendoim nem passar de R$ 150 |
| **V** | Verificação | A soma das compras fica em R$ 150 ou menos |
| **E** | Evidência | Mostrar o preço de cada item e a soma |

**Verificação** é o teste, com resposta de sim ou não. **Evidência** é o que a IA mostra para você conferir esse teste.

<figure class="desenho compacto"><svg viewBox="0 0 340 270" role="img" aria-label="Uma nota de compras com três preços e a soma de 142 reais é a evidência. Ao lado, o teste pergunta se a soma cabe em 150 reais, e a resposta é sim: é a verificação.">
<g fill="currentColor" font-size="14">
<path d="M24 44H168V238L156 228L144 238L132 228L120 238L108 228L96 238L84 228L72 238L60 228L48 238L36 228L24 238Z" fill="#1f63c4" opacity="0.18"/>
<path d="M24 44H168V238L156 228L144 238L132 228L120 238L108 228L96 238L84 228L72 238L60 228L48 238L36 228L24 238Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="96" y="28" text-anchor="middle" font-weight="700">Evidência (exemplo)</text>
<text x="38" y="76">Massa</text>
<text x="154" y="76" text-anchor="end">R$ 22</text>
<text x="38" y="106">Frango</text>
<text x="154" y="106" text-anchor="end">R$ 68</text>
<text x="38" y="136">Legumes</text>
<text x="154" y="136" text-anchor="end">R$ 52</text>
<path d="M38 152H154" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="38" y="182" font-weight="700">Soma</text>
<text x="154" y="182" text-anchor="end" font-weight="700">R$ 142</text>
<path d="M178 177H204" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M199 170L206 177L199 184" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<text x="268" y="28" text-anchor="middle" font-weight="700">Verificação</text>
<text x="268" y="76" text-anchor="middle">Cabe em</text>
<text x="268" y="97" text-anchor="middle">R$ 150?</text>
<circle cx="268" cy="177" r="38" fill="none" stroke="#e8590c" stroke-width="4"/>
<path d="M250 178L263 192L288 163" fill="none" stroke="#e8590c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<text x="268" y="242" text-anchor="middle" font-weight="700">Sim</text>
</g></svg><figcaption>A evidência mostra a conta. A verificação diz sim ou não.</figcaption></figure>

A sigla é um recurso de memorização desta trilha, não um padrão oficial.

<details><summary>Para quem já escreve instruções para agentes: o que mudou nos modelos atuais</summary>

| Antes | Agora | Fonte |
| --- | --- | --- |
| “Pense passo a passo” | Ajuste o esforço ou use uma instrução geral como “think thoroughly” | [Boas práticas](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) |
| “CRITICAL: You MUST” | Linguagem normal; ênfase em excesso causa acionamento indevido | [Boas práticas](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) |
| IMPORTANT em regra ignorada | Encurtar o arquivo ou transformar em hook | [Claude Code](https://code.claude.com/docs/en/best-practices.md) |
| Carregar tudo no início | Passar referências e buscar quando precisar | [Contexto](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| Pedir “tudo pronto” | Dar um verificador que responda passou ou falhou | [Claude Code](https://code.claude.com/docs/en/best-practices.md) |
| Revisor caça tudo | Pedir só erros de verdade, sem comentários de estilo | [Claude Code](https://code.claude.com/docs/en/best-practices.md) |

</details>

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
tipo: classificar
id: teste-ou-desejo
titulo: Teste ou desejo?
pedido: Uma boa verificação tem resposta de sim ou não. Separe as que servem.
grupos: Dá para conferir | É só um desejo
item: O texto tem no máximo 100 palavras | Dá para conferir | Basta contar.
item: O texto ficou agradável | É só um desejo | Cada pessoa responderia uma coisa.
item: Toda receita usa só o que está na lista | Dá para conferir | Compare item por item.
item: A planilha ficou mais organizada | É só um desejo | Organizada como? Falta um critério.
item: A soma da coluna é igual ao total do extrato | Dá para conferir | Os números batem ou não batem.
```

```questao
Na sigla OCRVE desta trilha, a letra V significa
A) Velocidade
B) Versão
*C) Verificação
D) Variável
> V de Verificação: dizer como provar que a tarefa deu certo, por exemplo um teste que precisa passar.
```

```pratica
tipo: criar
id: so-ve
titulo: Agora só as duas últimas letras
pedido: O pedido é: "Faça a lista de compras da semana." Escreva a verificação e a evidência que faltam.
campo: Verificação | Um teste de sim ou não
campo: Evidência | O que a IA mostra para você conferir
modelo: A lista tem no máximo 20 itens e custa até R$ 200.
modelo: O preço de cada item, com o link de onde veio, e a soma no fim.
confira: A verificação tem um número ou um limite
confira: Consigo conferir sem confiar na palavra da IA
```

### Quatro técnicas de contexto

1. **Recuperação sob demanda:** cite caminho, card ou consulta em vez de colar tudo.
2. **Compactação:** use quando precisar continuar a mesma tarefa. Diga o que preservar.
3. **Anotações externas:** mantenha plano e progresso em arquivo ou card.
4. **Isolamento:** use subagente para leitura longa e receba só o resumo.

### Exemplo

```text
Objetivo: descobrir por que a soma da planilha de gastos de novembro está errada.
Contexto: a planilha está anexada. O extrato do banco mostra R$ 1.840.
Restrições: não altere nenhum valor; só aponte o problema.
Verificação: com a correção sugerida, o total dá R$ 1.840.
Evidência: mostre a linha com erro, o valor atual e o valor certo.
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

### Em dupla

Leia só o Objetivo do seu pedido. O colega diz tudo que ainda precisaria perguntar para fazer a tarefa. Confira se as outras quatro letras respondem.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
