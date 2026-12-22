**O caminho em que tudo dá certo a IA costuma acertar. Ela erra no caso que ninguém escreveu.** Listar exceções é o trabalho que mais protege uma entrega.

<figure class="desenho"><svg viewBox="0 0 620 340" role="img" aria-label="Receber R$ 300 parece simples. Cada galho é uma situação que alguém precisa decidir." font-family="Outfit,Inter,sans-serif">
<defs><marker id="a4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<g fill="currentColor" font-size="13">
<rect x="14" y="146" width="120" height="48" rx="8" opacity=".2"/><text x="74" y="168" text-anchor="middle" font-weight="700">Baixar título</text><text x="74" y="184" text-anchor="middle" font-size="11">R$ 300</text>
<line x1="136" y1="170" x2="456" y2="170" stroke="currentColor" stroke-width="5"/>
<polygon points="456,160 476,170 456,180"/>
<rect x="480" y="146" width="130" height="48" rx="8" fill="#ff7a1a"/><text x="545" y="168" text-anchor="middle" font-weight="700" fill="#10223a">Baixa registrada</text><text x="545" y="184" text-anchor="middle" font-size="11" fill="#10223a">caminho feliz</text>
<text x="300" y="160" text-anchor="middle" font-size="12">valor ≤ saldo · conta certa</text>
<g stroke="currentColor" stroke-width="1.8" fill="none" stroke-dasharray="5 4">
<path d="M180 170 C180 110 200 70 230 60" marker-end="url(#a4)"/><path d="M260 170 C260 120 300 110 330 104" marker-end="url(#a4)"/><path d="M340 170 C350 100 400 40 430 34" marker-end="url(#a4)"/>
<path d="M200 170 C200 230 220 270 250 280" marker-end="url(#a4)"/><path d="M290 170 C300 220 330 236 360 240" marker-end="url(#a4)"/><path d="M380 170 C390 250 420 300 450 306" marker-end="url(#a4)"/></g>
<text x="234" y="56">valor &gt; saldo?</text><text x="334" y="100">título já encerrado?</text><text x="434" y="30">Pix já baixado?</text>
<text x="254" y="284">conciliação já contou?</text><text x="364" y="244">conta não identificada?</text><text x="454" y="310">estorno de data antiga?</text>
</g>
</svg><figcaption>Receber R$ 300 parece simples. Cada galho é uma situação que alguém precisa decidir.</figcaption></figure>

### Sete perguntas que encontram exceções

1. **Zero ou vazio?** Valor 0, quantidade negativa, campo em branco.
2. **Duas vezes?** Clique duplo, envio repetido.
3. **Situação errada?** Já cancelado, já pago, já emitido.
4. **De outra empresa?** Dado de outra filial ou de outro cliente.
5. **Sem permissão?** Usuário que não deveria poder.
6. **Mudou no meio?** Outra pessoa alterou enquanto você editava.
7. **Tem algo pendurado?** Nota, estoque ou parcela ligados ao registro.

Passe as sete por toda regra. As que fizerem você parar para pensar entram no texto.

### A mais cara: acontecer duas vezes

Cobrar duas vezes ou emitir duas notas costuma ser pior que não fazer. A palavra técnica é **idempotência**: repetir a mesma ação não duplica o resultado. É como o botão do elevador: apertar cinco vezes não chama cinco elevadores.

```questao
O cliente clica duas vezes em Pagar e o sistema cobra uma vez só. Isso é
A) sorte
*B) idempotência
C) homologação
> Repetir a ação não duplica o efeito. Em dinheiro e nota fiscal, essa exceção é obrigatória.
```

### Uma exceção completa tem três partes

- **Quando** acontece: o Pix já foi registrado.
- **O que o sistema faz:** recusa o segundo registro.
- **O que a pessoa vê:** "Este Pix já foi registrado".

Não sabe o que o sistema deveria fazer? Então é uma decisão em aberto. Resolva com quem conhece o negócio antes de mandar a tarefa.

```questao
Você achou uma exceção e não sabe qual deve ser o comportamento. O que fazer?
A) Deixar a IA escolher
B) Tirar a exceção do texto
*C) Perguntar a quem conhece o negócio antes de liberar a tarefa
> Decisão em aberto dentro da tarefa vira palpite dentro do sistema.
```

### Em dupla

O gerente da Loja Aurora pediu: "deixa excluir venda errada". Passem as sete perguntas e anotem o que bloqueia a exclusão.

<details><summary>Ver uma resposta possível</summary>

- Tem nota fiscal emitida: bloqueia e indica o cancelamento da nota.
- Tem parcela paga: bloqueia e indica o estorno.
- É de outra empresa: bloqueia sempre.
- Usuário sem permissão: o botão nem aparece.
- Clique duplo: exclui uma vez e devolve o estoque uma vez.

</details>
