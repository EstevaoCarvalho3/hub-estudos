**Comece com um ou dois canais e domine-os antes de tentar todos.** Produto bom sem canal de aquisição é segredo bem guardado; canal caro com produto fraco é dinheiro jogado fora.

### Os canais mais comuns

O livro *Traction*, de Gabriel Weinberg e Justin Mares, lista 19 canais de aquisição e propõe o método **Bullseye**: liste ideias para todos, teste os mais promissores com pouco dinheiro e concentre esforço no que funcionar.

| Canal | Custo | Velocidade | Bom para |
| --- | --- | --- | --- |
| Conteúdo e SEO (aparecer bem na busca do Google) | Tempo | Lento, mas acumula | Pessoas que pesquisam "como estudar para X" |
| Vídeos curtos | Tempo | Médio | Mostrar o produto em uso e dicas rápidas |
| Comunidades | Tempo | Médio | Grupos e fóruns de concurseiros, com ajuda genuína |
| Indicação | Recompensa | Cresce com a base | Quando os usuários já gostam do produto |
| Anúncios pagos | Dinheiro | Rápido | Testar mensagens e investir mais no que já traz clientes |
| Parcerias | Negociação | Variável | Professores, canais e grupos que já têm o público |

```questao
Pelo método Bullseye, o que fazer depois de listar ideias para vários canais?
A) Dividir o dinheiro por igual e manter todos por um ano
*B) Testar alguns com pouco dinheiro e focar no que funcionar
C) Escolher o canal que os concorrentes usam e ignorar os outros
D) Começar sempre por anúncios pagos
> O método é um funil: muitas ideias, poucos testes baratos e foco total no canal vencedor.
```

### Conteúdo gratuito como porta de entrada

Para estudos, o caminho natural é ensinar de graça uma parte do que o produto ensina. Exemplos: um resumo de um tópico que sempre cai, uma questão comentada por dia, um flashcard compartilhável. Cada peça deve levar a uma página do site onde a pessoa pode continuar estudando.

### Vocabulário de anúncios

| Sigla | Significado | O que mede |
| --- | --- | --- |
| CPM | Custo por mil impressões (cada vez que o anúncio aparece) | Quanto custa aparecer |
| CTR | Taxa de cliques | Cliques ÷ impressões: se a mensagem chama atenção |
| CPC | Custo por clique | Gasto ÷ cliques |
| Taxa de conversão | Conversões ÷ visitantes | Se a página convence |
| CAC | Custo por cliente | Gasto ÷ clientes que pagaram |

Exemplo: R$ 200 em anúncios geram 400 cliques. O CPC é R$ 0,50. Se 2% dos visitantes assinam, são 8 clientes, e o CAC é R$ 25.

```questao
Uma campanha gasta R$ 300, gera 600 cliques, e 3% dos visitantes assinam. O CAC é de
A) R$ 0,50
B) R$ 10
*C) R$ 16,67
D) R$ 300
> 3% de 600 são 18 clientes. CAC = R$ 300 ÷ 18 ≈ R$ 16,67.
```

```pratica
tipo: conta
id: anuncio
titulo: Quanto custou cada cliente?
var: g = 200..800 passo 100
pedido: Você gastou R$ {g} em anúncios e recebeu 1.000 cliques. Dos visitantes, 2% assinaram, ou seja, 20 pessoas.
dica: CPC é gasto ÷ cliques. CAC é gasto ÷ clientes.
pergunta: CPC | g/1000 | CPC: {g} ÷ 1.000 = R$ {g/1000}
pergunta: CAC | g/20 | CAC: {g} ÷ 20 = R$ {g/20}
```

### Testes A/B

Um teste A/B mostra duas versões a grupos diferentes e compara o resultado. Mude **uma coisa por vez**: o título, a imagem ou o preço. Com poucos visitantes, as diferenças podem ser sorte. Antes de concluir, espere ter algumas centenas de pessoas em cada versão.

```pratica
tipo: criar
id: inventar-ab
titulo: Monte um teste A/B
pedido: Você vai convidar pessoas para um treino de matemática. Escreva dois títulos e diga como escolher o melhor.
campo: Título A | O primeiro
campo: Título B | O segundo
campo: Como decido | Que número você compara?
modelo: Estude matemática com a gente
modelo: Resolva 3 questões em 5 minutos
modelo: A taxa de cliques de cada um, depois de algumas centenas de pessoas em cada versão.
confira: Só o título mudou
confira: Decido por um número, não por gosto
```

### Indicação

Quem estuda para concurso costuma estudar com colegas. Uma indicação funciona melhor quando beneficia os dois lados: por exemplo, uma semana do plano completo para quem indica e para quem chega. Só ligue a indicação quando a retenção estiver boa; caso contrário, você só traz mais gente para sair.

### Agora é com você

```pratica
tipo: criar
id: post
titulo: Escreva a peça que traz a primeira pessoa
pedido: Crie um texto curto que ensina algo útil e convida para o seu produto.
campo: Título | O que a pessoa ganha ao ler?
campo: O que ensina | Duas ou três frases úteis
campo: Convite | Um próximo passo só
campo: Onde publicar e como medir | Canal e número
modelo: Como revisar 10 fórmulas em 5 minutos
modelo: Cubra a resposta, tente lembrar e só depois confira. Errou? Revise de novo amanhã. Acertou? Só daqui a 3 dias.
modelo: Faça o treino grátis de 5 minutos.
modelo: Em um grupo de estudos em que já participo. Conto quantas pessoas começam o treino.
confira: O texto ajuda mesmo quem não clicar
confira: Há um convite só
confira: Sei que número vou olhar
```

### Em dupla

Mostre o título e o convite da sua peça ao colega por cinco segundos e esconda. Ele diz o que vai ganhar e o que deve fazer. Se errar, a mensagem ainda não está clara.

Está sozinho? Guarde a peça e releia amanhã, por poucos segundos. Ficou claro o que fazer?

### Se quiser ir além

1. Publique a peça que você escreveu e anote o resultado.
2. Defina o CAC máximo aceitável, usando o LTV do módulo 2, antes de pagar um anúncio.
