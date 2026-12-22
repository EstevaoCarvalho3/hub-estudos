# Hub de Estudos

Base de conhecimento com apostilas, simulados corrigidos e flashcards. É um site estático, sem etapa de build, publicado pelo GitHub Pages.

## Como adicionar uma trilha

1. Crie a pasta `content/<id-da-trilha>/`.
2. Coloque os textos em arquivos `.md`. Fórmulas vão em blocos de código `latex`.
3. Opcionalmente, adicione uma avaliação em JSON (siga `content/transpetro-2026/simulado.json`) e flashcards em JSON. Em cada questão do simulado, o campo `modulo` liga a questão ao módulo, para o desempenho por tópico.
4. Registre a trilha em `content/catalogo.json`, com `tipo` igual a `concurso` ou `curso`.

### Teste rápido no meio do texto

Dentro de um módulo, um bloco `questao` vira uma questão corrigida no clique. A alternativa certa leva `*` antes da letra, e a linha com `>` é a explicação:

````markdown
```questao
A velocidade síncrona de um motor de 4 polos em 60 Hz é
A) 3.600 rpm
*B) 1.800 rpm
C) 1.200 rpm
> ns = 120 × f / p = 1.800 rpm.
```
````

### Exercício prático no meio do texto

Um bloco `pratica` vira um exercício feito na própria página. São quatro tipos: `criar`, `classificar`, `ordenar` e `conta`. Cada linha é `chave: valor`, e o `id` é único dentro do módulo.

````markdown
```pratica
tipo: criar
id: regra
titulo: A regra do desconto
pedido: Escreva a regra com as duas peças.
campo: Quando | exemplo que aparece apagado | modulo-01/outro-id (opcional: puxa o que a pessoa já criou)
campo: Então | O que a pessoa vê?
modelo: Resposta possível do campo 1
modelo: Resposta possível do campo 2
confira: Escrevi um número
```

```pratica
tipo: conta
id: imposto
titulo: Calcule
var: v = 100..900 passo 100
pedido: Uma venda de R$ {v}, com 10% de imposto.
dica: Divida por 10.
pergunta: Imposto | v*0.1 | 10% de {v} = R$ {v*0.1}
```

```pratica
tipo: classificar
id: tipos
titulo: Regra ou exceção?
pedido: Decida.
grupos: Regra | Exceção
item: Só entrega com pagamento | Regra | É o caso geral.
```
````

Depois de mexer em exercícios, rode `python -X utf8 ferramentas/validar.py`. Ele também confere se o número de exercícios no `resumo` do catálogo está certo.

Em `conta`, o valor é em reais. Para outra unidade, use `unidade: V` ou um quarto trecho em `pergunta`. `ordenar` usa uma linha `passo:` para cada etapa, na ordem certa. Em `criar`, `antes: modulo/id` mostra o antes e depois, e `livre: sim` desliga o aviso de palavra vaga. No catálogo, `habilidade` diz o que a pessoa sai sabendo da aula.

O que a pessoa escreve fica em **Criações**. Cada aula tem três marcas: começou, praticou tudo e domina (lembrou no treino em três dias diferentes; vale a primeira resposta do dia sobre a aula). Pergunta nova entra depois das que já existem, porque a resposta é guardada pela posição.

O hub pode ser instalado no celular (`manifest.webmanifest`) e guarda uma cópia do que já foi aberto para uso sem internet (`sw.js`, rede primeiro).

Questões erradas, no simulado ou no teste rápido, vão para o caderno de erros (Revisar). Cada flashcard tem o campo `modulo` (opcional): ele só entra na fila depois que a pessoa termina aquela aula. Os flashcards usam repetição espaçada: Errei volta na mesma sessão, Difícil e Fácil marcam a próxima revisão.

## Testar localmente

```bash
python -m http.server 8080
```

Depois abra `http://localhost:8080`.

## Limitação atual

Não há login nem banco de dados. As trilhas atuais são Transpetro 2026 (Eletrônica, Elétrica e Mecânica), IA e agentes, Produto digital, Analista de sistemas e reforma tributária e Zeny ERP (vazia). Notas e progresso ficam no navegador de cada pessoa, que pode baixar um backup ou copiar o resultado para enviar.
