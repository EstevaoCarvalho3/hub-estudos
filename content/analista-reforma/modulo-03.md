**Uma boa regra tem quatro peças: quando, se, então e senão.** Se faltar uma, a IA inventa a que faltou.

<figure class="desenho"><svg viewBox="0 0 620 330" role="img" aria-label="Uma regra de cancelamento de conta a pagar, desmontada nas quatro peças." font-family="Outfit,Inter,sans-serif">
<g font-size="13" fill="currentColor">
<path d="M20 40 H150 L166 70 L150 100 H20 Z" fill="currentColor" opacity=".2"/><text x="30" y="64" font-size="17" font-weight="700">Quando</text><text x="30" y="86" font-size="12">o gatilho</text>
<path d="M156 40 H300 L316 70 L300 100 H156 L172 70 Z" fill="currentColor" opacity=".3"/><text x="182" y="64" font-size="17" font-weight="700">Se</text><text x="182" y="86" font-size="12">a condição</text>
<path d="M306 40 H450 L466 70 L450 100 H306 L322 70 Z" fill="#ff7a1a"/><text x="332" y="64" font-size="17" font-weight="700" fill="#10223a">Então</text><text x="332" y="86" font-size="12" fill="#10223a">o resultado</text>
<path d="M456 40 H600 V100 H456 L472 70 Z" fill="currentColor" opacity=".2"/><text x="482" y="64" font-size="17" font-weight="700">Senão</text><text x="482" y="86" font-size="12">o outro caminho</text>
<g stroke="currentColor" stroke-width="1.4"><line x1="85" y1="104" x2="85" y2="140"/><line x1="236" y1="104" x2="236" y2="140"/><line x1="386" y1="104" x2="386" y2="140"/><line x1="530" y1="104" x2="530" y2="140"/></g>
<rect x="20" y="140" width="130" height="110" rx="8" fill="currentColor" opacity=".08"/><text x="30" y="164">o usuário pede</text><text x="30" y="182">para cancelar</text><text x="30" y="200">uma conta a</text><text x="30" y="218">pagar</text>
<rect x="166" y="140" width="140" height="110" rx="8" fill="currentColor" opacity=".08"/><text x="176" y="164">o título já tem</text><text x="176" y="182">pagamento ou</text><text x="176" y="200">conciliação</text><text x="176" y="218">confirmada</text>
<rect x="316" y="140" width="140" height="110" rx="8" fill="#ff7a1a" opacity=".35"/><text x="326" y="164">bloqueia e diz</text><text x="326" y="182">o que fazer:</text><text x="326" y="200">"Estorne o</text><text x="326" y="218">pagamento antes"</text>
<rect x="466" y="140" width="134" height="110" rx="8" fill="currentColor" opacity=".08"/><text x="476" y="164">cancela, exige</text><text x="476" y="182">motivo, grava</text><text x="476" y="200">quem e quando,</text><text x="476" y="218">sem saída de caixa</text>
<text x="310" y="290" text-anchor="middle" font-size="14" font-weight="600">Faltou uma peça? A IA inventa a peça que faltou.</text>
</g>
</svg><figcaption>Uma regra de cancelamento de conta a pagar, desmontada nas quatro peças.</figcaption></figure>

### As quatro peças

| Peça | Pergunta | Exemplo |
| --- | --- | --- |
| Quando | Em que momento a regra acorda? | Quando alguém pede para cancelar uma conta a pagar |
| Se | Qual condição é verificada? | se a conta já tem pagamento |
| Então | O que acontece? | o sistema bloqueia e diz "estorne o pagamento antes" |
| Senão | E se a condição não for verdadeira? | cancela e grava o motivo, quem fez e quando |

```pratica
tipo: classificar
id: pecas
titulo: Que peça é esta?
pedido: A regra trata da reserva de um produto na Loja Aurora.
grupos: Quando | Se | Então | Senão
item: O vendedor clica em Reservar | Quando | É o momento em que a regra acorda.
item: A quantidade pedida é menor ou igual ao disponível | Se | É a condição que o sistema verifica.
item: Reserva e diminui o disponível | Então | É o que ocorre quando a condição é verdadeira.
item: Recusa e mostra quanto há disponível | Senão | É o caminho que muita gente esquece.
```

### Só use condição que dá para checar

"Cliente importante" depende de opinião. "Cliente com limite acima de R$ 50 mil" qualquer sistema verifica. Prefira valor, data, situação ou perfil de acesso.

```questao
Qual destas condições um sistema consegue verificar?
A) O pedido parece estranho
B) O cliente é importante
*C) O pedido passa de R$ 5.000
> Valor, data, situação e perfil são verificáveis. Opinião não é.
```

### Diga o que aparece e o que fica gravado

Uma boa mensagem mostra o próximo passo. "Erro 409" não ajuda. "Estorne o pagamento antes de cancelar" resolve.

```pratica
tipo: criar
id: mensagem
titulo: Conserte a mensagem
pedido: O vendedor tenta vender 5 cadeiras, mas só há 2. A tela mostra "Operação inválida". Escreva uma mensagem que ajude.
campo: A mensagem nova | O que houve e o que fazer agora
modelo: Só há 2 cadeiras em estoque. Diminua a quantidade ou fale com o setor de compras.
confira: Diz o que aconteceu
confira: Diz o próximo passo
```

### Palavras para trocar

| Evite | Escreva |
| --- | --- |
| adequado, correto, melhor | o valor ou o comportamento exato |
| etc. | a lista completa, ou "somente estes" |
| se possível | a decisão já tomada |
| normalmente | a regra e, à parte, a exceção |

```questao
Por que escrever o "senão"?
*A) Porque é o caminho esquecido, e sem ele a IA decide sozinha
B) Porque a regra só funciona se tiver quatro linhas
C) Porque ele repete a condição com outras palavras
> Muitos erros nascem no caminho que ninguém descreveu.
```

### Agora é com você

```pratica
tipo: criar
id: regra
titulo: A regra do desconto
pedido: Escreva a regra do desconto para cliente bom com as quatro peças. Use a decisão que você tomou no Módulo 1 ou mude de ideia.
campo: Quando | Em que momento a regra acorda?
campo: Se | Que condição o sistema verifica?
campo: Então | O que acontece e o que a pessoa vê?
campo: Senão | E quando a condição não é verdadeira?
modelo: O vendedor escolhe o cliente no pedido.
modelo: O cliente comprou R$ 5.000 ou mais nos últimos 90 dias e não tem conta vencida.
modelo: O sistema aplica 5% e mostra "Desconto de cliente frequente: 5%".
modelo: O pedido segue com o preço normal, sem mensagem.
confira: O "se" usa valor, data, situação ou perfil
confira: O "então" diz o que aparece na tela
confira: O "senão" diz o que acontece, mesmo que seja nada
```

### Em dupla

Um lê só o "se" da própria regra. O outro inventa um cliente e responde: ganha ou não ganha desconto? Se houver dúvida, a condição ainda está vaga.
