**A lei diz o que vale. O analista completa: quando, para quem, com qual dado e o que fazer se faltar algo.** Aqui as duas partes do curso se encontram.

<figure class="desenho"><svg viewBox="0 0 620 360" role="img" aria-label="O artigo de lei entra em cima e sai uma regra que dá para testar." font-family="Outfit,Inter,sans-serif">
<g fill="currentColor" font-size="13">
<rect x="210" y="8" width="200" height="40" rx="6" opacity=".2"/><text x="310" y="33" text-anchor="middle" font-weight="700">Art. da LC 214</text>
<path d="M60 60 H560 L380 300 H240 Z" opacity=".1"/>
<g font-weight="600">
<text x="310" y="86" text-anchor="middle">1 · Vigência: desde quando? até quando?</text>
<text x="310" y="116" text-anchor="middle">2 · Escopo: quem, qual operação, qual regime?</text>
<text x="310" y="146" text-anchor="middle">3 · Dados: o que preciso ter cadastrado?</text>
<text x="310" y="176" text-anchor="middle">4 · Cálculo: qual conta? um exemplo?</text>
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
| 4. Cálculo | Qual é a conta? Dê um exemplo com números. |
| 5. Exceções | E se faltar um dado? |
| 6. Documento | Em qual campo da nota aparece? |
| 7. Evidência | Como explico isso daqui a dois anos? |

