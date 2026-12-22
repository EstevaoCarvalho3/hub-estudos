**A lei diz o que vale. O analista completa: quando, para quem, com qual dado e o que fazer se faltar algo.** Aqui as duas partes do curso se encontram.

<figure class="desenho"><svg viewBox="0 0 620 360" role="img" aria-label="O artigo de lei entra em cima e sai uma regra que dá para testar." font-family="Outfit,Inter,sans-serif">
<g fill="currentColor" font-size="13">
<rect x="210" y="8" width="200" height="40" rx="6" opacity=".2"/><text x="310" y="33" text-anchor="middle" font-weight="700">Art. da LC 214</text>
<path d="M60 60 H560 L380 300 H240 Z" opacity=".1"/>
<g font-weight="600">
<text x="310" y="86" text-anchor="middle">1 · Vigência: desde quando? até quando?</text>
<text x="310" y="116" text-anchor="middle">2 · Escopo: quem, qual operação, qual regime?</text>
<text x="310" y="146" text-anchor="middle">3 · Dados: o que preciso ter cadastrado?</text>
<text x="310" y="176" text-anchor="middle">4 · Cálculo: qual fórmula e qual arredondamento?</text>
<text x="310" y="206" text-anchor="middle">5 · Exceções: e quando falta dado?</text>
<text x="310" y="236" text-anchor="middle">6 · Documento: qual campo da nota?</text>
<text x="310" y="266" text-anchor="middle">7 · Evidência: como provo depois?</text>
</g>
<rect x="210" y="308" width="200" height="44" rx="8" fill="#ff7a1a"/><text x="310" y="327" text-anchor="middle" font-weight="700" fill="#10223a">Regra de negócio</text><text x="310" y="343" text-anchor="middle" font-size="12" fill="#10223a">com critérios testáveis</text>
</g>
</svg><figcaption>O artigo de lei entra em cima e sai uma regra que dá para testar.</figcaption></figure>

### Os sete filtros

| Filtro | Pergunta |
| --- | --- |
| 1. Vigência | Vale desde quando e até quando? |
| 2. Escopo | Para qual empresa, operação e produto? |
| 3. Dados | O que preciso ter cadastrado? |
| 4. Cálculo | Qual é a conta? Como arredonda? |
| 5. Exceções | E se faltar um dado? |
| 6. Documento | Em qual campo da nota aparece? |
| 7. Evidência | Como explico isso daqui a dois anos? |

```questao
Qual data define a alíquota de uma venda?
A) A data em que o sistema foi atualizado
*B) A data da operação
C) A data em que o contador confere
> Uma nota de dezembro de 2026 segue a regra de 2026, mesmo que alguém a consulte em 2027.
```

### Um exemplo completo

**Regra:** a CBS padrão de 2027 é de 10,4%.

1. **Vigência:** operações de 2027. O início pode mudar de janeiro para março.
2. **Escopo:** empresas que pagam CBS fora do DAS, em itens tributados.
3. **Dados:** data, valor e classificação do item.
4. **Cálculo:** R$ 1.000 × 10,4% = R$ 104.
5. **Exceções:** sem alíquota cadastrada para o ano, bloquear e avisar. Nunca usar zero.
6. **Documento:** bloco IBSCBS do item.
7. **Evidência:** gravar a alíquota, a data e a versão da tabela.

**Critérios de aceite:**

- Dado um item comum de R$ 1.000 em abril de 2027, quando emito a nota, então a CBS é R$ 104,00.
- Dado um ano sem alíquota cadastrada, quando tento emitir, então o sistema bloqueia e diz qual alíquota falta.

```questao
A alíquota do ano não está cadastrada. Qual comportamento é mais seguro?
A) Calcular com zero
B) Repetir a do ano anterior sem avisar
*C) Bloquear a emissão e dizer o que falta
> Parar com uma mensagem clara custa menos que emitir centenas de notas erradas.
```

### Decidir o que vem primeiro

| Situação | O que fazer |
| --- | --- |
| Regra publicada e com data próxima | Fazer agora |
| Regra publicada, mas alcança poucos clientes | Planejar |
| Anunciada, mas ainda não vale | Deixar preparada e anotar o que destrava |
| Sem data nem formato | Acompanhar |

```questao
Uma mudança foi anunciada, mas ainda depende de decisão do STF. Como tratar?
*A) Registrar a fonte e a data, seguir a regra atual e se preparar para a mudança
B) Implementar já como regra definitiva
C) Ignorar até o último dia
> Você não aposta na notícia nem é pego de surpresa por ela.
```

### Em dupla: o desafio final

Escolham uma regra dos módulos 10 a 17. Um passa a regra pelos sete filtros. O outro escreve a tarefa completa do módulo 6 a partir do resultado. Depois, façam o papel de revisor sem contexto e procurem o que faltou.

<details><summary>Ver ideias de regra</summary>

- A opção do Simples muda a cada semestre (módulo 15).
- O destino de um serviço ligado a um imóvel (módulo 16).
- Um item com redução de 60% (módulo 14).

</details>
