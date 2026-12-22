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
B) Porque deixa o texto mais longo
C) Porque toda linguagem de programação exige
> Muitos erros nascem no caminho que ninguém descreveu.
```

### Em dupla

Na Loja Aurora, um pedido só pode ser excluído se nunca foi enviado para aprovação. Depois disso, só pode ser cancelado. Escrevam a regra com as quatro peças.

<details><summary>Ver uma resposta possível</summary>

**Quando** alguém abre um pedido, **se** ele já foi enviado alguma vez, **então** o botão Excluir fica desabilitado e mostra "Este pedido já foi enviado. Use Cancelar". **Senão**, Excluir funciona e pede confirmação.

</details>