A lei principal da reforma é a **Lei Complementar 214/2025**, ou LC 214. Os artigos usados aqui: 11 (destino da venda), 41 (Simples), 47 e 48 (crédito), 125 (alíquota zero), 127 (redução de 30%) e 128 (redução de 60%). Os links estão em [Fontes](#/trilha/analista-reforma/ler/fontes).

```questao
Qual data define a alíquota de uma venda?
A) A data em que o sistema foi atualizado
*B) A data da operação
C) A data em que o contador confere
> Uma nota de dezembro de 2026 segue a regra de 2026, mesmo que alguém a consulte em 2027.
```

### Um exemplo completo

**Regra:** a CBS padrão, no começo da cobrança, é de 10,4%.

1. **Vigência:** operações a partir de 01/03/2027. A data fica em cadastro, porque o Plenário do STF ainda vai votar.
2. **Escopo:** empresas que pagam CBS fora do DAS, em itens tributados.
3. **Dados:** data, valor e classificação do item.
4. **Cálculo:** R$ 1.000 × 10,4% = R$ 104.
5. **Exceções:** sem alíquota cadastrada para a data da operação, bloquear e avisar. Nunca usar zero.
6. **Documento:** bloco IBSCBS do item.
7. **Evidência:** gravar a alíquota, a data e a versão da tabela.

**Critérios de aceite:**

- Dado um item comum de R$ 1.000, vendido por empresa do regime normal em abril de 2027, quando emito a nota, então a CBS é R$ 104,00.
- Dado o mesmo item em fevereiro de 2027, quando emito a nota, então os 10,4% não são cobrados.
- Dada uma data sem alíquota cadastrada, quando tento emitir, então o sistema bloqueia e diz qual alíquota falta.

```questao
Falta a alíquota para a data da venda. Qual comportamento é mais seguro?
A) Calcular com zero
B) Repetir a última alíquota sem avisar
*C) Bloquear a emissão e dizer o que falta
> Parar com uma mensagem clara custa menos que emitir centenas de notas erradas.
```

### Decidir o que vem primeiro

| Situação | O que fazer |
| --- | --- |
| Regra publicada e com data próxima | Fazer agora |
| Já vale, mas ainda pode mudar, como a cobrança em 01/03/2027 | Fazer agora, com a data em cadastro |
| Regra publicada, mas alcança poucos clientes | Planejar |
| Anunciada, mas ainda não vale | Deixar preparada e anotar o que destrava |
| Sem data nem formato | Acompanhar |

```questao
Um projeto de lei foi anunciado, mas ainda não foi aprovado. Como tratar?
*A) Seguir a regra atual e anotar a fonte e o que falta
B) Trocar a regra agora, para o sistema sair na frente
C) Não registrar nada até a lei sair no Diário Oficial
> Você não aposta na notícia nem é pego de surpresa por ela.
```

```pratica
tipo: classificar
id: prioridade
titulo: O que vem primeiro?
pedido: Decida como tratar cada notícia.
grupos: Fazer agora | Planejar | Deixar preparada | Acompanhar
item: Regra publicada, vale em 30 dias para todos os clientes | Fazer agora | Publicada, próxima e com alcance grande.
item: Regra publicada, mas só dois clientes usam | Planejar | É certa, mas pode esperar a vez.
item: Projeto de lei que muda uma data, ainda não aprovado | Deixar preparada | Ainda não vale. Siga a regra atual e anote o que destrava a mudança.
item: Ideia em discussão, sem data nem formato | Acompanhar | Ainda não há o que construir.
```

### Agora é com você: o projeto final

```pratica
tipo: criar
id: filtros
titulo: Uma regra da lei pelos sete filtros
pedido: Escolha uma regra dos módulos 10 a 17 e passe pelos sete filtros. Se travar, use uma destas: item com redução de 60%, destino de serviço em imóvel ou opção do Simples por semestre.
campo: A regra e a fonte | O que a lei diz e onde está
campo: 1. Vigência | Desde quando?
campo: 2. Escopo | Para quem e para quê?
campo: 3. Dados | O que preciso ter?
campo: 4. Cálculo | Um exemplo com números
campo: 5. Exceções | E se faltar um dado?
campo: 6. Documento | Onde aparece na nota?
campo: 7. Evidência | O que fica gravado?
modelo: Alguns itens têm redução de 60% na alíquota. LC 214, artigo 128.
modelo: Operações a partir de 01/03/2027, com a data em cadastro. Vale a data da operação.
modelo: Produtos que estão nas listas da lei. Não vale para todo alimento.
modelo: Classificação do produto, valor, data e alíquota padrão.
modelo: Com padrão de 25% (exemplo), a alíquota fica 10%. Item de R$ 50: imposto de R$ 5.
modelo: Sem classificação, bloquear e dizer qual produto falta. Nunca supor a redução.
modelo: CST 200 e o cClassTrib da regra, no bloco IBSCBS do item.
modelo: Classificação, alíquota, data e versão da tabela.
confira: Citei a fonte
confira: O exemplo tem números e a conta fecha
confira: Falta de dado bloqueia, não vira zero
```

```pratica
tipo: criar
id: card-final
titulo: A tarefa final
pedido: Transforme a sua regra em uma tarefa que outra pessoa, ou uma IA, consiga fazer sem perguntar nada.
campo: Título | Verbo + resultado
campo: Problema | O que acontece se ninguém fizer?
campo: O que fazer | A regra, já decidida | modulo-18/filtros
campo: Critérios de aceite | Dois: um em que vale e um em que não
campo: Fora do escopo | O que não mexer?
campo: Testes | Quais dados?
modelo: Aplicar a redução de 60% nos itens classificados
modelo: Sem a redução, o cliente paga mais imposto do que deve e a nota sai errada.
modelo: Ao emitir a nota, se o item tem classificação com redução de 60%, usar 40% da alíquota padrão da data. Senão, usar a alíquota padrão. Sem classificação, bloquear.
modelo: Com padrão de 25%: dado um item de R$ 50 com redução de 60%, quando emito a nota, então o imposto é R$ 5. Dado um item de R$ 50 sem redução, quando emito a nota, então o imposto é R$ 12,50.
modelo: Cashback, itens com alíquota zero e regimes especiais.
modelo: Um produto com redução, um sem e um sem classificação.
confira: Uma pessoa que não fez o curso conseguiria testar
confira: Escrevi o que fica fora
confira: Cada critério tem números
```

Compare esta tarefa com o que você escreveu em **Comece aqui**. As duas estão em **Criações**.

### Em dupla: o desafio final

Troquem as tarefas finais e façam o papel de revisor sem contexto. Cada um escreve duas perguntas que a tarefa do outro não responde. O autor corrige e guarda uma nova versão. Ela está pronta quando o colega conseguir dizer, sem ajuda, como testaria.
