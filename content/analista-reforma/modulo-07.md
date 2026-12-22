**Conferir é colocar uma prova ao lado de cada critério.** Tudo bateu: aprova. Algo não bateu: devolve dizendo exatamente o quê.

<figure class="desenho"><svg viewBox="0 0 620 340" role="img" aria-label="Uma linha por critério. SHA é o código que identifica a versão testada." font-family="Outfit,Inter,sans-serif">
<g fill="currentColor" font-size="13">
<text x="20" y="28" font-weight="700" font-size="15">Critério</text><text x="300" y="28" font-weight="700" font-size="15">Evidência</text><text x="560" y="28" font-weight="700" font-size="15" text-anchor="middle">Bate?</text>
<line x1="20" y1="40" x2="600" y2="40" stroke="currentColor" stroke-width="2"/>
<rect x="20" y="52" width="260" height="56" rx="8" opacity=".14"/><text x="32" y="76">1. Título liquidado é</text><text x="32" y="94">bloqueado com motivo</text>
<rect x="300" y="52" width="220" height="56" rx="8" opacity=".14"/><text x="312" y="76">print 1 · SHA a1b2c3</text><text x="312" y="94" font-size="12">mensagem com o motivo</text>
<circle cx="560" cy="80" r="18" fill="#ff7a1a"/><path d="M551 80 l6 6 l12 -13" stroke="#10223a" stroke-width="3" fill="none"/>
<rect x="20" y="120" width="260" height="56" rx="8" opacity=".14"/><text x="32" y="144">2. Títulos livres são</text><text x="32" y="162">excluídos no mesmo lote</text>
<rect x="300" y="120" width="220" height="56" rx="8" opacity=".14"/><text x="312" y="144">teste automatizado</text><text x="312" y="162" font-size="12">SHA a1b2c3 · passou</text>
<circle cx="560" cy="148" r="18" fill="#ff7a1a"/><path d="M551 148 l6 6 l12 -13" stroke="#10223a" stroke-width="3" fill="none"/>
<rect x="20" y="188" width="260" height="56" rx="8" opacity=".14"/><text x="32" y="212">3. Lista mostra todos</text><text x="32" y="230">os bloqueados e o motivo</text>
<rect x="300" y="188" width="220" height="56" rx="8" opacity=".14" /><text x="312" y="212">print 3 · SHA 9f8e7d</text><text x="312" y="230" font-size="12">versão anterior!</text>
<circle cx="560" cy="216" r="18" fill="none" stroke="currentColor" stroke-width="3"/><path d="M552 208 l16 16 M568 208 l-16 16" stroke="currentColor" stroke-width="3"/>
<rect x="20" y="266" width="580" height="54" rx="10" fill="#ff7a1a"/>
<text x="310" y="290" text-anchor="middle" font-weight="700" fill="#10223a" font-size="15">Devolver: critério 3 sem evidência do SHA atual</text>
<text x="310" y="308" text-anchor="middle" fill="#10223a" font-size="12">"Uma versão nova invalida o parecer anterior para aprovação."</text>
</g>
</svg><figcaption>Uma linha por critério. SHA é o código que identifica a versão testada.</figcaption></figure>

### Cinco passos

1. Liste os critérios, um por linha.
2. Ache a prova de cada um.
3. Confira a versão: a prova é da versão que vai para o cliente?
4. Olhe a cerca: mudou algo fora do escopo?
5. Decida: aprova ou devolve.

O passo 3 pega muita gente. Uma imagem de ontem, de outra versão, não prova nada sobre a de hoje.

```questao
A imagem mostra o critério funcionando, mas é de uma versão anterior. Ela serve para aprovar?
A) Sim, se foi feita na mesma semana
*B) Não; é preciso uma prova da versão atual
C) Sim, se a mudança for pequena
> A versão nova pode ter quebrado o que antes funcionava.
```

### A devolução tem formato

| Parte | Exemplo |
| --- | --- |
| Cenário | Excluir 4 contas de uma vez, 2 delas bloqueadas |
| Esperado | Excluir 2 e listar as 2 bloqueadas com o motivo |
| Observado | A lista mostra só uma bloqueada |
| Versão | a1b2c3 |
| Prova | Imagem 4 |

### Erro, gosto ou pedido novo?

- **Fugiu do critério:** devolve.
- **Preferência sua:** vira sugestão.
- **Fez o que estava escrito, mas o texto estava incompleto:** a falha foi do pedido. Abra outra tarefa e anote a lição.

```questao
A entrega fez exatamente o que a tarefa pedia, mas faltou um caso que ninguém escreveu. O que fazer?
A) Devolver como erro
B) Aprovar e não comentar
*C) Abrir uma nova tarefa com o caso que faltou
> Devolução é para desvio do que foi pedido. O que não foi pedido vira tarefa nova.
```

### Em dupla

A tarefa pedia só uma mensagem nova. A entrega trouxe a mensagem certa e também trocou o botão "Excluir" por "Remover". Aprovam ou devolvem?

<details><summary>Ver uma resposta possível</summary>

Devolvam, pedindo para desfazer só a troca do botão, que estava fora do escopo. Se gostarem do nome novo, abram uma tarefa para isso: ele pode aparecer em outras telas, em manuais e em treinamentos.

</details>
