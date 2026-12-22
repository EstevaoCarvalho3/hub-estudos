**Um LLM prevê a continuação mais provável de um texto. Ele só conhece o treinamento e o que está no contexto.** Tudo fora disso precisa vir de uma ferramenta, ou ele pode inventar com confiança.

- **LLM** é a sigla em inglês para "grande modelo de linguagem": o programa por trás de assistentes como o ChatGPT e o Claude.
- **Treinamento** é a fase em que ele aprendeu com uma enorme quantidade de textos.
- **Contexto** é o que ele recebe agora: a sua mensagem, a conversa e os arquivos que você enviou.
- **Ferramenta** é algo que ele pode acionar, como uma busca na internet.

```pratica
tipo: criar
id: pedido-hoje
titulo: Seu ponto de partida
pedido: Escreva um pedido que você faria hoje a uma IA, do jeito que faria sem pensar muito. No próximo módulo, você vai melhorá-lo e comparar os dois. Não inclua dado de cliente nem nome de empresa.
campo: Meu pedido de hoje | Ex.: faz um resumo disso pra mim
livre: sim
```

| Termo | O que é | Por que importa para você |
| --- | --- | --- |
| Token | Unidade de texto processada | Define custo e tamanho do contexto |
| Janela de contexto | Tudo que o modelo consegue ver de uma vez: seu pedido, a conversa e os arquivos | [Os modelos atuais da Anthropic têm 1 milhão de tokens](https://platform.claude.com/docs/en/models/overview), cerca de 555 mil palavras |
| Esforço (`effort`) | Quanto o modelo pensa e verifica | Principal controle de qualidade, tempo e gasto |
| Pensamento adaptativo | O modelo decide quanto pensar | Pergunta fácil sai rápido; pergunta difícil recebe mais tempo |
| Cache de prompt | Reaproveita o início repetido da conversa | [Dura cerca de 1 hora em assinatura e 5 minutos em API](https://code.claude.com/docs/en/best-practices.md) |
| Corte de conhecimento | Data limite do treinamento | Entre junho e outubro de 2026 nos modelos atuais da Anthropic. Para novidades, pesquise |
| Embedding | Lista de números que representa o significado de um texto | Permite achar textos parecidos mesmo com palavras diferentes |
| RAG | Buscar informação e entregar ao modelo | Parecido com consultar a documentação de um sistema antes de responder |
| Alucinação | Resposta plausível e falsa | Confira nomes, datas, números e leis numa fonte confiável |

```questao
Um LLM afirma com segurança um fato que não estava no treinamento nem no contexto, e o fato é falso. Isso se chama
A) corte de conhecimento
*B) alucinação
C) cache de prompt
D) embedding
> Alucinação é uma resposta plausível e falsa. A defesa é dar o dado pelo contexto ou por uma ferramenta e conferir a fonte.
```

### Agora é com você

```pratica
tipo: classificar
id: termos
titulo: Que termo explica isto?
pedido: Ligue cada situação ao termo da aula.
grupos: Alucinação | Corte de conhecimento | RAG | Janela de contexto
item: A IA citou uma lei que não existe | Alucinação | A resposta parecia certa, mas era falsa.
item: Ela não sabe de uma notícia da semana passada | Corte de conhecimento | O treinamento parou antes. É preciso pesquisar.
item: O sistema busca o manual e entrega o trecho para ela responder | RAG | Busca primeiro, resposta depois.
item: Tudo que ela consegue ver nesta conversa | Janela de contexto | O que ficou de fora, ela não vê.
```

<details><summary>Para quem já usa a API: modelos, preços e o que mudou</summary>

**Modelos atuais**

| Modelo | Melhor uso | Preço na API por milhão de tokens |
| --- | --- | --- |
| Fable 5.2 | Raciocínio exigente e trabalho longo | US$ 8 entrada, US$ 40 saída |
| Opus 5.6 | Trabalho longo com agentes | US$ 4 entrada, US$ 20 saída |
| Sonnet 5.6 | Equilíbrio entre velocidade e inteligência | US$ 2 entrada, US$ 10 saída |
| Haiku 5.5 | Classificação, extração e alto volume | A partir de US$ 0,10 entrada, US$ 0,50 saída |

Valores da [página de modelos](https://platform.claude.com/docs/en/models/overview), vistos em 22/12/2026. Em assinatura, o custo real aparece como consumo do plano em `/usage`.

**O que deixou de valer**

- **`temperature`:** a [versão 2026-10-21 da API](https://platform.claude.com/docs/en/api/migration-2026-10-21) removeu esse parâmetro, `top_p` e `top_k`. A versão 2023-06-01 ainda aceita o parâmetro nos modelos que o suportam. No Claude Code, você controla esforço e modelo.
- **“O contexto não cabe”:** com 1M, raramente falta espaço. O problema passou a ser [pagar por contexto desnecessário](https://code.claude.com/docs/en/best-practices.md) e perder foco.

</details>

### Em dupla

Escolha três termos da tabela e explique cada um sem olhar, com um exemplo do dia a dia. O colega repete com as palavras dele. Se ele trocar algum, expliquem de novo.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
