**Uma tarefa bem escrita tem sete partes, e cada uma responde a uma pergunta.** Ela descreve um resultado pequeno o bastante para outra pessoa testar sozinha.

<figure class="desenho"><svg viewBox="0 0 620 400" role="img" aria-label="As sete partes de um card e a pergunta que cada uma responde." font-family="Outfit,Inter,sans-serif">
<rect x="20" y="14" width="300" height="372" rx="12" fill="currentColor" opacity=".1"/>
<rect x="20" y="14" width="300" height="372" rx="12" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-size="13" fill="currentColor">
<rect x="36" y="30" width="268" height="40" rx="6" fill="#ff7a1a"/><text x="48" y="55" font-weight="700" fill="#10223a">Título: verbo + resultado</text>
<text x="48" y="96" font-weight="700">Problema</text><rect x="48" y="104" width="230" height="6" rx="3" opacity=".35" fill="currentColor"/><rect x="48" y="116" width="180" height="6" rx="3" opacity=".35" fill="currentColor"/>
<text x="48" y="146" font-weight="700">O que fazer</text><rect x="48" y="154" width="240" height="6" rx="3" opacity=".35" fill="currentColor"/><rect x="48" y="166" width="150" height="6" rx="3" opacity=".35" fill="currentColor"/>
<rect x="36" y="180" width="268" height="72" rx="6" fill="#ff7a1a" opacity=".85"/><text x="48" y="200" font-weight="700" fill="#10223a">Critérios de aceite</text><text x="48" y="220" font-size="12" fill="#10223a">Dado … quando … então …</text><text x="48" y="238" font-size="12" fill="#10223a">Dado … quando … então …</text>
<text x="48" y="278" font-weight="700">Fora do escopo</text><rect x="48" y="286" width="200" height="6" rx="3" opacity=".35" fill="currentColor"/>
<text x="48" y="316" font-weight="700">Impacto fiscal</text><rect x="48" y="324" width="120" height="6" rx="3" opacity=".35" fill="currentColor"/>
<text x="48" y="354" font-weight="700">Testes</text><rect x="48" y="362" width="210" height="6" rx="3" opacity=".35" fill="currentColor"/>
</g>
<g font-size="13" fill="currentColor"><g stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 3">
<line x1="306" y1="50" x2="350" y2="50"/><line x1="290" y1="108" x2="350" y2="108"/><line x1="296" y1="158" x2="350" y2="158"/><line x1="306" y1="216" x2="350" y2="216"/><line x1="256" y1="282" x2="350" y2="282"/><line x1="176" y1="320" x2="350" y2="320"/><line x1="266" y1="358" x2="350" y2="358"/></g>
<text x="356" y="54">O que vai mudar, numa frase?</text>
<text x="356" y="112">Onde dói hoje? Exemplo?</text>
<text x="356" y="162">Qual a regra, já decidida?</text>
<text x="356" y="212" font-weight="700">Como alguém prova que</text><text x="356" y="228" font-weight="700">ficou certo?</text>
<text x="356" y="286">O que NÃO mexer?</text>
<text x="356" y="324">Mexe em imposto?</text>
<text x="356" y="362">Que cenários e dados?</text></g>
</svg><figcaption>As sete partes de um card e a pergunta que cada uma responde.</figcaption></figure>

### As sete partes

| Parte | Pergunta | Dica |
| --- | --- | --- |
| Título | O que vai mudar? | Verbo + resultado |
| Problema | Onde dói hoje? | Um exemplo que dê para repetir |
| O que fazer | Qual é a regra? | Já decidida, sem "avaliar" |
| Critérios de aceite | Como provo? | Dado, quando, então |
| Fora do escopo | O que não mexer? | A cerca da tarefa |
| Impacto fiscal | Mexe em imposto ou nota? | "Nenhum" também é resposta |
| Testes | Com quais dados? | Cenários e usuários |

### Por que "fora do escopo" ganhou importância

A IA gosta de melhorar o que está perto. Você pede uma mensagem nova e recebe também um botão com outro nome. A cerca evita isso e facilita a conferência.

```questao
Para que serve a parte "Fora do escopo"?
A) Para guardar ideias futuras
*B) Para dizer o que não deve ser alterado nesta tarefa
C) Para listar quem não participa
> Ela limita a mudança e dá um motivo claro para recusar alterações extras.
```

### Um exemplo pronto

- **Título:** Mostrar por que a lista de pedidos ficou vazia ao filtrar
- **Problema:** ao filtrar por "Aberto" sem pedidos abertos, a tabela fica em branco. A pessoa não sabe se carregou.
- **O que fazer:** mostrar "Nenhum pedido encontrado para este filtro" e manter o filtro marcado.
- **Critérios de aceite:**
  1. Dado que não há pedidos abertos, quando filtro por Aberto, então a mensagem aparece depois da busca.
  2. Dado que há pedidos abertos, quando filtro por Aberto, então a lista aparece sem a mensagem.
- **Fora do escopo:** mudar os outros filtros.
- **Impacto fiscal:** nenhum.
- **Testes:** uma empresa com pedidos abertos e outra sem.

```questao
Qual título está melhor?
A) Bug no filtro
B) Melhorias na lista de pedidos
*C) Mostrar por que a lista de pedidos ficou vazia ao filtrar
> Começa com um verbo e já diz o resultado que a pessoa vai ver.
```

### Em dupla

Na Loja Aurora, o cancelamento de nota de serviço exige um motivo com pelo menos 15 letras, mas a pessoa só descobre depois de enviar. Cada um escreve o card completo. Depois, troquem e tentem achar uma lacuna no texto do outro.

<details><summary>Ver uma resposta possível</summary>

- **Título:** Avisar o tamanho mínimo do motivo antes de cancelar a nota de serviço
- **Problema:** o erro só aparece depois do envio.
- **O que fazer:** mostrar "mínimo de 15 caracteres" e um contador. Enviar fica desabilitado até atingir o mínimo.
- **Critérios:** com 14 caracteres, Enviar está desabilitado. Com 15, habilita.
- **Fora do escopo:** mudar o mínimo ou as regras de cancelamento.
- **Impacto fiscal:** a regra não muda, só o aviso na tela.
- **Testes:** uma nota em homologação, com motivos de 14 e 15 caracteres.

</details>
