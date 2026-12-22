**Um LLM prevê a continuação mais provável de um texto. Ele só conhece o treinamento e o que está no contexto.** Tudo fora disso precisa vir de uma ferramenta, ou ele pode inventar com confiança.

<figure class="desenho compacto"><svg viewBox="0 0 340 235" role="img" aria-label="A frase O céu está termina em um espaço vazio. Três palavras disputam o espaço: azul com 70 por cento, nublado com 25 e verde com 1. A palavra azul sobe para o espaço.">
<g fill="currentColor" font-size="14">
<text x="38" y="45" font-size="18" font-weight="700">O céu está</text>
<rect x="142" y="22" width="86" height="34" rx="6" fill="none" stroke="#e8590c" stroke-width="3" stroke-dasharray="6 5"/>
<text x="185" y="45" text-anchor="middle" font-size="18" font-weight="700">?</text>
<path d="M306 112H322V39H240" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M245 32L238 39L245 46" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<text x="84" y="117" text-anchor="end" font-weight="700">azul</text>
<text x="84" y="157" text-anchor="end">nublado</text>
<text x="84" y="197" text-anchor="end">verde</text>
<rect x="94" y="100" width="154" height="24" rx="3" fill="#e8590c"/>
<rect x="94" y="140" width="55" height="24" rx="3" fill="#1f63c4" opacity=".5"/>
<rect x="94" y="180" width="3" height="24" fill="#1f63c4" opacity=".5"/>
<text x="256" y="117" font-weight="700">70%</text>
<text x="157" y="157">25%</text>
<text x="105" y="197">1%</text>
<text x="170" y="227" text-anchor="middle" font-size="13">Chances de exemplo</text>
</g></svg><figcaption>Ele aposta no mais provável. Não confere se é verdade.</figcaption></figure>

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

### Quanto custa um pedido

Token é um pedaço de palavra. Quem usa a IA por API, a conexão feita por programas, paga pelo que envia (**entrada**) e pelo que recebe (**saída**).

Exemplo: 200 pedidos de 5 mil tokens cada, a US$ 2 por milhão.

1. Tokens: 200 × 5 mil = 1.000 mil, ou 1 milhão.
2. Custo: 1 × US$ 2 = US$ 2.

```pratica
tipo: conta
id: custo
titulo: A conta de 100 pedidos
var: e = 10..50 passo 10
var: s = 1..5
pedido: Um modelo cobra US$ 2 por milhão de tokens de entrada e US$ 10 por milhão de saída. Você faz 100 pedidos. Cada um envia {e} mil tokens e recebe {s} mil.
dica: 100 pedidos de 10 mil tokens são 1.000 mil, ou 1 milhão. Calcule a entrada e a saída separadas e depois some.
pergunta: Milhões de tokens enviados | e/10 | 100 × {e} mil = {e*100} mil = {e/10} milhões | milhões
pergunta: Custo total, em dólares | e/5+s | Entrada: {e/10} × 2 = {e/5}. Saída: {s/10} × 10 = {s}. Total: {e/5+s} | US$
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

Escolha três termos da tabela e explique cada um sem olhar, com um exemplo do dia a dia. O colega repete com as palavras dele. Se ele trocar algum, explique de novo.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.
